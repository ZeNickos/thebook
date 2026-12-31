import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { persPsyChaptersPart1 } from './persPsyData/chaptersPart1.mjs';
import { persPsyChaptersPart2 } from './persPsyData/chaptersPart2.mjs';
import { persPsyChaptersPart3 } from './persPsyData/chaptersPart3.mjs';
import { persPsyChaptersPart4 } from './persPsyData/chaptersPart4.mjs';
import { persPsyExamTerms } from './persPsyData/examTermsData.mjs';
import { attachQuizAnchors } from './lib/attachQuizAnchors.mjs';
import {
  persPsyConceptMap,
  persPsyDrills,
  persPsyFlashcards,
  persPsyQuiz,
  persPsyReadingList,
} from './persPsyData/practiceData.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DATA_DIR = path.resolve(__dirname, '..', '.data');

const NOTEBOOK_ID = 'local-personality-psychology';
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

const chapters = [
  ...persPsyChaptersPart1,
  ...persPsyChaptersPart2,
  ...persPsyChaptersPart3,
  ...persPsyChaptersPart4,
].map((ch, idx) => ({
  ...ch,
  number: idx + 1,
}));

// Glossary built directly from our core bilingual exam terms (sorted by domain 1–6)
const mergedGlossary = persPsyExamTerms.map((t) => ({
  term: t.term,
  definition: t.definition,
  chapterId: t.chapterId,
  session: t.session,
  isOfficialExamTerm: true,
}));

const totalMinutes = chapters.reduce((acc, ch) => acc + (ch.estimatedMinutes || 65), 0);

const notebook = {
  id: NOTEBOOK_ID,
  title: 'Personality Psychology — Interactief Leerboek',
  description:
    'Volledig 20-hoofdstukken leerboek voor PSBA1-12 (1-op-1 met Larsen & Buss 2025 H1–H20 + alle 7 colleges van Barelds, Dijkstra & Jeronimus) — rijke docent-uitleg, 6 grote schema’s, 400 3-optie MC-vragen (20 per hoofdstuk) en 12 open SA-opgaven.',
  sourceCount: 28,
  updateTime: NOW,
  origin: 'local',
};

const sourceEntries = [
  {
    id: 'src-perspsy-summary-docx',
    title: 'Personality.docx (volledige samenvatting H1–H20)',
    origin: 'upload',
    kind: 'text',
    mimeType: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    wordCount: 72083,
    hasFullText: true,
    addedAt: NOW,
    text: 'Volledig geëxtraheerd naar courses_clean/personality-psychology/samenvatting/personality.md (72.083 woorden, alle 20 hoofdstukken).',
  },
  {
    id: 'src-perspsy-slides-7',
    title: 'Alle 7 College-slidedecks (427 slides — Barelds, Dijkstra, Jeronimus)',
    origin: 'upload',
    kind: 'pdf',
    mimeType: 'application/pdf',
    pageCount: 427,
    wordCount: 15522,
    hasFullText: true,
    addedAt: NOW,
    text: 'College 1 (Intro/Biologie), College 2 (Big Five/Big Eight/ACE), College 3 (NIP/AST/COTAN/Type-tests), College 4 (Dijkstra Relaties), College 5 (Zelf/Cognitie/IQ/Ergodiciteit), College 6 (Zelf & Identiteit), College 7 (Adjustment/Gezondheid/PD’s).',
  },
  {
    id: 'src-perspsy-chapters-ocr',
    title: 'Boek-PDF’s (H2–H6 volledig ge-OCR’d; overige H1 & H7–H20 via Personality.docx)',
    origin: 'upload',
    kind: 'pdf',
    mimeType: 'application/pdf',
    wordCount: 66025,
    hasFullText: true,
    addedAt: NOW,
    text: 'H2 (13.731w), H3 (16.535w), H4 (10.194w), H5 (11.226w), H6 (14.340w) volledig ge-OCR’d met Windows OCR (0 API-kosten). H1 & H7–H20 bevatten donkere/gedraaide scans met lage OCR-opbrengst maar zijn 100% gedekt door Personality.docx (72.083w) + alle 7 colleges.',
  },
];

