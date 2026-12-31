import { extractText } from 'unpdf';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const execFileAsync = promisify(execFile);
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const OCR_SCRIPT = path.resolve(__dirname, '..', 'scripts', 'ocrPdf.ps1');

export function countWords(text) {
  if (!text) return 0;
  return text.trim().split(/\s+/).filter(Boolean).length;
}

export function slugifyFilename(name = 'chapter') {
  const base = String(name).replace(/\.[^.]+$/, '');
  const slug = base
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
  return slug || 'chapter';
}

export function normalizeText(text) {
  if (!text) return '';
  return String(text)
    .replace(/\r\n/g, '\n')
    .replace(/\r/g, '\n')
    .replace(/[ \t]+\n/g, '\n')
    .replace(/\n{4,}/g, '\n\n\n')
    .trim();
}

export function cleanAcademicChapterText(rawText, { stripReferences = true, stripEndExercises = true } = {}) {
  const normalized = normalizeText(rawText);
  const rawWordCount = countWords(normalized);
  const removedSections = [];

  if (!normalized) {
    return {
      cleanedText: '',
      rawWordCount: 0,
      cleanedWordCount: 0,
      savedPercent: 0,
      removedSections,
    };
  }

  // Repair hyphenated line breaks: e.g. "regres-\nsie" -> "regressie"
  const dehyphenated = normalized.replace(/([A-Za-zÀ-ÿ])-\n([a-zà-ÿ])/g, '$1$2');

  let lines = dehyphenated.split('\n');

  // Detect repeated running headers/footers (short lines appearing >= 4 times)
  const freq = new Map();
  for (const line of lines) {
    const t = line.trim();
    if (t.length >= 4 && t.length < 90 && !/^[-*•]\s/.test(t)) {
      freq.set(t, (freq.get(t) || 0) + 1);
    }
  }
  const repeatedHeaders = new Set();
  for (const [t, count] of freq.entries()) {
    if (count >= 4) repeatedHeaders.add(t);
  }

  let removedHeaderCount = 0;
  let removedPageNumCount = 0;
  lines = lines.filter((line) => {
    const t = line.trim();
    if (!t) return true;
    if (repeatedHeaders.has(t)) {
      removedHeaderCount++;
      return false;
    }
    // Standalone page numbers or short header tokens like "12 | Chapter 3"
    if (/^(page|pagina|p\.?)\s*\d{1,4}(\s*(of|van)\s*\d{1,4})?$/i.test(t) || /^\d{1,4}$/.test(t)) {
      removedPageNumCount++;
      return false;
    }
    if (t.length < 40 && /^\d{1,4}\s*\|\s*.+$/.test(t)) {
      removedPageNumCount++;
      return false;
    }
    return true;
  });

  if (removedHeaderCount > 0) removedSections.push(`${removedHeaderCount} herhaalde kop-/voetteksten`);
  if (removedPageNumCount > 0) removedSections.push(`${removedPageNumCount} losse paginanummers`);

  // Trim trailing bibliography / references / bulk exercises only in the final 35% of the chapter
  const refRegex = /^(references|bibliography|literatuur|literatuurlijst|further reading|index|bronvermelding|suggested reading)\s*:?$/i;
  const exRegex = /^(exercises|problems|review questions|practice problems|end[- ]of[- ]chapter exercises|oefenopgaven|opdrachten|vragen en opgaven)\s*:?$/i;

  const minCutLine = Math.floor(lines.length * 0.65);
  let cutIndex = lines.length;

  for (let i = minCutLine; i < lines.length; i++) {
    const t = lines[i].trim().replace(/^[#\d.\s]+/, '').trim();
    if (!t || t.length > 48) continue;
    if (stripReferences && refRegex.test(t)) {
      cutIndex = Math.min(cutIndex, i);
      removedSections.push(`sectie "${lines[i].trim()}"`);
      break;
    }
    if (stripEndExercises && exRegex.test(t)) {
      cutIndex = Math.min(cutIndex, i);
      removedSections.push(`sectie "${lines[i].trim()}"`);
      break;
    }
  }

  lines = lines.slice(0, cutIndex);

  const cleanedText = normalizeText(lines.join('\n')).replace(/\n{3,}/g, '\n\n');
  const cleanedWordCount = countWords(cleanedText);
  const savedPercent =
    rawWordCount > 0 ? Math.max(0, Math.round(((rawWordCount - cleanedWordCount) / rawWordCount) * 100)) : 0;

  return {
    cleanedText,
    rawWordCount,
    cleanedWordCount,
    savedPercent,
    removedSections,
  };
}

async function runWindowsOcrFallback(buffer) {
  if (process.platform !== 'win32' || !fs.existsSync(OCR_SCRIPT)) {
    return null;
  }
  const stamp = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
  const tmpPdf = path.join(os.tmpdir(), `thebook-ocr-${stamp}.pdf`);
  const tmpTxt = path.join(os.tmpdir(), `thebook-ocr-${stamp}.txt`);
  try {
    fs.writeFileSync(tmpPdf, buffer);
    const { stdout } = await execFileAsync(
      'powershell.exe',
      ['-NoProfile', '-ExecutionPolicy', 'Bypass', '-File', OCR_SCRIPT, '-PdfPath', tmpPdf, '-OutPath', tmpTxt, '-Lang', 'en-US'],
      { maxBuffer: 10 * 1024 * 1024, timeout: 300_000 }
    );
    const m = String(stdout || '').match(/PAGES=(\d+)/);
    const ocrPages = m ? Number(m[1]) : undefined;
    const raw = fs.existsSync(tmpTxt) ? fs.readFileSync(tmpTxt, 'utf8') : '';
    const clean = normalizeText(raw);
    return { text: clean, wordCount: countWords(clean), pageCount: ocrPages };
  } catch (err) {
    return { text: '', wordCount: 0, pageCount: undefined, error: err?.message || 'OCR failed' };
  } finally {
    try { if (fs.existsSync(tmpPdf)) fs.unlinkSync(tmpPdf); } catch { /* ignore */ }
    try { if (fs.existsSync(tmpTxt)) fs.unlinkSync(tmpTxt); } catch { /* ignore */ }
  }
}

export async function extractTextFromBuffer(buffer, filename = 'document.txt', mimeType = '') {
  const lowerName = (filename || '').toLowerCase();
  const isPdf = lowerName.endsWith('.pdf') || mimeType === 'application/pdf';

  if (isPdf) {
    let clean = '';
    let wordCount = 0;
    let pageCount = undefined;
    let parseErr = null;

    try {
      const uint8 = new Uint8Array(buffer);
      const result = await extractText(uint8, { mergePages: true });
      const rawText = Array.isArray(result.text) ? result.text.join('\n\n') : String(result.text || '');
      clean = normalizeText(rawText);
      wordCount = countWords(clean);
      pageCount = result.totalPages || undefined;
    } catch (err) {
      parseErr = err?.message || 'unknown error';
    }

    // Automatic built-in Windows OCR fallback for scanned image-only PDFs (0 AI tokens)
    if (wordCount < 20) {
      const ocr = await runWindowsOcrFallback(buffer);
      if (ocr && ocr.wordCount >= 20) {
        return {
          text: ocr.text,
          wordCount: ocr.wordCount,
          pageCount: ocr.pageCount || pageCount,
          ocrUsed: true,
        };
      }
      const reason = ocr?.error ? ` OCR fallback: ${ocr.error}` : parseErr ? ` (${parseErr})` : '';
      return {
        text: clean || ocr?.text || '',
        wordCount: Math.max(wordCount, ocr?.wordCount || 0),
        pageCount: ocr?.pageCount || pageCount,
        warning: `Very little selectable text was found.${reason} Consider pasting text or exporting a searchable copy.`,
      };
    }

    return {
      text: clean,
      wordCount,
      pageCount,
      ocrUsed: false,
    };
  }

  // Plain text / Markdown / CSV / JSON
  const raw = buffer.toString('utf8');
  const clean = normalizeText(raw);
  return {
    text: clean,
    wordCount: countWords(clean),
    pageCount: undefined,
  };
}
