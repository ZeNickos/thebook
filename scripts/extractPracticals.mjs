import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { cleanAcademicChapterText, extractTextFromBuffer, slugifyFilename } from '../server/extractor.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const PRACTICALS_DIR = path.join(ROOT, 'practicals');
const CLEAN_DIR = path.join(ROOT, 'practicals_clean');
const INDEX_FILE = path.join(CLEAN_DIR, 'index.json');

const SUPPORTED_EXT = new Set(['.pdf', '.txt', '.md']);

export function ensurePracticalDirs() {
  if (!fs.existsSync(PRACTICALS_DIR)) fs.mkdirSync(PRACTICALS_DIR, { recursive: true });
  if (!fs.existsSync(CLEAN_DIR)) fs.mkdirSync(CLEAN_DIR, { recursive: true });
}

export function readCleanIndex() {
  ensurePracticalDirs();
  if (!fs.existsSync(INDEX_FILE)) return [];
  try {
    return JSON.parse(fs.readFileSync(INDEX_FILE, 'utf8'));
  } catch {
    return [];
  }
}

export function writeCleanIndex(items) {
  ensurePracticalDirs();
  fs.writeFileSync(INDEX_FILE, JSON.stringify(items, null, 2), 'utf8');
}

export function listRawPracticalFiles() {
  ensurePracticalDirs();
  return fs
    .readdirSync(PRACTICALS_DIR)
    .filter((f) => {
      const ext = path.extname(f).toLowerCase();
      return SUPPORTED_EXT.has(ext) && !f.toUpperCase().startsWith('PLAATS_HIER_');
    })
    .sort((a, b) => a.localeCompare(b, undefined, { numeric: true }));
}

export async function cleanSinglePractical({
  buffer,
  filename,
  mimeType = '',
  stripReferences = false,
  stripEndExercises = false,
}) {
  ensurePracticalDirs();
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

export async function cleanAllPracticals({ onlyFilename = null } = {}) {
  const rawFiles = listRawPracticalFiles();
  const targets = onlyFilename ? rawFiles.filter((f) => f === onlyFilename) : rawFiles;
  const processed = [];

  for (const filename of targets) {
    const fullPath = path.join(PRACTICALS_DIR, filename);
    const buffer = fs.readFileSync(fullPath);
    const { entry } = await cleanSinglePractical({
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
  console.log('Scanning practicals/ for PDF, TXT, and MD files (0 AI tokens, keeping all exercises & solutions)...');
  const result = await cleanAllPracticals();
  if (result.rawFiles.length === 0) {
    console.log(`\nNo practical files found in:\n  ${PRACTICALS_DIR}\nDrop your practical PDFs there and re-run: npm.cmd run clean-practicals`);
  } else {
    console.log(`\nCleaned ${result.processed.length} practical file(s) -> ${CLEAN_DIR}:\n`);
    let totalPages = 0;
    let totalWords = 0;
    for (const item of result.processed) {
      totalPages += item.pageCount || 0;
      totalWords += item.cleanedWordCount || 0;
      const ocrTag = item.ocrUsed ? ' [OCR]' : '';
      console.log(
        `  - ${item.filename} -> ${item.cleanFilename} (${item.pageCount ?? '?'}p, ${item.rawWordCount}w -> ${item.cleanedWordCount}w, -${item.savedPercent}%)${ocrTag}`
      );
      if (item.removedSections.length > 0) {
        console.log(`      removed: ${item.removedSections.join(', ')}`);
      }
      if (item.warning) {
        console.log(`      warning: ${item.warning}`);
      }
    }
    console.log(`\nTotal: ${totalPages} pages, ${totalWords} cleaned words.`);
  }
}
