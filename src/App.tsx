import React, { useCallback, useEffect, useState } from 'react';
import { api } from './lib/api';
import type {
  AppConfig,
  AuthStatus,
  BookDeepLink,
  BookProgress,
  CourseSource,
  LearningBook,
  NotebookSummary,
} from './types/book';
import { Sidebar } from './components/Sidebar';
import { SetupModal } from './components/SetupModal';
import { NotebookWorkspace } from './components/NotebookWorkspace';
import { BookReader } from './components/BookReader';
import { Loader2, BookOpen, Menu } from 'lucide-react';

const EMPTY_PROGRESS: BookProgress = {
  completedReadingIds: [],
  completedChapterIds: [],
  completedDrillIds: [],
  quizBestScore: 0,
  quizTotal: 0,
  quizAttempts: 0,
  flashcards: {},
  updatedAt: '',
};

export const App: React.FC = () => {
  const [darkMode, setDarkMode] = useState<boolean>(() => localStorage.getItem('thebook-theme') === 'dark');
  const [config, setConfig] = useState<AppConfig | null>(null);
  const [auth, setAuth] = useState<AuthStatus | null>(null);

  const [notebooks, setNotebooks] = useState<NotebookSummary[]>([]);
  const [loadingNotebooks, setLoadingNotebooks] = useState(true);
  const [remoteError, setRemoteError] = useState<string | null>(null);

  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [sources, setSources] = useState<CourseSource[]>([]);
  const [totalWords, setTotalWords] = useState(0);
  const [sourcesError, setSourcesError] = useState<string | null>(null);

  const [book, setBook] = useState<LearningBook | null>(null);
  const [progress, setProgress] = useState<BookProgress>(EMPTY_PROGRESS);
  const [viewMode, setViewMode] = useState<'book' | 'workspace'>('book');
  const [loadingDetail, setLoadingDetail] = useState(false);

  const [setupOpen, setSetupOpen] = useState(false);
  const [setupTab, setSetupTab] = useState<'gemini' | 'google'>('gemini');
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const [initialDeepLink] = useState<BookDeepLink | null>(() => {
    const params = new URLSearchParams(window.location.search);
    const bookId = params.get('book');
    if (!bookId) return null;
    const rawTab = params.get('tab');
    const validTabs = ['overview', 'chapters', 'labs', 'practice', 'flashcards', 'tutor'] as const;
    const tab = validTabs.includes(rawTab as (typeof validTabs)[number])
      ? (rawTab as BookDeepLink['tab'])
      : undefined;
    return {
      bookId,
      tab,
      chapterId: params.get('chapter') || undefined,
      anchor: params.get('anchor') || undefined,
    };
  });

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', darkMode ? 'dark' : 'light');
    localStorage.setItem('thebook-theme', darkMode ? 'dark' : 'light');
  }, [darkMode]);

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 4500);
  };

  const refreshBootstrap = useCallback(async () => {
    setLoadingNotebooks(true);
    try {
      const [cfg, authRes, nbRes] = await Promise.all([
        api.getConfig(),
        api.getAuthStatus(),
        api.listNotebooks(),
      ]);
      setConfig(cfg);
      setAuth(authRes);
      setNotebooks(nbRes.notebooks);
      setRemoteError(nbRes.remoteError);

      setSelectedId((prev) => {
        if (prev && nbRes.notebooks.some((n) => n.id === prev)) return prev;
        if (initialDeepLink?.bookId && nbRes.notebooks.some((n) => n.id === initialDeepLink.bookId)) {
          return initialDeepLink.bookId;
        }
        return nbRes.notebooks[0]?.id || null;
      });
    } catch (err: any) {
      showToast(`Backend error: ${err.message}`);
    } finally {
      setLoadingNotebooks(false);
    }
  }, []);

  useEffect(() => {
    refreshBootstrap();
    // Handle OAuth callback query params
    const params = new URLSearchParams(window.location.search);
    if (params.get('authSuccess')) {
      showToast('Connected to your Google NotebookLM & Drive account!');
      window.history.replaceState({}, '', window.location.pathname);
    } else if (params.get('authError')) {
      showToast(`Google Sign-In error: ${params.get('authError')}`);
      window.history.replaceState({}, '', window.location.pathname);
    }
  }, [refreshBootstrap]);

  const selectedNotebook = notebooks.find((n) => n.id === selectedId) || null;

  const loadNotebookDetail = useCallback(async (nb: NotebookSummary) => {
    setLoadingDetail(true);
    try {
      const [srcRes, bookRes, progRes] = await Promise.all([
        api.getSources(nb.id, nb.resourceName),
        api.getBook(nb.id),
        api.getProgress(nb.id),
      ]);
      setSources(srcRes.sources);
      setTotalWords(srcRes.totalWords);
      setSourcesError(srcRes.remoteError);
      setBook(bookRes.book);
      setProgress(progRes);
      setViewMode(bookRes.book ? 'book' : 'workspace');
    } catch (err: any) {
      showToast(err.message);
    } finally {
      setLoadingDetail(false);
    }
  }, []);

  useEffect(() => {
    if (selectedNotebook) {
      loadNotebookDetail(selectedNotebook);
    }
  }, [selectedNotebook?.id]);

  const handleOpenSetup = (tab: 'gemini' | 'google' = 'gemini') => {
    setSetupTab(tab);
    setSetupOpen(true);
  };

  const handleDeleteLocal = async (id: string) => {
    await api.deleteNotebook(id);
    await refreshBootstrap();
  };

  const handleUpdateProgress = async (patch: Partial<BookProgress>) => {
    if (!selectedNotebook) return;
    const optimistic = { ...progress, ...patch };
    setProgress(optimistic);
    const saved = await api.saveProgress(selectedNotebook.id, optimistic);
    setProgress(saved);
  };

  const handleSourcesChanged = async () => {
    if (!selectedNotebook) return;
    const srcRes = await api.getSources(selectedNotebook.id, selectedNotebook.resourceName);
    setSources(srcRes.sources);
    setTotalWords(srcRes.totalWords);
    setSourcesError(srcRes.remoteError);
    await refreshBootstrap();
  };

  const handleBookGenerated = async () => {
    if (!selectedNotebook) return;
    await refreshBootstrap();
    const bookRes = await api.getBook(selectedNotebook.id);
    setBook(bookRes.book);
    setViewMode('book');
    showToast('Your Learning Book is ready!');
  };

  return (
    <div className="h-screen w-screen flex overflow-hidden bg-[var(--bg-page)] text-[var(--text-primary)]">
      <Sidebar
        notebooks={notebooks}
        selectedId={selectedId}
        onSelect={(nb) => setSelectedId(nb.id)}
        onDeleteLocal={handleDeleteLocal}
        onRefresh={refreshBootstrap}
        loading={loadingNotebooks}
        darkMode={darkMode}
        onToggleDark={() => setDarkMode((d) => !d)}
        mobileOpen={mobileSidebarOpen}
        onCloseMobile={() => setMobileSidebarOpen(false)}
      />

      <div className="flex-1 h-full overflow-hidden flex flex-col">
        <div className="lg:hidden shrink-0 px-4 py-2.5 border-b border-[var(--border)] bg-[var(--bg-card)] flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => setMobileSidebarOpen(true)}
            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-[var(--border)] bg-[var(--bg-subtle)] text-xs font-medium text-[var(--text-primary)] cursor-pointer"
          >
            <Menu size={16} />
            Vakken
          </button>
          <span className="text-xs font-semibold text-[var(--text-secondary)] truncate">
            {selectedNotebook?.title || 'The Book'}
          </span>
        </div>
        {toast && (
          <div className="fixed bottom-5 right-5 z-50 px-4 py-3 rounded-xl bg-[var(--text-primary)] text-[var(--bg-card)] text-xs font-medium shadow-lg max-w-sm">
            {toast}
          </div>
        )}

        {loadingDetail ? (
          <div className="flex-1 flex flex-col items-center justify-center text-[var(--text-muted)] gap-3">
            <Loader2 size={24} className="animate-spin text-[var(--accent)]" />
            <span className="text-sm">Opening course notebook…</span>
          </div>
        ) : !selectedNotebook ? (
          <div className="flex-1 flex flex-col items-center justify-center text-center px-6 space-y-3">
            <BookOpen size={36} className="text-[var(--accent)] opacity-70" />
            <h2 className="text-2xl font-semibold">Select a course notebook</h2>
            <p className="text-sm text-[var(--text-secondary)] max-w-md">
              Connect your personal Google NotebookLM account or create a local course to generate your first interactive Learning Book.
            </p>
          </div>
        ) : viewMode === 'book' && book ? (
          <BookReader
            key={book.notebookId}
            book={book}
            progress={progress}
            hasGeminiKey={Boolean(config?.hasGeminiKey)}
            initialDeepLink={
              initialDeepLink && initialDeepLink.bookId === book.notebookId
                ? initialDeepLink
                : undefined
            }
            onUpdateProgress={handleUpdateProgress}
            onBookUpdated={(next) => setBook(next)}
            onManageSources={() => setViewMode('workspace')}
            onOpenSetup={handleOpenSetup}
          />
        ) : (
          <div className="flex-1 overflow-y-auto">
            <NotebookWorkspace
              notebook={selectedNotebook}
              sources={sources}
              totalWords={totalWords}
              remoteError={sourcesError || remoteError}
              googleConnected={Boolean(auth?.connected)}
              hasGeminiKey={Boolean(config?.hasGeminiKey)}
              hasExistingBook={Boolean(book)}
              onBackToBook={book ? () => setViewMode('book') : undefined}
              onSourcesChanged={handleSourcesChanged}
              onBookGenerated={handleBookGenerated}
              onOpenSetup={handleOpenSetup}
            />
          </div>
        )}
      </div>

      <SetupModal
        open={setupOpen}
        initialTab={setupTab}
        onClose={() => setSetupOpen(false)}
        config={config}
        auth={auth}
        onUpdated={refreshBootstrap}
      />
    </div>
  );
};
