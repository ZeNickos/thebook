import { getValidAccessToken } from './googleAuth.mjs';
import { getRawConfig } from './store.mjs';
import { extractTextFromBuffer, countWords } from './extractor.mjs';

const NOTEBOOK_API_BASE = 'https://notebook.googleapis.com/v1';
const DRIVE_API_BASE = 'https://www.googleapis.com/drive/v3';

function buildHeaders(token, includeProject = true) {
  const headers = {
    Authorization: `Bearer ${token}`,
  };
  if (includeProject) {
    const project = getRawConfig().googleCloudProject;
    if (project) {
      headers['x-goog-user-project'] = project;
    }
  }
  return headers;
}

function translateNotebookApiError(status, payloadText) {
  const lower = (payloadText || '').toLowerCase();
  if (lower.includes('workspace_account_not_supported')) {
    return 'Google Workspace (university/enterprise) accounts are not supported on the free Gemini Notebook API preview. Sign in with a personal @gmail.com account, or upload your course PDFs directly.';
  }
  if (status === 404) {
    return 'NotebookLM account not initialized yet for the API. Open notebooklm.google.com (or notebook.google.com) once with this personal Google account, then try syncing again.';
  }
  if (status === 403) {
    return 'Permission denied by Google Notebook API. Make sure "Gemini Notebook API" (notebook.googleapis.com) is enabled in your free Google Cloud project and your account is listed as a Test User on the OAuth consent screen.';
  }
  if (status === 401) {
    return 'Your Google sign-in session expired. Please reconnect your Google account.';
  }
  return `NotebookLM API returned ${status}: ${payloadText?.slice(0, 260) || 'Unknown error'}`;
}

export async function listRemoteNotebooks() {
  const token = await getValidAccessToken();
  if (!token) {
    return { notebooks: [], error: null, connected: false };
  }

  try {
    const url = `${NOTEBOOK_API_BASE}/notebooks?pageSize=50`;
    const res = await fetch(url, { headers: buildHeaders(token, true) });
    if (!res.ok) {
      const txt = await res.text();
      return {
        notebooks: [],
        error: translateNotebookApiError(res.status, txt),
        connected: true,
      };
    }

    const data = await res.json();
    const rawList = data.notebooks || [];
    const notebooks = rawList.map((nb) => {
      const resourceName = nb.name || '';
      const rawId = resourceName.split('/').pop() || nb.id || resourceName;
      return {
        id: `nlm-${rawId}`,
        remoteId: rawId,
        resourceName: resourceName || `notebooks/${rawId}`,
        title: nb.displayName || nb.title || 'Untitled Notebook',
        description: nb.description || '',
        sourceCount: nb.sourceCount ?? nb.metadata?.sourceCount ?? 0,
        updateTime: nb.updateTime || nb.createTime || new Date().toISOString(),
        origin: 'notebooklm',
      };
    });

    return { notebooks, error: null, connected: true };
  } catch (err) {
    return {
      notebooks: [],
      error: `Could not reach NotebookLM API: ${err?.message || 'Network error'}`,
      connected: true,
    };
  }
}

export async function listRemoteNotebookSources(remoteResourceName) {
  const token = await getValidAccessToken();
  if (!token) {
    return { sources: [], error: null };
  }

  try {
    const url = `${NOTEBOOK_API_BASE}/${remoteResourceName}/sources?pageSize=100`;
    const res = await fetch(url, { headers: buildHeaders(token, true) });
    if (!res.ok) {
      const txt = await res.text();
      return { sources: [], error: translateNotebookApiError(res.status, txt) };
    }

    const data = await res.json();
    const rawSources = data.sources || [];

    // Fetch individual source details for inline text sources (cap parallel calls politely)
    const enriched = await Promise.all(
      rawSources.slice(0, 40).map(async (src) => {
        const srcName = src.name || '';
        const srcId = srcName.split('/').pop() || Math.random().toString(36).slice(2);
        let text = src.textContent?.content || '';
        let mimeType = src.mimeType || '';
        let urlRef = src.webContent?.url || src.youtubeContent?.url || '';
        let displayName = src.displayName || src.title || 'NotebookLM Source';

        // Attempt GET detail to see if inline text is exposed by the API
        if (!text && srcName) {
          try {
            const detailRes = await fetch(`${NOTEBOOK_API_BASE}/${srcName}`, {
              headers: buildHeaders(token, true),
            });
            if (detailRes.ok) {
              const detail = await detailRes.json();
              text = detail.textContent?.content || '';
              mimeType = detail.mimeType || mimeType;
              urlRef = detail.webContent?.url || detail.youtubeContent?.url || urlRef;
              displayName = detail.displayName || detail.title || displayName;
            }
          } catch {
            // metadata-only fallback
          }
        }

        const hasFullText = Boolean(text && text.trim().length > 0);
        return {
          id: `nlmsrc-${srcId}`,
          title: displayName,
          origin: 'notebooklm',
          kind: hasFullText ? 'text' : urlRef ? 'url' : 'pdf',
          mimeType: mimeType || (urlRef ? 'text/uri-list' : 'application/octet-stream'),
          url: urlRef || undefined,
          text: hasFullText ? text : '',
          wordCount: hasFullText ? countWords(text) : 0,
          hasFullText,
          state: src.state || 'ACTIVE',
          addedAt: src.createTime || src.updateTime || new Date().toISOString(),
          note: hasFullText
            ? 'Full text pulled from NotebookLM.'
            : 'Synced metadata only (free Gemini Notebook preview API does not export raw PDF/web bodies). Attach the same file from Google Drive or your computer for full chapter depth.',
        };
      })
    );

    return { sources: enriched, error: null };
  } catch (err) {
    return { sources: [], error: `Could not load NotebookLM sources: ${err?.message || 'Network error'}` };
  }
}

