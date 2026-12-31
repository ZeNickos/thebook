import type {
  AppConfig,
  AuthStatus,
  BookProgress,
  CourseSource,
  DriveFile,
  GeminiModelInfo,
  LearningBook,
  NotebookSummary,
  TutorMessage,
} from '../types/book';

let staticMode = import.meta.env.VITE_STATIC_MODE === 'true';

const STATIC_CONFIG: AppConfig = {
  hasGeminiKey: false,
  geminiApiKeyMasked: '',
  geminiModel: 'gemini-2.5-flash',
  hasGoogleOAuth: false,
  googleClientId: '',
  hasGoogleClientSecret: false,
  googleClientSecretMasked: '',
  googleCloudProject: '',
  redirectUri: '',
};

const STATIC_AUTH: AuthStatus = {
  configured: false,
  connected: false,
  user: null,
  redirectUri: '',
};

function staticDataUrl(rel: string): string {
  const base = (import.meta.env.BASE_URL || '/').replace(/\/?$/, '/');
  return `${base}data/${rel}`;
}

function emptyProgress(): BookProgress {
  return {
    completedReadingIds: [],
    completedChapterIds: [],
    completedDrillIds: [],
    quizBestScore: 0,
    quizTotal: 0,
    quizAttempts: 0,
    flashcards: {},
    updatedAt: '',
  };
}

function readLocalProgress(notebookId: string): BookProgress {
  try {
    const raw = window.localStorage.getItem(`thebook-progress:${notebookId}`);
    if (!raw) return emptyProgress();
    const parsed = JSON.parse(raw);
    return {
      ...emptyProgress(),
      ...parsed,
      flashcards: parsed?.flashcards || {},
    };
  } catch {
    return emptyProgress();
  }
}

function writeLocalProgress(notebookId: string, patch: Partial<BookProgress>): BookProgress {
  const current = readLocalProgress(notebookId);
  const next: BookProgress = {
    ...current,
    ...patch,
    flashcards: patch.flashcards ? { ...patch.flashcards } : current.flashcards,
    updatedAt: new Date().toISOString(),
  };
  try {
    window.localStorage.setItem(`thebook-progress:${notebookId}`, JSON.stringify(next));
  } catch {
    // ignore storage quota / private mode errors
  }
  return next;
}

const HIDDEN_KEY = 'thebook-hidden-notebooks';

function getHiddenNotebookIds(): Set<string> {
  try {
    const raw = window.localStorage.getItem(HIDDEN_KEY);
    if (!raw) return new Set();
    const arr = JSON.parse(raw);
    return new Set(Array.isArray(arr) ? arr : []);
  } catch {
    return new Set();
  }
}

function hideNotebookId(id: string): void {
  try {
    const hidden = getHiddenNotebookIds();
    hidden.add(id);
    window.localStorage.setItem(HIDDEN_KEY, JSON.stringify([...hidden]));
  } catch {
    // ignore
  }
}

async function fetchStaticJson<T>(rel: string): Promise<T> {
  const res = await fetch(staticDataUrl(rel), { cache: 'no-cache' });
  if (!res.ok) {
    throw new Error(`Could not load static data: ${rel} (${res.status})`);
  }
  return (await res.json()) as T;
}

async function request<T>(url: string, options?: RequestInit): Promise<T> {
  const res = await fetch(url, {
    ...options,
    headers: {
      ...(options?.body instanceof FormData ? {} : { 'Content-Type': 'application/json' }),
      ...(options?.headers || {}),
    },
  });
  const contentType = res.headers.get('content-type') || '';
  if (!contentType.includes('application/json')) {
    const err = new Error(`Non-JSON response (${res.status})`) as Error & { isMissingApi?: boolean };
    err.isMissingApi = true;
    throw err;
  }
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    const err = new Error(data?.error || `Request failed (${res.status})`) as Error & {
      isMissingApi?: boolean;
    };
    if (res.status === 404 || res.status === 405) err.isMissingApi = true;
    throw err;
  }
  return data as T;
}

async function tryApiOrStatic<T>(apiFn: () => Promise<T>, staticFn: () => Promise<T>): Promise<T> {
  if (staticMode) return staticFn();
  try {
    return await apiFn();
  } catch (err: any) {
    const isNetworkOrMissing =
      err?.isMissingApi ||
      err instanceof TypeError ||
      /failed to fetch|networkerror/i.test(String(err?.message || ''));
    if (isNetworkOrMissing) {
      staticMode = true;
      return staticFn();
    }
    throw err;
  }
}

