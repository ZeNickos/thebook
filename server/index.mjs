import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import multer from 'multer';
import path from 'node:path';
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';

import {
  getPublicConfig,
  updateConfig,
  getLocalNotebooks,
  saveLocalNotebooks,
  getLocalSourcesForNotebook,
  addLocalSource,
  removeLocalSource,
  getBook,
  saveBook,
  getProgress,
  saveProgress,
} from './store.mjs';
import { createAuthUrl, exchangeCodeForSession, getAuthStatus, logoutGoogle } from './googleAuth.mjs';
import {
  listRemoteNotebooks,
  listRemoteNotebookSources,
  listDriveFiles,
  fetchDriveFileSource,
} from './notebookApi.mjs';
import { extractTextFromBuffer, countWords, normalizeText } from './extractor.mjs';
import { listAvailableModels, generateLearningBook, generateSingleChapter, expandChapter, askTutor } from './gemini.mjs';
import {
  cleanAllInFolder,
  cleanSingleFile,
  ensureChapterDirs,
  listRawChapterFiles,
  readCleanIndex,
} from '../scripts/extractChapters.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const CHAPTERS_DIR = path.resolve(__dirname, '..', 'chapters');
const CLEAN_DIR = path.resolve(__dirname, '..', 'chapters_clean');
const PORT = Number(process.env.PORT || 3001);
const FRONTEND_URL = process.env.FRONTEND_URL || 'http://localhost:5173';

const app = express();
app.use(cors());
app.use(express.json({ limit: '20mb' }));

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 25 * 1024 * 1024 },
});

// Helper: combine notebooks from NotebookLM + local courses
async function loadAllNotebooks() {
  const remote = await listRemoteNotebooks();
  const local = getLocalNotebooks();
  const combined = [...remote.notebooks, ...local].map((nb) => {
    const book = getBook(nb.id);
    const localSources = getLocalSourcesForNotebook(nb.id);
    return {
      ...nb,
      hasBook: Boolean(book),
      bookTitle: book?.title || null,
      bookGeneratedAt: book?.generatedAt || null,
      localSourceCount: localSources.length,
    };
  });
  return {
    notebooks: combined,
    remoteError: remote.error,
    remoteConnected: remote.connected,
  };
}

async function resolveSourcesForNotebook(notebookId, remoteResourceNameOverride) {
  const localSources = getLocalSourcesForNotebook(notebookId);

  let remoteSources = [];
  let remoteError = null;
  if (notebookId.startsWith('nlm-')) {
    const resourceName = remoteResourceNameOverride || `notebooks/${notebookId.slice(4)}`;
    const result = await listRemoteNotebookSources(resourceName);
    remoteSources = result.sources;
    remoteError = result.error;
  }

  return {
    sources: [...localSources, ...remoteSources],
    remoteError,
  };
}

// --- Health ---
app.get('/api/health', (_req, res) => {
  res.json({ ok: true, service: 'the-book-api', port: PORT, time: new Date().toISOString() });
});

// --- Config ---
app.get('/api/config', (_req, res) => {
  res.json(getPublicConfig());
});

