import React, { useEffect, useMemo, useState } from 'react';
import { api } from '../lib/api';
import { formatIntervalLabel, isCardDue, reviewCardSm2 } from '../lib/sm2';
import { buildBalancedRandomExam } from '../lib/quizExam';
import { buildChapterDeepLinkUrl, resolveQuestionAnchor } from '../lib/quizAnchor';
import type { BookDeepLink, BookProgress, ExamTermItem, LearningBook, QuizQuestion, TutorMessage } from '../types/book';
import { ExamTermsProvider, FormulaBlock, InlineFormula, MathText } from './MathText';
import { DistributionLab } from './stats/DistributionLab';
import { PowerLab } from './stats/PowerLab';
import { RegressionLab } from './stats/RegressionLab';
import { AnovaLab } from './stats/AnovaLab';
import { TwoWayLab } from './stats/TwoWayLab';
import { BayesLab } from './stats/BayesLab';
import { ConceptMapView } from './stats/ConceptMapView';
import { ChapterVisual } from './ChapterVisuals';
import { AddChapterModal } from './AddChapterModal';
import {
  AlertTriangle,
  ArrowRight,
  BookOpen,
  Check,
  CheckCircle2,
  ChevronRight,
  Clock,
  ExternalLink,
  FlaskConical,
  GraduationCap,
  HelpCircle,
  Layers,
  Lightbulb,
  Loader2,
  MessageSquare,
  Plus,
  RotateCcw,
  Search,
  Send,
  Settings2,
  Shuffle,
  Sparkles,
  Target,
  X,
  XCircle,
} from 'lucide-react';

type BookTab = 'overview' | 'chapters' | 'labs' | 'practice' | 'flashcards' | 'tutor';

interface BookReaderProps {
  book: LearningBook;
  progress: BookProgress;
  hasGeminiKey: boolean;
  initialDeepLink?: BookDeepLink;
  onUpdateProgress: (patch: Partial<BookProgress>) => Promise<void>;
  onBookUpdated: (next: LearningBook) => void;
  onManageSources: () => void;
  onOpenSetup: (tab?: 'gemini' | 'google') => void;
}

