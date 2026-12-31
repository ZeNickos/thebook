import React, { useEffect, useState } from 'react';
import type { NotebookSummary } from '../types/book';
import {
  AlertTriangle,
  BookOpen,
  Moon,
  RefreshCw,
  Sun,
  Trash2,
  X,
} from 'lucide-react';

interface SidebarProps {
  notebooks: NotebookSummary[];
  selectedId: string | null;
  onSelect: (nb: NotebookSummary) => void;
  onDeleteLocal: (id: string) => Promise<void>;
  onRefresh: () => void;
  loading: boolean;
  darkMode: boolean;
  onToggleDark: () => void;
  mobileOpen?: boolean;
  onCloseMobile?: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  notebooks,
  selectedId,
  onSelect,
  onDeleteLocal,
  onRefresh,
  loading,
  darkMode,
  onToggleDark,
  mobileOpen = false,
  onCloseMobile,
}) => {
  const [pendingDelete, setPendingDelete] = useState<NotebookSummary | null>(null);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (!pendingDelete || deleting) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setPendingDelete(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [pendingDelete, deleting]);

  const handleConfirmDelete = async () => {
    if (!pendingDelete) return;
    setDeleting(true);
    try {
      await onDeleteLocal(pendingDelete.id);
      setPendingDelete(null);
    } finally {
      setDeleting(false);
    }
  };

  const localCourses = notebooks.filter((n) => n.origin !== 'notebooklm' && n.origin !== 'demo');

  return (
    <>
      {mobileOpen && (
        <div
          className="lg:hidden fixed inset-0 z-30 bg-black/40 backdrop-blur-[1px]"
          onClick={onCloseMobile}
        />
      )}
      <aside
        className={`w-72 shrink-0 h-full flex flex-col border-r border-[var(--border)] bg-[var(--bg-sidebar)] fixed inset-y-0 left-0 z-40 transition-transform duration-200 lg:static lg:translate-x-0 ${
          mobileOpen ? 'translate-x-0 shadow-xl' : '-translate-x-full'
        }`}
      >
        {/* Brand */}
        <div className="px-5 pt-5 pb-4 border-b border-[var(--border)] flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-[var(--accent)] text-[var(--accent-text)] flex items-center justify-center shadow-sm">
              <BookOpen size={18} />
            </div>
            <div>
              <div className="font-serif-display text-lg font-semibold leading-tight text-[var(--text-primary)]">
                The Book
              </div>
              <div className="text-[11px] text-[var(--text-muted)] tracking-wide">
                Study Studio · Zero-Cost
              </div>
            </div>
          </div>
          <div className="flex items-center gap-1">
            <button
              onClick={onToggleDark}
              title={darkMode ? 'Light reading mode' : 'Dark study mode'}
              className="p-2 rounded-lg text-[var(--text-secondary)] hover:bg-[var(--bg-subtle)] cursor-pointer transition"
            >
              {darkMode ? <Sun size={16} /> : <Moon size={16} />}
            </button>
            {onCloseMobile && (
              <button
                onClick={onCloseMobile}
                title="Sluit menu"
                className="lg:hidden p-2 rounded-lg text-[var(--text-secondary)] hover:bg-[var(--bg-subtle)] cursor-pointer transition"
              >
                <X size={16} />
              </button>
            )}
          </div>
        </div>

      {/* Courses list */}
      <div className="flex-1 overflow-y-auto px-3 py-3 space-y-4">
        {/* Jouw Vakken */}
        <div className="space-y-1">
          <div className="px-2 flex items-center justify-between text-[10px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
            <span>Jouw Vakken</span>
            <button onClick={onRefresh} title="Refresh list" className="hover:text-[var(--accent)] cursor-pointer">
              <RefreshCw size={12} className={loading ? 'animate-spin' : ''} />
            </button>
          </div>

          {localCourses.map((nb) => {
            const active = nb.id === selectedId;
            return (
              <div
                key={nb.id}
                className={`group rounded-xl transition flex items-start justify-between gap-1 ${
                  active
                    ? 'bg-[var(--bg-card)] border border-[var(--border-strong)] shadow-sm'
                    : 'hover:bg-[var(--bg-subtle)] border border-transparent'
                }`}
              >
                <button
                  onClick={() => {
                    onSelect(nb);
                    onCloseMobile?.();
                  }}
                  className="flex-1 text-left px-3 py-2.5 min-w-0 cursor-pointer"
                >
                  <div className={`text-sm font-medium truncate ${active ? 'text-[var(--accent)]' : 'text-[var(--text-primary)]'}`}>
                    {nb.title}
                  </div>
                  <div className="text-[11px] text-[var(--text-muted)] mt-0.5 flex items-center gap-1.5">
                    {nb.origin === 'demo' ? (
                      <span className="px-1.5 py-0.2 rounded bg-[var(--warm-soft)] text-[var(--warm)] text-[10px] font-semibold">
                        Demo
                      </span>
                    ) : (
                      <span>{nb.localSourceCount || 0} sources</span>
                    )}
                    {nb.hasBook && (
                      <span className="px-1.5 py-0.2 rounded bg-[var(--accent-soft)] text-[var(--accent)] text-[10px] font-semibold">
                        Book
                      </span>
                    )}
                  </div>
                </button>
                {nb.origin === 'local' && (
                  <button
                    onClick={() => setPendingDelete(nb)}
                    title="Vak verwijderen"
                    className="opacity-0 group-hover:opacity-100 p-2 mr-1 mt-1 text-[var(--text-muted)] hover:text-[var(--danger)] cursor-pointer transition"
                  >
                    <Trash2 size={13} />
                  </button>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Confirm delete modal */}
      {pendingDelete && (
        <div
          className="fixed inset-0 z-50 bg-black/45 backdrop-blur-[1px] flex items-center justify-center p-4"
          onClick={() => {
            if (!deleting) setPendingDelete(null);
          }}
        >
          <div
            className="paper-card w-full max-w-md rounded-2xl p-6 space-y-4 shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-2.5 text-[var(--danger)]">
                <div className="w-9 h-9 rounded-xl bg-[var(--danger-soft)] flex items-center justify-center shrink-0">
                  <AlertTriangle size={18} />
                </div>
                <h3 className="text-base font-semibold text-[var(--text-primary)]">
                  Vak uit lijst verwijderen?
                </h3>
              </div>
              <button
                type="button"
                disabled={deleting}
                onClick={() => setPendingDelete(null)}
                className="p-1.5 rounded-lg text-[var(--text-muted)] hover:bg-[var(--bg-subtle)] cursor-pointer disabled:opacity-50"
                title="Sluiten"
              >
                <X size={16} />
              </button>
            </div>

            <div className="space-y-2.5 text-sm leading-relaxed text-[var(--text-secondary)]">
              <p>
                Weet je zeker dat je <strong className="text-[var(--text-primary)]">{pendingDelete.title}</strong> uit{' '}
                <strong>Jouw Vakken</strong> wilt verwijderen?
              </p>
              <div className="rounded-xl bg-[var(--calm-soft)] border border-[var(--calm-border)] p-3.5 text-xs leading-relaxed text-[var(--text-primary)]">
                <strong>Geen zorgen — er gaat niets echt verloren:</strong> dit haalt het vak alleen uit het lijstje in de zijbalk (<code>.data/notebooks.json</code>). Al je hoofdstukken, quizvragen, bronbestanden (<code>courses/</code>), scripts (<code>scripts/</code>), <code>.data/books.json</code> en je voortgang (<code>.data/progress.json</code>) blijven gewoon op je computer staan en kun je in 1 seconde opnieuw importeren.
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-1">
              <button
                type="button"
                disabled={deleting}
                onClick={() => setPendingDelete(null)}
                className="px-4 py-2 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-subtle)] text-xs font-medium text-[var(--text-primary)] hover:bg-[var(--bg-card)] cursor-pointer disabled:opacity-50"
              >
                Annuleren
              </button>
              <button
                type="button"
                disabled={deleting}
                onClick={handleConfirmDelete}
                className="px-4 py-2 rounded-xl bg-[var(--danger)] text-white text-xs font-semibold hover:opacity-90 cursor-pointer disabled:opacity-50"
              >
                {deleting ? 'Verwijderen…' : 'Ja, verwijder vak'}
              </button>
            </div>
          </div>
        </div>
      )}
      </aside>
    </>
  );
};
