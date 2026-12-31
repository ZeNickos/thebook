import type { BookChapter, QuizQuestion } from '../types/book';

const STOP_WORDS = new Set([
  'welke', 'wat', 'waarom', 'hoe', 'wanneer', 'een', 'het', 'de', 'van', 'voor', 'met',
  'dat', 'die', 'dit', 'zijn', 'wordt', 'worden', 'naar', 'uit', 'over', 'bij', 'door',
  'als', 'ook', 'maar', 'niet', 'geen', 'kan', 'kunnen', 'meer', 'meest', 'tussen',
  'onder', 'zoals', 'alleen', 'juist', 'fout', 'correct', 'stelling', 'optie', 'antwoord',
  'vraag', 'studie', 'onderzoek', 'volgende', 'beste', 'beschrijft', 'betekent', 'geldt',
  'geeft', 'komt', 'heeft', 'hebben', 'hun', 'haar', 'deze', 'elke', 'alle', 'twee',
  'drie', 'vier', 'vijf', 'volgens', 'waar', 'waarin', 'waarmee', 'daarom', 'terwijl',
  'omdat', 'the', 'and', 'that', 'this', 'with', 'from', 'what', 'which', 'about', 'into',
  'they', 'their', 'does', 'have', 'been', 'more', 'than', 'only', 'because', 'between',
  'most', 'how', 'why', 'when', 'where', 'who', 'are', 'was', 'were', 'not', 'but', 'for',
  'can', 'its', 'his', 'her', 'one', 'two', 'three', 'true', 'false',
]);

function normalize(s: string): string {
  return String(s || '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');
}

interface WeightedTerm {
  text: string;
  weight: number;
}

