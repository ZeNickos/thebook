import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { philPsyChaptersPart1 } from './philPsyData/chaptersPart1.mjs';
import { philPsyChaptersPart2 } from './philPsyData/chaptersPart2.mjs';
import { philPsyExamTerms } from './philPsyData/examTermsData.mjs';
import { attachQuizAnchors } from './lib/attachQuizAnchors.mjs';
import {
  philPsyConceptMap,
  philPsyDrills,
  philPsyFlashcards,
  philPsyGlossary,
  philPsyQuiz,
  philPsyReadingList,
} from './philPsyData/practiceData.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DATA_DIR = path.resolve(__dirname, '..', '.data');

const NOTEBOOK_ID = 'local-philosophy-in-psychology';
const NOW = new Date().toISOString();

function readJson(name, fallback) {
  const fp = path.join(DATA_DIR, name);
  if (!fs.existsSync(fp)) return fallback;
  try {
    return JSON.parse(fs.readFileSync(fp, 'utf8'));
  } catch {
    return fallback;
  }
}

function writeJson(name, data) {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  const fp = path.join(DATA_DIR, name);
  fs.writeFileSync(fp, JSON.stringify(data, null, 2), 'utf8');
}

const chapters = [...philPsyChaptersPart1, ...philPsyChaptersPart2].map((ch, idx) => ({
  ...ch,
  number: idx + 1,
}));

// Merge official exam terms (first, starred!) + any extra unique glossary terms
const officialTermKeys = new Set(philPsyExamTerms.map((t) => t.term.toLowerCase()));
const mergedGlossary = [
  ...philPsyExamTerms.map((t) => ({
    term: t.term,
    definition: t.definition,
    chapterId: t.chapterId,
    session: t.session,
    isOfficialExamTerm: true,
  })),
  ...philPsyGlossary.filter((g) => !officialTermKeys.has(g.term.toLowerCase())),
];

const totalMinutes = chapters.reduce((acc, ch) => acc + (ch.estimatedMinutes || 45), 0);

const notebook = {
  id: NOTEBOOK_ID,
  title: 'Philosophy in Psychology — Interactief Leerboek',
  description:
    'Volledig leerboek uit jouw samenvatting, alle 6 slidedecks en alle 16 unieke papers (Sessies 1–5) — met 6 visuele schema’s, 200 3-optie tentamenvragen (20 per hoofdstuk, incl. 8 officiële voorbeeldvragen) en het officiële modelantwoord.',
  sourceCount: 23,
  updateTime: NOW,
  origin: 'local',
};

const sourceEntries = [
  {
    id: 'src-philpsy-summary-docx',
    title: 'Philosophy summary.docx (volledige samenvatting)',
    origin: 'upload',
    kind: 'text',
    mimeType: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    wordCount: 33473,
    hasFullText: true,
    addedAt: NOW,
    text: 'Volledig geëxtraheerd naar courses_clean/philosophy-in-psychology/philosophy-summary.md (33.473 woorden).',
  },
  {
    id: 'src-philpsy-slides-6',
    title: 'College Slides — Sessie 1 t/m 5 (6 PDF-decks, 201 slides)',
    origin: 'upload',
    kind: 'pdf',
    mimeType: 'application/pdf',
    pageCount: 201,
    wordCount: 8031,
    hasFullText: true,
    addedAt: NOW,
    text: 'Inclusief Sessie 3 deel 2 (41p superset met officieel Model Exam Answer & grading annotations), Sessie 4 (Ergodicity & Scientism) en Sessie 5 (docentkritiek op triangulatie).',
  },
  {
    id: 'src-philpsy-papers-16',
    title: '16 Unieke Papers — Sessie 1 t/m 5 (markus-borsboom dubbele PDF ontdubbeld)',
    origin: 'upload',
    kind: 'pdf',
    mimeType: 'application/pdf',
    pageCount: 277,
    wordCount: 138586,
    hasFullText: true,
    addedAt: NOW,
    text: 'O’Donohue & Kitchener (1996), Dutilh Novaes (2021), Racine (2015), Neufeld (2022), O’Doherty et al. (2024), Van Geert & De Ruiter (2022), Billig (2009), Edley (2001), Haslanger (2012), Goldenberg (2006), Johnson (2008), Willemsen (2022), Truijens et al. (2021), Uher (2023), Markus & Borsboom (2011), Eronen (2025).',
  },
];

