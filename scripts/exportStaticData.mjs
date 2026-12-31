import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const DATA_DIR = path.join(ROOT, '.data');
const OUT_DIR = path.join(ROOT, 'public', 'data');
const BOOKS_OUT_DIR = path.join(OUT_DIR, 'books');

function readJson(fp, fallback) {
  if (!fs.existsSync(fp)) return fallback;
  return JSON.parse(fs.readFileSync(fp, 'utf8'));
}

function writeJson(fp, data) {
  fs.mkdirSync(path.dirname(fp), { recursive: true });
  fs.writeFileSync(fp, JSON.stringify(data), 'utf8');
}

const rawNotebooks = readJson(path.join(DATA_DIR, 'notebooks.json'), []);
const rawSources = readJson(path.join(DATA_DIR, 'sources.json'), {});
const rawBooks = readJson(path.join(DATA_DIR, 'books.json'), {});

fs.rmSync(OUT_DIR, { recursive: true, force: true });
fs.mkdirSync(BOOKS_OUT_DIR, { recursive: true });

const enrichedNotebooks = rawNotebooks.map((n) => {
  const book = rawBooks[n.id] || null;
  const srcs = rawSources[n.id] || [];
  return {
    ...n,
    localSourceCount: srcs.length,
    hasBook: Boolean(book),
    bookTitle: book?.title || null,
    bookGeneratedAt: book?.generatedAt || null,
  };
});

writeJson(path.join(OUT_DIR, 'notebooks.json'), enrichedNotebooks);
writeJson(path.join(OUT_DIR, 'sources.json'), rawSources);

let bookCount = 0;
let totalBytes = 0;
for (const [id, book] of Object.entries(rawBooks)) {
  const outPath = path.join(BOOKS_OUT_DIR, `${id}.json`);
  writeJson(outPath, book);
  const size = fs.statSync(outPath).size;
  totalBytes += size;
  bookCount++;
  console.log(`  exported ${id}.json (${Math.round(size / 1024)} KB)`);
}

console.log(
  `Static export complete: ${enrichedNotebooks.length} notebooks, ${bookCount} books (${Math.round(totalBytes / 1024)} KB raw) -> public/data/`
);
