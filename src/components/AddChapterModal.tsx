import React, { useEffect, useRef, useState } from 'react';
import { api } from '../lib/api';
import type { LearningBook } from '../types/book';
import {
  AlertCircle,
  CheckCircle2,
  Copy,
  FileText,
  FolderOpen,
  KeyRound,
  Loader2,
  Sparkles,
  Upload,
  X,
} from 'lucide-react';

interface CleanedItem {
  filename: string;
  cleanFilename: string;
  rawWordCount: number;
  cleanedWordCount: number;
  savedPercent: number;
  pageCount: number | null;
  removedSections: string[];
  warning: string | null;
}

interface AddChapterModalProps {
  open: boolean;
  notebookId: string;
  bookTitle: string;
  hasGeminiKey: boolean;
  onClose: () => void;
  onOpenSetup: (tab?: 'gemini' | 'google') => void;
  onChapterAdded: (nextBook: LearningBook, addedChapterId: string) => void;
}

export const AddChapterModal: React.FC<AddChapterModalProps> = ({
  open,
  notebookId,
  bookTitle,
  hasGeminiKey,
  onClose,
  onOpenSetup,
  onChapterAdded,
}) => {
  const fileRef = useRef<HTMLInputElement>(null);
  const [tab, setTab] = useState<'upload' | 'folder'>('upload');
  const [stripReferences, setStripReferences] = useState(true);
  const [stripEndExercises, setStripEndExercises] = useState(true);

  const [dragging, setDragging] = useState(false);
  const [cleaning, setCleaning] = useState(false);
  const [appending, setAppending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [copiedPrompt, setCopiedPrompt] = useState<string | null>(null);

  // Tab 1: Upload preview
  const [uploadedEntry, setUploadedEntry] = useState<CleanedItem | null>(null);
  const [uploadedPreview, setUploadedPreview] = useState<string>('');
  const [chapterTitle, setChapterTitle] = useState('');

  // Tab 2: chapters/ folder
  const [chaptersDir, setChaptersDir] = useState('');
  const [rawFiles, setRawFiles] = useState<string[]>([]);
  const [cleanedList, setCleanedList] = useState<CleanedItem[]>([]);
  const [folderLoading, setFolderLoading] = useState(false);

  const loadFolder = async () => {
    setFolderLoading(true);
    setError(null);
    try {
      const res = await api.getChaptersFolder();
      setChaptersDir(res.chaptersDir);
      setRawFiles(res.rawFiles);
      setCleanedList(res.cleaned);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setFolderLoading(false);
    }
  };

  useEffect(() => {
    if (open && tab === 'folder') {
      loadFolder();
    }
  }, [open, tab]);

  if (!open) return null;

  const handleFile = async (file: File | undefined) => {
    if (!file) return;
    setCleaning(true);
    setError(null);
    try {
      const res = await api.previewChapterUpload(notebookId, file, { stripReferences, stripEndExercises });
      setUploadedEntry(res.entry);
      setUploadedPreview(res.preview);
      setChapterTitle(file.name.replace(/\.[^.]+$/, '').replace(/[_-]+/g, ' '));
    } catch (err: any) {
      setError(err.message);
    } finally {
      setCleaning(false);
    }
  };

  const handleCleanAllFolder = async () => {
    setCleaning(true);
    setError(null);
    try {
      const res = await api.cleanChaptersFolder({ stripReferences, stripEndExercises });
      setChaptersDir(res.chaptersDir);
      setRawFiles(res.rawFiles);
      setCleanedList(res.cleaned);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setCleaning(false);
    }
  };

  const handleAppend = async (cleanFilename: string, titleOverride?: string) => {
    if (!hasGeminiKey) {
      onOpenSetup('gemini');
      return;
    }
    setAppending(true);
    setError(null);
    try {
      const res = await api.appendChapter(notebookId, {
        cleanFilename,
        chapterTitle: titleOverride || chapterTitle,
        language: 'auto',
      });
      onChapterAdded(res.book, res.addedChapter.id);
      onClose();
    } catch (err: any) {
      setError(err.message);
    } finally {
      setAppending(false);
    }
  };

  const copyAntigravityPrompt = async (cleanFilename: string) => {
    const prompt = `Voeg chapters_clean/${cleanFilename} toe als nieuw hoofdstuk aan "${bookTitle}" (met formules, 2 opgaven, 4 quizvragen, 5 flashcards en begrippenlijst).`;
    try {
      await navigator.clipboard.writeText(prompt);
      setCopiedPrompt(cleanFilename);
      setTimeout(() => setCopiedPrompt(null), 2200);
    } catch {
      // ignore
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-[2px] flex items-center justify-center p-4">
      <div className="paper-card w-full max-w-2xl rounded-2xl overflow-hidden flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="px-6 py-4 border-b border-[var(--border)] flex items-center justify-between">
          <div>
            <h2 className="text-xl font-semibold">+ Hoofdstuk toevoegen (token-zuinig)</h2>
            <p className="text-xs text-[var(--text-muted)] mt-0.5">
              Eerst 100% lokaal opschonen (<strong>0 AI-tokens</strong>) — je bestaande hoofdstukken en voortgang blijven altijd bewaard.
            </p>
          </div>
          <button onClick={onClose} className="p-2 rounded-lg text-[var(--text-muted)] hover:bg-[var(--bg-subtle)] cursor-pointer">
            <X size={18} />
          </button>
        </div>

        {/* Tabs */}
        <div className="px-6 pt-3 flex gap-2 border-b border-[var(--border)] bg-[var(--bg-subtle)]/50">
          <button
            onClick={() => { setTab('upload'); setError(null); }}
            className={`px-4 py-2 text-xs sm:text-sm font-medium rounded-t-lg border-b-2 transition cursor-pointer inline-flex items-center gap-1.5 ${
              tab === 'upload'
                ? 'border-[var(--accent)] text-[var(--accent)]'
                : 'border-transparent text-[var(--text-secondary)]'
            }`}
          >
            <Upload size={14} /> Upload 1 PDF-hoofdstuk
          </button>
          <button
            onClick={() => { setTab('folder'); setError(null); }}
            className={`px-4 py-2 text-xs sm:text-sm font-medium rounded-t-lg border-b-2 transition cursor-pointer inline-flex items-center gap-1.5 ${
              tab === 'folder'
                ? 'border-[var(--accent)] text-[var(--accent)]'
                : 'border-transparent text-[var(--text-secondary)]'
            }`}
          >
            <FolderOpen size={14} /> Map <code>chapters/</code> (alle 12 PDF’s)
          </button>
        </div>

        <div className="p-6 overflow-y-auto space-y-4">
          {error && (
            <div className="rounded-xl bg-[var(--danger-soft)] border border-[var(--danger)]/30 px-4 py-3 text-xs text-[var(--danger)] flex items-start gap-2">
              <AlertCircle size={15} className="shrink-0 mt-0.5" />
              <span>{error}</span>
            </div>
          )}

          {/* Shared cleaner checkboxes */}
          <div className="flex flex-wrap gap-4 text-xs text-[var(--text-secondary)] bg-[var(--bg-subtle)] rounded-xl px-4 py-2.5 border border-[var(--border)]">
            <label className="inline-flex items-center gap-2 cursor-pointer">
              <input type="checkbox" checked={stripReferences} onChange={(e) => setStripReferences(e.target.checked)} />
              Strip literatuurlijst / references achterin
            </label>
            <label className="inline-flex items-center gap-2 cursor-pointer">
              <input type="checkbox" checked={stripEndExercises} onChange={(e) => setStripEndExercises(e.target.checked)} />
              Strip losse oefenopgaven achterin
            </label>
          </div>

          {tab === 'upload' ? (
            <div className="space-y-4">
              <div
                onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
                onDragLeave={() => setDragging(false)}
                onDrop={(e) => {
                  e.preventDefault();
                  setDragging(false);
                  handleFile(e.dataTransfer.files?.[0]);
                }}
                onClick={() => fileRef.current?.click()}
                className={`rounded-2xl border-2 border-dashed p-7 text-center cursor-pointer transition ${
                  dragging
                    ? 'border-[var(--accent)] bg-[var(--accent-soft)]'
                    : 'border-[var(--border-strong)] bg-[var(--bg-page)] hover:border-[var(--accent)]'
                }`}
              >
                <input
                  ref={fileRef}
                  type="file"
                  accept=".pdf,.txt,.md"
                  className="hidden"
                  onChange={(e) => handleFile(e.target.files?.[0])}
                />
                {cleaning ? (
                  <div className="flex items-center justify-center gap-2 text-sm text-[var(--accent)]">
                    <Loader2 size={18} className="animate-spin" /> Lokaal extraheren en opschonen (0 AI-tokens)…
                  </div>
                ) : (
                  <div className="space-y-1.5">
                    <Upload size={24} className="mx-auto text-[var(--accent)]" />
                    <div className="text-sm font-semibold">Sleep 1 hoofdstuk-PDF hierheen (of klik om te kiezen)</div>
                    <div className="text-xs text-[var(--text-muted)]">
                      Verwijdert herhaalde kop-/voetteksten, paginanummers en ruis achterin
                    </div>
                  </div>
                )}
              </div>

              {uploadedEntry && (
                <div className="rounded-2xl border border-[var(--accent)]/30 bg-[var(--accent-soft)]/50 p-4 space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                    <span className="font-semibold text-[var(--success)] inline-flex items-center gap-1.5">
                      <CheckCircle2 size={15} /> Opgeschoond: {uploadedEntry.cleanFilename}
                    </span>
                    <span className="font-mono bg-[var(--bg-card)] px-2.5 py-0.5 rounded-full border border-[var(--border)]">
                      {uploadedEntry.rawWordCount.toLocaleString()}w →{' '}
                      <strong>{uploadedEntry.cleanedWordCount.toLocaleString()}w</strong> (−{uploadedEntry.savedPercent}% ruis)
                    </span>
                  </div>

                  {uploadedEntry.removedSections.length > 0 && (
                    <div className="text-[11px] text-[var(--text-secondary)]">
                      Verwijderd: {uploadedEntry.removedSections.join(' · ')}
                    </div>
                  )}

                  {uploadedEntry.warning && (
                    <div className="text-[11px] text-[var(--warm)]">{uploadedEntry.warning}</div>
                  )}

                  <label className="block space-y-1 text-xs">
                    <span className="font-medium text-[var(--text-secondary)]">Hoofdstuktitel</span>
                    <input
                      type="text"
                      value={chapterTitle}
                      onChange={(e) => setChapterTitle(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl bg-[var(--bg-card)] border border-[var(--border)] text-sm"
                    />
                  </label>

                  {uploadedPreview && (
                    <pre className="text-[11px] font-mono bg-[var(--bg-card)] border border-[var(--border)] rounded-xl p-3 max-h-28 overflow-y-auto whitespace-pre-wrap text-[var(--text-secondary)]">
                      {uploadedPreview}…
                    </pre>
                  )}

                  <div className="flex flex-wrap items-center justify-end gap-2 pt-1">
                    {!hasGeminiKey && (
                      <button
                        onClick={() => copyAntigravityPrompt(uploadedEntry.cleanFilename)}
                        className="px-4 py-2 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-card)] text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
                      >
                        {copiedPrompt === uploadedEntry.cleanFilename ? (
                          <CheckCircle2 size={14} className="text-[var(--success)]" />
                        ) : (
                          <Copy size={14} />
                        )}
                        {copiedPrompt === uploadedEntry.cleanFilename
                          ? 'Opdracht gekopieerd!'
                          : 'Kopieer voor Antigravity'}
                      </button>
                    )}

                    <button
                      onClick={() => handleAppend(uploadedEntry.cleanFilename, chapterTitle)}
                      disabled={appending || uploadedEntry.cleanedWordCount === 0}
                      className="px-5 py-2 rounded-xl bg-[var(--accent)] text-[var(--accent-text)] text-xs font-semibold inline-flex items-center gap-1.5 disabled:opacity-50 cursor-pointer"
                    >
                      {appending ? (
                        <Loader2 size={14} className="animate-spin" />
                      ) : hasGeminiKey ? (
                        <Sparkles size={14} />
                      ) : (
                        <KeyRound size={14} />
                      )}
                      {appending
                        ? 'Hoofdstuk genereren…'
                        : hasGeminiKey
                          ? 'Voeg hoofdstuk toe (Gemini Gratis)'
                          : 'Gratis Gemini-sleutel instellen'}
                    </button>
                  </div>
                </div>
              )}
            </div>
          ) : (
            <div className="space-y-4">
              <div className="rounded-xl bg-[var(--bg-subtle)] border border-[var(--border)] p-4 text-xs space-y-2">
                <div className="font-semibold text-[var(--text-primary)]">
                  Zet alle 12 hoofdstuk-PDF’s in deze map:
                </div>
                <code className="block px-3 py-1.5 rounded-lg bg-[var(--bg-card)] border border-[var(--border)] font-mono text-[11px] select-all">
                  {chaptersDir || 'c:\\Users\\nickg\\Desktop\\The Book\\chapters'}
                </code>
                <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                  <span className="text-[var(--text-muted)]">
                    Gevonden bronbestanden: <strong>{rawFiles.length}</strong> · Opgeschoond: <strong>{cleanedList.length}</strong>
                  </span>
                  <button
                    onClick={handleCleanAllFolder}
                    disabled={cleaning || folderLoading}
                    className="px-4 py-1.5 rounded-xl bg-[var(--accent)] text-[var(--accent-text)] font-semibold text-xs inline-flex items-center gap-1.5 disabled:opacity-50 cursor-pointer"
                  >
                    {cleaning ? <Loader2 size={13} className="animate-spin" /> : <FolderOpen size={13} />}
                    Scan &amp; schoon alle PDF’s (0 tokens)
                  </button>
                </div>
              </div>

              {folderLoading ? (
                <div className="p-8 text-center text-xs text-[var(--text-muted)]">
                  <Loader2 size={16} className="animate-spin inline mr-2" /> Map laden…
                </div>
              ) : cleanedList.length === 0 ? (
                <div className="rounded-xl border border-[var(--border)] bg-[var(--bg-page)] p-6 text-center text-xs text-[var(--text-secondary)]">
                  Nog geen opgeschoonde hoofdstukken. Sleep je 12 PDF’s in <code>chapters/</code> en klik op{' '}
                  <strong>Scan &amp; schoon alle PDF’s</strong> (of upload er hiernaast 1 los).
                </div>
              ) : (
                <div className="border border-[var(--border)] rounded-xl divide-y divide-[var(--border)] max-h-72 overflow-y-auto">
                  {cleanedList.map((item) => (
                    <div key={item.cleanFilename} className="px-4 py-3 flex flex-wrap items-center justify-between gap-3">
                      <div className="flex items-start gap-2.5 min-w-0 flex-1">
                        <FileText size={15} className="text-[var(--accent)] shrink-0 mt-0.5" />
                        <div className="min-w-0">
                          <div className="text-xs font-semibold truncate">{item.filename}</div>
                          <div className="text-[11px] font-mono text-[var(--text-muted)]">
                            {item.cleanFilename} · {item.rawWordCount}w → {item.cleanedWordCount}w (−{item.savedPercent}%)
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-1.5 shrink-0">
                        <button
                          onClick={() => copyAntigravityPrompt(item.cleanFilename)}
                          className="px-2.5 py-1.5 rounded-lg border border-[var(--border)] bg-[var(--bg-subtle)] text-[11px] font-medium inline-flex items-center gap-1 cursor-pointer"
                          title="Kopieer korte opdracht voor Antigravity"
                        >
                          {copiedPrompt === item.cleanFilename ? (
                            <CheckCircle2 size={12} className="text-[var(--success)]" />
                          ) : (
                            <Copy size={12} />
                          )}
                          {copiedPrompt === item.cleanFilename ? 'Gekopieerd' : 'Kopieer'}
                        </button>
                        <button
                          onClick={() => handleAppend(item.cleanFilename, item.filename.replace(/\.[^.]+$/, ''))}
                          disabled={appending}
                          className="px-3 py-1.5 rounded-lg bg-[var(--accent)] text-[var(--accent-text)] text-[11px] font-semibold cursor-pointer disabled:opacity-50"
                        >
                          {hasGeminiKey ? 'Voeg toe' : 'Setup'}
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {!hasGeminiKey && cleanedList.length > 0 && (
                <p className="text-[11px] text-[var(--text-muted)]">
                  Zonder API-sleutel: klik op <strong>Kopieer</strong> bij één hoofdstuk en plak dat in Antigravity — dan voeg ik alleen dat opgeschoonde hoofdstuk toe met minimale tokens!
                </p>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
