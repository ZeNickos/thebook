export interface AppConfig {
  hasGeminiKey: boolean;
  geminiApiKeyMasked: string;
  geminiModel: string;
  hasGoogleOAuth: boolean;
  googleClientId: string;
  hasGoogleClientSecret: boolean;
  googleClientSecretMasked: string;
  googleCloudProject: string;
  redirectUri: string;
}

export interface GeminiModelInfo {
  id: string;
  displayName: string;
  description: string;
  isFlash: boolean;
  isLite: boolean;
  isRecommended: boolean;
}

export interface AuthStatus {
  configured: boolean;
  connected: boolean;
  user: {
    email: string;
    name: string;
    picture?: string;
  } | null;
  redirectUri: string;
}

export interface NotebookSummary {
  id: string;
  remoteId?: string;
  resourceName?: string;
  title: string;
  description?: string;
  sourceCount: number;
  localSourceCount?: number;
  updateTime: string;
  origin: 'notebooklm' | 'local' | 'demo';
  hasBook?: boolean;
  bookTitle?: string | null;
  bookGeneratedAt?: string | null;
}

export interface CourseSource {
  id: string;
  title: string;
  origin: 'notebooklm' | 'drive' | 'upload' | 'paste' | 'demo';
  kind: 'pdf' | 'text' | 'url';
  mimeType: string;
  url?: string;
  text: string;
  wordCount: number;
  pageCount?: number;
  hasFullText: boolean;
  warning?: string;
  note?: string;
  state?: string;
  addedAt: string;
}

export interface DriveFile {
  id: string;
  name: string;
  mimeType: string;
  size: number;
  modifiedTime: string;
  webViewLink?: string;
}

export type LabId = 'distribution' | 'power' | 'regression' | 'anova' | 'twoway' | 'bayes' | 'concept-map';

export interface ReadingListItem {
  id: string;
  title: string;
  authorOrSource: string;
  chapterId: string;
  priority: 'mandatory' | 'recommended';
  estimatedMinutes: number;
  focusPoints: string[];
}

export interface ChapterSection {
  heading: string;
  body: string;
  calloutTitle?: string;
  calloutBody?: string;
  visualId?: string;
}

export interface ChapterVisualRef {
  id: string;
  caption: string;
  linkedLab?: LabId;
}

export interface LectureHighlight {
  lectureRef: string;
  title: string;
  intro?: string;
  points: string[];
  examTip?: string;
}

export interface PracticalNote {
  practicalRef: string;
  title: string;
  intro?: string;
  jaspSteps?: string;
  points: string[];
}

export interface ChapterFormula {
  name: string;
  latex: string;
  explanation: string;
  whenToUse: string;
}

export interface ChapterDeepDive {
  title: string;
  intuitionBoost: string;
  workedWalkthrough: string;
  examTraps: string[];
  quickReviewChecklist: string[];
  generatedAt: string;
  modelUsed: string;
}

export interface BookChapter {
  id: string;
  number: number;
  title: string;
  subtitle: string;
  estimatedMinutes: number;
  sourceRefs: string[];
  summary: string;
  intuition: string;
  keyTakeaways: string[];
  sections: ChapterSection[];
  formulas: ChapterFormula[];
  psychologyExample: {
    title: string;
    scenario: string;
    interpretation: string;
    spssOrOutputTip?: string;
  };
  commonPitfalls: string[];
  selfChecks: { question: string; answer: string }[];
  visuals?: ChapterVisualRef[];
  lectureHighlights?: LectureHighlight[];
  practicalNotes?: PracticalNote[];
  deepDive?: ChapterDeepDive;
}

export interface WorkedDrill {
  id: string;
  chapterId: string;
  practicalRef?: string;
  title: string;
  difficulty: 'Foundational' | 'Exam Level' | 'Challenge';
  prompt: string;
  givenData?: string;
  hints: string[];
  solutionSteps: string[];
  apaReport?: string;
}

export interface QuizQuestion {
  id: string;
  chapterId: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  optionExplanations?: string[];
  isOfficialPractice?: boolean;
  sourceAnchor?: string;
  sourceSectionLabel?: string;
}

export interface BookDeepLink {
  bookId: string;
  tab?: 'overview' | 'chapters' | 'labs' | 'practice' | 'flashcards' | 'tutor';
  chapterId?: string;
  anchor?: string;
}

export interface FlashcardItem {
  id: string;
  chapterId: string;
  front: string;
  back: string;
  tag: string;
}

export interface ExamTermItem {
  term: string;
  session: number;
  chapterId: string;
  definition: string;
  friendlyExplanation?: string;
  example?: string;
  aliases?: string[];
}

export interface GlossaryTerm {
  term: string;
  symbol?: string;
  definition: string;
  chapterId: string;
  session?: number;
  isOfficialExamTerm?: boolean;
}

export interface ConceptNode {
  id: string;
  label: string;
  chapterId: string;
  summary: string;
  tier: number;
}

export interface ConceptEdge {
  from: string;
  to: string;
  label: string;
}

export interface LearningBook {
  notebookId: string;
  generatedAt: string;
  modelUsed: string;
  sourceCount: number;
  totalSourceWords: number;
  title: string;
  subtitle: string;
  language: 'nl' | 'en';
  isStatisticsCourse: boolean;
  estimatedTotalMinutes: number;
  overviewSummary: string;
  studyStrategy: string[];
  recommendedLabs: LabId[];
  dataCoverageNote: string;
  readingList: ReadingListItem[];
  chapters: BookChapter[];
  drills: WorkedDrill[];
  quiz: QuizQuestion[];
  flashcards: FlashcardItem[];
  glossary: GlossaryTerm[];
  examTerms?: ExamTermItem[];
  conceptMap: {
    nodes: ConceptNode[];
    edges: ConceptEdge[];
  };
}

export interface Sm2CardState {
  interval: number;
  repetitions: number;
  ease: number;
  dueAt: number;
  lastQuality?: number;
}

export interface BookProgress {
  completedReadingIds: string[];
  completedChapterIds: string[];
  completedDrillIds: string[];
  quizBestScore: number;
  quizTotal: number;
  quizAttempts: number;
  flashcards: Record<string, Sm2CardState>;
  updatedAt: string;
}

export interface TutorMessage {
  role: 'user' | 'assistant';
  content: string;
  modelUsed?: string;
}