export async function listDriveFiles(search = '') {
  const token = await getValidAccessToken();
  if (!token) {
    throw new Error('Sign in with Google first to browse your Google Drive files.');
  }

  const mimeFilter = [
    "mimeType = 'application/pdf'",
    "mimeType = 'application/vnd.google-apps.document'",
    "mimeType = 'text/plain'",
    "mimeType = 'text/markdown'",
    "mimeType = 'text/csv'",
  ].join(' or ');

  let q = `trashed = false and (${mimeFilter})`;
  if (search && search.trim()) {
    const safe = search.trim().replace(/'/g, "\\'");
    q += ` and name contains '${safe}'`;
  }

  const params = new URLSearchParams({
    q,
    pageSize: '30',
    orderBy: 'modifiedTime desc',
    fields: 'files(id,name,mimeType,size,modifiedTime,webViewLink)',
  });

  const res = await fetch(`${DRIVE_API_BASE}/files?${params.toString()}`, {
    headers: buildHeaders(token, false),
  });

  if (!res.ok) {
    const txt = await res.text();
    if (res.status === 403) {
      throw new Error('Google Drive API is not enabled in your Google Cloud project yet. Enable "Google Drive API" (free) and try again.');
    }
    throw new Error(`Google Drive API error (${res.status}): ${txt.slice(0, 220)}`);
  }

  const data = await res.json();
  return (data.files || []).map((f) => ({
    id: f.id,
    name: f.name,
    mimeType: f.mimeType,
    size: Number(f.size || 0),
    modifiedTime: f.modifiedTime,
    webViewLink: f.webViewLink,
  }));
}

export async function fetchDriveFileSource(file) {
  const token = await getValidAccessToken();
  if (!token) {
    throw new Error('Sign in with Google first to import from Google Drive.');
  }

  const isGoogleDoc = file.mimeType === 'application/vnd.google-apps.document';
  const endpoint = isGoogleDoc
    ? `${DRIVE_API_BASE}/files/${encodeURIComponent(file.id)}/export?mimeType=text/plain`
    : `${DRIVE_API_BASE}/files/${encodeURIComponent(file.id)}?alt=media`;

  const res = await fetch(endpoint, { headers: buildHeaders(token, false) });
  if (!res.ok) {
    const txt = await res.text();
    throw new Error(`Could not download "${file.name}" from Drive (${res.status}): ${txt.slice(0, 180)}`);
  }

  const arrayBuffer = await res.arrayBuffer();
  const buffer = Buffer.from(arrayBuffer);
  const effectiveName = isGoogleDoc ? `${file.name}.txt` : file.name;
  const effectiveMime = isGoogleDoc ? 'text/plain' : file.mimeType;

  const extracted = await extractTextFromBuffer(buffer, effectiveName, effectiveMime);
  return {
    id: `drive-${file.id}-${Date.now().toString(36)}`,
    title: file.name,
    origin: 'drive',
    kind: file.mimeType === 'application/pdf' ? 'pdf' : 'text',
    mimeType: file.mimeType,
    url: file.webViewLink || undefined,
    text: extracted.text,
    wordCount: extracted.wordCount,
    pageCount: extracted.pageCount,
    hasFullText: extracted.wordCount > 0,
    warning: extracted.warning,
    addedAt: new Date().toISOString(),
  };
}