const book = {
  notebookId: NOTEBOOK_ID,
  generatedAt: NOW,
  modelUsed: 'Personality.docx (H1–H20) + 7 slidedecks + OCR H2–H6 (lokaal verwerkt, 0 API-kosten)',
  sourceCount: 28,
  totalSourceWords: 155901,
  title: 'Personality Psychology — Interactief Leerboek (PSBA1-12)',
  subtitle: 'Exact 20 hoofdstukken (1-op-1 met Larsen & Buss 2025 H1–H20) + alle 7 colleges (Barelds, Dijkstra & Jeronimus)',
  language: 'nl',
  isStatisticsCourse: false,
  estimatedTotalMinutes: totalMinutes,
  overviewSummary:
    'Welkom bij de **uitgebreide 20-hoofdstukken editie** van **Personality Psychology (`PSBA1-12`)**! Elk hoofdstuk in **The Book** komt nu **1-op-1** overeen met **Hoofdstuk 1 t/m 20 van Larsen & Buss (2025, 4e editie)** — geschreven in rustige, verhalende docent-alinea’s (geen korte bullet-opsommingen!), zodat je precies weet wat uit welk hoofdstuk komt en welk college erbij hoort.\n\n**Tentamenkompas:** ~**40 driekeuzevragen (MC) + ~10 open vragen (SA)** · **75% boek / 25% college** · **geen deeltentamen** · geslaagd bij **34 / 50** (*18 januari* & *5 april*, AJ-hal). Klik op elk subtiel onderstreept begrip in de tekst voor een uitgebreide, vriendelijke uitleg met voorbeeld!',
  studyStrategy: [
    'Werk de **20 hoofdstukken** rustig één voor één door — elk hoofdstuk draagt exact zijn boeknummer (`H1` t/m `H20`) en domein (`Domein I–VI`), en de **indigo College-accent blokken** markeren steeds de **25% collegestof**!',
    'Filter in **Flashcards & Begrippen → Begrippenlijst** op **Domein 1 t/m 6** en klik op elk subtiel getint begrip voor de warme uitleg + ezelsbruggetje.',
    'Oefen in **Opgaven & Quiz** zowel de **12 open SA-opdrachten** (net als de ~10 echte open vragen) als alle **400 driekeuzevragen (MC, 20 per hoofdstuk)** — of start bij **Alle hoofdstukken** een willekeurige proeftoets van **60 vragen (3 per hoofdstuk)** met review per optie!',
    'Extra focus op pure boekhoofdstukken zonder los hoofddocent-college: **H6** (Genetica), **H8** (Evolutie), **H9–H10** (Freud, motieven & humanisme), **H13** (Emotie & welzijn), **H16** (Sekse & gender) en **H20** (open integratievragen!).',
  ],
  recommendedLabs: ['concept-map'],
  dataCoverageNote:
    'Volledig lokaal geëxtraheerd uit `courses/personality-psychology/` naar `courses_clean/personality-psychology/` (**0 API-kosten, 0 tokens** per studiesessie): `Personality.docx` (72.083w, H1–H20 compleet), alle **7 slidedecks** (427 slides, 15.522w) en **OCR van H2–H6** (66.025w). H1 en H7–H20 scans hadden te lage OCR-opbrengst maar zijn volledig gedekt door jouw 72.083-woorden samenvatting en de colleges. Opgeslagen naast **Statistiek 2** en **Philosophy in Psychology** in `.data/books.json`.',
  readingList: persPsyReadingList,
  chapters,
  drills: persPsyDrills,
  quiz: attachQuizAnchors(persPsyQuiz, chapters),
  flashcards: persPsyFlashcards,
  glossary: mergedGlossary,
  examTerms: persPsyExamTerms,
  conceptMap: persPsyConceptMap,
};

// Update .data/notebooks.json without touching Statistiek 2 or Philosophy in Psychology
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
  `Imported "${book.title}" -> ${book.chapters.length} chapters, ${book.readingList.length} reading items, ${book.drills.length} drills, ${book.quiz.length} quiz questions, ${book.flashcards.length} flashcards, ${book.glossary.length} glossary/exam terms, ${book.conceptMap.nodes.length} concept nodes / ${book.conceptMap.edges.length} edges.`
);