export const api = {
  getConfig: () =>
    tryApiOrStatic(
      () => request<AppConfig>('/api/config'),
      async () => STATIC_CONFIG
    ),
  saveConfig: (patch: Partial<{
    geminiApiKey: string;
    geminiModel: string;
    googleClientId: string;
    googleClientSecret: string;
    googleCloudProject: string;
    clearGeminiKey: boolean;
    clearGoogleSecret: boolean;
  }>) => request<AppConfig>('/api/config', { method: 'POST', body: JSON.stringify(patch) }),

  testGeminiKey: (apiKey?: string) =>
    request<{ ok: boolean; models: GeminiModelInfo[] }>('/api/gemini/test', {
      method: 'POST',
      body: JSON.stringify({ apiKey }),
    }),
  listGeminiModels: () => request<{ models: GeminiModelInfo[] }>('/api/gemini/models'),

  getAuthStatus: () =>
    tryApiOrStatic(
      () => request<AuthStatus>('/api/auth/status'),
      async () => STATIC_AUTH
    ),
  logoutGoogle: () => request<{ ok: boolean }>('/api/auth/logout', { method: 'POST' }),

  listNotebooks: () =>
    tryApiOrStatic(
      () =>
        request<{ notebooks: NotebookSummary[]; remoteError: string | null; remoteConnected: boolean }>(
          '/api/notebooks'
        ),
      async () => {
        const all = await fetchStaticJson<NotebookSummary[]>('notebooks.json');
        const hidden = getHiddenNotebookIds();
        return {
          notebooks: all.filter((n) => !hidden.has(n.id)),
          remoteError: null,
          remoteConnected: false,
        };
      }
    ),
  createNotebook: (title: string, description = '') =>
    request<NotebookSummary>('/api/notebooks', {
      method: 'POST',
      body: JSON.stringify({ title, description }),
    }),
  deleteNotebook: (id: string) =>
    tryApiOrStatic(
      () => request<{ ok: boolean }>(`/api/notebooks/${encodeURIComponent(id)}`, { method: 'DELETE' }),
      async () => {
        hideNotebookId(id);
        return { ok: true };
      }
    ),

  getSources: (notebookId: string, resourceName?: string) => {
    const qs = resourceName ? `?resourceName=${encodeURIComponent(resourceName)}` : '';
    return tryApiOrStatic(
      () =>
        request<{ sources: CourseSource[]; totalWords: number; remoteError: string | null }>(
          `/api/notebooks/${encodeURIComponent(notebookId)}/sources${qs}`
        ),
      async () => {
        const map = await fetchStaticJson<Record<string, CourseSource[]>>('sources.json');
        const sources = map[notebookId] || [];
        const totalWords = sources.reduce((sum, s) => sum + (s.wordCount || 0), 0);
        return { sources, totalWords, remoteError: null };
      }
    );
  },
  uploadFiles: (notebookId: string, files: File[]) => {
    const form = new FormData();
    files.forEach((f) => form.append('files', f));
    return request<{ added: CourseSource[] }>(`/api/notebooks/${encodeURIComponent(notebookId)}/sources/upload`, {
      method: 'POST',
      body: form,
    });
  },
  addTextSource: (notebookId: string, title: string, text: string) =>
    request<{ source: CourseSource }>(`/api/notebooks/${encodeURIComponent(notebookId)}/sources/text`, {
      method: 'POST',
      body: JSON.stringify({ title, text }),
    }),
  deleteSource: (notebookId: string, sourceId: string) =>
    request<{ ok: boolean }>(`/api/notebooks/${encodeURIComponent(notebookId)}/sources/${encodeURIComponent(sourceId)}`, {
      method: 'DELETE',
    }),

  listDriveFiles: (query = '') =>
    request<{ files: DriveFile[] }>(`/api/drive/files${query ? `?q=${encodeURIComponent(query)}` : ''}`),
  importDriveFiles: (notebookId: string, files: DriveFile[]) =>
    request<{ added: CourseSource[] }>(`/api/notebooks/${encodeURIComponent(notebookId)}/sources/drive`, {
      method: 'POST',
      body: JSON.stringify({ files }),
    }),

  getBook: (notebookId: string) =>
    tryApiOrStatic(
      () => request<{ book: LearningBook | null }>(`/api/books/${encodeURIComponent(notebookId)}`),
      async () => {
        const book = await fetchStaticJson<LearningBook>(`books/${encodeURIComponent(notebookId)}.json`);
        return { book };
      }
    ),
  generateBook: (
    notebookId: string,
    payload: {
      language: 'auto' | 'nl' | 'en';
      studyFocus: 'crunch' | 'balanced' | 'deep';
      title: string;
      description?: string;
      resourceName?: string;
    }
  ) =>
    request<{ book: LearningBook }>(`/api/books/${encodeURIComponent(notebookId)}/generate`, {
      method: 'POST',
      body: JSON.stringify(payload),
    }),
  expandChapter: (notebookId: string, chapterId: string) =>
    request<{ book: LearningBook }>(`/api/books/${encodeURIComponent(notebookId)}/chapters/${encodeURIComponent(chapterId)}/expand`, {
      method: 'POST',
    }),
  askTutor: (notebookId: string, chapterId: string | undefined, history: TutorMessage[], question: string) =>
    request<{ answer: string; modelUsed: string }>(`/api/books/${encodeURIComponent(notebookId)}/tutor`, {
      method: 'POST',
      body: JSON.stringify({ chapterId, history, question }),
    }),

  getProgress: (notebookId: string) =>
    tryApiOrStatic(
      () => request<BookProgress>(`/api/progress/${encodeURIComponent(notebookId)}`),
      async () => readLocalProgress(notebookId)
    ),
  saveProgress: (notebookId: string, progress: Partial<BookProgress>) =>
    tryApiOrStatic(
      () =>
        request<BookProgress>(`/api/progress/${encodeURIComponent(notebookId)}`, {
          method: 'POST',
          body: JSON.stringify(progress),
        }),
      async () => writeLocalProgress(notebookId, progress)
    ),

  getChaptersFolder: () =>
    request<{
      chaptersDir: string;
      cleanDir: string;
      rawFiles: string[];
      cleaned: {
        filename: string;
        cleanFilename: string;
        rawWordCount: number;
        cleanedWordCount: number;
        savedPercent: number;
        pageCount: number | null;
        removedSections: string[];
        warning: string | null;
        cleanedAt: string;
      }[];
    }>('/api/chapters-folder'),

  cleanChaptersFolder: (opts: { filename?: string; stripReferences?: boolean; stripEndExercises?: boolean } = {}) =>
    request<{
      chaptersDir: string;
      cleanDir: string;
      rawFiles: string[];
      processed: any[];
      cleaned: {
        filename: string;
        cleanFilename: string;
        rawWordCount: number;
        cleanedWordCount: number;
        savedPercent: number;
        pageCount: number | null;
        removedSections: string[];
        warning: string | null;
        cleanedAt: string;
      }[];
    }>('/api/chapters-folder/clean', {
      method: 'POST',
      body: JSON.stringify(opts),
    }),

  previewChapterUpload: (notebookId: string, file: File, opts: { stripReferences: boolean; stripEndExercises: boolean }) => {
    const form = new FormData();
    form.append('file', file);
    form.append('stripReferences', String(opts.stripReferences));
    form.append('stripEndExercises', String(opts.stripEndExercises));
    return request<{
      entry: {
        filename: string;
        cleanFilename: string;
        rawWordCount: number;
        cleanedWordCount: number;
        savedPercent: number;
        pageCount: number | null;
        removedSections: string[];
        warning: string | null;
      };
      preview: string;
      cleanPath: string;
    }>(`/api/books/${encodeURIComponent(notebookId)}/chapters/preview-upload`, {
      method: 'POST',
      body: form,
    });
  },

  appendChapter: (
    notebookId: string,
    payload: { cleanFilename?: string; chapterTitle?: string; text?: string; language?: 'auto' | 'nl' | 'en' }
  ) =>
    request<{ book: LearningBook; addedChapter: { id: string; title: string }; modelUsed: string }>(
      `/api/books/${encodeURIComponent(notebookId)}/chapters/append`,
      {
        method: 'POST',
        body: JSON.stringify(payload),
      }
    ),
};