app.post('/api/config', (req, res) => {
  try {
    const updated = updateConfig(req.body || {});
    res.json(updated);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// --- Gemini models & key validation ---
app.get('/api/gemini/models', async (_req, res) => {
  try {
    const models = await listAvailableModels();
    res.json({ models });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

app.post('/api/gemini/test', async (req, res) => {
  try {
    const models = await listAvailableModels(req.body?.apiKey);
    res.json({ ok: true, models });
  } catch (err) {
    res.status(400).json({ ok: false, error: err.message });
  }
});

// --- Google OAuth 2.0 ---
app.get('/api/auth/status', (_req, res) => {
  res.json(getAuthStatus());
});

app.get('/api/auth/google', (_req, res) => {
  try {
    const url = createAuthUrl();
    res.redirect(url);
  } catch (err) {
    res.redirect(`${FRONTEND_URL}/?authError=${encodeURIComponent(err.message)}`);
  }
});

app.get('/api/auth/callback', async (req, res) => {
  const { code, state, error } = req.query;
  if (error) {
    return res.redirect(`${FRONTEND_URL}/?authError=${encodeURIComponent(String(error))}`);
  }
  try {
    await exchangeCodeForSession(String(code || ''), String(state || ''));
    return res.redirect(`${FRONTEND_URL}/?authSuccess=1`);
  } catch (err) {
    return res.redirect(`${FRONTEND_URL}/?authError=${encodeURIComponent(err.message)}`);
  }
});

app.post('/api/auth/logout', (_req, res) => {
  logoutGoogle();
  res.json({ ok: true });
});

// --- Notebooks ---
app.get('/api/notebooks', async (_req, res) => {
  try {
    const data = await loadAllNotebooks();
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post('/api/notebooks', (req, res) => {
  const title = String(req.body?.title || '').trim();
  const description = String(req.body?.description || '').trim();
  if (!title) {
    return res.status(400).json({ error: 'Please enter a course or notebook title.' });
  }

  const local = getLocalNotebooks();
  const nb = {
    id: `local-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`,
    title,
    description,
    sourceCount: 0,
    updateTime: new Date().toISOString(),
    origin: 'local',
  };
  local.unshift(nb);
  saveLocalNotebooks(local);
  res.status(201).json(nb);
});

app.delete('/api/notebooks/:id', (req, res) => {
  const id = req.params.id;
  if (!id.startsWith('local-')) {
    return res.status(400).json({ error: 'Only local notebooks can be deleted here.' });
  }
  const local = getLocalNotebooks();
  saveLocalNotebooks(local.filter((n) => n.id !== id));
  res.json({ ok: true });
});

// --- Sources ---
app.get('/api/notebooks/:id/sources', async (req, res) => {
  try {
    const result = await resolveSourcesForNotebook(req.params.id, req.query.resourceName);
    const totalWords = result.sources.reduce((sum, s) => sum + (s.wordCount || 0), 0);
    res.json({
      sources: result.sources,
      totalWords,
      remoteError: result.remoteError,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post('/api/notebooks/:id/sources/upload', upload.array('files', 15), async (req, res) => {
  try {
    const files = req.files || [];
    if (!files.length) {
      return res.status(400).json({ error: 'No files uploaded.' });
    }

    const added = [];
    for (const f of files) {
      const extracted = await extractTextFromBuffer(f.buffer, f.originalname, f.mimetype);
      const source = {
        id: `upl-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`,
        title: f.originalname,
        origin: 'upload',
        kind: f.originalname.toLowerCase().endsWith('.pdf') ? 'pdf' : 'text',
        mimeType: f.mimetype || 'application/octet-stream',
        text: extracted.text,
        wordCount: extracted.wordCount,
        pageCount: extracted.pageCount,
        hasFullText: extracted.wordCount > 0,
        warning: extracted.warning,
        addedAt: new Date().toISOString(),
      };
      addLocalSource(req.params.id, source);
      added.push(source);
    }

    res.status(201).json({ added });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post('/api/notebooks/:id/sources/text', (req, res) => {
  const title = String(req.body?.title || 'Pasted Notes / Reading List').trim();
  const text = normalizeText(String(req.body?.text || ''));
  if (!text) {
    return res.status(400).json({ error: 'Please paste some text (reading list, notes, or NotebookLM study guide).' });
  }

  const source = {
    id: `txt-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`,
    title,
    origin: 'paste',
    kind: 'text',
    mimeType: 'text/plain',
    text,
    wordCount: countWords(text),
    hasFullText: true,
    addedAt: new Date().toISOString(),
  };
  addLocalSource(req.params.id, source);
  res.status(201).json({ source });
});

app.delete('/api/notebooks/:id/sources/:sourceId', (req, res) => {
  const removed = removeLocalSource(req.params.id, req.params.sourceId);
  res.json({ ok: true, removed });
});

// --- Google Drive integration ---
app.get('/api/drive/files', async (req, res) => {
  try {
    const files = await listDriveFiles(String(req.query.q || ''));
    res.json({ files });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

app.post('/api/notebooks/:id/sources/drive', async (req, res) => {
  try {
    const files = req.body?.files || [];
    if (!Array.isArray(files) || files.length === 0) {
      return res.status(400).json({ error: 'Select at least one Google Drive file to import.' });
    }
    const added = [];
    for (const file of files) {
      const source = await fetchDriveFileSource(file);
      addLocalSource(req.params.id, source);
      added.push(source);
    }
    res.status(201).json({ added });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// --- Learning Books ---
app.get('/api/books/:notebookId', (req, res) => {
  const id = req.params.notebookId;
  const book = getBook(id);
  res.json({ book });
});

app.post('/api/books/:notebookId/generate', async (req, res) => {
  try {
    const notebookId = req.params.notebookId;
    const { language = 'auto', studyFocus = 'balanced', title, description, resourceName } = req.body || {};

    let notebook = { id: notebookId, title: title || 'Course Notebook', description: description || '' };
    if (notebookId.startsWith('local-')) {
      const found = getLocalNotebooks().find((n) => n.id === notebookId);
      if (found) notebook = found;
    }

    const { sources } = await resolveSourcesForNotebook(notebookId, resourceName);
    const book = await generateLearningBook({ notebook, sources, language, studyFocus });
    saveBook(notebookId, book);
    res.json({ book });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

app.post('/api/books/:notebookId/chapters/:chapterId/expand', async (req, res) => {
  try {
    const { notebookId, chapterId } = req.params;
    const book = getBook(notebookId);
    if (!book) {
      return res.status(404).json({ error: 'Learning Book not found.' });
    }
    const { sources } = await resolveSourcesForNotebook(notebookId);
    const deepDive = await expandChapter({ book, chapterId, sources });

    book.chapters = (book.chapters || []).map((c) => (c.id === chapterId ? { ...c, deepDive } : c));
    saveBook(notebookId, book);
    res.json({ book, deepDive });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

app.post('/api/books/:notebookId/tutor', async (req, res) => {
  try {
    const notebookId = req.params.notebookId;
    const { chapterId, history = [], question } = req.body || {};
    if (!String(question || '').trim()) {
      return res.status(400).json({ error: 'Please type a question first.' });
    }
    const book = getBook(notebookId);
    if (!book) {
      return res.status(404).json({ error: 'Generate a Learning Book first before using the AI Tutor.' });
    }
    const { sources } = await resolveSourcesForNotebook(notebookId);
    const reply = await askTutor({ book, chapterId, sources, history, question: String(question).trim() });
    res.json(reply);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// --- Local chapters/ folder & incremental single-chapter import ---
app.get('/api/chapters-folder', (_req, res) => {
  try {
    ensureChapterDirs();
    res.json({
      chaptersDir: CHAPTERS_DIR,
      cleanDir: CLEAN_DIR,
      rawFiles: listRawChapterFiles(),
      cleaned: readCleanIndex(),
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post('/api/chapters-folder/clean', async (req, res) => {
  try {
    const { filename = null, stripReferences = true, stripEndExercises = true } = req.body || {};
    const result = await cleanAllInFolder({
      onlyFilename: filename ? path.basename(String(filename)) : null,
      stripReferences: Boolean(stripReferences),
      stripEndExercises: Boolean(stripEndExercises),
    });
    res.json({
      chaptersDir: CHAPTERS_DIR,
      cleanDir: CLEAN_DIR,
      rawFiles: result.rawFiles,
      processed: result.processed,
      cleaned: result.index,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post('/api/books/:notebookId/chapters/preview-upload', upload.single('file'), async (req, res) => {
  try {
    const file = req.file;
    if (!file) {
      return res.status(400).json({ error: 'Selecteer een PDF-, TXT- of MD-bestand.' });
    }
    const stripReferences = req.body?.stripReferences !== 'false';
    const stripEndExercises = req.body?.stripEndExercises !== 'false';

    const { entry, cleanedText } = await cleanSingleFile({
      buffer: file.buffer,
      filename: file.originalname,
      mimeType: file.mimetype,
      stripReferences,
      stripEndExercises,
    });

    res.json({
      entry,
      preview: cleanedText.slice(0, 700),
      cleanPath: path.join(CLEAN_DIR, entry.cleanFilename),
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post('/api/books/:notebookId/chapters/append', async (req, res) => {
  try {
    const notebookId = req.params.notebookId;
    const { cleanFilename, chapterTitle = '', text = '', language = 'auto' } = req.body || {};
    const book = getBook(notebookId);
    if (!book) {
      return res.status(404).json({ error: 'Learning Book niet gevonden.' });
    }

    let cleanedText = String(text || '').trim();
    if (!cleanedText && cleanFilename) {
      const safeName = path.basename(String(cleanFilename));
      const fullPath = path.join(CLEAN_DIR, safeName);
      if (!fs.existsSync(fullPath)) {
        return res.status(404).json({ error: `Opgeschoond bestand "${safeName}" niet gevonden in chapters_clean/.` });
      }
      cleanedText = fs.readFileSync(fullPath, 'utf8').replace(/^<!--[\s\S]*?-->\s*/m, '').trim();
    }

    if (!cleanedText) {
      return res.status(400).json({ error: 'Geen opgeschoonde tekst om toe te voegen.' });
    }

    const generated = await generateSingleChapter({
      book,
      chapterTitle: String(chapterTitle || '').trim(),
      cleanedText,
      language,
    });

    // Assign non-colliding sequential IDs
    const nextIdx = (arr, prefix) => {
      let max = arr.length;
      for (const item of arr) {
        const m = String(item?.id || '').match(new RegExp(`^${prefix}-(\\d+)$`));
        if (m) max = Math.max(max, Number(m[1]));
      }
      return max + 1;
    };

    const chNum = (book.chapters?.length || 0) + 1;
    const chId = `ch-${nextIdx(book.chapters || [], 'ch')}`;
    const rlId = `rl-${nextIdx(book.readingList || [], 'rl')}`;
    const drStart = nextIdx(book.drills || [], 'dr');
    const qStart = nextIdx(book.quiz || [], 'q');
    const fcStart = nextIdx(book.flashcards || [], 'fc');
    const nodeStart = nextIdx(book.conceptMap?.nodes || [], 'n');

    const addedChapter = {
      id: chId,
      number: chNum,
      title: generated.chapter?.title || chapterTitle || `Hoofdstuk ${chNum}`,
      subtitle: generated.chapter?.subtitle || '',
      estimatedMinutes: generated.chapter?.estimatedMinutes || 45,
      sourceRefs: generated.chapter?.sourceRefs || (cleanFilename ? [cleanFilename] : []),
      summary: generated.chapter?.summary || '',
      intuition: generated.chapter?.intuition || '',
      keyTakeaways: generated.chapter?.keyTakeaways || [],
      sections: generated.chapter?.sections || [],
      formulas: generated.chapter?.formulas || [],
      psychologyExample: generated.chapter?.psychologyExample || {
        title: 'Voorbeeld',
        scenario: '',
        interpretation: '',
      },
      commonPitfalls: generated.chapter?.commonPitfalls || [],
      selfChecks: generated.chapter?.selfChecks || [],
    };

    const nextBook = {
      ...book,
      estimatedTotalMinutes: (book.estimatedTotalMinutes || 0) + addedChapter.estimatedMinutes,
      sourceCount: (book.sourceCount || 0) + 1,
      totalSourceWords: (book.totalSourceWords || 0) + countWords(cleanedText),
      chapters: [...(book.chapters || []), addedChapter],
      readingList: [
        ...(book.readingList || []),
        {
          id: rlId,
          title: generated.readingListItem?.title || addedChapter.title,
          authorOrSource: generated.readingListItem?.authorOrSource || (cleanFilename || 'Eigen PDF'),
          chapterId: chId,
          priority: generated.readingListItem?.priority || 'mandatory',
          estimatedMinutes: generated.readingListItem?.estimatedMinutes || addedChapter.estimatedMinutes,
          focusPoints: generated.readingListItem?.focusPoints || [],
        },
      ],
      drills: [
        ...(book.drills || []),
        ...(generated.drills || []).map((d, i) => ({ ...d, id: `dr-${drStart + i}`, chapterId: chId })),
      ],
      quiz: [
        ...(book.quiz || []),
        ...(generated.quiz || []).map((q, i) => ({ ...q, id: `q-${qStart + i}`, chapterId: chId })),
      ],
      flashcards: [
        ...(book.flashcards || []),
        ...(generated.flashcards || []).map((fc, i) => ({ ...fc, id: `fc-${fcStart + i}`, chapterId: chId })),
      ],
      glossary: [
        ...(book.glossary || []),
        ...(generated.glossary || []).map((g) => ({ ...g, chapterId: chId })),
      ],
      conceptMap: {
        nodes: [
          ...(book.conceptMap?.nodes || []),
          ...(generated.conceptNode?.label
            ? [
                {
                  id: `n-${nodeStart}`,
                  label: generated.conceptNode.label,
                  chapterId: chId,
                  summary: generated.conceptNode.summary || addedChapter.subtitle,
                  tier: Math.min(3, Math.floor((chNum - 1) / 3)),
                },
              ]
            : []),
        ],
        edges: [
          ...(book.conceptMap?.edges || []),
          ...(generated.conceptNode?.connectFromNodeId && generated.conceptNode?.label
            ? [
                {
                  from: generated.conceptNode.connectFromNodeId,
                  to: `n-${nodeStart}`,
                  label: generated.conceptNode.edgeLabel || '',
                },
              ]
            : []),
        ],
      },
    };

    saveBook(notebookId, nextBook);
    res.json({ book: nextBook, addedChapter, modelUsed: generated.modelUsed });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// --- Progress ---
app.get('/api/progress/:notebookId', (req, res) => {
  res.json(getProgress(req.params.notebookId));
});

app.post('/api/progress/:notebookId', (req, res) => {
  const updated = saveProgress(req.params.notebookId, req.body || {});
  res.json(updated);
});

// Serve production build if available
const distDir = path.resolve(__dirname, '..', 'dist');
if (fs.existsSync(distDir)) {
  app.use(express.static(distDir));
  app.use((req, res, next) => {
    if (req.path.startsWith('/api')) return next();
    res.sendFile(path.join(distDir, 'index.html'));
  });
}

app.listen(PORT, () => {
  console.log(`The Book API running on http://localhost:${PORT}`);
});
