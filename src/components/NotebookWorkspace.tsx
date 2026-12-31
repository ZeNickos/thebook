import React, { useRef, useState } from 'react';
import { api } from '../lib/api';
import type { CourseSource, DriveFile, NotebookSummary } from '../types/book';
import {
  AlertCircle,
  BookOpen,
  CheckCircle2,
  ClipboardPaste,
  FileText,
  HardDrive,
  Loader2,
  Sparkles,
  Trash2,
  Upload,
  X,
} from 'lucide-react';

interface WorkspaceProps {
  notebook: NotebookSummary;
  sources: CourseSource[];
  totalWords: number;
  remoteError: string | null;
  googleConnected: boolean;
  hasGeminiKey: boolean;
  hasExistingBook: boolean;
  onBackToBook?: () => void;
  onSourcesChanged: () => Promise<void>;
  onBookGenerated: () => Promise<void>;
  onOpenSetup: (tab?: 'gemini' | 'google') => void;
}

export const NotebookWorkspace: React.FC<WorkspaceProps> = ({
  notebook,
  sources,
  totalWords,
  remoteError,
  googleConnected,
  hasGeminiKey,
  hasExistingBook,
  onBackToBook,
  onSourcesChanged,
  onBookGenerated,
  onOpenSetup,
}) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [dragging, setDragging] = useState(false);
  const [uploading, setUploading] = useState(false);

  const [pasteOpen, setPasteOpen] = useState(false);
  const [pasteTitle, setPasteTitle] = useState('Mandatory Reading List / Study Notes');
  const [pasteBody, setPasteBody] = useState('');

  const [driveOpen, setDriveOpen] = useState(false);
  const [driveQuery, setDriveQuery] = useState('');
  const [driveFiles, setDriveFiles] = useState<DriveFile[]>([]);
  const [driveSelected, setDriveSelected] = useState<Set<string>>(new Set());
  const [driveLoading, setDriveLoading] = useState(false);

  const [language, setLanguage] = useState<'auto' | 'nl' | 'en'>('auto');
  const [studyFocus, setStudyFocus] = useState<'crunch' | 'balanced' | 'deep'>('balanced');
  const [generating, setGenerating] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleFiles = async (files: FileList | File[]) => {
    const arr = Array.from(files);
    if (!arr.length) return;
    setUploading(true);
    setError(null);
    try {
      await api.uploadFiles(notebook.id, arr);
      await onSourcesChanged();
    } catch (err: any) {
      setError(err.message);
    } finally {
      setUploading(false);
    }
  };

  const handlePasteSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!pasteBody.trim()) return;
    setUploading(true);
    setError(null);
    try {
      await api.addTextSource(notebook.id, pasteTitle.trim() || 'Pasted Notes', pasteBody);
      setPasteBody('');
      setPasteOpen(false);
      await onSourcesChanged();
    } catch (err: any) {
      setError(err.message);
    } finally {
      setUploading(false);
    }
  };

  const loadDrive = async (q = driveQuery) => {
    setDriveLoading(true);
    setError(null);
    try {
      const res = await api.listDriveFiles(q);
      setDriveFiles(res.files);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setDriveLoading(false);
    }
  };

  const handleImportDrive = async () => {
    const chosen = driveFiles.filter((f) => driveSelected.has(f.id));
    if (!chosen.length) return;
    setUploading(true);
    setError(null);
    try {
      await api.importDriveFiles(notebook.id, chosen);
      setDriveSelected(new Set());
      setDriveOpen(false);
      await onSourcesChanged();
    } catch (err: any) {
      setError(err.message);
    } finally {
      setUploading(false);
    }
  };

  const handleDeleteSource = async (id: string) => {
    await api.deleteSource(notebook.id, id);
    await onSourcesChanged();
  };

  const handleGenerate = async () => {
    if (!hasGeminiKey) {
      onOpenSetup('gemini');
      return;
    }
    setGenerating(true);
    setError(null);
    try {
      await api.generateBook(notebook.id, {
        language,
        studyFocus,
        title: notebook.title,
        description: notebook.description,
        resourceName: notebook.resourceName,
      });
      await onBookGenerated();
    } catch (err: any) {
      setError(err.message);
    } finally {
      setGenerating(false);
    }
  };

  const metadataOnlyCount = sources.filter((s) => !s.hasFullText).length;

  return (
    <div className="max-w-5xl mx-auto px-6 py-8 space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-medium text-[var(--accent)] mb-1">
            <span className="px-2 py-0.5 rounded-full bg-[var(--accent-soft)] uppercase tracking-wider text-[10px] font-semibold">
              {notebook.origin === 'notebooklm'
                ? 'Synced from NotebookLM'
                : notebook.origin === 'demo'
                  ? 'Built-in Demo'
                  : 'Local Course'}
            </span>
            <span className="text-[var(--text-muted)]">
              {sources.length} sources · {totalWords.toLocaleString()} words extracted
            </span>
          </div>
          <h1 className="text-3xl font-semibold text-[var(--text-primary)]">{notebook.title}</h1>
          {notebook.description && (
            <p className="text-sm text-[var(--text-secondary)] mt-1 max-w-2xl">{notebook.description}</p>
          )}
        </div>

        {hasExistingBook && onBackToBook && (
          <button
            onClick={onBackToBook}
            className="px-4 py-2 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-card)] text-sm font-medium flex items-center gap-2 hover:bg-[var(--bg-subtle)] cursor-pointer"
          >
            <BookOpen size={15} />
            Back to Learning Book
          </button>
        )}
      </div>

      {remoteError && (
        <div className="rounded-xl bg-[var(--warm-soft)] border border-[var(--warm)]/30 p-4 text-xs text-[var(--warm)] flex items-start gap-2.5">
          <AlertCircle size={16} className="shrink-0 mt-0.5" />
          <div>{remoteError}</div>
        </div>
      )}

      {error && (
        <div className="rounded-xl bg-[var(--danger-soft)] border border-[var(--danger)]/30 p-4 text-xs text-[var(--danger)] flex items-start gap-2.5">
          <AlertCircle size={16} className="shrink-0 mt-0.5" />
          <div>{error}</div>
        </div>
      )}

      {/* Generator Control Card */}
      <div className="paper-card rounded-2xl p-6 space-y-5 border-[var(--accent)]/25">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="space-y-1">
            <h2 className="text-xl font-semibold flex items-center gap-2">
              <Sparkles size={19} className="text-[var(--accent)]" />
              {hasExistingBook ? 'Regenerate Learning Book' : 'Generate a Learning Book'}
            </h2>
            <p className="text-xs text-[var(--text-secondary)]">
              Turns your reading list, chapters &amp; notes into an interactive textbook, labs, exam drills, flashcards &amp; grounded AI Tutor — in one token-efficient free-tier call.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-1">
          <label className="space-y-1.5 text-xs">
            <span className="font-medium text-[var(--text-secondary)] block">Language</span>
            <select
              value={language}
              onChange={(e) => setLanguage(e.target.value as 'auto' | 'nl' | 'en')}
              className="w-full px-3 py-2 rounded-xl bg-[var(--bg-page)] border border-[var(--border)] text-sm"
            >
              <option value="auto">Auto-match course language</option>
              <option value="nl">Nederlands (Dutch)</option>
              <option value="en">English</option>
            </select>
          </label>

          <label className="space-y-1.5 text-xs">
            <span className="font-medium text-[var(--text-secondary)] block">Study Depth</span>
            <select
              value={studyFocus}
              onChange={(e) => setStudyFocus(e.target.value as 'crunch' | 'balanced' | 'deep')}
              className="w-full px-3 py-2 rounded-xl bg-[var(--bg-page)] border border-[var(--border)] text-sm"
            >
              <option value="crunch">Exam Crunch (faster, high-yield)</option>
              <option value="balanced">Balanced Textbook (recommended)</option>
              <option value="deep">Deep Mastery (thorough + more drills)</option>
            </select>
          </label>

          <div className="flex items-end">
            <button
              onClick={handleGenerate}
              disabled={generating}
              className="w-full px-5 py-2.5 rounded-xl bg-[var(--accent)] text-[var(--accent-text)] font-semibold text-sm hover:bg-[var(--accent-hover)] disabled:opacity-60 flex items-center justify-center gap-2 shadow-sm cursor-pointer transition"
            >
              {generating ? (
                <>
                  <Loader2 size={16} className="animate-spin" />
                  Building Learning Book...
                </>
              ) : (
                <>
                  <Sparkles size={16} />
                  {hasGeminiKey ? 'Generate Learning Book' : 'Add Free Key & Generate'}
                </>
              )}
            </button>
          </div>
        </div>

        {generating && (
          <div className="rounded-xl bg-[var(--accent-soft)] px-4 py-3 text-xs text-[var(--accent)] flex items-center gap-2.5">
            <Loader2 size={14} className="animate-spin shrink-0" />
            Reading your {sources.length} sources ({totalWords.toLocaleString()} words) and crafting chapters, interactive lab config, worked drills, exam quiz, flashcards &amp; concept map… This usually takes 15–35 seconds on Gemini Flash.
          </div>
        )}
      </div>

      {/* Add full-text materials bar */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        <div
          onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
          onDragLeave={() => setDragging(false)}
          onDrop={(e) => {
            e.preventDefault();
            setDragging(false);
            handleFiles(e.dataTransfer.files);
          }}
          onClick={() => fileInputRef.current?.click()}
          className={`paper-card rounded-2xl p-4 border-2 border-dashed flex items-center gap-3 cursor-pointer transition ${
            dragging ? 'border-[var(--accent)] bg-[var(--accent-soft)]' : 'border-[var(--border-strong)] hover:border-[var(--accent)]'
          }`}
        >
          <input
            ref={fileInputRef}
            type="file"
            multiple
            accept=".pdf,.txt,.md,.csv,.json"
            className="hidden"
            onChange={(e) => e.target.files && handleFiles(e.target.files)}
          />
          <div className="w-10 h-10 rounded-xl bg-[var(--bg-subtle)] text-[var(--accent)] flex items-center justify-center shrink-0">
            {uploading ? <Loader2 size={18} className="animate-spin" /> : <Upload size={18} />}
          </div>
          <div>
            <div className="text-sm font-semibold">Upload PDFs / Notes</div>
            <div className="text-[11px] text-[var(--text-muted)]">Drop chapters, syllabus, or .md/.txt</div>
          </div>
        </div>

        <button
          onClick={() => {
            setPasteOpen(true);
          }}
          className="paper-card rounded-2xl p-4 flex items-center gap-3 text-left hover:border-[var(--accent)] transition cursor-pointer"
        >
          <div className="w-10 h-10 rounded-xl bg-[var(--bg-subtle)] text-[var(--warm)] flex items-center justify-center shrink-0">
            <ClipboardPaste size={18} />
          </div>
          <div>
            <div className="text-sm font-semibold">Paste Reading List</div>
            <div className="text-[11px] text-[var(--text-muted)]">Or NotebookLM Study Guide text</div>
          </div>
        </button>

        <button
          onClick={() => {
            if (!googleConnected) {
              onOpenSetup('google');
              return;
            }
            setDriveOpen(true);
            loadDrive('');
          }}
          className="paper-card rounded-2xl p-4 flex items-center gap-3 text-left hover:border-[var(--accent)] transition cursor-pointer"
        >
          <div className="w-10 h-10 rounded-xl bg-[var(--bg-subtle)] text-[var(--accent)] flex items-center justify-center shrink-0">
            <HardDrive size={18} />
          </div>
          <div>
            <div className="text-sm font-semibold">Import from Drive</div>
            <div className="text-[11px] text-[var(--text-muted)]">
              {googleConnected ? 'Pick PDFs or Google Docs' : 'Sign in to Google to sync'}
            </div>
          </div>
        </button>
      </div>

      {/* Paste modal */}
      {pasteOpen && (
        <div className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-4">
          <form onSubmit={handlePasteSubmit} className="paper-card w-full max-w-xl rounded-2xl p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold">Paste Reading List, Notes, or Study Guide</h3>
              <button type="button" onClick={() => setPasteOpen(false)} className="p-1.5 rounded-lg hover:bg-[var(--bg-subtle)] cursor-pointer">
                <X size={16} />
              </button>
            </div>
            <input
              type="text"
              value={pasteTitle}
              onChange={(e) => setPasteTitle(e.target.value)}
              placeholder="Title (e.g. Week 1–6 Reading List)"
              className="w-full px-3 py-2 rounded-xl bg-[var(--bg-page)] border border-[var(--border)] text-sm"
            />
            <textarea
              rows={9}
              value={pasteBody}
              onChange={(e) => setPasteBody(e.target.value)}
              placeholder="Paste your mandatory reading list, lecture slides summary, or NotebookLM briefing here..."
              className="w-full px-3 py-2 rounded-xl bg-[var(--bg-page)] border border-[var(--border)] text-sm font-mono"
            />
            <div className="flex justify-end gap-2">
              <button type="button" onClick={() => setPasteOpen(false)} className="px-4 py-2 rounded-xl text-sm text-[var(--text-secondary)] hover:bg-[var(--bg-subtle)] cursor-pointer">
                Cancel
              </button>
              <button type="submit" disabled={uploading || !pasteBody.trim()} className="px-5 py-2 rounded-xl bg-[var(--accent)] text-[var(--accent-text)] text-sm font-medium disabled:opacity-50 cursor-pointer">
                Add to Course
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Drive picker modal */}
      {driveOpen && (
        <div className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-4">
          <div className="paper-card w-full max-w-xl rounded-2xl p-6 space-y-4 max-h-[85vh] flex flex-col">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold">Import from Google Drive</h3>
              <button onClick={() => setDriveOpen(false)} className="p-1.5 rounded-lg hover:bg-[var(--bg-subtle)] cursor-pointer">
                <X size={16} />
              </button>
            </div>
            <div className="flex gap-2">
              <input
                type="text"
                value={driveQuery}
                onChange={(e) => setDriveQuery(e.target.value)}
                placeholder="Search PDFs or Docs (e.g. Statistiek)..."
                className="flex-1 px-3 py-2 rounded-xl bg-[var(--bg-page)] border border-[var(--border)] text-sm"
              />
              <button onClick={() => loadDrive(driveQuery)} className="px-4 py-2 rounded-xl bg-[var(--bg-subtle)] border border-[var(--border)] text-sm cursor-pointer">
                Search
              </button>
            </div>
            <div className="flex-1 overflow-y-auto divide-y divide-[var(--border)] border border-[var(--border)] rounded-xl">
              {driveLoading ? (
                <div className="p-8 text-center text-sm text-[var(--text-muted)]">
                  <Loader2 size={18} className="animate-spin inline mr-2" /> Loading Drive files…
                </div>
              ) : driveFiles.length === 0 ? (
                <div className="p-8 text-center text-sm text-[var(--text-muted)]">No matching PDFs or Google Docs found.</div>
              ) : (
                driveFiles.map((f) => {
                  const checked = driveSelected.has(f.id);
                  return (
                    <label key={f.id} className="px-3 py-2.5 flex items-center gap-3 hover:bg-[var(--bg-subtle)] cursor-pointer text-sm">
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={() => {
                          setDriveSelected((prev) => {
                            const next = new Set(prev);
                            if (next.has(f.id)) next.delete(f.id);
                            else next.add(f.id);
                            return next;
                          });
                        }}
                      />
                      <FileText size={15} className="text-[var(--accent)] shrink-0" />
                      <div className="min-w-0 flex-1">
                        <div className="truncate font-medium">{f.name}</div>
                        <div className="text-[11px] text-[var(--text-muted)]">
                          {f.mimeType.includes('pdf') ? 'PDF' : f.mimeType.includes('document') ? 'Google Doc' : 'Text'}
                        </div>
                      </div>
                    </label>
                  );
                })
              )}
            </div>
            <div className="flex justify-end gap-2">
              <button onClick={() => setDriveOpen(false)} className="px-4 py-2 rounded-xl text-sm text-[var(--text-secondary)] cursor-pointer">
                Cancel
              </button>
              <button
                onClick={handleImportDrive}
                disabled={uploading || driveSelected.size === 0}
                className="px-5 py-2 rounded-xl bg-[var(--accent)] text-[var(--accent-text)] text-sm font-medium disabled:opacity-50 cursor-pointer"
              >
                {uploading ? 'Importing…' : `Import ${driveSelected.size || ''} Selected`}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Sources list */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold">Course Sources ({sources.length})</h3>
          {metadataOnlyCount > 0 && (
            <span className="text-[11px] text-[var(--warm)] bg-[var(--warm-soft)] px-2.5 py-1 rounded-full">
              {metadataOnlyCount} NotebookLM item(s) metadata-only — attach PDF/Drive for full text depth
            </span>
          )}
        </div>

        {sources.length === 0 ? (
          <div className="paper-card rounded-2xl p-8 text-center text-sm text-[var(--text-secondary)]">
            No sources attached yet. Upload chapter PDFs, paste your mandatory reading list, or import from Google Drive above — or click <strong>Generate Learning Book</strong> to draft a starter curriculum from the course title.
          </div>
        ) : (
          <div className="space-y-2">
            {sources.map((src) => (
              <div key={src.id} className="paper-card rounded-xl px-4 py-3 flex items-start justify-between gap-3">
                <div className="flex items-start gap-3 min-w-0">
                  <div className="mt-0.5 text-[var(--accent)]">
                    {src.hasFullText ? <CheckCircle2 size={16} /> : <AlertCircle size={16} className="text-[var(--warm)]" />}
                  </div>
                  <div className="min-w-0">
                    <div className="text-sm font-medium truncate">{src.title}</div>
                    <div className="flex flex-wrap items-center gap-2 mt-1 text-[11px] text-[var(--text-muted)]">
                      <span className="uppercase font-semibold px-1.5 py-0.2 rounded bg-[var(--bg-subtle)]">
                        {src.origin}
                      </span>
                      {src.hasFullText ? (
                        <span className="text-[var(--success)] font-medium">
                          {src.wordCount.toLocaleString()} words extracted
                          {src.pageCount ? ` · ${src.pageCount} pages` : ''}
                        </span>
                      ) : (
                        <span className="text-[var(--warm)]">Metadata only</span>
                      )}
                    </div>
                    {(src.warning || (!src.hasFullText && src.note)) && (
                      <p className="text-[11px] text-[var(--text-muted)] mt-1 leading-relaxed">
                        {src.warning || src.note}
                      </p>
                    )}
                  </div>
                </div>

                {src.origin !== 'notebooklm' && src.origin !== 'demo' && (
                  <button
                    onClick={() => handleDeleteSource(src.id)}
                    title="Remove source"
                    className="p-1.5 rounded-lg text-[var(--text-muted)] hover:text-[var(--danger)] hover:bg-[var(--danger-soft)] cursor-pointer"
                  >
                    <Trash2 size={14} />
                  </button>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
