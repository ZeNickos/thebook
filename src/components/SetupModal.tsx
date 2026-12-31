import React, { useEffect, useState } from 'react';
import { api } from '../lib/api';
import type { AppConfig, AuthStatus, GeminiModelInfo } from '../types/book';
import { CheckCircle2, Copy, ExternalLink, KeyRound, Loader2, LogIn, X } from 'lucide-react';

interface SetupModalProps {
  open: boolean;
  initialTab: 'gemini' | 'google';
  onClose: () => void;
  config: AppConfig | null;
  auth: AuthStatus | null;
  onUpdated: () => Promise<void>;
}

export const SetupModal: React.FC<SetupModalProps> = ({
  open,
  initialTab,
  onClose,
  config,
  auth,
  onUpdated,
}) => {
  const [tab, setTab] = useState<'gemini' | 'google'>(initialTab);
  const [geminiKey, setGeminiKey] = useState('');
  const [geminiModel, setGeminiModel] = useState('gemini-2.5-flash');
  const [models, setModels] = useState<GeminiModelInfo[]>([]);
  const [testingKey, setTestingKey] = useState(false);

  const [clientId, setClientId] = useState('');
  const [clientSecret, setClientSecret] = useState('');
  const [cloudProject, setCloudProject] = useState('');

  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setTab(initialTab);
    setMessage(null);
  }, [initialTab, open]);

  useEffect(() => {
    if (config) {
      setGeminiModel(config.geminiModel || 'gemini-2.5-flash');
      setClientId(config.googleClientId || '');
      setCloudProject(config.googleCloudProject || '');
    }
  }, [config]);

  if (!open) return null;

  const redirectUri = config?.redirectUri || 'http://localhost:3001/api/auth/callback';

  const handleTestModels = async () => {
    setTestingKey(true);
    setMessage(null);
    try {
      const res = await api.testGeminiKey(geminiKey.trim() || undefined);
      setModels(res.models);
      if (res.models.length > 0 && !res.models.some((m) => m.id === geminiModel)) {
        setGeminiModel(res.models[0].id);
      }
      setMessage({ type: 'ok', text: `Key valid! Found ${res.models.length} compatible Gemini models.` });
    } catch (err: any) {
      setMessage({ type: 'err', text: err.message });
    } finally {
      setTestingKey(false);
    }
  };

  const handleSaveGemini = async () => {
    setSaving(true);
    setMessage(null);
    try {
      await api.saveConfig({
        geminiApiKey: geminiKey.trim(),
        geminiModel,
      });
      setGeminiKey('');
      await onUpdated();
      setMessage({ type: 'ok', text: 'Saved Gemini free-tier settings!' });
    } catch (err: any) {
      setMessage({ type: 'err', text: err.message });
    } finally {
      setSaving(false);
    }
  };

  const handleSaveGoogle = async () => {
    setSaving(true);
    setMessage(null);
    try {
      await api.saveConfig({
        googleClientId: clientId.trim(),
        googleClientSecret: clientSecret.trim(),
        googleCloudProject: cloudProject.trim(),
      });
      setClientSecret('');
      await onUpdated();
      setMessage({ type: 'ok', text: 'Saved Google OAuth settings. You can now click Sign in with Google!' });
    } catch (err: any) {
      setMessage({ type: 'err', text: err.message });
    } finally {
      setSaving(false);
    }
  };

  const copyRedirect = async () => {
    try {
      await navigator.clipboard.writeText(redirectUri);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // ignore
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-[2px] flex items-center justify-center p-4">
      <div className="paper-card w-full max-w-2xl rounded-2xl overflow-hidden flex flex-col max-h-[90vh]">
        <div className="px-6 py-4 border-b border-[var(--border)] flex items-center justify-between">
          <div>
            <h2 className="text-xl font-semibold">Setup &amp; Free API Keys</h2>
            <p className="text-xs text-[var(--text-muted)] mt-0.5">
              Everything works on free personal tiers — no credit card required. Keys stay locally in <code>.data/config.json</code>.
            </p>
          </div>
          <button onClick={onClose} className="p-2 rounded-lg text-[var(--text-muted)] hover:bg-[var(--bg-subtle)] cursor-pointer">
            <X size={18} />
          </button>
        </div>

        {/* Tabs */}
        <div className="px-6 pt-3 flex gap-2 border-b border-[var(--border)] bg-[var(--bg-subtle)]/50">
          <button
            onClick={() => { setTab('gemini'); setMessage(null); }}
            className={`px-4 py-2 text-sm font-medium rounded-t-lg border-b-2 transition cursor-pointer ${
              tab === 'gemini'
                ? 'border-[var(--accent)] text-[var(--accent)]'
                : 'border-transparent text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
            }`}
          >
            1. Gemini AI (Free Tier)
          </button>
          <button
            onClick={() => { setTab('google'); setMessage(null); }}
            className={`px-4 py-2 text-sm font-medium rounded-t-lg border-b-2 transition cursor-pointer ${
              tab === 'google'
                ? 'border-[var(--accent)] text-[var(--accent)]'
                : 'border-transparent text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
            }`}
          >
            2. NotebookLM + Drive (OAuth)
          </button>
        </div>

        <div className="p-6 overflow-y-auto space-y-5">
          {message && (
            <div
              className={`rounded-xl px-4 py-3 text-xs font-medium border ${
                message.type === 'ok'
                  ? 'bg-[var(--success-soft)] border-[var(--success)]/30 text-[var(--success)]'
                  : 'bg-[var(--danger-soft)] border-[var(--danger)]/30 text-[var(--danger)]'
              }`}
            >
              {message.text}
            </div>
          )}

          {tab === 'gemini' ? (
            <div className="space-y-4">
              <div className="rounded-xl bg-[var(--accent-soft)] border border-[var(--accent)]/20 p-4 text-xs text-[var(--text-primary)] space-y-1.5">
                <div className="font-semibold text-[var(--accent)] flex items-center gap-1.5">
                  <KeyRound size={14} /> Free Google AI Studio Key (\$0)
                </div>
                <p className="text-[var(--text-secondary)] leading-relaxed">
                  Visit{' '}
                  <a
                    href="https://aistudio.google.com/apikey"
                    target="_blank"
                    rel="noreferrer"
                    className="text-[var(--accent)] underline inline-flex items-center gap-0.5 font-medium"
                  >
                    aistudio.google.com/apikey <ExternalLink size={11} />
                  </a>
                  , click <strong>Create API key</strong>, and paste it below. Flash models are free with generous daily limits for studying.
                </p>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-medium text-[var(--text-secondary)] block">
                  Gemini API Key{' '}
                  {config?.hasGeminiKey && (
                    <span className="ml-2 text-[var(--success)] font-mono">Saved: {config.geminiApiKeyMasked}</span>
                  )}
                </label>
                <div className="flex gap-2">
                  <input
                    type="password"
                    value={geminiKey}
                    onChange={(e) => setGeminiKey(e.target.value)}
                    placeholder={config?.hasGeminiKey ? 'Paste new key to replace...' : 'AIza...'}
                    className="flex-1 text-sm px-3 py-2 rounded-xl bg-[var(--bg-page)] border border-[var(--border)] focus:outline-none focus:border-[var(--accent)] font-mono"
                  />
                  <button
                    type="button"
                    onClick={handleTestModels}
                    disabled={testingKey || (!geminiKey.trim() && !config?.hasGeminiKey)}
                    className="px-4 py-2 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-subtle)] text-xs font-medium hover:bg-[var(--bg-card)] disabled:opacity-50 flex items-center gap-1.5 cursor-pointer"
                  >
                    {testingKey && <Loader2 size={13} className="animate-spin" />}
                    Test &amp; Load Models
                  </button>
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-medium text-[var(--text-secondary)] block">
                  Preferred Free-Tier Model
                </label>
                {models.length > 0 ? (
                  <select
                    value={geminiModel}
                    onChange={(e) => setGeminiModel(e.target.value)}
                    className="w-full text-sm px-3 py-2 rounded-xl bg-[var(--bg-page)] border border-[var(--border)] focus:outline-none focus:border-[var(--accent)] font-mono"
                  >
                    {models.map((m) => (
                      <option key={m.id} value={m.id}>
                        {m.id} {m.isRecommended ? '★ (recommended free Flash)' : ''}
                      </option>
                    ))}
                  </select>
                ) : (
                  <input
                    type="text"
                    value={geminiModel}
                    onChange={(e) => setGeminiModel(e.target.value)}
                    className="w-full text-sm px-3 py-2 rounded-xl bg-[var(--bg-page)] border border-[var(--border)] focus:outline-none focus:border-[var(--accent)] font-mono"
                  />
                )}
                <p className="text-[11px] text-[var(--text-muted)]">
                  The backend automatically falls back across available free Flash models if the selected model changes.
                </p>
              </div>

              <div className="flex justify-end pt-2">
                <button
                  onClick={handleSaveGemini}
                  disabled={saving}
                  className="px-5 py-2.5 rounded-xl bg-[var(--accent)] text-[var(--accent-text)] text-sm font-medium hover:bg-[var(--accent-hover)] disabled:opacity-50 flex items-center gap-2 cursor-pointer"
                >
                  {saving && <Loader2 size={14} className="animate-spin" />}
                  Save Gemini Settings
                </button>
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="rounded-xl bg-[var(--bg-subtle)] border border-[var(--border)] p-4 text-xs space-y-2">
                <div className="font-semibold text-[var(--text-primary)]">
                  5-Step Free Setup (Personal @gmail.com account)
                </div>
                <ol className="list-decimal pl-5 space-y-1 text-[var(--text-secondary)] leading-relaxed">
                  <li>
                    Go to{' '}
                    <a href="https://console.cloud.google.com/" target="_blank" rel="noreferrer" className="text-[var(--accent)] underline">
                      console.cloud.google.com
                    </a>{' '}
                    and create a free project (no billing needed).
                  </li>
                  <li>
                    Under <strong>APIs &amp; Services → Library</strong>, enable <strong>Gemini Notebook API</strong> (<code>notebook.googleapis.com</code>) and <strong>Google Drive API</strong>.
                  </li>
                  <li>
                    Under <strong>OAuth consent screen</strong>, choose <strong>External</strong> and add your personal <code>@gmail.com</code> under <strong>Test users</strong>.
                  </li>
                  <li>
                    Under <strong>Credentials → Create Credentials → OAuth client ID</strong>, pick <strong>Web application</strong> and add this Authorized redirect URI:
                    <div className="mt-1.5 flex items-center gap-2">
                      <code className="flex-1 px-2.5 py-1.5 rounded-lg bg-[var(--bg-card)] border border-[var(--border)] font-mono text-[11px] select-all">
                        {redirectUri}
                      </code>
                      <button
                        type="button"
                        onClick={copyRedirect}
                        className="px-2.5 py-1.5 rounded-lg border border-[var(--border)] bg-[var(--bg-card)] hover:bg-[var(--bg-page)] flex items-center gap-1 cursor-pointer"
                      >
                        {copied ? <CheckCircle2 size={12} className="text-[var(--success)]" /> : <Copy size={12} />}
                        {copied ? 'Copied' : 'Copy'}
                      </button>
                    </div>
                  </li>
                  <li>Paste your Client ID &amp; Secret below, save, then click <strong>Sign in with Google</strong>.</li>
                </ol>
              </div>

              <div className="grid grid-cols-1 gap-3">
                <label className="space-y-1 text-xs">
                  <span className="font-medium text-[var(--text-secondary)]">OAuth Client ID</span>
                  <input
                    type="text"
                    value={clientId}
                    onChange={(e) => setClientId(e.target.value)}
                    placeholder="123456789-abc.apps.googleusercontent.com"
                    className="w-full text-sm px-3 py-2 rounded-xl bg-[var(--bg-page)] border border-[var(--border)] focus:outline-none focus:border-[var(--accent)] font-mono"
                  />
                </label>

                <label className="space-y-1 text-xs">
                  <span className="font-medium text-[var(--text-secondary)]">
                    OAuth Client Secret{' '}
                    {config?.hasGoogleClientSecret && (
                      <span className="ml-2 text-[var(--success)] font-mono">Saved: {config.googleClientSecretMasked}</span>
                    )}
                  </span>
                  <input
                    type="password"
                    value={clientSecret}
                    onChange={(e) => setClientSecret(e.target.value)}
                    placeholder={config?.hasGoogleClientSecret ? 'Paste new secret to replace...' : 'GOCSPX-...'}
                    className="w-full text-sm px-3 py-2 rounded-xl bg-[var(--bg-page)] border border-[var(--border)] focus:outline-none focus:border-[var(--accent)] font-mono"
                  />
                </label>

                <label className="space-y-1 text-xs">
                  <span className="font-medium text-[var(--text-secondary)]">Google Cloud Project ID (optional, recommended)</span>
                  <input
                    type="text"
                    value={cloudProject}
                    onChange={(e) => setCloudProject(e.target.value)}
                    placeholder="my-free-study-project"
                    className="w-full text-sm px-3 py-2 rounded-xl bg-[var(--bg-page)] border border-[var(--border)] focus:outline-none focus:border-[var(--accent)] font-mono"
                  />
                </label>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                <button
                  onClick={handleSaveGoogle}
                  disabled={saving}
                  className="px-4 py-2.5 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-subtle)] text-sm font-medium hover:bg-[var(--bg-card)] cursor-pointer"
                >
                  Save OAuth Credentials
                </button>

                {auth?.configured || config?.hasGoogleOAuth ? (
                  <a
                    href="http://localhost:3001/api/auth/google"
                    className="px-5 py-2.5 rounded-xl bg-[var(--accent)] text-[var(--accent-text)] text-sm font-medium hover:bg-[var(--accent-hover)] inline-flex items-center gap-2"
                  >
                    <LogIn size={15} />
                    {auth?.connected ? 'Reconnect Google Account' : 'Sign in with Google'}
                  </a>
                ) : (
                  <span className="text-[11px] text-[var(--text-muted)]">Save Client ID &amp; Secret first to enable Sign In</span>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
