import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { cleanAcademicChapterText, extractTextFromBuffer, slugifyFilename } from '../server/extractor.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const CHAPTERS_DIR = path.join(ROOT, 'chapters');
const CLEAN_DIR = path.join(ROOT, 'chapters_clean');
const INDEX_FILE = path.join(CLEAN_DIR, 'index.json');

const SUPPORTED_EXT = new Set(['.pdf', '.txt', '.md']);

export function ensureChapterDirs() {
  if (!fs.existsSync(CHAPTERS_DIR)) fs.mkdirSync(CHAPTERS_DIR, { recursive: true });
  if (!fs.existsSync(CLEAN_DIR)) fs.mkdirSync(CLEAN_DIR, { recursive: true });
}

export function readCleanIndex() {
  ensureChapterDirs();
  if (!fs.existsSync(INDEX_FILE)) return [];
  try {
    return JSON.parse(fs.readFileSync(INDEX_FILE, 'utf8'));
  } catch {
    return [];
  }
}

export function writeCleanIndex(items) {
  ensureChapterDirs();
  fs.writeFileSync(INDEX_FILE, JSON.stringify(items, null, 2), 'utf8');
}

export function listRawChapterFiles() {
  ensureChapterDirs();
  return fs
    .readdirSync(CHAPTERS_DIR)
    .filter((f) => {
      const ext = path.extname(f).toLowerCase();
      return SUPPORTED_EXT.has(ext) && !f.toUpperCase().startsWith('PLAATS_HIER_');
    })
    .sort((a, b) => a.localeCompare(b, undefined, { numeric: true }));
}

export async function cleanSingleFile({
  buffer,
  filename,
  mimeType = '',
  stripReferences = true,
  stripEndExercises = true,
}) {
  ensureChapterDirs();
  const extracted = await extractTextFromBuffer(buffer, filename, mimeType);
  const cleaned = cleanAcademicChapterText(extracted.text, { stripReferences, stripEndExercises });
  const cleanFilename = `${slugifyFilename(filename)}.md`;
  const cleanPath = path.join(CLEAN_DIR, cleanFilename);

  const header = `<!-- Source: ${filename} | Raw: ${cleaned.rawWordCount}w -> Clean: ${cleaned.cleanedWordCount}w (-${cleaned.savedPercent}%) -->\n\n`;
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

export async function cleanAllInFolder({ onlyFilename = null, stripReferences = true, stripEndExercises = true } = {}) {
  const rawFiles = listRawChapterFiles();
  const targets = onlyFilename ? rawFiles.filter((f) => f === onlyFilename) : rawFiles;
  const processed = [];

  for (const filename of targets) {
    const fullPath = path.join(CHAPTERS_DIR, filename);
    const buffer = fs.readFileSync(fullPath);
    const { entry } = await cleanSingleFile({
      buffer,
      filename,
      stripReferences,
      stripEndExercises,
    });
    processed.push(entry);
  }

  return {
    rawFiles,
    processed,
    index: readCleanIndex(),
  };
}

// Run directly from CLI: npm.cmd run clean-chapters
const isDirectRun = process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);
if (isDirectRun) {
  console.log('Scanning chapters/ for PDF, TXT, and MD files (0 AI tokens)...');
  const result = await cleanAllInFolder();
  if (result.rawFiles.length === 0) {
    console.log(`\nNo chapter files found in:\n  ${CHAPTERS_DIR}\nDrop your 12 chapter PDFs there and re-run: npm.cmd run clean-chapters`);
  } else {
    console.log(`\nCleaned ${result.processed.length} file(s) -> ${CLEAN_DIR}:\n`);
    for (const item of result.processed) {
      console.log(
        `  - ${item.filename} -> ${item.cleanFilename} (${item.rawWordCount}w -> ${item.cleanedWordCount}w, -${item.savedPercent}%)`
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