const book = {
  notebookId: NOTEBOOK_ID,
  generatedAt: NOW,
  modelUsed: 'Samenvatting + 6 slidedecks + 16 unieke papers (lokaal verwerkt, 0 API-kosten)',
  sourceCount: 23,
  totalSourceWords: 180090,
  title: 'Philosophy in Psychology — Interactief Leerboek (Sessies 1–5)',
  subtitle: 'Van argumentatie & conceptuele analyse naar ontologie, sociale constructie, klinische praktijk en meten',
  language: 'nl',
  isStatisticsCourse: false,
  estimatedTotalMinutes: totalMinutes,
  overviewSummary:
    'Welkom bij jouw complete, rustige leerboek voor **Philosophy in Psychology**! Alles is opgebouwd uit **jouw eigen samenvatting** (33.473 woorden), **alle 6 college-slidedecks**, **alle 16 unieke papers**, én de **officiële Engelse begrippenlijst + 8 officiële oefenvragen**!\n\nElk begrip uit de officiële lijst krijgt in de tekst een subtiel achtergrondje (net zoals de formules in Statistiek): **klik erop** en je krijgt meteen een warme, uitgebreide uitleg met een concreet voorbeeld! Het artikel over **biopower** (Johnson, 2008) is duidelijk gemarkeerd als **niet getoetst**.',
  studyStrategy: [
    'Werk de **10 hoofdstukken** rustig door: klik op elk subtiel onderstreept tentamenbegrip in de tekst (of in de overzichtsbalk bovenaan het hoofdstuk) voor een uitgebreide, vriendelijke uitleg met voorbeeld.',
    'Let extra goed op de **Spider-Man Construct*-verwarring** (Hoofdstuk 6), de **5 gevolgen van impliciete ontologie** (H3) en **Kelly’s 11 corollaries** (H9) — *biopower* (Johnson 2008) kun je overslaan voor het tentamen!',
    'Klik in **Opgaven & Quiz → Tentamenquiz** op **Alle hoofdstukken (Proeftoets 60)** voor een willekeurige mix van 6 vragen per hoofdstuk, of kies **Officiële Oefenvragen (8)** of een los hoofdstuk (20 vragen elk, met uitleg bij elke goede én foute optie!).',
    'Filter in **Flashcards & Begrippen → Begrippenlijst** per **Sessie 1–5** om gericht alle **133 officiële tentamenbegrippen** af te vinken (klik op een kaartje voor de uitgebreide uitleg!).',
  ],
  recommendedLabs: ['concept-map'],
  dataCoverageNote:
    'Volledig lokaal geëxtraheerd uit `courses/philosophy-in-psychology/` naar `courses_clean/philosophy-in-psychology/` (**0 API-kosten, 0 tokens** per studiesessie): 1 `.docx` samenvatting, 6 slide-PDF’s (201 slides) en 16 unieke paper-PDF’s (277 pagina’s; *Argumentation* en *Edley 2001* automatisch ge-OCR’d). Opgeslagen naast **Statistiek 2** in `.data/books.json`.',
  readingList: philPsyReadingList,
  chapters,
  drills: philPsyDrills,
  quiz: attachQuizAnchors(philPsyQuiz, chapters),
  flashcards: philPsyFlashcards,
  glossary: mergedGlossary,
  examTerms: philPsyExamTerms,
  conceptMap: philPsyConceptMap,
};

// Update .data/notebooks.json without touching Statistiek 2 or any other course
const existingNotebooks = readJson('notebooks.json', []).filter((n) => n.id !== NOTEBOOK_ID);
existingNotebooks.push(notebook);
writeJson('notebooks.json', existingNotebooks);

// Update .data/sources.json without touching other courses
const existingSources = readJson('sources.json', {});
existingSources[NOTEBOOK_ID] = sourceEntries;
writeJson('sources.json', existingSources);

// Update .data/books.json without touching other courses
const existingBooks = readJson('books.json', {});
existingBooks[NOTEBOOK_ID] = book;
writeJson('books.json', existingBooks);

console.log(
  `Imported "${book.title}" -> ${book.chapters.length} chapters, ${book.readingList.length} reading items, ${book.drills.length} drills, ${book.quiz.length} quiz questions, ${book.flashcards.length} flashcards, ${book.glossary.length} glossary terms, ${book.conceptMap.nodes.length} concept nodes / ${book.conceptMap.edges.length} edges.`
);
