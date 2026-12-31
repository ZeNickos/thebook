import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import { fileURLToPath } from 'node:url';
import {
  cleanAcademicChapterText,
  countWords,
  extractTextFromBuffer,
  normalizeText,
  slugifyFilename,
} from '../server/extractor.mjs';

const execFileAsync = promisify(execFile);
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const COURSE_IN = path.join(ROOT, 'courses', 'personality-psychology');
const COURSE_OUT = path.join(ROOT, 'courses_clean', 'personality-psychology');
const INDEX_FILE = path.join(COURSE_OUT, 'index.json');
const SUPPORTED_EXT = new Set(['.pdf', '.docx', '.txt', '.md']);

const SUBFOLDERS = [
  { name: 'samenvatting', stripReferences: false, stripEndExercises: false },
  { name: 'slides', stripReferences: false, stripEndExercises: false },
  { name: 'hoofdstukken', stripReferences: true, stripEndExercises: true },
];

async function extractDocxText(filePath) {
  const stamp = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
  const tmpOut = path.join(os.tmpdir(), `thebook-docx-${stamp}.txt`);
  const psScript = `
Add-Type -AssemblyName System.IO.Compression.FileSystem
$zip = [System.IO.Compression.ZipFile]::OpenRead($args[0])
try {
  $entry = $zip.Entries | Where-Object { $_.FullName -eq 'word/document.xml' } | Select-Object -First 1
  if (-not $entry) { throw 'No word/document.xml found inside docx' }
  $stream = $entry.Open()
  $reader = New-Object System.IO.StreamReader($stream, [System.Text.Encoding]::UTF8)
  $xmlText = $reader.ReadToEnd()
  $reader.Dispose()
  $stream.Dispose()
} finally {
  $zip.Dispose()
}
[xml]$doc = $xmlText
$ns = New-Object System.Xml.XmlNamespaceManager($doc.NameTable)
$ns.AddNamespace('w', 'http://schemas.openxmlformats.org/wordprocessingml/2006/main')
$lines = New-Object System.Collections.Generic.List[string]
foreach ($p in $doc.SelectNodes('//w:body//w:p', $ns)) {
  $styleNode = $p.SelectSingleNode('w:pPr/w:pStyle', $ns)
  $styleVal = if ($styleNode) { $styleNode.GetAttribute('val', 'http://schemas.openxmlformats.org/wordprocessingml/2006/main') } else { '' }
  $numNode = $p.SelectSingleNode('w:pPr/w:numPr', $ns)
  $sb = New-Object System.Text.StringBuilder
  foreach ($node in $p.SelectNodes('.//w:t | .//w:tab | .//w:br', $ns)) {
    switch ($node.LocalName) {
      't' { [void]$sb.Append($node.InnerText) }
      'tab' { [void]$sb.Append("\`t") }
      'br' { [void]$sb.Append("\`n") }
    }
  }
  $text = $sb.ToString().Trim()
  if (-not $text) { continue }
  if ($styleVal -match '^Heading([1-4])$') {
    $lvl = [int]$matches[1]
    $prefix = ('#' * $lvl) + ' '
    $lines.Add('')
    $lines.Add($prefix + $text)
  } elseif ($styleVal -eq 'Title') {
    $lines.Add('# ' + $text)
  } elseif ($numNode) {
    $lines.Add('- ' + $text)
  } else {
    $lines.Add($text)
  }
}
[System.IO.File]::WriteAllText($args[1], ($lines -join "\`n"), [System.Text.Encoding]::UTF8)
`;

  const tmpPs1 = path.join(os.tmpdir(), `thebook-docx-${stamp}.ps1`);
  try {
    fs.writeFileSync(tmpPs1, psScript, 'utf8');
    await execFileAsync(
      'powershell.exe',
      ['-NoProfile', '-ExecutionPolicy', 'Bypass', '-File', tmpPs1, filePath, tmpOut],
      { maxBuffer: 10 * 1024 * 1024, timeout: 60_000 }
    );
    const raw = fs.existsSync(tmpOut) ? fs.readFileSync(tmpOut, 'utf8') : '';
    const text = normalizeText(raw);
    return { text, wordCount: countWords(text), pageCount: undefined, ocrUsed: false };
  } finally {
    try { if (fs.existsSync(tmpPs1)) fs.unlinkSync(tmpPs1); } catch { /* ignore */ }
    try { if (fs.existsSync(tmpOut)) fs.unlinkSync(tmpOut); } catch { /* ignore */ }
  }
}

fs.mkdirSync(COURSE_OUT, { recursive: true });
const FORCE = process.argv.includes('--force');
let prevIndex = [];
if (!FORCE && fs.existsSync(INDEX_FILE)) {
  try {
    prevIndex = JSON.parse(fs.readFileSync(INDEX_FILE, 'utf8'));
  } catch {
    prevIndex = [];
  }
}
const prevByKey = new Map(prevIndex.map((e) => [`${e.folder}/${e.filename}`, e]));

const index = [];
let totalRawWords = 0;
let totalCleanWords = 0;

console.log(
  `Extracting Personality Psychology files locally (0 AI tokens, auto Windows OCR for scanned PDFs${FORCE ? ', --force' : ', incremental'})...\n`
);

