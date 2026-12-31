import crypto from 'node:crypto';
import { getRawConfig, getSession, saveSession, clearSession } from './store.mjs';

const TOKEN_URL = 'https://oauth2.googleapis.com/token';
const AUTH_URL = 'https://accounts.google.com/o/oauth2/v2/auth';
const USERINFO_URL = 'https://www.googleapis.com/oauth2/v2/userinfo';

const SCOPES = [
  'openid',
  'email',
  'profile',
  'https://www.googleapis.com/auth/notebook.readonly',
  'https://www.googleapis.com/auth/drive.readonly',
];

const pendingStates = new Set();

export function getRedirectUri() {
  return `http://localhost:${process.env.PORT || 3001}/api/auth/callback`;
}

export function createAuthUrl() {
  const cfg = getRawConfig();
  if (!cfg.googleClientId || !cfg.googleClientSecret) {
    throw new Error('Google OAuth Client ID and Client Secret are not configured yet. Open Setup & Keys to add them (free).');
  }
  const state = crypto.randomBytes(16).toString('hex');
  pendingStates.add(state);
  setTimeout(() => pendingStates.delete(state), 10 * 60 * 1000);

  const params = new URLSearchParams({
    client_id: cfg.googleClientId,
    redirect_uri: getRedirectUri(),
    response_type: 'code',
    scope: SCOPES.join(' '),
    access_type: 'offline',
    prompt: 'consent',
    state,
  });

  return `${AUTH_URL}?${params.toString()}`;
}

export async function exchangeCodeForSession(code, state) {
  if (!state || !pendingStates.has(state)) {
    throw new Error('Invalid or expired OAuth state. Please start Sign in with Google again.');
  }
  pendingStates.delete(state);

  const cfg = getRawConfig();
  const body = new URLSearchParams({
    code,
    client_id: cfg.googleClientId,
    client_secret: cfg.googleClientSecret,
    redirect_uri: getRedirectUri(),
    grant_type: 'authorization_code',
  });

  const tokenRes = await fetch(TOKEN_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: body.toString(),
  });

  const tokenData = await tokenRes.json();
  if (!tokenRes.ok) {
    throw new Error(tokenData.error_description || tokenData.error || 'Failed to exchange OAuth authorization code.');
  }

  let user = { email: '', name: '', picture: '' };
  try {
    const profileRes = await fetch(USERINFO_URL, {
      headers: { Authorization: `Bearer ${tokenData.access_token}` },
    });
    if (profileRes.ok) {
      const p = await profileRes.json();
      user = {
        email: p.email || '',
        name: p.name || p.email || 'Google User',
        picture: p.picture || '',
      };
    }
  } catch {
    // non-fatal
  }

  const session = {
    access_token: tokenData.access_token,
    refresh_token: tokenData.refresh_token || getSession()?.refresh_token || '',
    expiry_date: Date.now() + (tokenData.expires_in || 3600) * 1000,
    scope: tokenData.scope || SCOPES.join(' '),
    user,
  };
  saveSession(session);
  return session;
}

export async function getValidAccessToken() {
  const session = getSession();
  if (!session || !session.access_token) {
    return null;
  }

  // Still valid for at least 2 minutes
  if (session.expiry_date && session.expiry_date - Date.now() > 120_000) {
    return session.access_token;
  }

  if (!session.refresh_token) {
    return null;
  }

  const cfg = getRawConfig();
  if (!cfg.googleClientId || !cfg.googleClientSecret) {
    return null;
  }

  const body = new URLSearchParams({
    client_id: cfg.googleClientId,
    client_secret: cfg.googleClientSecret,
    refresh_token: session.refresh_token,
    grant_type: 'refresh_token',
  });

  const res = await fetch(TOKEN_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: body.toString(),
  });

  if (!res.ok) {
    clearSession();
    return null;
  }

  const data = await res.json();
  const updated = {
    ...session,
    access_token: data.access_token,
    expiry_date: Date.now() + (data.expires_in || 3600) * 1000,
  };
  saveSession(updated);
  return updated.access_token;
}

export function getAuthStatus() {
  const session = getSession();
  const cfg = getRawConfig();
  return {
    configured: Boolean(cfg.googleClientId && cfg.googleClientSecret),
    connected: Boolean(session?.access_token),
    user: session?.user || null,
    redirectUri: getRedirectUri(),
  };
}

export function logoutGoogle() {
  clearSession();
}
