import React, { createContext, useContext, useMemo } from 'react';
import katex from 'katex';
import type { ExamTermItem } from '../types/book';

interface ExamTermMatcher {
  regex: RegExp;
  lookup: Map<string, ExamTermItem>;
  byCanonical: Map<string, ExamTermItem>;
  onSelectTerm?: (item: ExamTermItem) => void;
}

const ExamTermsContext = createContext<ExamTermMatcher | null>(null);

function escapeRegex(s: string): string {
  return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function escapeAttr(s: string): string {
  return s
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function buildExamTermMatcher(terms?: ExamTermItem[], onSelectTerm?: (item: ExamTermItem) => void): ExamTermMatcher | null {
  if (!terms?.length) return null;
  const lookup = new Map<string, ExamTermItem>();
  const byCanonical = new Map<string, ExamTermItem>();
  const patterns: string[] = [];

  for (const item of terms) {
    byCanonical.set(item.term, item);
    const candidates = [item.term, ...(item.aliases || [])];
    for (const raw of candidates) {
      const cleaned = raw.trim();
      if (cleaned.length < 3) continue;
      const key = cleaned.toLowerCase();
      if (!lookup.has(key)) {
        lookup.set(key, item);
        patterns.push(cleaned);
      }
    }
  }

  if (!patterns.length) return null;
  patterns.sort((a, b) => b.length - a.length);
  const alternation = patterns.map((p) => escapeRegex(p)).join('|');
  // Match whole terms cleanly without splitting words
  const regex = new RegExp(`(?<![A-Za-z0-9À-ÿ])(${alternation})(?![A-Za-z0-9À-ÿ])`, 'gi');
  return { regex, lookup, byCanonical, onSelectTerm };
}

export const ExamTermsProvider: React.FC<{
  terms?: ExamTermItem[];
  onSelectTerm?: (item: ExamTermItem) => void;
  children: React.ReactNode;
}> = ({ terms, onSelectTerm, children }) => {
  const matcher = useMemo(() => buildExamTermMatcher(terms, onSelectTerm), [terms, onSelectTerm]);
  return <ExamTermsContext.Provider value={matcher}>{children}</ExamTermsContext.Provider>;
};

interface MathTextProps {
  text: string;
  className?: string;
  inline?: boolean;
  disableExamHighlight?: boolean;
}

function renderLatex(tex: string, displayMode: boolean): string {
  try {
    return katex.renderToString(tex.trim(), {
      displayMode,
      throwOnError: false,
      strict: false,
      trust: false,
    });
  } catch {
    return tex;
  }
}

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

// Converts inline markdown (**bold**, *italic*, `code`) + $...$ / $$...$$ KaTeX into clean safe HTML
// When an ExamTermMatcher is provided, automatically highlights official exam terms inline!
function applyExamHighlights(html: string, matcher: ExamTermMatcher): string {
  const parts = html.split(/(<[^>]+>)/g);
  return parts
    .map((part) => {
      if (!part || part.startsWith('<')) return part;
      // Avoid matching inside stashed placeholders like \u0000M0\u0000
      return part.replace(/\u0000M\d+\u0000|[^\u0000]+/g, (chunk) => {
        if (chunk.startsWith('\u0000')) return chunk;
        return chunk.replace(matcher.regex, (matched) => {
          const item = matcher.lookup.get(matched.toLowerCase());
          if (!item) return matched;
          const attrTerm = escapeAttr(item.term);
          return `<span role="button" tabindex="0" class="exam-term-chip" data-exam-term="${attrTerm}" title="Klik voor uitgebreide uitleg">${matched}</span>`;
        });
      });
    })
    .join('');
}

function parseRichInline(text: string, matcher?: ExamTermMatcher | null): string {
  const placeholders: string[] = [];
  const stash = (html: string) => {
    const token = `\u0000M${placeholders.length}\u0000`;
    placeholders.push(html);
    return token;
  };

  // Preserve escaped \$
  let out = text.replace(/\\\$/g, () => stash('$'));

  // Inline code `...`
  out = out.replace(/`([^`\n]+)`/g, (_m, code) =>
    stash(`<code class="font-mono text-[0.88em] px-1.5 py-0.5 rounded bg-[var(--bg-subtle)] border border-[var(--border)]">${escapeHtml(code)}</code>`)
  );

  // Display math $$...$$
  out = out.replace(/\$\$([\s\S]+?)\$\$/g, (_m, tex) =>
    stash(`<span class="math-block-anchor block text-center">${renderLatex(tex, true)}</span>`)
  );

  // Inline math $...$ (avoid matching lone currency amounts)
  out = out.replace(/\$([^\n$]+?)\$/g, (full, tex) => {
    const trimmed = tex.trim();
    if (!trimmed) return full;
    if (/^\d[\d.,]*\s+(and|or|to|en|of|per)\b/i.test(trimmed)) return full;
    return stash(`<span class="math-inline-anchor">${renderLatex(trimmed, false)}</span>`);
  });

  // Escape remaining raw HTML
  out = escapeHtml(out);

  // Bold & Italic (supports nested *italic* inside **bold**)
  out = out.replace(/\*\*\*([^*\n]+?)\*\*\*/g, '<strong><em>$1</em></strong>');
  out = out.replace(/\*\*((?:(?!\*\*).)+?)\*\*/g, '<strong>$1</strong>');
  out = out.replace(/\*([^*\n]+?)\*/g, '<em>$1</em>');

  // Auto-highlight official exam terms in non-tag, non-placeholder text segments
  if (matcher) {
    out = applyExamHighlights(out, matcher);
  }

  // Restore placeholders
  out = out.replace(/\u0000M(\d+)\u0000/g, (_m, idx) => placeholders[Number(idx)] ?? '');
  return out;
}

export const MathText: React.FC<MathTextProps> = ({
  text,
  className = '',
  inline = false,
  disableExamHighlight = false,
}) => {
  const ctxMatcher = useContext(ExamTermsContext);
  const matcher = disableExamHighlight ? null : ctxMatcher;

  const html = useMemo(() => {
    if (!text) return '';
    if (inline) {
      return parseRichInline(text, matcher);
    }

    const lines = text.split('\n');
    const blocks: string[] = [];
    let listItems: string[] = [];
    let inOrdered = false;

    const flushList = () => {
      if (listItems.length > 0) {
        const tag = inOrdered ? 'ol' : 'ul';
        const listClass = inOrdered
          ? 'list-decimal pl-5 my-2.5 space-y-1.5'
          : 'list-disc pl-5 my-2.5 space-y-1.5';
        blocks.push(`<${tag} class="${listClass}">${listItems.join('')}</${tag}>`);
        listItems = [];
      }
    };

    for (const rawLine of lines) {
      const line = rawLine.trim();
      if (!line) {
        flushList();
        continue;
      }

      const bulletMatch = line.match(/^[-*•]\s+(.+)$/);
      const numMatch = line.match(/^\d+\.\s+(.+)$/);

      if (bulletMatch) {
        if (listItems.length > 0 && inOrdered) flushList();
        inOrdered = false;
        listItems.push(`<li>${parseRichInline(bulletMatch[1], matcher)}</li>`);
      } else if (numMatch) {
        if (listItems.length > 0 && !inOrdered) flushList();
        inOrdered = true;
        listItems.push(`<li>${parseRichInline(numMatch[1], matcher)}</li>`);
      } else {
        flushList();
        blocks.push(`<p class="mb-2.5 last:mb-0 leading-relaxed">${parseRichInline(line, matcher)}</p>`);
      }
    }
    flushList();
    return blocks.join('');
  }, [text, inline, matcher]);

  const handleTermClick = (e: React.MouseEvent<HTMLElement>) => {
    if (!matcher?.onSelectTerm) return;
    const target = (e.target as HTMLElement).closest<HTMLElement>('[data-exam-term]');
    if (!target) return;
    const key = target.getAttribute('data-exam-term');
    if (!key) return;
    const found = matcher.byCanonical.get(key);
    if (found) {
      e.preventDefault();
      e.stopPropagation();
      matcher.onSelectTerm(found);
    }
  };

  const handleTermKeyDown = (e: React.KeyboardEvent<HTMLElement>) => {
    if (!matcher?.onSelectTerm) return;
    if (e.key !== 'Enter' && e.key !== ' ') return;
    const target = (e.target as HTMLElement).closest<HTMLElement>('[data-exam-term]');
    if (!target) return;
    const key = target.getAttribute('data-exam-term');
    if (!key) return;
    const found = matcher.byCanonical.get(key);
    if (found) {
      e.preventDefault();
      e.stopPropagation();
      matcher.onSelectTerm(found);
    }
  };

  if (inline) {
    return (
      <span
        className={className}
        onClick={handleTermClick}
        onKeyDown={handleTermKeyDown}
        dangerouslySetInnerHTML={{ __html: html }}
      />
    );
  }
  return (
    <div
      className={className}
      onClick={handleTermClick}
      onKeyDown={handleTermKeyDown}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
};

export const FormulaBlock: React.FC<{ latex: string; className?: string }> = ({ latex, className = '' }) => {
  const html = useMemo(() => renderLatex(latex, true), [latex]);
  return (
    <div
      className={`math-block-anchor text-center ${className}`}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
};

export const InlineFormula: React.FC<{ latex: string; className?: string }> = ({ latex, className = '' }) => {
  const html = useMemo(() => renderLatex(latex, false), [latex]);
  return <span className={className} dangerouslySetInnerHTML={{ __html: html }} />;
};