for (const sub of SUBFOLDERS) {
  const inDir = path.join(COURSE_IN, sub.name);
  const outDir = path.join(COURSE_OUT, sub.name);
  fs.mkdirSync(outDir, { recursive: true });
  if (!fs.existsSync(inDir)) continue;

  const files = fs
    .readdirSync(inDir)
    .filter((f) => SUPPORTED_EXT.has(path.extname(f).toLowerCase()) && !f.toUpperCase().startsWith('PLAATS_HIER_'))
    .sort((a, b) => a.localeCompare(b, undefined, { numeric: true }));

  for (const filename of files) {
    const fullPath = path.join(inDir, filename);
    const ext = path.extname(filename).toLowerCase();
    const stat = fs.statSync(fullPath);

    const slug = slugifyFilename(filename).slice(0, 72).replace(/-+$/, '');
    const cleanFilename = `${slug}.md`;
    const cleanPath = path.join(outDir, cleanFilename);

    // Incremental skip when already extracted cleanly (> 50 words)
    if (!FORCE && fs.existsSync(cleanPath)) {
      const existingContent = fs.readFileSync(cleanPath, 'utf8');
      const bodyOnly = existingContent.replace(/^<!--[\s\S]*?-->\s*/m, '');
      const existingWords = countWords(bodyOnly);
      if (existingWords > 50) {
        const prev = prevByKey.get(`${sub.name}/${filename}`);
        const entry = prev || {
          folder: sub.name,
          filename,
          cleanFilename,
          sizeKB: Math.round((stat.size / 1024) * 10) / 10,
          pageCount: null,
          rawWordCount: existingWords,
          cleanedWordCount: existingWords,
          savedPercent: 0,
          ocrUsed: false,
          removedSections: [],
          warning: null,
          cleanedAt: new Date().toISOString(),
        };
        index.push(entry);
        totalRawWords += entry.rawWordCount || existingWords;
        totalCleanWords += entry.cleanedWordCount || existingWords;
        console.log(`  [${sub.name}] SKIP (cached) ${filename} -> ${cleanFilename} | ${entry.cleanedWordCount || existingWords}w`);
        fs.writeFileSync(INDEX_FILE, JSON.stringify(index, null, 2), 'utf8');
        continue;
      }
    }

    let extracted;
    try {
      if (ext === '.docx') {
        extracted = await extractDocxText(fullPath);
      } else {
        const buffer = fs.readFileSync(fullPath);
        extracted = await extractTextFromBuffer(buffer, filename, '');
      }
    } catch (err) {
      extracted = { text: '', wordCount: 0, warning: err?.message || 'extraction failed', ocrUsed: false };
    }

    const cleaned = cleanAcademicChapterText(extracted.text, {
      stripReferences: sub.stripReferences,
      stripEndExercises: sub.stripEndExercises,
    });

    const pageMeta = extracted.pageCount ? ` | Pages: ${extracted.pageCount}` : '';
    const ocrMeta = extracted.ocrUsed ? ' | OCR: yes' : '';
    const header = `<!-- Folder: ${sub.name} | Source: ${filename}${pageMeta}${ocrMeta} | Raw: ${cleaned.rawWordCount}w -> Clean: ${cleaned.cleanedWordCount}w (-${cleaned.savedPercent}%) -->\n\n`;
    fs.writeFileSync(cleanPath, header + cleaned.cleanedText, 'utf8');

    totalRawWords += cleaned.rawWordCount;
    totalCleanWords += cleaned.cleanedWordCount;

    const entry = {
      folder: sub.name,
      filename,
      cleanFilename,
      sizeKB: Math.round((stat.size / 1024) * 10) / 10,
      pageCount: extracted.pageCount || null,
      rawWordCount: cleaned.rawWordCount,
      cleanedWordCount: cleaned.cleanedWordCount,
      savedPercent: cleaned.savedPercent,
      ocrUsed: Boolean(extracted.ocrUsed),
      removedSections: cleaned.removedSections,
      warning: extracted.warning || null,
      cleanedAt: new Date().toISOString(),
    };
    index.push(entry);
    fs.writeFileSync(INDEX_FILE, JSON.stringify(index, null, 2), 'utf8');

    const ocrTag = entry.ocrUsed ? ' [OCR]' : '';
    const pagesTag = entry.pageCount ? ` (${entry.pageCount}p)` : '';
    console.log(
      `  [${sub.name}] ${filename}${pagesTag}${ocrTag} -> ${entry.cleanFilename} | ${entry.rawWordCount}w -> ${entry.cleanedWordCount}w (-${entry.savedPercent}%)`
    );
    if (entry.warning) {
      console.log(`    ⚠ ${entry.warning}`);
    }
  }
}

fs.writeFileSync(INDEX_FILE, JSON.stringify(index, null, 2), 'utf8');
const totalSavedPct = totalRawWords > 0 ? Math.round(((totalRawWords - totalCleanWords) / totalRawWords) * 100) : 0;
console.log(
  `\nDone! Processed ${index.length} file(s): ${totalRawWords}w raw -> ${totalCleanWords}w clean (-${totalSavedPct}% saved).`
);
console.log(`Index saved to ${INDEX_FILE}`);