function extractWeightedTerms(q: QuizQuestion): WeightedTerm[] {
  const combined = [q.question, q.options?.[q.correctIndex] || '', q.explanation || ''].join(' ');
  const terms: WeightedTerm[] = [];
  const seen = new Set<string>();

  const add = (raw: string, weight: number) => {
    const clean = normalize(raw)
      .replace(/[^\w\s-]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
    if (clean.length < 3 || STOP_WORDS.has(clean)) return;
    const key = `${weight}:${clean}`;
    if (seen.has(key)) return;
    seen.add(key);
    terms.push({ text: clean, weight });
  };

  // Bold & italic phrases (weight 4)
  for (const m of combined.matchAll(/\*\*([^*]{3,50})\*\*|\*([^*]{3,50})\*/g)) {
    add(m[1] || m[2], 4);
  }

  // Author + year (weight 4)
  for (const m of combined.matchAll(/\b[A-Z][a-zA-Z’'-]{2,}\s+(?:et al\.\s*)?\(?(?:18|19|20)\d{2}\)?/g)) {
    add(m[0], 4);
  }

  // Acronyms 3+ uppercase & numeric/formula tokens (weight 3)
  for (const m of combined.matchAll(/\b[A-Z][A-Z0-9-]{2,}\b/g)) {
    if (m[0] !== 'THE' && m[0] !== 'AND' && m[0] !== 'NOT') add(m[0], 3);
  }
  for (const m of combined.matchAll(/\b(?:18|19|20)\d{2}\b|\b0[.,]\d+\b/g)) {
    add(m[0], 3);
  }

  // Regular content tokens >= 4 chars (weight 1)
  const stripped = normalize(combined).replace(/\$[^$]*\$/g, (x) => ` ${x.replace(/[^a-z0-9_]/g, ' ')} `);
  for (const m of stripped.matchAll(/[a-z][a-z0-9_-]{3,}/g)) {
    add(m[0], 1);
  }

  return terms;
}

interface CandidateBlock {
  anchor: string;
  label: string;
  text: string;
  kind: 'section' | 'lecture' | 'practical' | 'formulas' | 'example' | 'pitfalls' | 'takeaways' | 'summary';
}

function getChapterCandidates(chapter: BookChapter): CandidateBlock[] {
  const candidates: CandidateBlock[] = [];

  (chapter.sections || []).forEach((sec, idx) => {
    candidates.push({
      anchor: `sec-section-${idx}`,
      label: sec.heading,
      text: normalize(`${sec.heading} ${sec.body} ${sec.calloutTitle || ''} ${sec.calloutBody || ''}`),
      kind: 'section',
    });
  });

  if (chapter.lectureHighlights?.length) {
    candidates.push({
      anchor: 'sec-lecture',
      label: `College-accent: ${chapter.lectureHighlights[0].title}`,
      text: normalize(
        chapter.lectureHighlights
          .map((l) => `${l.lectureRef} ${l.title} ${l.intro || ''} ${(l.points || []).join(' ')} ${l.examTip || ''}`)
          .join(' ')
      ),
      kind: 'lecture',
    });
  }

  if (chapter.practicalNotes?.length) {
    candidates.push({
      anchor: 'sec-practical',
      label: `Practicum & JASP: ${chapter.practicalNotes[0].title}`,
      text: normalize(
        chapter.practicalNotes
          .map((p) => `${p.practicalRef} ${p.title} ${p.intro || ''} ${p.jaspSteps || ''} ${(p.points || []).join(' ')}`)
          .join(' ')
      ),
      kind: 'practical',
    });
  }

  if (chapter.formulas?.length) {
    candidates.push({
      anchor: 'sec-formulas',
      label: 'Formuleblad',
      text: normalize(chapter.formulas.map((f) => `${f.name} ${f.latex} ${f.explanation} ${f.whenToUse}`).join(' ')),
      kind: 'formulas',
    });
  }

  if (chapter.psychologyExample) {
    candidates.push({
      anchor: 'sec-example',
      label: `Praktijkvoorbeeld: ${chapter.psychologyExample.title}`,
      text: normalize(
        `${chapter.psychologyExample.title} ${chapter.psychologyExample.scenario} ${chapter.psychologyExample.interpretation} ${chapter.psychologyExample.spssOrOutputTip || ''}`
      ),
      kind: 'example',
    });
  }

  if (chapter.commonPitfalls?.length) {
    candidates.push({
      anchor: 'sec-pitfalls',
      label: 'Veelgemaakte tentamenfouten',
      text: normalize(chapter.commonPitfalls.join(' ')),
      kind: 'pitfalls',
    });
  }

  if (chapter.keyTakeaways?.length) {
    candidates.push({
      anchor: 'sec-takeaways',
      label: 'Kernpunten voor het tentamen',
      text: normalize(chapter.keyTakeaways.join(' ')),
      kind: 'takeaways',
    });
  }

  candidates.push({
    anchor: 'sec-summary',
    label: 'In het kort & intuïtie',
    text: normalize(`${chapter.summary || ''} ${chapter.intuition || ''}`),
    kind: 'summary',
  });

  return candidates;
}

export function resolveQuestionAnchor(
  q: QuizQuestion,
  chapter?: BookChapter
): { anchor: string; label: string } {
  if (!chapter) {
    return { anchor: 'sec-summary', label: 'Hoofdstuk' };
  }

  const candidates = getChapterCandidates(chapter);
  const validAnchors = new Set(candidates.map((c) => c.anchor));

  if (q.sourceAnchor && validAnchors.has(q.sourceAnchor)) {
    const matched = candidates.find((c) => c.anchor === q.sourceAnchor);
    return {
      anchor: q.sourceAnchor,
      label: q.sourceSectionLabel || matched?.label || chapter.title,
    };
  }

  const terms = extractWeightedTerms(q);
  const qNorm = normalize(`${q.question} ${q.explanation || ''}`);
  const mentionsLecture = /\b(?:college\s+\d+|sessie\s+\d+\s*-?\s*slides|slides\s+van\s+sessie)\b/i.test(qNorm);
  const mentionsPractical = /\b(?:practicum\s+\d+|jasp|spss)\b/i.test(qNorm);

  let best = candidates[0];
  let bestScore = -1;

  for (const cand of candidates) {
    let score = 0;
    let strongHits = 0;

    for (const term of terms) {
      if (cand.text.includes(term.text)) {
        score += term.weight;
        if (term.weight >= 3) strongHits++;
      } else if (term.text.includes(' ')) {
        const parts = term.text.split(' ').filter((w) => w.length >= 5);
        if (parts.length > 1) {
          const hits = parts.filter((w) => cand.text.includes(w.slice(0, Math.min(w.length, 7)))).length;
          if (hits >= Math.ceil(parts.length * 0.65)) {
            score += term.weight * 0.6;
            if (term.weight >= 3) strongHits++;
          }
        }
      }
    }

    if (cand.kind === 'lecture' && mentionsLecture && strongHits > 0) score += 6;
    if (cand.kind === 'practical' && mentionsPractical && strongHits > 0) score += 6;
    if (cand.kind === 'section') score += 1.5;

    if (score > bestScore) {
      bestScore = score;
      best = cand;
    }
  }

  return { anchor: best.anchor, label: best.label };
}

export function buildChapterDeepLinkUrl(bookId: string, chapterId: string, anchor: string): string {
  const base = typeof window !== 'undefined' ? window.location.pathname : '/';
  return `${base}?book=${encodeURIComponent(bookId)}&tab=chapters&chapter=${encodeURIComponent(chapterId)}&anchor=${encodeURIComponent(anchor)}`;
}
