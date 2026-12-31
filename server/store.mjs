import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DATA_DIR = path.resolve(__dirname, '..', '.data');

function ensureDir() {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
}

function filePath(name) {
  ensureDir();
  return path.join(DATA_DIR, name);
}

function readJson(name, fallback) {
  const fp = filePath(name);
  if (!fs.existsSync(fp)) return fallback;
  try {
    const raw = fs.readFileSync(fp, 'utf8');
    return JSON.parse(raw);
  } catch {
    return fallback;
  }
}

function writeJson(name, data) {
  const fp = filePath(name);
  const tmp = `${fp}.tmp`;
  const payload = JSON.stringify(data, null, 2);
  fs.writeFileSync(tmp, payload, 'utf8');
  try {
    fs.renameSync(tmp, fp);
  } catch {
    fs.writeFileSync(fp, payload, 'utf8');
    try {
      fs.unlinkSync(tmp);
    } catch {
      // ignore
    }
  }
}

// --- Runtime config (merged with .env) ---
export function getRawConfig() {
  const saved = readJson('config.json', {});
  return {
    geminiApiKey: (saved.geminiApiKey || process.env.GEMINI_API_KEY || '').trim(),
    geminiModel: (saved.geminiModel || process.env.GEMINI_MODEL || 'gemini-2.5-flash').trim(),
    googleClientId: (saved.googleClientId || process.env.GOOGLE_CLIENT_ID || '').trim(),
    googleClientSecret: (saved.googleClientSecret || process.env.GOOGLE_CLIENT_SECRET || '').trim(),
    googleCloudProject: (saved.googleCloudProject || process.env.GOOGLE_CLOUD_PROJECT || '').trim(),
  };
}

export function getPublicConfig() {
  const cfg = getRawConfig();
  const mask = (val) => {
    if (!val) return '';
    if (val.length <= 8) return '••••••••';
    return `${val.slice(0, 4)}••••${val.slice(-4)}`;
  };
  return {
    hasGeminiKey: Boolean(cfg.geminiApiKey),
    geminiApiKeyMasked: mask(cfg.geminiApiKey),
    geminiModel: cfg.geminiModel,
    hasGoogleOAuth: Boolean(cfg.googleClientId && cfg.googleClientSecret),
    googleClientId: cfg.googleClientId,
    hasGoogleClientSecret: Boolean(cfg.googleClientSecret),
    googleClientSecretMasked: mask(cfg.googleClientSecret),
    googleCloudProject: cfg.googleCloudProject,
    redirectUri: `http://localhost:${process.env.PORT || 3001}/api/auth/callback`,
  };
}

export function updateConfig(patch) {
  const saved = readJson('config.json', {});
  const next = { ...saved };

  for (const key of ['geminiApiKey', 'geminiModel', 'googleClientId', 'googleClientSecret', 'googleCloudProject']) {
    if (typeof patch[key] === 'string') {
      const trimmed = patch[key].trim();
      // Only overwrite secrets if the user passed a non-empty value or explicitly cleared via clear flags
      if (trimmed.length > 0 || key === 'googleCloudProject' || key === 'geminiModel' || key === 'googleClientId') {
        next[key] = trimmed;
      }
    }
  }
  if (patch.clearGeminiKey) next.geminiApiKey = '';
  if (patch.clearGoogleSecret) next.googleClientSecret = '';

  writeJson('config.json', next);
  return getPublicConfig();
}

// --- Google OAuth session ---
export function getSession() {
  return readJson('session.json', null);
}

export function saveSession(session) {
  writeJson('session.json', session);
}

export function clearSession() {
  const fp = filePath('session.json');
  if (fs.existsSync(fp)) {
    fs.unlinkSync(fp);
  }
}

// --- Local notebooks ---
export function getLocalNotebooks() {
  return readJson('notebooks.json', []);
}

export function saveLocalNotebooks(notebooks) {
  writeJson('notebooks.json', notebooks);
}

// --- Attached / uploaded / Drive-synced sources keyed by notebookId ---
export function getAllSources() {
  return readJson('sources.json', {});
}

export function getLocalSourcesForNotebook(notebookId) {
  const all = getAllSources();
  return all[notebookId] || [];
}

export function addLocalSource(notebookId, source) {
  const all = getAllSources();
  const list = all[notebookId] || [];
  list.unshift(source);
  all[notebookId] = list;
  writeJson('sources.json', all);
  return source;
}

export function removeLocalSource(notebookId, sourceId) {
  const all = getAllSources();
  const list = all[notebookId] || [];
  const next = list.filter((s) => s.id !== sourceId);
  all[notebookId] = next;
  writeJson('sources.json', all);
  return next.length !== list.length;
}

// --- Generated Learning Books keyed by notebookId ---
export function getAllBooks() {
  return readJson('books.json', {});
}

export function getBook(notebookId) {
  const all = getAllBooks();
  return all[notebookId] || null;
}

export function saveBook(notebookId, book) {
  const all = getAllBooks();
  all[notebookId] = book;
  writeJson('books.json', all);
  return book;
}

// --- Progress keyed by notebookId ---
export function getDefaultProgress() {
  return {
    completedReadingIds: [],
    completedChapterIds: [],
    completedDrillIds: [],
    quizBestScore: 0,
    quizTotal: 0,
    quizAttempts: 0,
    flashcards: {},
    updatedAt: new Date().toISOString(),
  };
}

export function getProgress(notebookId) {
  const all = readJson('progress.json', {});
  return { ...getDefaultProgress(), ...(all[notebookId] || {}) };
}

export function saveProgress(notebookId, progress) {
  const all = readJson('progress.json', {});
  const merged = {
    ...getDefaultProgress(),
    ...(all[notebookId] || {}),
    ...progress,
    updatedAt: new Date().toISOString(),
  };
  all[notebookId] = merged;
  writeJson('progress.json', all);
  return merged;
}