export const BookReader: React.FC<BookReaderProps> = ({
  book,
  progress,
  hasGeminiKey,
  initialDeepLink,
  onUpdateProgress,
  onBookUpdated,
  onManageSources,
  onOpenSetup,
}) => {
  const isDutch = book.language === 'nl';
  const [tab, setTab] = useState<BookTab>(initialDeepLink?.tab || 'overview');
  const [activeChapterId, setActiveChapterId] = useState<string>(() => {
    if (
      initialDeepLink?.chapterId &&
      book.chapters.some((c) => c.id === initialDeepLink.chapterId)
    ) {
      return initialDeepLink.chapterId;
    }
    return book.chapters[0]?.id || '';
  });
  const [highlightedAnchor, setHighlightedAnchor] = useState<string | null>(
    initialDeepLink?.anchor || null
  );
  const [addChapterOpen, setAddChapterOpen] = useState(false);
  const [expandingChapterId, setExpandingChapterId] = useState<string | null>(null);
  const [expandError, setExpandError] = useState<string | null>(null);
  const [revealedChecks, setRevealedChecks] = useState<Record<string, boolean>>({});

  // Labs
  const availableLabs = useMemo(() => {
    const base = book.recommendedLabs?.length ? book.recommendedLabs : ['concept-map'];
    return [...new Set(base)];
  }, [book.recommendedLabs]);
  const [activeLab, setActiveLab] = useState<string>(availableLabs[0] || 'concept-map');

  // Drills & Quiz
  const [practiceMode, setPracticeMode] = useState<'drills' | 'quiz'>('drills');
  const [practiceChapterFilter, setPracticeChapterFilter] = useState<string>('all');
  const [onlyPracticals, setOnlyPracticals] = useState(false);
  const [onlyOfficialQuiz, setOnlyOfficialQuiz] = useState(false);
  const [hintLevel, setHintLevel] = useState<Record<string, number>>({});
  const [showSolution, setShowSolution] = useState<Record<string, boolean>>({});
  const [quizAnswers, setQuizAnswers] = useState<Record<string, number>>({});
  const [quizSubmitted, setQuizSubmitted] = useState(false);
  const [randomExamIds, setRandomExamIds] = useState<string[]>([]);
  const [seenExamIds, setSeenExamIds] = useState<Set<string>>(new Set());
  const [examRound, setExamRound] = useState<number>(1);
  const [instantFeedback, setInstantFeedback] = useState<boolean>(false);
  const [reviewFilter, setReviewFilter] = useState<'all' | 'wrong' | 'correct'>('all');

  const perChapterExamCount = useMemo(
    () => (book.chapters.length > 0 ? Math.max(1, Math.round(60 / book.chapters.length)) : 0),
    [book.chapters.length]
  );

  useEffect(() => {
    setPracticeChapterFilter('all');
    setOnlyOfficialQuiz(false);
    setQuizAnswers({});
    setQuizSubmitted(false);
    setReviewFilter('all');
    setExamRound(1);
    const initial = buildBalancedRandomExam(book.quiz, book.chapters, new Set(), 60);
    setRandomExamIds(initial.questions.map((q) => q.id));
    setSeenExamIds(initial.nextSeenIds);
  }, [book.notebookId, book.quiz.length]);

  const startNewRandomExam = (resetSeen = false) => {
    const res = buildBalancedRandomExam(
      book.quiz,
      book.chapters,
      resetSeen ? new Set() : seenExamIds,
      60
    );
    setRandomExamIds(res.questions.map((q) => q.id));
    setSeenExamIds(res.nextSeenIds);
    setQuizAnswers({});
    setQuizSubmitted(false);
    setReviewFilter('all');
    setOnlyOfficialQuiz(false);
    setPracticeChapterFilter('all');
    setExamRound((r) => (resetSeen ? 1 : r + 1));
  };

  const practiceChapterQuiz = (chapterId: string) => {
    setTab('practice');
    setPracticeMode('quiz');
    setPracticeChapterFilter(chapterId);
    setOnlyOfficialQuiz(false);
    setQuizSubmitted(false);
    setReviewFilter('all');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Flashcards & Glossary
  const [cardIdx, setCardIdx] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [glossaryQuery, setGlossaryQuery] = useState('');
  const [glossarySessionFilter, setGlossarySessionFilter] = useState<number | 'all'>('all');
  const [activeTermModal, setActiveTermModal] = useState<ExamTermItem | null>(null);

  useEffect(() => {
    if (!activeTermModal) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveTermModal(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [activeTermModal]);

  // Tutor
  const [tutorChapterId, setTutorChapterId] = useState<string>(book.chapters[0]?.id || '');
  const [tutorMessages, setTutorMessages] = useState<TutorMessage[]>([]);
  const [tutorInput, setTutorInput] = useState('');
  const [tutorLoading, setTutorLoading] = useState(false);
  const [tutorError, setTutorError] = useState<string | null>(null);

  const activeChapter = book.chapters.find((c) => c.id === activeChapterId) || book.chapters[0];

  useEffect(() => {
    if (!highlightedAnchor || tab !== 'chapters') return;
    const scrollToTarget = () => {
      const el = document.getElementById(highlightedAnchor);
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    };
    const t1 = window.setTimeout(scrollToTarget, 120);
    const t2 = window.setTimeout(scrollToTarget, 380);
    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
    };
  }, [highlightedAnchor, tab, activeChapter?.id]);

  const renderAnchorBanner = (anchorId: string) =>
    highlightedAnchor === anchorId ? (
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2 rounded-xl bg-[var(--accent-soft)] border border-[var(--accent)]/30 px-3.5 py-2 text-xs text-[var(--accent)]">
        <span className="font-semibold inline-flex items-center gap-1.5">
          <BookOpen size={13} />
          {isDutch
            ? 'Je kwam vanaf een oefenvraag — hier staat de uitleg'
            : 'Jumped from a quiz question — here is the explanation'}
        </span>
        <button
          type="button"
          onClick={() => setHighlightedAnchor(null)}
          className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md hover:bg-[var(--bg-card)]/70 text-[11px] font-medium cursor-pointer"
        >
          <X size={12} /> {isDutch ? 'Sluit markering' : 'Dismiss'}
        </button>
      </div>
    ) : null;

  const totalItems = book.readingList.length + book.chapters.length;
  const doneItems =
    progress.completedReadingIds.filter((id) => book.readingList.some((r) => r.id === id)).length +
    progress.completedChapterIds.filter((id) => book.chapters.some((c) => c.id === id)).length;
  const overallPct = totalItems > 0 ? Math.round((doneItems / totalItems) * 100) : 0;

  const dueCount = book.flashcards.filter((fc) => isCardDue(progress.flashcards[fc.id])).length;

  const toggleReading = async (id: string) => {
    const exists = progress.completedReadingIds.includes(id);
    const next = exists
      ? progress.completedReadingIds.filter((x) => x !== id)
      : [...progress.completedReadingIds, id];
    await onUpdateProgress({ completedReadingIds: next });
  };

  const toggleChapterDone = async (id: string) => {
    const exists = progress.completedChapterIds.includes(id);
    const next = exists
      ? progress.completedChapterIds.filter((x) => x !== id)
      : [...progress.completedChapterIds, id];
    await onUpdateProgress({ completedChapterIds: next });
  };

  const jumpToChapter = (chapterId: string) => {
    setActiveChapterId(chapterId);
    setTab('chapters');
    setExpandError(null);
  };

  const handleExpandChapter = async () => {
    if (!activeChapter) return;
    if (!hasGeminiKey) {
      onOpenSetup('gemini');
      return;
    }
    setExpandingChapterId(activeChapter.id);
    setExpandError(null);
    try {
      const res = await api.expandChapter(book.notebookId, activeChapter.id);
      onBookUpdated(res.book);
    } catch (err: any) {
      setExpandError(err.message);
    } finally {
      setExpandingChapterId(null);
    }
  };

  const handleSubmitQuiz = async (activeQuestions: QuizQuestion[]) => {
    let correct = 0;
    for (const q of activeQuestions) {
      if (quizAnswers[q.id] === q.correctIndex) correct++;
    }
    setQuizSubmitted(true);
    setReviewFilter('all');
    if (practiceChapterFilter === 'all' && !onlyOfficialQuiz && activeQuestions.length > 0) {
      const prevBest =
        progress.quizTotal === activeQuestions.length ? progress.quizBestScore || 0 : 0;
      await onUpdateProgress({
        quizBestScore: Math.max(prevBest, correct),
        quizTotal: activeQuestions.length,
        quizAttempts: (progress.quizAttempts || 0) + 1,
      });
    }
  };

  const handleReviewCard = async (quality: 1 | 3 | 4 | 5) => {
    const card = book.flashcards[cardIdx];
    if (!card) return;
    const nextState = reviewCardSm2(progress.flashcards[card.id], quality);
    await onUpdateProgress({
      flashcards: {
        ...progress.flashcards,
        [card.id]: nextState,
      },
    });
    setFlipped(false);
    setTimeout(() => {
      setCardIdx((i) => (i + 1) % book.flashcards.length);
    }, 120);
  };

  const handleSendTutor = async (promptText?: string) => {
    const text = (promptText ?? tutorInput).trim();
    if (!text) return;
    if (!hasGeminiKey) {
      onOpenSetup('gemini');
      return;
    }
    const nextHistory: TutorMessage[] = [...tutorMessages, { role: 'user', content: text }];
    setTutorMessages(nextHistory);
    setTutorInput('');
    setTutorLoading(true);
    setTutorError(null);
    try {
      const reply = await api.askTutor(book.notebookId, tutorChapterId || undefined, tutorMessages, text);
      setTutorMessages([...nextHistory, { role: 'assistant', content: reply.answer, modelUsed: reply.modelUsed }]);
    } catch (err: any) {
      setTutorError(err.message);
    } finally {
      setTutorLoading(false);
    }
  };

  const chapterExamTerms = useMemo(
    () => (book.examTerms || []).filter((t) => t.chapterId === activeChapter?.id),
    [book.examTerms, activeChapter?.id]
  );

  const filteredGlossary = book.glossary.filter((g) => {
    if (glossarySessionFilter !== 'all' && g.session !== glossarySessionFilter) return false;
    const q = glossaryQuery.trim().toLowerCase();
    if (!q) return true;
    return g.term.toLowerCase().includes(q) || g.definition.toLowerCase().includes(q);
  });

  const tabs: { id: BookTab; label: string; icon: React.ReactNode; badge?: string }[] = [
    { id: 'overview', label: isDutch ? 'Overzicht & Literatuur' : 'Overview & Reading', icon: <Target size={15} /> },
    { id: 'chapters', label: isDutch ? 'Hoofdstukken' : 'Chapters', icon: <BookOpen size={15} />, badge: `${book.chapters.length}` },
    {
      id: 'labs',
      label: book.isStatisticsCourse
        ? (isDutch ? 'Interactieve Labs' : 'Interactive Labs')
        : (isDutch ? 'Conceptenkaart' : 'Concept Map'),
      icon: <FlaskConical size={15} />,
    },
    { id: 'practice', label: isDutch ? 'Opgaven & Quiz' : 'Drills & Quiz', icon: <HelpCircle size={15} /> },
    { id: 'flashcards', label: isDutch ? 'Flashcards & Begrippen' : 'Flashcards & Glossary', icon: <Layers size={15} />, badge: dueCount > 0 ? `${dueCount}` : undefined },
    { id: 'tutor', label: 'AI Tutor', icon: <MessageSquare size={15} /> },
  ];

  const labLabels: Record<string, string> = {
    distribution: isDutch ? 'Verdelingen & p-waarde' : 'Distributions & p',
    power: 'Power (α vs β)',
    regression: isDutch ? 'Correlatie & OLS' : 'Regression (OLS)',
    anova: 'One-Way ANOVA',
    twoway: isDutch ? 'Two-Way ANOVA & Interactie' : 'Two-Way ANOVA',
    bayes: isDutch ? 'Bayes & Fisher Z' : 'Bayes & Fisher Z',
    'concept-map': isDutch ? 'Conceptenkaart' : 'Concept Map',
  };

  const starterPrompts = isDutch
    ? [
        'Leg dit hoofdstuk uit alsof ik het aan een vriend vertel.',
        'Welke SPSS-stappen en assumpties worden vaak op het tentamen gevraagd?',
        'Geef me één oefenvraag om te checken of ik dit echt snap.',
        'Hoe rapporteer ik dit resultaat correct in APA 7?',
      ]
    : [
        'Explain this chapter simply using an everyday psychology example.',
        'What are the top exam traps and assumptions for this topic?',
        'Quiz me with one short question to test my understanding.',
        'How should I report this finding in APA 7th style?',
      ];

  return (
    <ExamTermsProvider terms={book.examTerms} onSelectTerm={(item) => setActiveTermModal(item)}>
    <div className="h-full flex flex-col overflow-hidden">
      {/* Top sticky book header */}
      <header className="shrink-0 border-b border-[var(--border)] bg-[var(--bg-card)]/90 backdrop-blur-sm px-6 pt-4 pb-0">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-wrap items-start justify-between gap-4 pb-3">
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2 text-[11px] text-[var(--text-muted)] mb-0.5">
                <span className="font-mono uppercase tracking-wider px-2 py-0.5 rounded bg-[var(--accent-soft)] text-[var(--accent)] font-semibold">
                  {book.language.toUpperCase()}
                </span>
                <span className="inline-flex items-center gap-1">
                  <Clock size={12} /> ~{Math.round((book.estimatedTotalMinutes || 180) / 60 * 10) / 10}h study
                </span>
                <span>·</span>
                <span>{book.modelUsed}</span>
              </div>
              <h1 className="text-2xl font-semibold text-[var(--text-primary)] truncate">{book.title}</h1>
            </div>

            <div className="flex items-center gap-3 shrink-0">
              <div className="hidden sm:flex flex-col items-end">
                <div className="text-[11px] text-[var(--text-muted)] font-medium">
                  {overallPct}% {isDutch ? 'beheerst' : 'mastered'} ({doneItems}/{totalItems})
                </div>
                <div className="w-36 h-1.5 rounded-full bg-[var(--bg-subtle)] overflow-hidden mt-1">
                  <div className="h-full bg-[var(--accent)] transition-all duration-300" style={{ width: `${overallPct}%` }} />
                </div>
              </div>
              <button
                onClick={() => setAddChapterOpen(true)}
                className="px-3.5 py-2 rounded-xl bg-[var(--accent)] text-[var(--accent-text)] hover:bg-[var(--accent-hover)] text-xs font-semibold inline-flex items-center gap-1 cursor-pointer transition"
              >
                <Plus size={14} />
                {isDutch ? 'Hoofdstuk' : 'Chapter'}
              </button>
              <button
                onClick={onManageSources}
                className="px-3.5 py-2 rounded-xl border border-[var(--border)] bg-[var(--bg-subtle)] hover:border-[var(--border-strong)] text-xs font-medium inline-flex items-center gap-1.5 cursor-pointer"
              >
                <Settings2 size={14} />
                {isDutch ? 'Bronnen / Vernieuw' : 'Sources / Regenerate'}
              </button>
            </div>
          </div>

          {/* Nav Tabs */}
          <nav className="flex gap-1 overflow-x-auto -mb-px">
            {tabs.map((t) => {
              const active = tab === t.id;
              return (
                <button
                  key={t.id}
                  onClick={() => setTab(t.id)}
                  className={`px-2.5 sm:px-3 py-2.5 text-xs font-medium border-b-2 inline-flex items-center gap-1.5 whitespace-nowrap transition cursor-pointer ${
                    active
                      ? 'border-[var(--accent)] text-[var(--accent)]'
                      : 'border-transparent text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  {t.icon}
                  {t.label}
                  {t.badge && (
                    <span className="ml-0.5 px-1.5 py-0.2 rounded-full text-[10px] font-semibold bg-[var(--bg-subtle)] text-[var(--text-secondary)]">
                      {t.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>
      </header>

      {/* Content area */}
      <main className="flex-1 overflow-y-auto px-6 py-7">
        <div className="max-w-6xl mx-auto">
          {/* --- TAB 1: OVERVIEW & READING LIST --- */}
          {tab === 'overview' && (
            <div className="space-y-7">
              <div className="paper-card rounded-2xl p-7 space-y-4">
                <p className="text-sm text-[var(--text-secondary)] italic">{book.subtitle}</p>
                <MathText text={book.overviewSummary} className="text-[15px] text-[var(--text-primary)] leading-relaxed" />
                {book.dataCoverageNote && (
                  <div className="rounded-xl bg-[var(--bg-subtle)] border border-[var(--border)] px-4 py-3 text-xs text-[var(--text-secondary)]">
                    <MathText text={book.dataCoverageNote} inline />
                  </div>
                )}
              </div>

              {/* Study Strategy */}
              {book.studyStrategy?.length > 0 && (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3">
                  {book.studyStrategy.map((tip, i) => (
                    <div key={i} className="paper-card rounded-xl p-4 space-y-2">
                      <div className="text-[10px] font-mono uppercase tracking-wider text-[var(--accent)] font-semibold">
                        Step {i + 1}
                      </div>
                      <MathText text={tip} className="text-xs text-[var(--text-secondary)] leading-relaxed" inline />
                    </div>
                  ))}
                </div>
              )}

              {/* Mandatory Reading List */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <h2 className="text-2xl font-semibold">
                    {isDutch ? 'Verplichte Literatuurlijst' : 'Mandatory Reading List'}
                  </h2>
                  <span className="text-xs text-[var(--text-muted)] font-mono">
                    {progress.completedReadingIds.filter((id) => book.readingList.some((r) => r.id === id)).length} / {book.readingList.length} completed
                  </span>
                </div>

                <div className="space-y-2.5">
                  {book.readingList.map((item) => {
                    const done = progress.completedReadingIds.includes(item.id);
                    return (
                      <div
                        key={item.id}
                        className={`paper-card rounded-xl p-4 flex items-start gap-4 transition ${done ? 'opacity-70' : ''}`}
                      >
                        <button
                          onClick={() => toggleReading(item.id)}
                          className={`mt-0.5 w-6 h-6 rounded-full border-2 flex items-center justify-center shrink-0 cursor-pointer transition ${
                            done
                              ? 'bg-[var(--accent)] border-[var(--accent)] text-[var(--accent-text)]'
                              : 'border-[var(--border-strong)] hover:border-[var(--accent)]'
                          }`}
                        >
                          {done && <Check size={14} strokeWidth={3} />}
                        </button>
                        <div className="flex-1 min-w-0 space-y-1.5">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className={`font-semibold text-sm ${done ? 'line-through text-[var(--text-muted)]' : ''}`}>
                              {item.title}
                            </span>
                            <span
                              className={`text-[10px] uppercase tracking-wider font-semibold px-2 py-0.5 rounded-full ${
                                item.priority === 'mandatory'
                                  ? 'bg-[var(--warm-soft)] text-[var(--warm)]'
                                  : 'bg-[var(--bg-subtle)] text-[var(--text-muted)]'
                              }`}
                            >
                              {item.priority}
                            </span>
                          </div>
                          <div className="text-xs text-[var(--text-muted)]">
                            {item.authorOrSource} · ~{item.estimatedMinutes} min
                          </div>
                          {item.focusPoints?.length > 0 && (
                            <ul className="text-xs text-[var(--text-secondary)] space-y-1 pt-1 list-disc pl-4">
                              {item.focusPoints.map((fp, i) => (
                                <li key={i}>
                                  <MathText text={fp} inline />
                                </li>
                              ))}
                            </ul>
                          )}
                        </div>
                        <button
                          onClick={() => jumpToChapter(item.chapterId)}
                          className="shrink-0 px-3 py-1.5 rounded-lg text-xs font-medium bg-[var(--accent-soft)] text-[var(--accent)] hover:opacity-85 inline-flex items-center gap-1 cursor-pointer"
                        >
                          {isDutch ? 'Open' : 'Read'}
                          <ChevronRight size={13} />
                        </button>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Quick Chapter Cards */}
              <div className="space-y-3">
                <h2 className="text-2xl font-semibold">{isDutch ? 'Hoofdstukken' : 'Chapters'}</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {book.chapters.map((ch) => {
                    const done = progress.completedChapterIds.includes(ch.id);
                    return (
                      <button
                        key={ch.id}
                        onClick={() => jumpToChapter(ch.id)}
                        className="paper-card rounded-2xl p-5 text-left hover:border-[var(--accent)] transition flex flex-col gap-2 cursor-pointer"
                      >
                        <div className="flex items-center justify-between text-[11px]">
                          <span className="font-mono font-semibold text-[var(--accent)]">
                            Chapter {ch.number}
                          </span>
                          {done && (
                            <span className="text-[var(--success)] inline-flex items-center gap-1 font-medium">
                              <CheckCircle2 size={13} /> Mastered
                            </span>
                          )}
                        </div>
                        <h3 className="text-lg font-semibold leading-snug">{ch.title}</h3>
                        <p className="text-xs text-[var(--text-secondary)] line-clamp-2 flex-1">{ch.subtitle}</p>
                        <div className="text-[11px] text-[var(--text-muted)] pt-1 inline-flex items-center gap-1">
                          <Clock size={11} /> ~{ch.estimatedMinutes} min
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {/* --- TAB 2: CHAPTERS --- */}
          {tab === 'chapters' && activeChapter && (
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 items-start">
              {/* Chapter TOC */}
              <div className="lg:col-span-1 space-y-1.5 lg:sticky lg:top-0">
                <div className="text-[11px] font-semibold uppercase tracking-wider text-[var(--text-muted)] px-2 pb-1">
                  {isDutch ? 'Inhoudsopgave' : 'Table of Contents'}
                </div>
                {book.chapters.map((ch) => {
                  const active = ch.id === activeChapter.id;
                  const done = progress.completedChapterIds.includes(ch.id);
                  return (
                    <button
                      key={ch.id}
                      onClick={() => {
                        setActiveChapterId(ch.id);
                        setExpandError(null);
                      }}
                      className={`w-full text-left px-3 py-2.5 rounded-xl text-xs transition flex items-start gap-2.5 cursor-pointer ${
                        active
                          ? 'bg-[var(--bg-card)] border border-[var(--border-strong)] shadow-sm text-[var(--accent)] font-semibold'
                          : 'text-[var(--text-secondary)] hover:bg-[var(--bg-subtle)] border border-transparent'
                      }`}
                    >
                      <span className="font-mono text-[11px] opacity-70 mt-0.5">{ch.number}.</span>
                      <span className="flex-1 leading-snug">{ch.title}</span>
                      {done && <CheckCircle2 size={14} className="text-[var(--success)] shrink-0 mt-0.5" />}
                    </button>
                  );
                })}
                <button
                  onClick={() => setAddChapterOpen(true)}
                  className="w-full mt-2 px-3 py-2 rounded-xl border border-dashed border-[var(--border-strong)] text-xs font-medium text-[var(--accent)] hover:bg-[var(--accent-soft)] inline-flex items-center justify-center gap-1.5 cursor-pointer transition"
                >
                  <Plus size={13} />
                  {isDutch ? 'Hoofdstuk uit PDF' : 'Add chapter PDF'}
                </button>
              </div>

              {/* Textbook Page */}
              <article className="lg:col-span-3 paper-card rounded-2xl p-7 sm:p-9 space-y-7">
                <div className="space-y-2 border-b border-[var(--border)] pb-5">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[var(--text-muted)]">
                    <span className="font-mono font-semibold text-[var(--accent)] uppercase tracking-wider">
                      Chapter {activeChapter.number} · ~{activeChapter.estimatedMinutes} min
                    </span>
                    <button
                      onClick={() => toggleChapterDone(activeChapter.id)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-medium inline-flex items-center gap-1.5 border cursor-pointer transition ${
                        progress.completedChapterIds.includes(activeChapter.id)
                          ? 'bg-[var(--success-soft)] border-[var(--success)]/30 text-[var(--success)]'
                          : 'bg-[var(--bg-subtle)] border-[var(--border)] text-[var(--text-secondary)] hover:border-[var(--accent)]'
                      }`}
                    >
                      <CheckCircle2 size={14} />
                      {progress.completedChapterIds.includes(activeChapter.id)
                        ? isDutch ? 'Hoofdstuk beheerst' : 'Chapter Mastered'
                        : isDutch ? 'Markeer als beheerst' : 'Mark Mastered'}
                    </button>
                  </div>
                  <h2 className="text-3xl font-semibold text-[var(--text-primary)]">{activeChapter.title}</h2>
                  <p className="text-base text-[var(--text-secondary)]">
                    <MathText text={activeChapter.subtitle} inline />
                  </p>
                  {/* Quick-jump navigation pills */}
                  <div className="flex flex-wrap gap-1.5 pt-3">
                    {[
                      activeChapter.visuals?.length ? { id: 'sec-visuals', label: isDutch ? 'Visueel' : 'Visuals' } : null,
                      activeChapter.sections?.length ? { id: 'sec-explanation', label: isDutch ? 'Uitleg stap voor stap' : 'Step-by-step' } : null,
                      activeChapter.formulas?.length ? { id: 'sec-formulas', label: isDutch ? 'Formules' : 'Formulas' } : null,
                      activeChapter.keyTakeaways?.length ? { id: 'sec-takeaways', label: isDutch ? 'Kernpunten' : 'Takeaways' } : null,
                      activeChapter.lectureHighlights?.length ? { id: 'sec-lecture', label: isDutch ? 'College-accent' : 'Lecture' } : null,
                      activeChapter.practicalNotes?.length ? { id: 'sec-practical', label: isDutch ? 'Practicum & JASP' : 'Practical' } : null,
                      activeChapter.selfChecks?.length ? { id: 'sec-checks', label: isDutch ? 'Snelle check' : 'Check' } : null,
                    ]
                      .filter((x): x is { id: string; label: string } => Boolean(x))
                      .map((item) => (
                        <button
                          key={item.id}
                          onClick={() => document.getElementById(item.id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })}
                          className="px-2.5 py-1 rounded-full text-[11px] font-medium border border-[var(--border)] bg-[var(--bg-subtle)]/70 text-[var(--text-secondary)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition cursor-pointer"
                        >
                          {item.label}
                        </button>
                      ))}
                  </div>
                </div>

                {/* Official Exam Terms in this Chapter */}
                {chapterExamTerms.length > 0 && (
                  <div className="rounded-2xl border border-[var(--border)] bg-[var(--math-bg)] p-4 space-y-2.5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-xs font-semibold uppercase tracking-wider text-[var(--accent)]">
                        Tentamenbegrippen in dit hoofdstuk ({chapterExamTerms.length})
                      </span>
                      <span className="text-[11px] text-[var(--text-muted)]">
                        Klik op elk onderstreept begrip in de tekst (of hieronder) voor een rustige uitleg
                      </span>
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {chapterExamTerms.map((t) => (
                        <button
                          key={`${t.session}-${t.term}`}
                          type="button"
                          onClick={() => setActiveTermModal(t)}
                          className="inline-flex items-center px-2.5 py-0.5 rounded-md bg-[var(--math-inline-bg)] border border-[var(--accent)]/20 hover:border-[var(--accent)]/55 text-[11.5px] font-medium text-[var(--text-primary)] cursor-pointer transition"
                        >
                          {t.term}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* 1. Big Picture Summary */}
                <div
                  id="sec-summary"
                  className={`space-y-2.5 scroll-mt-6 transition-all ${
                    highlightedAnchor === 'sec-summary'
                      ? 'rounded-2xl ring-2 ring-[var(--accent)]/60 bg-[var(--accent-soft)]/30 p-4 -mx-4'
                      : ''
                  }`}
                >
                  {renderAnchorBanner('sec-summary')}
                  <div className="text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                    {isDutch ? 'In het kort — Rustig beginnen' : 'Big Picture'}
                  </div>
                  <MathText text={activeChapter.summary} className="text-[15.5px] leading-[1.75]" />
                </div>

                {/* 2. Intuition Box */}
                <div className="rounded-2xl bg-[var(--accent-soft)] border border-[var(--accent)]/20 p-6 space-y-2.5">
                  <div className="text-xs font-semibold uppercase tracking-wider text-[var(--accent)] flex items-center gap-1.5">
                    <Lightbulb size={15} />
                    {isDutch ? 'Intuïtie — Waarom werkt dit?' : 'Intuition — Why this works'}
                  </div>
                  <MathText text={activeChapter.intuition} className="text-[15px] leading-[1.75] text-[var(--text-primary)]" />
                </div>

                {/* 3. Visual Diagrams (for visual learners) */}
                {activeChapter.visuals && activeChapter.visuals.length > 0 && (
                  <div id="sec-visuals" className="space-y-4 scroll-mt-6">
                    <div className="text-xs font-semibold uppercase tracking-wider text-[var(--accent)]">
                      {isDutch ? 'Visueel in beeld' : 'Visual Guide'}
                    </div>
                    {activeChapter.visuals.map((v) => (
                      <ChapterVisual
                        key={v.id}
                        visualId={v.id}
                        caption={v.caption}
                        linkedLab={v.linkedLab}
                        isDutch={isDutch}
                        onOpenLab={(labId) => {
                          setActiveLab(labId);
                          setTab('labs');
                        }}
                      />
                    ))}
                  </div>
                )}

                {/* 4. Sections — Step-by-step explanation from 0 */}
                <div id="sec-explanation" className="space-y-8 scroll-mt-6">
                  {activeChapter.sections.map((sec, idx) => {
                    const secAnchor = `sec-section-${idx}`;
                    const isHi = highlightedAnchor === secAnchor;
                    return (
                    <section
                      key={idx}
                      id={secAnchor}
                      className={`space-y-3 scroll-mt-6 transition-all ${
                        isHi
                          ? 'rounded-2xl ring-2 ring-[var(--accent)]/60 bg-[var(--accent-soft)]/30 p-5 -mx-5'
                          : ''
                      }`}
                    >
                      {renderAnchorBanner(secAnchor)}
                      <h3 className="text-xl font-semibold text-[var(--text-primary)]">{sec.heading}</h3>
                      <MathText text={sec.body} className="text-[15.5px] text-[var(--text-primary)] leading-[1.8]" />
                      {sec.calloutBody && (() => {
                        const title = sec.calloutTitle || '';
                        const isLectureCallout = title.startsWith('🎓');
                        const isWarningCallout = /valkuil|pas op|waarschuwing|fout|trap|caution|warning|verschil/i.test(title);
                        const boxClass = isLectureCallout
                          ? 'mt-3 rounded-xl bg-[var(--lecture-soft)] border border-[var(--lecture)]/25 p-5 space-y-1.5'
                          : isWarningCallout
                          ? 'mt-3 rounded-xl bg-[var(--warm-soft)] border border-[var(--warm)]/25 p-5 space-y-1.5'
                          : 'mt-3 rounded-r-xl rounded-l-sm bg-[var(--calm-soft)] border border-[var(--calm-border)] border-l-[3px] border-l-[var(--calm)] p-5 space-y-1.5';
                        const titleClass = isLectureCallout
                          ? 'text-xs font-semibold text-[var(--lecture)] uppercase tracking-wide'
                          : isWarningCallout
                          ? 'text-xs font-semibold text-[var(--warm)] uppercase tracking-wide'
                          : 'text-xs font-semibold text-[var(--calm)] uppercase tracking-wide';
                        return (
                          <div className={boxClass}>
                            {sec.calloutTitle && (
                              <div className={titleClass}>
                                {sec.calloutTitle}
                              </div>
                            )}
                            <MathText text={sec.calloutBody} className="text-sm leading-[1.7] text-[var(--text-primary)]" />
                          </div>
                        );
                      })()}
                    </section>
                    );
                  })}
                </div>

                {/* 5. Formulas */}
                {activeChapter.formulas?.length > 0 && (
                  <div
                    id="sec-formulas"
                    className={`space-y-4 scroll-mt-6 transition-all ${
                      highlightedAnchor === 'sec-formulas'
                        ? 'rounded-2xl ring-2 ring-[var(--accent)]/60 bg-[var(--accent-soft)]/30 p-4 -mx-4'
                        : ''
                    }`}
                  >
                    {renderAnchorBanner('sec-formulas')}
                    <h3 className="text-xl font-semibold">{isDutch ? 'Formuleblad — Rustig uitgepakt' : 'Key Formulas'}</h3>
                    <div className="grid grid-cols-1 gap-4">
                      {activeChapter.formulas.map((f, i) => (
                        <div key={i} className="rounded-xl border border-[var(--border)] bg-[var(--bg-page)] p-5 space-y-2.5">
                          <div className="text-xs font-semibold text-[var(--accent)]"><MathText text={f.name} inline /></div>
                          <FormulaBlock latex={f.latex} className="text-base" />
                          <div className="text-sm leading-[1.7] text-[var(--text-secondary)]">
                            <MathText text={f.explanation} inline />
                          </div>
                          <div className="text-xs leading-[1.6] text-[var(--text-muted)] pt-1 border-t border-[var(--border)]/60">
                            <strong>{isDutch ? 'Wanneer gebruiken:' : 'When to use:'}</strong>{' '}
                            <MathText text={f.whenToUse} inline />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* 6. Key Takeaways */}
                <div
                  id="sec-takeaways"
                  className={`rounded-2xl bg-[var(--bg-subtle)] border border-[var(--border)] p-6 space-y-3 scroll-mt-6 transition-all ${
                    highlightedAnchor === 'sec-takeaways'
                      ? 'ring-2 ring-[var(--accent)]/60'
                      : ''
                  }`}
                >
                  {renderAnchorBanner('sec-takeaways')}
                  <div className="text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                    {isDutch ? 'Kernpunten voor het tentamen' : 'Key Takeaways'}
                  </div>
                  <ul className="space-y-3 text-sm leading-[1.7] list-disc pl-5">
                    {activeChapter.keyTakeaways.map((kt, i) => (
                      <li key={i}>
                        <MathText text={kt} inline />
                      </li>
                    ))}
                  </ul>
                </div>

                {/* 7. Lecture Highlights (College-accent) */}
                {activeChapter.lectureHighlights && activeChapter.lectureHighlights.length > 0 && (
                  <div
                    id="sec-lecture"
                    className={`space-y-4 scroll-mt-6 transition-all ${
                      highlightedAnchor === 'sec-lecture'
                        ? 'rounded-2xl ring-2 ring-[var(--accent)]/60 p-2 -mx-2'
                        : ''
                    }`}
                  >
                    {renderAnchorBanner('sec-lecture')}
                    {activeChapter.lectureHighlights.map((lh, i) => (
                      <div
                        key={i}
                        className="rounded-2xl bg-[var(--lecture-soft)] border border-[var(--lecture)]/25 p-6 space-y-3.5"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div className="text-xs font-semibold uppercase tracking-wider text-[var(--lecture)] flex items-center gap-1.5">
                            <GraduationCap size={15} />
                            <span>{isDutch ? 'College-accent' : 'Lecture Focus'} · {lh.title}</span>
                          </div>
                          <span className="font-mono text-[10.5px] font-semibold px-2.5 py-0.5 rounded-full bg-[var(--bg-card)]/80 border border-[var(--lecture)]/25 text-[var(--lecture)]">
                            {lh.lectureRef}
                          </span>
                        </div>
                        {lh.intro && (
                          <MathText text={lh.intro} className="text-sm leading-[1.75] text-[var(--text-primary)]" />
                        )}
                        <ul className="space-y-3 text-sm leading-[1.7] list-disc pl-5 text-[var(--text-primary)]">
                          {lh.points.map((pt, j) => (
                            <li key={j}>
                              <MathText text={pt} inline />
                            </li>
                          ))}
                        </ul>
                        {lh.examTip && (
                          <div className="rounded-xl bg-[var(--bg-card)]/75 border border-[var(--lecture)]/20 px-4 py-3 text-xs leading-[1.65] text-[var(--text-primary)]">
                            <strong className="text-[var(--lecture)]">{isDutch ? 'Tentamentip:' : 'Exam tip:'}</strong>{' '}
                            <MathText text={lh.examTip} inline />
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                )}

                {/* 8. Practical Notes (Practicum & JASP-check) */}
                {activeChapter.practicalNotes && activeChapter.practicalNotes.length > 0 && (
                  <div
                    id="sec-practical"
                    className={`space-y-4 scroll-mt-6 transition-all ${
                      highlightedAnchor === 'sec-practical'
                        ? 'rounded-2xl ring-2 ring-[var(--accent)]/60 p-2 -mx-2'
                        : ''
                    }`}
                  >
                    {renderAnchorBanner('sec-practical')}
                    {activeChapter.practicalNotes.map((pn, i) => (
                      <div
                        key={i}
                        className="rounded-2xl bg-[var(--success-soft)] border border-[var(--success)]/25 p-6 space-y-3.5"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div className="text-xs font-semibold uppercase tracking-wider text-[var(--success)] flex items-center gap-1.5">
                            <FlaskConical size={15} />
                            <span>{isDutch ? 'Practicum & JASP-check' : 'Practical & JASP Check'} · {pn.title}</span>
                          </div>
                          <span className="font-mono text-[10.5px] font-semibold px-2.5 py-0.5 rounded-full bg-[var(--bg-card)]/80 border border-[var(--success)]/25 text-[var(--success)]">
                            {pn.practicalRef}
                          </span>
                        </div>
                        {pn.intro && (
                          <MathText text={pn.intro} className="text-sm leading-[1.75] text-[var(--text-primary)]" />
                        )}
                        {pn.jaspSteps && (
                          <div className="rounded-xl bg-[var(--bg-card)]/80 border border-[var(--success)]/20 px-4 py-3 text-xs text-[var(--text-primary)] leading-[1.7]">
                            <strong className="text-[var(--success)] font-mono">JASP:</strong>{' '}
                            <MathText text={pn.jaspSteps} inline />
                          </div>
                        )}
                        <ul className="space-y-3 text-sm leading-[1.7] list-disc pl-5 text-[var(--text-primary)]">
                          {pn.points.map((pt, j) => (
                            <li key={j}>
                              <MathText text={pt} inline />
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                )}

                {/* 9. Psychology Research Example */}
                {activeChapter.psychologyExample && (
                  <div
                    id="sec-example"
                    className={`rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-subtle)]/50 p-6 space-y-3 scroll-mt-6 transition-all ${
                      highlightedAnchor === 'sec-example'
                        ? 'ring-2 ring-[var(--accent)]/60'
                        : ''
                    }`}
                  >
                    {renderAnchorBanner('sec-example')}
                    <div className="text-xs font-semibold uppercase tracking-wider text-[var(--accent)]">
                      {isDutch ? 'Psychologie in de praktijk' : 'Psychology Research Example'} · {activeChapter.psychologyExample.title}
                    </div>
                    <MathText text={activeChapter.psychologyExample.scenario} className="text-sm leading-[1.75]" />
                    <MathText text={activeChapter.psychologyExample.interpretation} className="text-sm leading-[1.75] text-[var(--text-secondary)]" />
                    {activeChapter.psychologyExample.spssOrOutputTip && (
                      <div className="rounded-lg bg-[var(--bg-card)] border border-[var(--border)] px-4 py-3 text-xs leading-[1.65] font-mono text-[var(--text-primary)]">
                        <MathText text={activeChapter.psychologyExample.spssOrOutputTip} inline />
                      </div>
                    )}
                  </div>
                )}

                {/* 10. Common Pitfalls */}
                {activeChapter.commonPitfalls?.length > 0 && (
                  <div
                    id="sec-pitfalls"
                    className={`rounded-2xl bg-[var(--danger-soft)] border border-[var(--danger)]/20 p-6 space-y-3 scroll-mt-6 transition-all ${
                      highlightedAnchor === 'sec-pitfalls'
                        ? 'ring-2 ring-[var(--accent)]/60'
                        : ''
                    }`}
                  >
                    {renderAnchorBanner('sec-pitfalls')}
                    <div className="text-xs font-semibold uppercase tracking-wider text-[var(--danger)] flex items-center gap-1.5">
                      <AlertTriangle size={14} />
                      {isDutch ? 'Veelgemaakte tentamenfouten' : 'Common Exam Pitfalls'}
                    </div>
                    <ul className="space-y-2.5 text-sm leading-[1.7] list-disc pl-5 text-[var(--text-primary)]">
                      {activeChapter.commonPitfalls.map((p, i) => (
                        <li key={i}>
                          <MathText text={p} inline />
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* 11. Self-checks */}
                {activeChapter.selfChecks?.length > 0 && (
                  <div id="sec-checks" className="space-y-3 scroll-mt-6">
                    <h3 className="text-lg font-semibold">{isDutch ? 'Snelle check — Kijken of het geland is' : 'Quick Self-Check'}</h3>
                    {activeChapter.selfChecks.map((sc, i) => {
                      const key = `${activeChapter.id}-${i}`;
                      const shown = revealedChecks[key];
                      return (
                        <div key={key} className="rounded-xl border border-[var(--border)] bg-[var(--bg-page)] p-5 space-y-2.5">
                          <MathText text={sc.question} className="text-sm font-medium leading-[1.65]" inline />
                          <div className="block">
                            <button
                              onClick={() => setRevealedChecks((p) => ({ ...p, [key]: !p[key] }))}
                              className="text-xs font-medium text-[var(--accent)] hover:underline cursor-pointer"
                            >
                              {shown ? (isDutch ? 'Verberg antwoord' : 'Hide answer') : (isDutch ? 'Toon antwoord' : 'Reveal answer')}
                            </button>
                          </div>
                          {shown && (
                            <div className="pt-2.5 border-t border-[var(--border)] text-sm leading-[1.7] text-[var(--text-secondary)]">
                              <MathText text={sc.answer} />
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                )}

                {/* On-Demand AI Deep Dive */}
                {activeChapter.deepDive ? (
                  <div className="rounded-2xl border-2 border-[var(--accent)]/30 bg-[var(--accent-soft)]/50 p-6 space-y-4">
                    <div className="flex items-center gap-2 text-xs font-semibold text-[var(--accent)] uppercase tracking-wider">
                      <Sparkles size={14} /> {activeChapter.deepDive.title}
                    </div>
                    <MathText text={activeChapter.deepDive.intuitionBoost} className="text-sm" />
                    <div className="rounded-xl bg-[var(--bg-card)] border border-[var(--border)] p-4">
                      <MathText text={activeChapter.deepDive.workedWalkthrough} className="text-sm" />
                    </div>
                  </div>
                ) : (
                  <div className="pt-2 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border)]">
                    <span className="text-xs text-[var(--text-muted)]">
                      {isDutch
                        ? 'Wil je een extra uitgewerkt voorbeeld en intuïtie-boost voor dit hoofdstuk?'
                        : 'Want an extra worked walkthrough & intuition boost for this chapter?'}
                    </span>
                    <button
                      onClick={handleExpandChapter}
                      disabled={expandingChapterId === activeChapter.id}
                      className="px-4 py-2 rounded-xl bg-[var(--bg-subtle)] border border-[var(--border-strong)] hover:border-[var(--accent)] text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
                    >
                      {expandingChapterId === activeChapter.id ? (
                        <Loader2 size={13} className="animate-spin" />
                      ) : (
                        <Sparkles size={13} className="text-[var(--accent)]" />
                      )}
                      {isDutch ? 'Verdiep hoofdstuk (AI)' : 'Deep-Dive Chapter (AI)'}
                    </button>
                  </div>
                )}

                {expandError && <div className="text-xs text-[var(--danger)]">{expandError}</div>}

                {/* Chapter practice & next chapter */}
                {(() => {
                  const idx = book.chapters.findIndex((c) => c.id === activeChapter.id);
                  const next = book.chapters[idx + 1];
                  const chapterQuizCount = book.quiz.filter(
                    (q) => q.chapterId === activeChapter.id
                  ).length;
                  if (!next && chapterQuizCount === 0) return null;
                  return (
                    <div className="pt-4 border-t border-[var(--border)] flex flex-wrap items-center justify-between gap-3">
                      {chapterQuizCount > 0 ? (
                        <button
                          onClick={() => practiceChapterQuiz(activeChapter.id)}
                          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[var(--accent-soft)] border border-[var(--accent)]/30 text-[var(--accent)] text-sm font-semibold hover:bg-[var(--accent)] hover:text-[var(--accent-text)] transition cursor-pointer"
                        >
                          <HelpCircle size={15} />
                          {isDutch
                            ? `Oefen dit hoofdstuk (${chapterQuizCount} vragen)`
                            : `Practice this chapter (${chapterQuizCount} questions)`}
                        </button>
                      ) : (
                        <span />
                      )}
                      {next && (
                        <button
                          onClick={() => jumpToChapter(next.id)}
                          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[var(--accent)] text-[var(--accent-text)] text-sm font-medium hover:bg-[var(--accent-hover)] cursor-pointer ml-auto"
                        >
                          {isDutch ? 'Volgende:' : 'Next:'} {next.number}. {next.title}
                          <ArrowRight size={15} />
                        </button>
                      )}
                    </div>
                  );
                })()}
              </article>
            </div>
          )}

          {/* --- TAB 3: INTERACTIVE LABS --- */}
          {tab === 'labs' && (
            <div className="space-y-5">
              <div className="flex flex-wrap gap-2">
                {availableLabs.map((id) => (
                  <button
                    key={id}
                    onClick={() => setActiveLab(id)}
                    className={`px-4 py-2 rounded-xl text-xs font-semibold border cursor-pointer transition ${
                      activeLab === id
                        ? 'bg-[var(--accent)] text-[var(--accent-text)] border-[var(--accent)]'
                        : 'bg-[var(--bg-card)] text-[var(--text-secondary)] border-[var(--border)] hover:border-[var(--border-strong)]'
                    }`}
                  >
                    {labLabels[id] || id}
                  </button>
                ))}
              </div>

              {activeLab === 'distribution' && <DistributionLab isDutch={isDutch} />}
              {activeLab === 'power' && <PowerLab isDutch={isDutch} />}
              {activeLab === 'regression' && <RegressionLab isDutch={isDutch} />}
              {activeLab === 'anova' && <AnovaLab isDutch={isDutch} />}
              {activeLab === 'twoway' && <TwoWayLab isDutch={isDutch} />}
              {activeLab === 'bayes' && <BayesLab isDutch={isDutch} />}
              {activeLab === 'concept-map' && (
                <ConceptMapView
                  nodes={book.conceptMap?.nodes || []}
                  edges={book.conceptMap?.edges || []}
                  onJumpToChapter={jumpToChapter}
                  isDutch={isDutch}
                />
              )}
            </div>
          )}

          {/* --- TAB 4: DRILLS & QUIZ --- */}
          {tab === 'practice' && (() => {
            const practicalDrillCount = book.drills.filter((d) => Boolean(d.practicalRef)).length;
            const visibleDrills = book.drills.filter((d) => {
              if (practiceChapterFilter !== 'all' && d.chapterId !== practiceChapterFilter) return false;
              if (onlyPracticals && !d.practicalRef) return false;
              return true;
            });
            const officialPracticeCount = book.quiz.filter((q) => Boolean(q.isOfficialPractice)).length;
            const quizById = new Map(book.quiz.map((q) => [q.id, q]));
            const chapterNumberById = new Map(book.chapters.map((c) => [c.id, c.number]));
            const randomExamQuestions =
              randomExamIds.length > 0
                ? randomExamIds
                    .map((id) => quizById.get(id))
                    .filter((q): q is QuizQuestion => Boolean(q))
                : book.quiz;
            const visibleAllExamSize = randomExamQuestions.length;
            const visibleQuiz = onlyOfficialQuiz
              ? book.quiz.filter((q) => {
                  if (!q.isOfficialPractice) return false;
                  if (practiceChapterFilter !== 'all' && q.chapterId !== practiceChapterFilter) return false;
                  return true;
                })
              : practiceChapterFilter === 'all'
                ? randomExamQuestions
                : book.quiz.filter((q) => q.chapterId === practiceChapterFilter);
            const answeredCount = visibleQuiz.filter((q) => quizAnswers[q.id] !== undefined).length;
            const visibleCorrect = visibleQuiz.filter((q) => quizAnswers[q.id] === q.correctIndex).length;
            const visibleNotCorrect = visibleQuiz.length - visibleCorrect;
            const activeFilterCh =
              practiceChapterFilter !== 'all'
                ? book.chapters.find((c) => c.id === practiceChapterFilter)
                : undefined;
            const displayedQuiz =
              quizSubmitted && reviewFilter === 'wrong'
                ? visibleQuiz.filter((q) => quizAnswers[q.id] !== q.correctIndex)
                : quizSubmitted && reviewFilter === 'correct'
                  ? visibleQuiz.filter((q) => quizAnswers[q.id] === q.correctIndex)
                  : visibleQuiz;
            const questionNumberById = new Map(visibleQuiz.map((q, i) => [q.id, i + 1]));
            const optionLetters = ['A', 'B', 'C', 'D', 'E'];

            const retryVisibleQuiz = () => {
              setQuizAnswers((prev) => {
                const next = { ...prev };
                for (const q of visibleQuiz) delete next[q.id];
                return next;
              });
              setQuizSubmitted(false);
              setReviewFilter('all');
            };

            return (
            <div className="space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="inline-flex rounded-xl border border-[var(--border)] bg-[var(--bg-subtle)] p-1 gap-1">
                  <button
                    onClick={() => setPracticeMode('drills')}
                    className={`px-4 py-2 rounded-lg text-xs font-semibold cursor-pointer ${
                      practiceMode === 'drills' ? 'bg-[var(--bg-card)] text-[var(--accent)] shadow-sm' : 'text-[var(--text-secondary)]'
                    }`}
                  >
                    {isDutch ? `Uitgewerkte Opgaven (${visibleDrills.length})` : `Worked Drills (${visibleDrills.length})`}
                  </button>
                  <button
                    onClick={() => setPracticeMode('quiz')}
                    className={`px-4 py-2 rounded-lg text-xs font-semibold cursor-pointer ${
                      practiceMode === 'quiz' ? 'bg-[var(--bg-card)] text-[var(--accent)] shadow-sm' : 'text-[var(--text-secondary)]'
                    }`}
                  >
                    {isDutch ? `Tentamenquiz (${visibleQuiz.length})` : `Exam Quiz (${visibleQuiz.length})`}
                  </button>
                </div>

                {practiceMode === 'quiz' && quizSubmitted && (
                  <div className="px-3.5 py-1.5 rounded-xl bg-[var(--accent-soft)] border border-[var(--accent)]/25 text-xs font-mono font-bold text-[var(--accent)]">
                    Score: {visibleCorrect} / {visibleQuiz.length} ({visibleQuiz.length > 0 ? Math.round((visibleCorrect / visibleQuiz.length) * 100) : 0}%)
                  </div>
                )}
              </div>

              {/* Chapter / topic filter pills */}
              <div className="flex flex-wrap gap-1.5">
                <button
                  onClick={() => {
                    setPracticeChapterFilter('all');
                    setOnlyOfficialQuiz(false);
                    setQuizSubmitted(false);
                    setReviewFilter('all');
                  }}
                  className={`px-3 py-1 rounded-full text-[11px] font-medium border cursor-pointer transition ${
                    practiceChapterFilter === 'all' && !onlyOfficialQuiz
                      ? 'bg-[var(--accent)] text-[var(--accent-text)] border-[var(--accent)]'
                      : 'bg-[var(--bg-card)] text-[var(--text-secondary)] border-[var(--border)] hover:border-[var(--border-strong)]'
                  }`}
                >
                  {practiceMode === 'quiz'
                    ? isDutch
                      ? `Alle hoofdstukken (Proeftoets ${visibleAllExamSize})`
                      : `All chapters (Mock Exam ${visibleAllExamSize})`
                    : isDutch
                      ? 'Alle hoofdstukken'
                      : 'All chapters'}
                </button>
                {book.chapters.map((ch) => {
                  const chQuizCount = book.quiz.filter((q) => q.chapterId === ch.id).length;
                  return (
                    <button
                      key={ch.id}
                      onClick={() => {
                        setPracticeChapterFilter(ch.id);
                        setQuizSubmitted(false);
                        setReviewFilter('all');
                      }}
                      className={`px-2.5 py-1 rounded-full text-[11px] font-medium border cursor-pointer transition ${
                        practiceChapterFilter === ch.id
                          ? 'bg-[var(--accent)] text-[var(--accent-text)] border-[var(--accent)]'
                          : 'bg-[var(--bg-card)] text-[var(--text-secondary)] border-[var(--border)] hover:border-[var(--border-strong)]'
                      }`}
                    >
                      {practiceMode === 'quiz' ? `H${ch.number} (${chQuizCount})` : `H${ch.number}`}
                    </button>
                  );
                })}
                {practiceMode === 'drills' && practicalDrillCount > 0 && (
                  <button
                    onClick={() => setOnlyPracticals((v) => !v)}
                    className={`ml-auto px-3 py-1 rounded-full text-[11px] font-semibold border cursor-pointer inline-flex items-center gap-1 transition ${
                      onlyPracticals
                        ? 'bg-[var(--success)] text-white border-[var(--success)]'
                        : 'bg-[var(--success-soft)] text-[var(--success)] border-[var(--success)]/30 hover:border-[var(--success)]'
                    }`}
                  >
                    <FlaskConical size={12} />
                    {isDutch ? `Alleen Practica (${practicalDrillCount})` : `Practicals only (${practicalDrillCount})`}
                  </button>
                )}
                {practiceMode === 'quiz' && officialPracticeCount > 0 && (
                  <button
                    onClick={() => {
                      setOnlyOfficialQuiz((v) => !v);
                      setQuizSubmitted(false);
                      setReviewFilter('all');
                    }}
                    className={`ml-auto px-3 py-1 rounded-full text-[11px] font-semibold border cursor-pointer inline-flex items-center gap-1 transition ${
                      onlyOfficialQuiz
                        ? 'bg-[var(--accent)] text-[var(--accent-text)] border-[var(--accent)]'
                        : 'bg-[var(--accent-soft)] text-[var(--accent)] border-[var(--accent)]/30 hover:border-[var(--accent)]'
                    }`}
                  >
                    Officiële Oefenvragen ({officialPracticeCount})
                  </button>
                )}
              </div>

              {practiceMode === 'drills' ? (
                <div className="space-y-4">
                  {visibleDrills.map((dr) => {
                    const shownHints = hintLevel[dr.id] || 0;
                    const solOpen = Boolean(showSolution[dr.id]);
                    return (
                      <div key={dr.id} className="paper-card rounded-2xl p-6 space-y-4">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <h3 className="text-lg font-semibold">{dr.title}</h3>
                          <div className="flex items-center gap-1.5">
                            {dr.practicalRef && (
                              <span className="text-[11px] font-mono font-semibold px-2.5 py-0.5 rounded-full bg-[var(--success-soft)] border border-[var(--success)]/25 text-[var(--success)]">
                                {dr.practicalRef}
                              </span>
                            )}
                            <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-[var(--bg-subtle)] text-[var(--text-secondary)]">
                              {dr.difficulty}
                            </span>
                          </div>
                        </div>
                        <MathText text={dr.prompt} className="text-sm leading-relaxed" />
                        {dr.givenData && (
                          <div className="text-xs font-mono px-3 py-2 rounded-lg bg-[var(--bg-page)] border border-[var(--border)]">
                            {dr.givenData}
                          </div>
                        )}

                        {shownHints > 0 && (
                          <div className="space-y-2">
                            {dr.hints.slice(0, shownHints).map((h, i) => (
                              <div key={i} className="rounded-xl bg-[var(--warm-soft)] border border-[var(--warm)]/25 px-4 py-2.5 text-xs">
                                <strong className="text-[var(--warm)]">Hint {i + 1}:</strong>{' '}
                                <MathText text={h} inline />
                              </div>
                            ))}
                          </div>
                        )}

                        {solOpen && (
                          <div className="rounded-xl bg-[var(--accent-soft)] border border-[var(--accent)]/25 p-4 space-y-2">
                            <div className="text-xs font-semibold uppercase tracking-wider text-[var(--accent)]">
                              {isDutch ? 'Stapsgewijze uitwerking' : 'Step-by-step solution'}
                            </div>
                            {dr.solutionSteps.map((st, i) => (
                              <MathText key={i} text={st} className="text-sm" />
                            ))}
                            {dr.apaReport && (
                              <div className="mt-2 pt-2 border-t border-[var(--accent)]/20 text-xs font-mono">
                                <strong>APA 7:</strong> <MathText text={dr.apaReport} inline />
                              </div>
                            )}
                          </div>
                        )}

                        <div className="flex flex-wrap gap-2">
                          {shownHints < dr.hints.length && (
                            <button
                              onClick={() => setHintLevel((p) => ({ ...p, [dr.id]: shownHints + 1 }))}
                              className="px-3.5 py-1.5 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-subtle)] text-xs font-medium cursor-pointer"
                            >
                              {isDutch ? `Toon hint ${shownHints + 1}` : `Reveal hint ${shownHints + 1}`}
                            </button>
                          )}
                          <button
                            onClick={() => setShowSolution((p) => ({ ...p, [dr.id]: !solOpen }))}
                            className="px-3.5 py-1.5 rounded-lg bg-[var(--accent)] text-[var(--accent-text)] text-xs font-medium cursor-pointer"
                          >
                            {solOpen ? (isDutch ? 'Verberg uitwerking' : 'Hide solution') : (isDutch ? 'Toon volledige uitwerking' : 'Show full solution')}
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              ) : (
                <div className="space-y-4">
                  {/* Quiz control bar */}
                  <div className="rounded-2xl bg-[var(--bg-subtle)] border border-[var(--border)] p-4 flex flex-wrap items-center justify-between gap-3">
                    <div className="space-y-1">
                      <div className="text-sm font-semibold text-[var(--text-primary)]">
                        {onlyOfficialQuiz
                          ? isDutch
                            ? `Officiële voorbeeldvragen (${visibleQuiz.length})`
                            : `Official practice questions (${visibleQuiz.length})`
                          : practiceChapterFilter === 'all'
                            ? isDutch
                              ? `Willekeurige Proeftoets #${examRound} — ${visibleQuiz.length} vragen`
                              : `Random Mock Exam #${examRound} — ${visibleQuiz.length} questions`
                            : isDutch
                              ? `H${activeFilterCh?.number}: ${activeFilterCh?.title} — ${visibleQuiz.length} oefenvragen`
                              : `Ch ${activeFilterCh?.number}: ${activeFilterCh?.title} — ${visibleQuiz.length} questions`}
                      </div>
                      <div className="text-xs text-[var(--text-muted)] flex flex-wrap items-center gap-x-3 gap-y-1">
                        {practiceChapterFilter === 'all' && !onlyOfficialQuiz && (
                          <span>
                            {isDutch
                              ? `Gebalanceerde steekproef: ${perChapterExamCount} willekeurige vragen per hoofdstuk (uit ${book.quiz.length} vragen totaal)`
                              : `Balanced sample: ${perChapterExamCount} random questions per chapter (from ${book.quiz.length} total)`}
                          </span>
                        )}
                        <span className="font-mono font-semibold text-[var(--text-secondary)]">
                          {isDutch ? `Beantwoord: ${answeredCount} / ${visibleQuiz.length}` : `Answered: ${answeredCount} / ${visibleQuiz.length}`}
                        </span>
                        {progress.quizAttempts > 0 && practiceChapterFilter === 'all' && !onlyOfficialQuiz && (
                          <span>
                            {isDutch ? 'Beste proeftoets:' : 'Best mock exam:'}{' '}
                            <strong className="font-mono">{progress.quizBestScore}/{progress.quizTotal || visibleQuiz.length}</strong> ({progress.quizAttempts}×)
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      <button
                        onClick={() => setInstantFeedback((v) => !v)}
                        className={`px-3 py-1.5 rounded-xl border text-xs font-medium cursor-pointer transition ${
                          instantFeedback
                            ? 'bg-[var(--accent-soft)] border-[var(--accent)]/40 text-[var(--accent)] font-semibold'
                            : 'bg-[var(--bg-card)] border-[var(--border)] text-[var(--text-secondary)] hover:border-[var(--border-strong)]'
                        }`}
                      >
                        {instantFeedback
                          ? isDutch
                            ? '✓ Direct feedback aan'
                            : '✓ Instant feedback on'
                          : isDutch
                            ? 'Direct feedback per vraag'
                            : 'Instant feedback per question'}
                      </button>

                      {practiceChapterFilter === 'all' && !onlyOfficialQuiz && (
                        <button
                          onClick={() => startNewRandomExam()}
                          className="px-3.5 py-1.5 rounded-xl bg-[var(--accent)] text-[var(--accent-text)] text-xs font-semibold inline-flex items-center gap-1.5 hover:bg-[var(--accent-hover)] cursor-pointer transition"
                        >
                          <Shuffle size={13} />
                          {isDutch ? 'Start nieuwe willekeurige toets' : 'Start new random exam'}
                        </button>
                      )}

                      {quizSubmitted && (
                        <button
                          onClick={retryVisibleQuiz}
                          className="px-3 py-1.5 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-card)] text-xs font-medium inline-flex items-center gap-1 cursor-pointer"
                        >
                          <RotateCcw size={12} /> {isDutch ? 'Opnieuw proberen' : 'Retry'}
                        </button>
                      )}
                    </div>
                  </div>

                  {/* Toetsreview summary bar after submit */}
                  {quizSubmitted && (
                    <div className="rounded-2xl border border-[var(--accent)]/25 bg-[var(--accent-soft)]/50 p-4 flex flex-wrap items-center justify-between gap-3">
                      <div className="space-y-0.5">
                        <div className="text-sm font-semibold text-[var(--accent)]">
                          {isDutch ? 'Toetsreview geopend' : 'Exam review ready'} — {visibleCorrect} / {visibleQuiz.length} (
                          {visibleQuiz.length > 0 ? Math.round((visibleCorrect / visibleQuiz.length) * 100) : 0}%)
                        </div>
                        <div className="text-xs text-[var(--text-secondary)]">
                          {isDutch
                            ? 'Hieronder zie je bij elk fout antwoord waarom het niet klopt, en bij het juiste antwoord extra achtergrond.'
                            : 'Below you can inspect why each wrong option is incorrect and read deeper context for the right answer.'}
                        </div>
                      </div>
                      <div className="flex flex-wrap items-center gap-1.5">
                        <button
                          onClick={() => setReviewFilter('all')}
                          className={`px-3 py-1 rounded-full text-[11px] font-semibold border cursor-pointer ${
                            reviewFilter === 'all'
                              ? 'bg-[var(--accent)] text-[var(--accent-text)] border-[var(--accent)]'
                              : 'bg-[var(--bg-card)] border-[var(--border)] text-[var(--text-secondary)]'
                          }`}
                        >
                          {isDutch ? `Alle (${visibleQuiz.length})` : `All (${visibleQuiz.length})`}
                        </button>
                        <button
                          onClick={() => setReviewFilter('wrong')}
                          className={`px-3 py-1 rounded-full text-[11px] font-semibold border cursor-pointer ${
                            reviewFilter === 'wrong'
                              ? 'bg-[var(--danger)] text-white border-[var(--danger)]'
                              : 'bg-[var(--bg-card)] border-[var(--border)] text-[var(--danger)]'
                          }`}
                        >
                          {isDutch ? `Fout / overgeslagen (${visibleNotCorrect})` : `Wrong / skipped (${visibleNotCorrect})`}
                        </button>
                        <button
                          onClick={() => setReviewFilter('correct')}
                          className={`px-3 py-1 rounded-full text-[11px] font-semibold border cursor-pointer ${
                            reviewFilter === 'correct'
                              ? 'bg-[var(--success)] text-white border-[var(--success)]'
                              : 'bg-[var(--bg-card)] border-[var(--border)] text-[var(--success)]'
                          }`}
                        >
                          {isDutch ? `Goed (${visibleCorrect})` : `Correct (${visibleCorrect})`}
                        </button>
                      </div>
                    </div>
                  )}

                  {displayedQuiz.length === 0 && (
                    <div className="paper-card rounded-2xl p-6 text-center text-sm text-[var(--text-muted)]">
                      {isDutch
                        ? 'Geen vragen in dit filter — kies hierboven "Alle" om je volledige review te zien.'
                        : 'No questions match this filter.'}
                    </div>
                  )}

                  {displayedQuiz.map((q) => {
                    const origIdx = questionNumberById.get(q.id) || 1;
                    const picked = quizAnswers[q.id];
                    const isAnswered = picked !== undefined;
                    const isCorrect = picked === q.correctIndex;
                    const isRevealed = quizSubmitted || (instantFeedback && isAnswered);
                    const chNum = chapterNumberById.get(q.chapterId);

                    return (
                      <div key={q.id} className="paper-card rounded-2xl p-6 space-y-3.5">
                        <div className="flex flex-wrap items-start justify-between gap-2">
                          <div className="text-sm font-semibold flex-1 leading-relaxed">
                            <span className="font-mono text-[var(--accent)] mr-2">Q{origIdx}.</span>
                            <MathText text={q.question} inline />
                          </div>
                          <div className="flex flex-wrap items-center gap-1.5 shrink-0">
                            {isRevealed && practiceChapterFilter === 'all' && chNum !== undefined && (
                              <span className="px-2 py-0.5 rounded-full bg-[var(--bg-subtle)] border border-[var(--border)] text-[10.5px] font-mono font-semibold text-[var(--text-secondary)]">
                                H{chNum}
                              </span>
                            )}
                            {q.isOfficialPractice && (
                              <span className="px-2.5 py-0.5 rounded-full bg-[var(--accent-soft)] border border-[var(--accent)]/25 text-[10.5px] font-semibold text-[var(--accent)]">
                                Officieel Voorbeeld
                              </span>
                            )}
                            {isRevealed && (
                              <span
                                className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10.5px] font-semibold border ${
                                  !isAnswered
                                    ? 'bg-[var(--bg-subtle)] border-[var(--border)] text-[var(--text-muted)]'
                                    : isCorrect
                                      ? 'bg-[var(--success-soft)] border-[var(--success)]/30 text-[var(--success)]'
                                      : 'bg-[var(--danger-soft)] border-[var(--danger)]/30 text-[var(--danger)]'
                                }`}
                              >
                                {!isAnswered ? (
                                  isDutch ? 'Niet ingevuld' : 'Skipped'
                                ) : isCorrect ? (
                                  <>
                                    <CheckCircle2 size={11} /> {isDutch ? 'Goed' : 'Correct'}
                                  </>
                                ) : (
                                  <>
                                    <XCircle size={11} /> {isDutch ? 'Fout' : 'Incorrect'}
                                  </>
                                )}
                              </span>
                            )}
                          </div>
                        </div>

                        <div className="space-y-2.5">
                          {q.options.map((opt, oi) => {
                            const letter = optionLetters[oi] || String(oi + 1);
                            const isOptCorrect = oi === q.correctIndex;
                            const isPickedOpt = picked === oi;
                            const optExplanation = q.optionExplanations?.[oi];

                            if (!isRevealed) {
                              return (
                                <button
                                  key={oi}
                                  onClick={() => setQuizAnswers((p) => ({ ...p, [q.id]: oi }))}
                                  className={`w-full text-left px-4 py-2.5 rounded-xl border text-sm transition cursor-pointer flex items-start gap-2.5 ${
                                    isPickedOpt
                                      ? 'border-[var(--accent)] bg-[var(--accent-soft)] font-medium'
                                      : 'border-[var(--border)] bg-[var(--bg-page)] hover:border-[var(--accent)]'
                                  }`}
                                >
                                  <span
                                    className={`shrink-0 inline-flex items-center justify-center w-5 h-5 mt-0.5 rounded-md text-[11px] font-mono font-bold border ${
                                      isPickedOpt
                                        ? 'bg-[var(--accent)] text-[var(--accent-text)] border-[var(--accent)]'
                                        : 'bg-[var(--bg-subtle)] text-[var(--text-secondary)] border-[var(--border)]'
                                    }`}
                                  >
                                    {letter}
                                  </span>
                                  <span className="flex-1">
                                    <MathText text={opt} inline />
                                  </span>
                                </button>
                              );
                            }

                            let cardCls = 'border-[var(--border)] bg-[var(--bg-page)]/70';
                            let badgeText = isDutch ? '✗ Onjuist' : '✗ Incorrect';
                            let badgeCls = 'text-[var(--text-muted)] bg-[var(--bg-subtle)] border-[var(--border)]';

                            if (isOptCorrect) {
                              cardCls = 'border-[var(--success)]/50 bg-[var(--success-soft)]/70';
                              badgeText = isPickedOpt
                                ? isDutch
                                  ? '✓ Jouw keuze · Juist'
                                  : '✓ Your choice · Correct'
                                : isDutch
                                  ? '✓ Juist antwoord'
                                  : '✓ Correct answer';
                              badgeCls = 'text-[var(--success)] bg-[var(--bg-card)] border-[var(--success)]/30';
                            } else if (isPickedOpt) {
                              cardCls = 'border-[var(--danger)]/50 bg-[var(--danger-soft)]/70';
                              badgeText = isDutch ? '✗ Jouw keuze · Onjuist' : '✗ Your choice · Incorrect';
                              badgeCls = 'text-[var(--danger)] bg-[var(--bg-card)] border-[var(--danger)]/30';
                            }

                            return (
                              <div key={oi} className={`w-full rounded-xl border px-4 py-3 space-y-1.5 ${cardCls}`}>
                                <div className="flex flex-wrap items-start justify-between gap-2">
                                  <div className="flex items-start gap-2.5 flex-1 text-sm font-medium">
                                    <span className="shrink-0 inline-flex items-center justify-center w-5 h-5 mt-0.5 rounded-md text-[11px] font-mono font-bold bg-[var(--bg-card)] border border-[var(--border)] text-[var(--text-secondary)]">
                                      {letter}
                                    </span>
                                    <span className={isOptCorrect ? 'text-[var(--success)] font-semibold' : isPickedOpt ? 'text-[var(--danger)] font-semibold' : 'text-[var(--text-primary)]'}>
                                      <MathText text={opt} inline />
                                    </span>
                                  </div>
                                  <span className={`shrink-0 px-2 py-0.5 rounded-full border text-[10.5px] font-semibold ${badgeCls}`}>
                                    {badgeText}
                                  </span>
                                </div>
                                {optExplanation && (
                                  <div className="pl-7 text-xs leading-relaxed text-[var(--text-secondary)]">
                                    <MathText text={optExplanation} inline />
                                  </div>
                                )}
                              </div>
                            );
                          })}
                        </div>

                        {isRevealed && (() => {
                          const targetChapter = book.chapters.find((c) => c.id === q.chapterId);
                          const resolved = resolveQuestionAnchor(q, targetChapter);
                          const moreInfoHref = buildChapterDeepLinkUrl(
                            book.notebookId,
                            q.chapterId,
                            resolved.anchor
                          );
                          const shortLabel =
                            resolved.label.length > 38
                              ? `${resolved.label.slice(0, 35).trimEnd()}…`
                              : resolved.label;
                          return (
                            <div className="rounded-xl bg-[var(--bg-subtle)] border border-[var(--border)] p-3.5 text-xs leading-relaxed text-[var(--text-secondary)] space-y-2">
                              <div className="flex flex-wrap items-center justify-between gap-2">
                                <div className="text-[11px] font-semibold uppercase tracking-wider text-[var(--accent)]">
                                  {isDutch ? 'Achtergrond & kernuitleg' : 'Background & key takeaway'}
                                </div>
                                <a
                                  href={moreInfoHref}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  title={resolved.label}
                                  className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[var(--bg-card)] border border-[var(--accent)]/35 text-[var(--accent)] hover:bg-[var(--accent)] hover:text-[var(--accent-text)] text-[11px] font-semibold transition no-underline"
                                >
                                  <BookOpen size={12} />
                                  <span>
                                    {isDutch ? 'Meer informatie' : 'More info'}
                                    {chNum !== undefined ? `: H${chNum} · ` : ': '}
                                    {shortLabel}
                                  </span>
                                  <ExternalLink size={11} />
                                </a>
                              </div>
                              <MathText text={q.explanation} />
                            </div>
                          );
                        })()}
                      </div>
                    );
                  })}

                  {!quizSubmitted && visibleQuiz.length > 0 && (
                    <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                      <span className="text-xs text-[var(--text-muted)]">
                        {isDutch
                          ? `${answeredCount} van ${visibleQuiz.length} vragen beantwoord. Na inleveren zie je bij elke optie waarom die goed of fout is.`
                          : `${answeredCount} of ${visibleQuiz.length} questions answered.`}
                      </span>
                      <button
                        onClick={() => handleSubmitQuiz(visibleQuiz)}
                        disabled={answeredCount === 0}
                        className="px-6 py-2.5 rounded-xl bg-[var(--accent)] text-[var(--accent-text)] font-semibold text-sm disabled:opacity-50 cursor-pointer"
                      >
                        {isDutch
                          ? `Lever toets in & bekijk review (${answeredCount}/${visibleQuiz.length})`
                          : `Submit & review (${answeredCount}/${visibleQuiz.length})`}
                      </button>
                    </div>
                  )}
                </div>
              )}
            </div>
            );
          })()}

          {/* --- TAB 5: FLASHCARDS & GLOSSARY --- */}
          {tab === 'flashcards' && (
            <div className="space-y-8">
              {book.flashcards.length > 0 && (() => {
                const card = book.flashcards[cardIdx % book.flashcards.length];
                const state = progress.flashcards[card.id];
                return (
                  <div className="max-w-xl mx-auto space-y-4">
                    <div className="flex items-center justify-between text-xs text-[var(--text-muted)]">
                      <span>
                        Card {(cardIdx % book.flashcards.length) + 1} / {book.flashcards.length}
                        {state && ` · next in ${formatIntervalLabel(state.interval)}`}
                      </span>
                      <span className="px-2 py-0.5 rounded-full bg-[var(--accent-soft)] text-[var(--accent)] font-semibold">
                        {dueCount} due today
                      </span>
                    </div>

                    <div
                      className="flip-scene h-64 cursor-pointer"
                      onClick={() => setFlipped((f) => !f)}
                    >
                      <div className={`flip-card relative w-full h-full ${flipped ? 'is-flipped' : ''}`}>
                        {/* Front */}
                        <div className="flip-face paper-card rounded-2xl absolute inset-0 p-8 flex flex-col justify-between">
                          <div className="flex items-center justify-between text-[11px] uppercase tracking-wider font-semibold text-[var(--accent)]">
                            <span>{card.tag}</span>
                            <span className="text-[var(--text-muted)]">{isDutch ? 'Klik om te draaien' : 'Click to flip'}</span>
                          </div>
                          <div className="text-center text-xl font-serif-display font-medium leading-snug">
                            <MathText text={card.front} inline />
                          </div>
                          <div className="h-3" />
                        </div>
                        {/* Back */}
                        <div className="flip-face flip-face-back paper-card rounded-2xl absolute inset-0 p-8 flex flex-col justify-between border-[var(--accent)]/40 bg-[var(--accent-soft)]">
                          <div className="text-[11px] uppercase tracking-wider font-semibold text-[var(--accent)]">
                            {isDutch ? 'Antwoord' : 'Answer'}
                          </div>
                          <div className="text-center text-base leading-relaxed">
                            <MathText text={card.back} />
                          </div>
                          <div className="h-3" />
                        </div>
                      </div>
                    </div>

                    {flipped ? (
                      <div className="grid grid-cols-4 gap-2">
                        {(
                          [
                            [1, isDutch ? 'Opnieuw' : 'Again', 'bg-[var(--danger-soft)] text-[var(--danger)] border-[var(--danger)]/30'],
                            [3, isDutch ? 'Moeilijk' : 'Hard', 'bg-[var(--warm-soft)] text-[var(--warm)] border-[var(--warm)]/30'],
                            [4, isDutch ? 'Goed' : 'Good', 'bg-[var(--accent-soft)] text-[var(--accent)] border-[var(--accent)]/30'],
                            [5, isDutch ? 'Makkelijk' : 'Easy', 'bg-[var(--success-soft)] text-[var(--success)] border-[var(--success)]/30'],
                          ] as [1 | 3 | 4 | 5, string, string][]
                        ).map(([q, label, cls]) => (
                          <button
                            key={q}
                            onClick={() => handleReviewCard(q)}
                            className={`py-2.5 rounded-xl border text-xs font-semibold cursor-pointer hover:opacity-90 ${cls}`}
                          >
                            {label}
                            <div className="text-[10px] font-mono opacity-80 mt-0.5">
                              {formatIntervalLabel(reviewCardSm2(state, q).interval)}
                            </div>
                          </button>
                        ))}
                      </div>
                    ) : (
                      <button
                        onClick={() => setFlipped(true)}
                        className="w-full py-2.5 rounded-xl bg-[var(--accent)] text-[var(--accent-text)] text-sm font-medium cursor-pointer"
                      >
                        {isDutch ? 'Toon antwoord' : 'Show Answer'}
                      </button>
                    )}
                  </div>
                );
              })()}

              {/* Glossary */}
              <div className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <h2 className="text-2xl font-semibold">{isDutch ? 'Begrippenlijst' : 'Glossary & Symbols'}</h2>
                    {book.examTerms && book.examTerms.length > 0 && (
                      <span className="px-2.5 py-0.5 rounded-full bg-[var(--accent-soft)] border border-[var(--accent)]/25 text-[11px] font-semibold text-[var(--accent)]">
                        {book.examTerms.length} officiële begrippen
                      </span>
                    )}
                  </div>
                  <div className="relative w-full sm:w-72">
                    <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--text-muted)]" />
                    <input
                      type="text"
                      value={glossaryQuery}
                      onChange={(e) => setGlossaryQuery(e.target.value)}
                      placeholder={isDutch ? 'Zoek begrip...' : 'Search term...'}
                      className="w-full pl-9 pr-3 py-2 rounded-xl bg-[var(--bg-card)] border border-[var(--border)] text-sm focus:outline-none focus:border-[var(--accent)]"
                    />
                  </div>
                </div>

                {book.examTerms && book.examTerms.length > 0 && (() => {
                  const isPersPsy = book.notebookId === 'local-personality-psychology';
                  const unitLabel = isPersPsy ? 'Domein' : 'Sessie';
                  const sessions = Array.from(
                    new Set(book.examTerms.map((t) => t.session).filter((s): s is number => typeof s === 'number'))
                  ).sort((a, b) => a - b);
                  return (
                    <div className="flex flex-wrap gap-1.5">
                      {(['all', ...sessions] as const).map((s) => {
                        const active = glossarySessionFilter === s;
                        const cnt = s === 'all' ? book.glossary.length : book.glossary.filter((g) => g.session === s).length;
                        return (
                          <button
                            key={String(s)}
                            onClick={() => setGlossarySessionFilter(s)}
                            className={`px-3 py-1 rounded-full text-[11px] font-semibold border cursor-pointer transition ${
                              active
                                ? 'bg-[var(--accent)] text-[var(--accent-text)] border-[var(--accent)]'
                                : 'bg-[var(--bg-card)] text-[var(--text-secondary)] border-[var(--border)] hover:border-[var(--accent)]/50'
                            }`}
                          >
                            {s === 'all' ? `Alle (${cnt})` : `${unitLabel} ${s} (${cnt})`}
                          </button>
                        );
                      })}
                    </div>
                  );
                })()}

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {filteredGlossary.map((g, i) => {
                    const chObj = book.chapters.find((c) => c.id === g.chapterId);
                    const matchedExamTerm = (book.examTerms || []).find(
                      (t) => t.term.toLowerCase() === g.term.toLowerCase()
                    );
                    const unitShort = book.notebookId === 'local-personality-psychology' ? 'D' : 'S';
                    return (
                      <div
                        key={i}
                        onClick={() => {
                          if (matchedExamTerm) setActiveTermModal(matchedExamTerm);
                        }}
                        className={`paper-card rounded-xl p-4 space-y-1.5 transition ${
                          matchedExamTerm ? 'cursor-pointer hover:border-[var(--accent)]/50' : ''
                        }`}
                      >
                        <div className="flex items-start justify-between gap-2">
                          <div className="flex flex-wrap items-center gap-1.5">
                            <span className="font-semibold text-sm">{g.term}</span>
                            {g.isOfficialExamTerm && g.session && (
                              <span className="px-1.5 py-0.2 rounded bg-[var(--accent-soft)] border border-[var(--accent)]/20 text-[10px] font-semibold text-[var(--accent)]">
                                {unitShort}{g.session}
                              </span>
                            )}
                          </div>
                          <div className="flex items-center gap-1.5 shrink-0">
                            {g.symbol && (
                              <span className="px-2 py-0.5 rounded bg-[var(--bg-subtle)] text-xs text-[var(--accent)]">
                                <InlineFormula latex={g.symbol} />
                              </span>
                            )}
                            {chObj && (
                              <button
                                onClick={(e) => {
                                  e.stopPropagation();
                                  jumpToChapter(chObj.id);
                                }}
                                className="px-2 py-0.5 rounded-md bg-[var(--bg-subtle)] hover:bg-[var(--accent-soft)] hover:text-[var(--accent)] text-[10.5px] font-mono font-semibold text-[var(--text-muted)] cursor-pointer transition"
                                title={`Spring naar hoofdstuk ${chObj.number}: ${chObj.title}`}
                              >
                                H{chObj.number} →
                              </button>
                            )}
                          </div>
                        </div>
                        <MathText
                          text={g.definition}
                          className="text-xs text-[var(--text-secondary)] leading-relaxed"
                          inline
                          disableExamHighlight
                        />
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {/* --- TAB 6: AI TUTOR --- */}
          {tab === 'tutor' && (
            <div className="paper-card rounded-2xl overflow-hidden flex flex-col h-[calc(100vh-230px)] min-h-[460px]">
              <div className="px-5 py-3 border-b border-[var(--border)] bg-[var(--bg-subtle)]/50 flex flex-wrap items-center justify-between gap-3">
                <div>
                  <div className="text-sm font-semibold">Socratic AI Tutor</div>
                  <div className="text-[11px] text-[var(--text-muted)]">Grounded in your course notes &amp; active chapter (free Gemini Flash tier)</div>
                </div>
                <select
                  value={tutorChapterId}
                  onChange={(e) => setTutorChapterId(e.target.value)}
                  className="text-xs px-3 py-1.5 rounded-lg bg-[var(--bg-card)] border border-[var(--border)]"
                >
                  <option value="">All chapters</option>
                  {book.chapters.map((c) => (
                    <option key={c.id} value={c.id}>
                      Ch. {c.number}: {c.title}
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex-1 overflow-y-auto p-5 space-y-4">
                {tutorMessages.length === 0 ? (
                  <div className="h-full flex flex-col items-center justify-center text-center max-w-md mx-auto space-y-4">
                    <div className="w-12 h-12 rounded-2xl bg-[var(--accent-soft)] text-[var(--accent)] flex items-center justify-center">
                      <MessageSquare size={22} />
                    </div>
                    <p className="text-sm text-[var(--text-secondary)]">
                      {hasGeminiKey
                        ? isDutch
                          ? 'Stel een vraag over een formule, assumptie, SPSS-tabel of voorbeeld.'
                          : 'Ask anything about formulas, assumptions, SPSS outputs, or exam questions.'
                        : 'Add your free Google AI Studio API key in Setup & Keys to unlock the live AI Tutor.'}
                    </p>
                    <div className="flex flex-wrap justify-center gap-2">
                      {starterPrompts.map((sp) => (
                        <button
                          key={sp}
                          onClick={() => handleSendTutor(sp)}
                          className="text-xs px-3 py-1.5 rounded-xl border border-[var(--border)] bg-[var(--bg-page)] hover:border-[var(--accent)] text-[var(--text-secondary)] cursor-pointer transition"
                        >
                          {sp}
                        </button>
                      ))}
                    </div>
                  </div>
                ) : (
                  tutorMessages.map((m, i) => (
                    <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                      <div
                        className={`max-w-[82%] rounded-2xl px-4 py-3 text-sm ${
                          m.role === 'user'
                            ? 'bg-[var(--accent)] text-[var(--accent-text)]'
                            : 'bg-[var(--bg-subtle)] border border-[var(--border)] text-[var(--text-primary)]'
                        }`}
                      >
                        <MathText text={m.content} />
                      </div>
                    </div>
                  ))
                )}
                {tutorLoading && (
                  <div className="flex justify-start">
                    <div className="rounded-2xl px-4 py-3 bg-[var(--bg-subtle)] border border-[var(--border)] text-xs text-[var(--text-muted)] flex items-center gap-2">
                      <Loader2 size={14} className="animate-spin" /> Thinking…
                    </div>
                  </div>
                )}
                {tutorError && (
                  <div className="rounded-xl bg-[var(--danger-soft)] text-[var(--danger)] px-4 py-2 text-xs">
                    {tutorError}
                  </div>
                )}
              </div>

              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  handleSendTutor();
                }}
                className="p-3 border-t border-[var(--border)] flex gap-2 bg-[var(--bg-card)]"
              >
                <input
                  type="text"
                  value={tutorInput}
                  onChange={(e) => setTutorInput(e.target.value)}
                  placeholder={isDutch ? 'Stel een vraag aan je tutor...' : 'Ask your tutor a question...'}
                  className="flex-1 px-4 py-2.5 rounded-xl bg-[var(--bg-page)] border border-[var(--border)] text-sm focus:outline-none focus:border-[var(--accent)]"
                />
                <button
                  type="submit"
                  disabled={tutorLoading || !tutorInput.trim()}
                  className="px-4 py-2.5 rounded-xl bg-[var(--accent)] text-[var(--accent-text)] text-sm font-medium disabled:opacity-50 inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <Send size={15} />
                </button>
              </form>
            </div>
          )}
        </div>
      </main>

      <AddChapterModal
        open={addChapterOpen}
        notebookId={book.notebookId}
        bookTitle={book.title}
        hasGeminiKey={hasGeminiKey}
        onClose={() => setAddChapterOpen(false)}
        onOpenSetup={onOpenSetup}
        onChapterAdded={(nextBook, addedChapterId) => {
          onBookUpdated(nextBook);
          setActiveChapterId(addedChapterId);
          setTab('chapters');
        }}
      />

      {activeTermModal && (() => {
        const chObj = book.chapters.find((c) => c.id === activeTermModal.chapterId);
        return (
          <div
            role="dialog"
            aria-modal="true"
            onClick={() => setActiveTermModal(null)}
            className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm p-4 flex items-center justify-center"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="max-w-lg w-full rounded-2xl bg-[var(--bg-card)] border border-[var(--border-strong)] p-6 shadow-2xl space-y-4"
            >
              <div className="flex items-start justify-between gap-3">
                <span className="px-2.5 py-0.5 rounded-full bg-[var(--accent-soft)] border border-[var(--accent)]/25 text-[11px] font-semibold text-[var(--accent)]">
                  Tentamenbegrip · {book.notebookId === 'local-personality-psychology' ? 'Domein' : 'Sessie'} {activeTermModal.session}
                </span>
                <button
                  onClick={() => setActiveTermModal(null)}
                  aria-label="Sluiten"
                  className="p-1.5 rounded-lg bg-[var(--bg-subtle)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer transition"
                >
                  <X size={15} />
                </button>
              </div>

              <h3 className="font-serif-display text-2xl font-semibold text-[var(--text-primary)] leading-snug">
                {activeTermModal.term}
              </h3>

              <div className="text-[15px] leading-[1.7] text-[var(--text-primary)]">
                <MathText
                  text={activeTermModal.friendlyExplanation || activeTermModal.definition}
                  disableExamHighlight
                />
              </div>

              {activeTermModal.example && (
                <div className="rounded-xl bg-[var(--calm-soft)] border border-[var(--calm-border)] px-4 py-3 space-y-1">
                  <div className="text-[11px] font-bold uppercase tracking-wider text-[var(--calm)]">
                    Voorbeeld / Ezelsbruggetje
                  </div>
                  <div className="text-[13.5px] leading-relaxed text-[var(--text-primary)]">
                    <MathText text={activeTermModal.example} disableExamHighlight />
                  </div>
                </div>
              )}

              <div className="flex items-center justify-between gap-2 pt-2 border-t border-[var(--border)]">
                {chObj ? (
                  <button
                    onClick={() => {
                      const targetId = chObj.id;
                      setActiveTermModal(null);
                      jumpToChapter(targetId);
                    }}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[var(--accent-soft)] text-[var(--accent)] text-xs font-semibold hover:opacity-85 cursor-pointer transition"
                  >
                    Ga naar Hoofdstuk {chObj.number} →
                  </button>
                ) : (
                  <span />
                )}
                <button
                  onClick={() => setActiveTermModal(null)}
                  className="px-4 py-2 rounded-xl bg-[var(--accent)] text-[var(--accent-text)] text-xs font-semibold hover:bg-[var(--accent-hover)] cursor-pointer transition"
                >
                  Sluiten
                </button>
              </div>
            </div>
          </div>
        );
      })()}
    </div>
    </ExamTermsProvider>
  );
};
