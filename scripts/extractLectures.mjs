import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { cleanAcademicChapterText, extractTextFromBuffer, slugifyFilename } from '../server/extractor.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const LECTURES_DIR = path.join(ROOT, 'lectures');
const CLEAN_DIR = path.join(ROOT, 'lectures_clean');
const INDEX_FILE = path.join(CLEAN_DIR, 'index.json');

const SUPPORTED_EXT = new Set(['.pdf', '.txt', '.md']);

export function ensureLectureDirs() {
  if (!fs.existsSync(LECTURES_DIR)) fs.mkdirSync(LECTURES_DIR, { recursive: true });
  if (!fs.existsSync(CLEAN_DIR)) fs.mkdirSync(CLEAN_DIR, { recursive: true });
}

export function readCleanIndex() {
  ensureLectureDirs();
  if (!fs.existsSync(INDEX_FILE)) return [];
  try {
    return JSON.parse(fs.readFileSync(INDEX_FILE, 'utf8'));
  } catch {
    return [];
  }
}

export function writeCleanIndex(items) {
  ensureLectureDirs();
  fs.writeFileSync(INDEX_FILE, JSON.stringify(items, null, 2), 'utf8');
}

export function listRawLectureFiles() {
  ensureLectureDirs();
  return fs
    .readdirSync(LECTURES_DIR)
    .filter((f) => {
      const ext = path.extname(f).toLowerCase();
      return SUPPORTED_EXT.has(ext) && !f.toUpperCase().startsWith('PLAATS_HIER_');
    })
    .sort((a, b) => a.localeCompare(b, undefined, { numeric: true }));
}

export async function cleanSingleLecture({
  buffer,
  filename,
  mimeType = '',
  stripReferences = false,
  stripEndExercises = false,
}) {
  ensureLectureDirs();
  const extracted = await extractTextFromBuffer(buffer, filename, mimeType);
  const cleaned = cleanAcademicChapterText(extracted.text, { stripReferences, stripEndExercises });
  const cleanFilename = `${slugifyFilename(filename)}.md`;
  const cleanPath = path.join(CLEAN_DIR, cleanFilename);

  const pageMeta = extracted.pageCount ? ` | Pages: ${extracted.pageCount}` : '';
  const ocrMeta = extracted.ocrUsed ? ' | OCR: yes' : '';
  const header = `<!-- Source: ${filename}${pageMeta}${ocrMeta} | Raw: ${cleaned.rawWordCount}w -> Clean: ${cleaned.cleanedWordCount}w (-${cleaned.savedPercent}%) -->\n\n`;
  fs.writeFileSync(cleanPath, header + cleaned.cleanedText, 'utf8');

  const entry = {
    filename,
    cleanFilename,
    rawWordCount: cleaned.rawWordCount,
    cleanedWordCount: cleaned.cleanedWordCount,
    savedPercent: cleaned.savedPercent,
    pageCount: extracted.pageCount || null,
    wordsPerSlide: extracted.pageCount ? Math.round((cleaned.cleanedWordCount / extracted.pageCount) * 10) / 10 : null,
    ocrUsed: Boolean(extracted.ocrUsed),
    removedSections: cleaned.removedSections,
    warning: extracted.warning || null,
    cleanedAt: new Date().toISOString(),
  };

  const existing = readCleanIndex().filter((x) => x.cleanFilename !== cleanFilename);
  existing.push(entry);
  existing.sort((a, b) => a.filename.localeCompare(b.filename, undefined, { numeric: true }));
  writeCleanIndex(existing);

  return { entry, cleanedText: cleaned.cleanedText };
}

export async function cleanAllLectures({ onlyFilename = null } = {}) {
  const rawFiles = listRawLectureFiles();
  const targets = onlyFilename ? rawFiles.filter((f) => f === onlyFilename) : rawFiles;
  const processed = [];

  for (const filename of targets) {
    const fullPath = path.join(LECTURES_DIR, filename);
    const buffer = fs.readFileSync(fullPath);
    const { entry } = await cleanSingleLecture({
      buffer,
      filename,
      stripReferences: false,
      stripEndExercises: false,
    });
    processed.push(entry);
  }

  return {
    rawFiles,
    processed,
    index: readCleanIndex(),
  };
}

const isDirectRun = process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);
if (isDirectRun) {
  console.log('Scanning lectures/ for PDF, TXT, and MD files (0 AI tokens, keeping all slides)...');
  const result = await cleanAllLectures();
  if (result.rawFiles.length === 0) {
    console.log(`\nNo lecture files found in:\n  ${LECTURES_DIR}\nDrop your 12 lecture PDFs there and re-run: npm.cmd run clean-lectures`);
  } else {
    console.log(`\nCleaned ${result.processed.length} lecture deck(s) -> ${CLEAN_DIR}:\n`);
    for (const item of result.processed) {
      const wps = item.wordsPerSlide != null ? `, ${item.wordsPerSlide}w/slide` : '';
      const ocrTag = item.ocrUsed ? ' [OCR]' : '';
      console.log(
        `  - ${item.filename} -> ${item.cleanFilename} (${item.pageCount ?? '?'}p, ${item.rawWordCount}w -> ${item.cleanedWordCount}w, -${item.savedPercent}%${wps})${ocrTag}`
      );
      if (item.removedSections.length > 0) {
        console.log(`      removed: ${item.removedSections.join(', ')}`);
      }
      if (item.warning) {
        console.log(`      warning: ${item.warning}`);
      }
    }
  }
}
