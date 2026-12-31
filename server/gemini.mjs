import { GoogleGenAI } from '@google/genai';
import { getRawConfig } from './store.mjs';

const FALLBACK_MODELS = [
  'gemini-2.5-flash',
  'gemini-2.0-flash',
  'gemini-2.5-flash-lite',
  'gemini-2.0-flash-lite',
];

const MAX_CONTEXT_CHARS = 110_000;

export async function listAvailableModels(apiKeyOverride) {
  const key = (apiKeyOverride || getRawConfig().geminiApiKey || '').trim();
  if (!key) {
    throw new Error('No Gemini API key configured yet.');
  }

  const url = `https://generativelanguage.googleapis.com/v1beta/models?key=${encodeURIComponent(key)}&pageSize=100`;
  const res = await fetch(url);
  if (!res.ok) {
    const errText = await res.text();
    throw new Error(`Could not validate Gemini API key (${res.status}): ${errText.slice(0, 200)}`);
  }

  const data = await res.json();
  const models = (data.models || [])
    .filter((m) => (m.supportedGenerationMethods || []).includes('generateContent'))
    .map((m) => {
      const id = String(m.name || '').replace(/^models\//, '');
      return {
        id,
        displayName: m.displayName || id,
        description: m.description || '',
        isFlash: id.toLowerCase().includes('flash'),
        isLite: id.toLowerCase().includes('lite'),
        isRecommended:
          id.includes('flash') && !id.includes('thinking') && !id.includes('image') && !id.includes('audio') && !id.includes('tts'),
      };
    })
    .filter((m) => m.id.startsWith('gemini-'))
    .sort((a, b) => {
      if (a.isRecommended !== b.isRecommended) return a.isRecommended ? -1 : 1;
      if (a.isFlash !== b.isFlash) return a.isFlash ? -1 : 1;
      return b.id.localeCompare(a.id);
    });

  return models;
}

function buildSourceContext(sources = []) {
  // Prioritize reading lists / syllabi / text-rich items while staying token-efficient
  const sorted = [...sources].sort((a, b) => {
    const aScore =
      (a.hasFullText ? 10 : 0) +
      (/syllabus|reading|literatuur|opdracht|overzicht|summary/i.test(a.title || '') ? 5 : 0);
    const bScore =
      (b.hasFullText ? 10 : 0) +
      (/syllabus|reading|literatuur|opdracht|overzicht|summary/i.test(b.title || '') ? 5 : 0);
    return bScore - aScore;
  });

  const sections = [];
  let remaining = MAX_CONTEXT_CHARS;

  const fullTextSources = sorted.filter((s) => s.text && s.text.trim().length > 0);
  const metadataSources = sorted.filter((s) => !s.text || s.text.trim().length === 0);

  for (const s of fullTextSources) {
    if (remaining <= 1000) break;
    const header = `### SOURCE: ${s.title} (${s.origin || 'local'})\n`;
    const body = s.text.trim();
    const sliceLen = Math.min(body.length, Math.max(8000, Math.floor(remaining * 0.7)), remaining - header.length);
    const excerpt =
      body.length > sliceLen
        ? `${body.slice(0, sliceLen)}\n[...truncated for free-tier token efficiency...]`
        : body;
    const block = header + excerpt;
    sections.push(block);
    remaining -= block.length;
  }

  if (metadataSources.length > 0) {
    const metaList = metadataSources
      .map((s) => `- ${s.title}${s.url ? ` (${s.url})` : ''} [title/metadata from NotebookLM]`)
      .join('\n');
    sections.push(`### ADDITIONAL NOTEBOOK SOURCES (titles/references only):\n${metaList}`);
  }

  return sections.join('\n\n---\n\n');
}

function getCandidateModels(preferred) {
  const list = [preferred, ...FALLBACK_MODELS].filter(Boolean);
  return [...new Set(list)];
}

function extractJsonText(rawText) {
  const trimmed = String(rawText || '').trim();
  if (trimmed.startsWith('```')) {
    return trimmed
      .replace(/^```(?:json)?\s*/i, '')
      .replace(/\s*```$/, '')
      .trim();
  }
  const firstBrace = trimmed.indexOf('{');
  const lastBrace = trimmed.lastIndexOf('}');
  if (firstBrace !== -1 && lastBrace !== -1 && lastBrace > firstBrace) {
    return trimmed.slice(firstBrace, lastBrace + 1);
  }
  return trimmed;
}

async function runWithModelFallback({ apiKey, preferredModel, contents, systemInstruction, jsonMode = false, temperature = 0.4 }) {
  const ai = new GoogleGenAI({ apiKey });
  const candidates = getCandidateModels(preferredModel);
  let lastError = null;

  for (const model of candidates) {
    try {
      const config = {
        temperature,
      };
      if (systemInstruction) config.systemInstruction = systemInstruction;
      if (jsonMode) config.responseMimeType = 'application/json';

      const response = await ai.models.generateContent({
        model,
        contents,
        config,
      });

      const text =
        typeof response.text === 'string'
          ? response.text
          : response.candidates?.[0]?.content?.parts?.map((p) => p.text || '').join('') || '';

      if (!text.trim()) {
        throw new Error(`Model ${model} returned an empty response.`);
      }
      return { text, modelUsed: model };
    } catch (err) {
      lastError = err;
      const msg = String(err?.message || '').toLowerCase();
      // Only fall back automatically on model-not-found / unsupported errors
      if (msg.includes('404') || msg.includes('not found') || msg.includes('not supported') || msg.includes('deprecated')) {
        continue;
      }
      if (msg.includes('429') || msg.includes('quota') || msg.includes('resource_exhausted')) {
        throw new Error(
          'Gemini free-tier rate limit reached (429). Wait ~60 seconds and try again, or switch to a Flash-Lite model in Setup & Keys.'
        );
      }
      if (msg.includes('api_key_invalid') || msg.includes('401') || msg.includes('403')) {
        throw new Error('Invalid Gemini API key. Check your free Google AI Studio key in Setup & Keys.');
      }
      throw err;
    }
  }

  throw new Error(
    `No compatible free-tier Gemini Flash model succeeded. Open Setup & Keys → "Test & Load Models" to pick an available model. Last error: ${lastError?.message || 'unknown'}`
  );
}

export async function generateLearningBook({ notebook, sources, language = 'auto', studyFocus = 'balanced' }) {
  const cfg = getRawConfig();
  if (!cfg.geminiApiKey) {
    throw new Error('Add your free Gemini API key in Setup & Keys first to generate a Learning Book.');
  }

  const context = buildSourceContext(sources);
  const hasRichText = sources.some((s) => s.text && s.text.trim().length > 100);

  const langRule =
    language === 'nl'
      ? 'Write the ENTIRE Learning Book in clear, natural academic Dutch (Nederlands), keeping standard international statistical terms/abbreviations (e.g., ANOVA, p-value, t-test, SPSS) where normal in Dutch psychology.'
      : language === 'en'
        ? 'Write the ENTIRE Learning Book in clear, natural academic English.'
        : 'AUTO-DETECT the primary language of the course title and sources (e.g., Dutch if titled "Statistiek 2" or written in Dutch, English if sources are in English) and write the ENTIRE Learning Book consistently in that language.';

  const depthRule =
    studyFocus === 'crunch'
      ? 'Create a focused EXAM CRUNCH book: 4-5 high-yield chapters, crisp summaries, 4 calculation/case drills, 8 exam MCQs, 12 flashcards, 12 glossary terms.'
      : studyFocus === 'deep'
        ? 'Create a comprehensive DEEP MASTERY book: 6-7 thorough chapters with rich intuition + formal rigor, 6 worked drills, 10 challenging exam MCQs, 16 flashcards, 18 glossary terms.'
        : 'Create a BALANCED textbook: 5-6 well-structured chapters, 5 worked drills, 8 exam MCQs, 12-14 flashcards, 14-16 glossary terms.';

  const systemInstruction = `You are an extraordinary university Psychology & Statistics professor and textbook author creating an interactive "Learning Book" designed for active recall, deep intuition, and exam mastery.
${langRule}
${depthRule}

CRITICAL RULES:
1. Ground every chapter, reading list entry, formula, research example, drill, quiz, and flashcard in the provided course materials and source titles. If only metadata/titles are provided for some sources, clearly infer the standard university psychology curriculum topics covered by those chapters/titles and note in the overview which areas would benefit from uploading full PDFs.
2. For ALL mathematical formulas, Greek letters, test statistics, and equations, use clean KaTeX LaTeX delimiters: inline $...$ and display $$...$$. Escape any literal currency dollar sign as \\$.
3. Detect if this course involves statistics / quantitative research methods: set "isStatisticsCourse": true/false and populate "recommendedLabs" from ["distribution", "power", "regression", "anova", "concept-map"]. Always include "concept-map". Only include statistical labs that genuinely match the course.
4. Make every JSON field complete and strictly conform to the requested JSON schema. Return ONLY valid JSON — no markdown prose outside JSON.`;

  const prompt = `Course / Notebook Title: ${notebook.title}
${notebook.description ? `Description: ${notebook.description}\n` : ''}Rich source text attached: ${hasRichText ? 'YES' : 'NO (use notebook & source titles + standard university curriculum carefully)'}

=== COURSE MATERIALS ===
${context || '(No sources uploaded yet — build a high-yield study book strictly based on the course title "' + notebook.title + '".)'}
=== END COURSE MATERIALS ===

Generate a JSON object matching this EXACT structure:
{
  "title": "string (engaging textbook title)",
  "subtitle": "string (concise subtitle)",
  "language": "nl" | "en",
  "isStatisticsCourse": boolean,
  "estimatedTotalMinutes": number,
  "overviewSummary": "string (2-3 crisp paragraphs explaining what this course builds toward and how to study it effectively; may use inline $...$ math)",
  "studyStrategy": ["string", "string", "string"],
  "recommendedLabs": ["distribution" | "power" | "regression" | "anova" | "concept-map"],
  "dataCoverageNote": "string (brief note on whether full source texts or titles were used)",
  "readingList": [
    {
      "id": "rl-1",
      "title": "string (book chapter, article, or lecture name)",
      "authorOrSource": "string",
      "chapterId": "ch-1",
      "priority": "mandatory" | "recommended",
      "estimatedMinutes": number,
      "focusPoints": ["string", "string"]
    }
  ],
  "chapters": [
    {
      "id": "ch-1",
      "number": 1,
      "title": "string",
      "subtitle": "string",
      "estimatedMinutes": number,
      "sourceRefs": ["string"],
      "summary": "string (clear big-picture summary)",
      "intuition": "string (memorable everyday/psychology analogy explaining WHY this works)",
      "keyTakeaways": ["string", "string", "string"],
      "sections": [
        {
          "heading": "string",
          "body": "string (rich textbook explanation with **bold**, *italic*, inline $...$ and display $$...$$ LaTeX)",
          "calloutTitle": "string (optional)",
          "calloutBody": "string (optional)"
        }
      ],
      "formulas": [
        {
          "name": "string",
          "latex": "string (raw LaTeX WITHOUT outer $$)",
          "explanation": "string (plain-language meaning of each symbol)",
          "whenToUse": "string"
        }
      ],
      "psychologyExample": {
        "title": "string",
        "scenario": "string",
        "interpretation": "string",
        "spssOrOutputTip": "string (optional APA/SPSS/R interpretation snippet)"
      },
      "commonPitfalls": ["string", "string"],
      "selfChecks": [
        {
          "question": "string",
          "answer": "string"
        }
      ]
    }
  ],
  "drills": [
    {
      "id": "dr-1",
      "chapterId": "ch-1",
      "title": "string",
      "difficulty": "Foundational" | "Exam Level" | "Challenge",
      "prompt": "string (concrete problem, SPSS snippet, or psychology scenario with numbers)",
      "givenData": "string (optional compact data block)",
      "hints": ["string (Hint 1: concept/test to pick)", "string (Hint 2: formula/setup)"],
      "solutionSteps": ["string (step 1)", "string (step 2)", "string (final answer & conclusion)"],
      "apaReport": "string (optional APA 7th style sentence)"
    }
  ],
  "quiz": [
    {
      "id": "q-1",
      "chapterId": "ch-1",
      "question": "string",
      "options": ["string", "string", "string", "string"],
      "correctIndex": 0,
      "explanation": "string"
    }
  ],
  "flashcards": [
    {
      "id": "fc-1",
      "chapterId": "ch-1",
      "front": "string",
      "back": "string",
      "tag": "string (e.g. Formula, Assumption, Concept, APA)"
    }
  ],
  "glossary": [
    {
      "term": "string",
      "symbol": "string (optional LaTeX or abbreviation, no $$)",
      "definition": "string",
      "chapterId": "ch-1"
    }
  ],
  "conceptMap": {
    "nodes": [
      { "id": "n-1", "label": "string (short 1-3 words)", "chapterId": "ch-1", "summary": "string", "tier": 0 }
    ],
    "edges": [
      { "from": "n-1", "to": "n-2", "label": "string (short relation)" }
    ]
  }
}`;

  const { text, modelUsed } = await runWithModelFallback({
    apiKey: cfg.geminiApiKey,
    preferredModel: cfg.geminiModel,
    contents: prompt,
    systemInstruction,
    jsonMode: true,
    temperature: 0.35,
  });

  let parsed;
  try {
    parsed = JSON.parse(extractJsonText(text));
  } catch (err) {
    throw new Error(`Gemini returned JSON that could not be parsed cleanly (${err?.message}). Try regenerating or choosing a different Flash model in Setup & Keys.`);
  }

  return {
    notebookId: notebook.id,
    generatedAt: new Date().toISOString(),
    modelUsed,
    sourceCount: sources.length,
    totalSourceWords: sources.reduce((acc, s) => acc + (s.wordCount || 0), 0),
    ...parsed,
  };
}

export async function expandChapter({ book, chapterId, sources }) {
  const cfg = getRawConfig();
  if (!cfg.geminiApiKey) {
    throw new Error('Add your free Gemini API key in Setup & Keys first.');
  }

  const chapter = (book.chapters || []).find((c) => c.id === chapterId);
  if (!chapter) {
    throw new Error('Chapter not found.');
  }

  const context = buildSourceContext(sources).slice(0, 35_000);
  const langLabel = book.language === 'nl' ? 'Dutch (Nederlands)' : 'English';

  const prompt = `Write a deep-dive enrichment module in ${langLabel} for this chapter of "${book.title}".
Chapter: ${chapter.number}. ${chapter.title} — ${chapter.subtitle}
Existing summary: ${chapter.summary}

Relevant course snippets:
${context || '(Use the chapter title and psychology curriculum standards.)'}

Return ONLY valid JSON:
{
  "title": "string (e.g. Deep Dive: ...)",
  "intuitionBoost": "string (a fresh crystal-clear analogy or mental model)",
  "workedWalkthrough": "string (a complete step-by-step worked example with LaTeX $...$ and $$...$$)",
  "examTraps": ["string", "string", "string"],
  "quickReviewChecklist": ["string", "string", "string"]
}`;

  const { text, modelUsed } = await runWithModelFallback({
    apiKey: cfg.geminiApiKey,
    preferredModel: cfg.geminiModel,
    contents: prompt,
    systemInstruction: 'You are a university Psychology & Statistics tutor. Respond strictly with valid JSON using LaTeX math ($...$ and $$...$$).',
    jsonMode: true,
    temperature: 0.4,
  });

  const deepDive = JSON.parse(extractJsonText(text));
  return { ...deepDive, generatedAt: new Date().toISOString(), modelUsed };
}

export async function askTutor({ book, chapterId, sources, history = [], question }) {
  const cfg = getRawConfig();
  if (!cfg.geminiApiKey) {
    throw new Error('Add your free Gemini API key in Setup & Keys to chat with the AI Tutor.');
  }

  const chapter = chapterId ? (book.chapters || []).find((c) => c.id === chapterId) : null;
  const context = buildSourceContext(sources).slice(0, 28_000);
  const langLabel = book.language === 'nl' ? 'Dutch (Nederlands)' : 'English';

  const systemInstruction = `You are a warm, sharp Socratic university Psychology & Statistics tutor helping a student master "${book.title}".
Respond in ${langLabel} (unless the student asks in another language).
Ground your explanations in the active chapter and course materials below.
Format math cleanly with KaTeX inline $...$ and display $$...$$ delimiters.
Keep explanations clear, intuitive, accurate, and exam-ready. End with a short optional check-in question when helpful to encourage active recall.

${chapter ? `ACTIVE CHAPTER FOCUS: ${chapter.number}. ${chapter.title}\nSummary: ${chapter.summary}\nIntuition: ${chapter.intuition}\n` : ''}
COURSE EXCERPTS:
${context || '(No raw excerpts available; rely on the Learning Book structure and standard university psychology/statistics knowledge.)'}`;

  const transcript = history
    .slice(-8)
    .map((m) => `${m.role === 'user' ? 'Student' : 'Tutor'}: ${m.content}`)
    .join('\n\n');

  const prompt = transcript
    ? `${transcript}\n\nStudent: ${question}\n\nTutor:`
    : `Student: ${question}\n\nTutor:`;

  const { text, modelUsed } = await runWithModelFallback({
    apiKey: cfg.geminiApiKey,
    preferredModel: cfg.geminiModel,
    contents: prompt,
    systemInstruction,
    jsonMode: false,
    temperature: 0.45,
  });

  return { answer: text.trim(), modelUsed };
}

export async function generateSingleChapter({ book, chapterTitle, cleanedText, language = 'auto' }) {
  const cfg = getRawConfig();
  if (!cfg.geminiApiKey) {
    throw new Error('Voeg eerst je gratis Gemini API-sleutel toe via Setup om hoofdstukken automatisch in de app toe te voegen.');
  }

  const nextNum = (book.chapters?.length || 0) + 1;
  const trimmedText = String(cleanedText || '').trim().slice(0, 45_000);
  if (!trimmedText) {
    throw new Error('Geen opgeschoonde tekst gevonden voor dit hoofdstuk.');
  }

  const targetLang =
    language === 'nl' || (language === 'auto' && book.language === 'nl')
      ? 'Dutch (Nederlands)'
      : 'English';

  const existingNodes = (book.conceptMap?.nodes || [])
    .map((n) => `${n.id}: ${n.label}`)
    .join(', ');

  const systemInstruction = `You are a university Psychology & Statistics professor expanding an existing interactive Learning Book ("${book.title}") by adding ONE deep, exam-ready chapter.
Write the ENTIRE output in ${targetLang} (keeping standard international terms like ANOVA, p-value, SPSS, Beta, HARKing where natural).
Format ALL math using clean KaTeX LaTeX delimiters: inline $...$ and display $$...$$. Escape literal currency as \\$.
Return ONLY valid JSON — no prose outside JSON.`;

  const prompt = `We are adding Chapter ${nextNum}${chapterTitle ? ` ("${chapterTitle}")` : ''} to "${book.title}".
Existing concept map nodes: ${existingNodes || '(none)'}

=== CLEANED CHAPTER TEXT (trimmed for free-tier token efficiency) ===
${trimmedText}
=== END CHAPTER TEXT ===

Generate ONE comprehensive chapter bundle as valid JSON matching this EXACT structure:
{
  "chapter": {
    "title": "string (clear chapter title)",
    "subtitle": "string",
    "estimatedMinutes": number,
    "sourceRefs": ["string"],
    "summary": "string (thorough big-picture summary)",
    "intuition": "string (crystal-clear analogy explaining WHY this works)",
    "keyTakeaways": ["string", "string", "string", "string"],
    "sections": [
      {
        "heading": "string",
        "body": "string (rich textbook explanation with **bold**, *italic*, inline $...$ and display $$...$$)",
        "calloutTitle": "string (optional)",
        "calloutBody": "string (optional)"
      }
    ],
    "formulas": [
      {
        "name": "string",
        "latex": "string (raw LaTeX WITHOUT outer $$)",
        "explanation": "string",
        "whenToUse": "string"
      }
    ],
    "psychologyExample": {
      "title": "string",
      "scenario": "string",
      "interpretation": "string",
      "spssOrOutputTip": "string (optional)"
    },
    "commonPitfalls": ["string", "string", "string"],
    "selfChecks": [
      { "question": "string", "answer": "string" },
      { "question": "string", "answer": "string" }
    ]
  },
  "readingListItem": {
    "title": "string",
    "authorOrSource": "string",
    "priority": "mandatory",
    "estimatedMinutes": number,
    "focusPoints": ["string", "string", "string"]
  },
  "drills": [
    {
      "title": "string",
      "difficulty": "Foundational" | "Exam Level" | "Challenge",
      "prompt": "string",
      "givenData": "string (optional)",
      "hints": ["string", "string"],
      "solutionSteps": ["string", "string", "string"],
      "apaReport": "string (optional)"
    }
  ],
  "quiz": [
    {
      "question": "string",
      "options": ["string", "string", "string", "string"],
      "correctIndex": 0,
      "explanation": "string"
    }
  ],
  "flashcards": [
    {
      "front": "string",
      "back": "string",
      "tag": "string"
    }
  ],
  "glossary": [
    {
      "term": "string",
      "symbol": "string (optional LaTeX, no $$)",
      "definition": "string"
    }
  ],
  "conceptNode": {
    "label": "string (short 2-3 words)",
    "summary": "string",
    "connectFromNodeId": "string (pick one existing node id if relevant, or empty string)",
    "edgeLabel": "string (short relation label)"
  }
}

Include 3-5 thorough sections, 2 worked drills, 4 exam-style quiz MCQs, 5 SM-2 flashcards, and 4-5 glossary terms.`;

  const { text, modelUsed } = await runWithModelFallback({
    apiKey: cfg.geminiApiKey,
    preferredModel: cfg.geminiModel,
    contents: prompt,
    systemInstruction,
    jsonMode: true,
    temperature: 0.35,
  });

  const parsed = JSON.parse(extractJsonText(text));
  return { ...parsed, modelUsed };
}
