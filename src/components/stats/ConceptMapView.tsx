import React, { useMemo, useState } from 'react';
import type { ConceptEdge, ConceptNode } from '../../types/book';
import { ArrowRight } from 'lucide-react';

interface Props {
  nodes: ConceptNode[];
  edges: ConceptEdge[];
  onJumpToChapter: (chapterId: string) => void;
  isDutch?: boolean;
}

export const ConceptMapView: React.FC<Props> = ({ nodes, edges, onJumpToChapter, isDutch = false }) => {
  const [selectedId, setSelectedId] = useState<string>(nodes[0]?.id || '');

  const layout = useMemo(() => {
    const W = 740;
    const H = 360;
    const tiers = new Map<number, ConceptNode[]>();
    for (const n of nodes) {
      const t = n.tier ?? 0;
      if (!tiers.has(t)) tiers.set(t, []);
      tiers.get(t)!.push(n);
    }
    const sortedTiers = [...tiers.keys()].sort((a, b) => a - b);
    const maxTierCount = Math.max(1, sortedTiers.length);

    const pos = new Map<string, { x: number; y: number }>();
    sortedTiers.forEach((tier, tIdx) => {
      const row = tiers.get(tier)!;
      const y = maxTierCount === 1 ? H / 2 : 58 + (tIdx / (maxTierCount - 1)) * (H - 116);
      row.forEach((node, rIdx) => {
        const x = row.length === 1 ? W / 2 : 115 + (rIdx / (row.length - 1)) * (W - 230);
        pos.set(node.id, { x, y });
      });
    });
    return { W, H, pos };
  }, [nodes]);

  const selected = nodes.find((n) => n.id === selectedId) || nodes[0];

  if (!nodes.length) return null;

  return (
    <div className="paper-card rounded-2xl p-6 space-y-5">
      <div>
        <h3 className="text-xl font-semibold">
          {isDutch ? 'Conceptenkaart van het vak' : 'Course Concept Map'}
        </h3>
        <p className="text-sm text-[var(--text-secondary)] mt-1">
          {isDutch
            ? 'Klik op een begrip om te zien hoe het samenhangt en spring direct naar het bijbehorende hoofdstuk.'
            : 'Click any concept node to inspect its role and jump directly to its chapter.'}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 items-start">
        <div className="lg:col-span-2 rounded-xl border border-[var(--border)] bg-[var(--bg-page)] overflow-x-auto">
          <svg viewBox={`0 0 ${layout.W} ${layout.H}`} className="w-full min-w-[560px] block">
            <defs>
              <marker id="arrow" markerWidth="8" markerHeight="8" refX="7" refY="3.5" orient="auto">
                <polygon points="0 0, 8 3.5, 0 7" fill="var(--border-strong)" />
              </marker>
            </defs>

            {edges.map((e, idx) => {
              const p1 = layout.pos.get(e.from);
              const p2 = layout.pos.get(e.to);
              if (!p1 || !p2) return null;
              const midX = (p1.x + p2.x) / 2;
              const midY = (p1.y + p2.y) / 2;
              const active = e.from === selectedId || e.to === selectedId;
              return (
                <g key={idx}>
                  <line
                    x1={p1.x}
                    y1={p1.y + 18}
                    x2={p2.x}
                    y2={p2.y - 22}
                    stroke={active ? 'var(--accent)' : 'var(--border-strong)'}
                    strokeWidth={active ? 2.2 : 1.3}
                    markerEnd="url(#arrow)"
                  />
                  {e.label && (
                    <rect
                      x={midX - 42}
                      y={midY - 9}
                      width={84}
                      height={16}
                      rx={6}
                      fill="var(--bg-page)"
                      opacity={0.9}
                    />
                  )}
                  {e.label && (
                    <text
                      x={midX}
                      y={midY + 3}
                      textAnchor="middle"
                      fontSize="9.5"
                      fill={active ? 'var(--accent)' : 'var(--text-muted)'}
                      fontWeight={active ? 600 : 400}
                    >
                      {e.label}
                    </text>
                  )}
                </g>
              );
            })}

            {nodes.map((node) => {
              const p = layout.pos.get(node.id);
              if (!p) return null;
              const isSelected = node.id === selected?.id;
              return (
                <g
                  key={node.id}
                  onClick={() => setSelectedId(node.id)}
                  style={{ cursor: 'pointer' }}
                >
                  <rect
                    x={p.x - 68}
                    y={p.y - 20}
                    width={136}
                    height={40}
                    rx={10}
                    fill={isSelected ? 'var(--accent)' : 'var(--bg-card)'}
                    stroke={isSelected ? 'var(--accent)' : 'var(--border-strong)'}
                    strokeWidth={isSelected ? 2 : 1.3}
                  />
                  <text
                    x={p.x}
                    y={p.y + 4}
                    textAnchor="middle"
                    fontSize="12"
                    fontWeight={600}
                    fill={isSelected ? 'var(--accent-text)' : 'var(--text-primary)'}
                  >
                    {node.label}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        {selected && (
          <div className="rounded-xl border border-[var(--border)] bg-[var(--bg-subtle)] p-5 space-y-3">
            <div className="text-[11px] uppercase tracking-wider font-semibold text-[var(--accent)]">
              {isDutch ? 'Geselecteerd begrip' : 'Selected Concept'}
            </div>
            <h4 className="text-xl font-semibold font-serif-display">{selected.label}</h4>
            <p className="text-sm text-[var(--text-secondary)] leading-relaxed">{selected.summary}</p>
            <button
              onClick={() => onJumpToChapter(selected.chapterId)}
              className="mt-2 inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium bg-[var(--accent)] text-[var(--accent-text)] hover:bg-[var(--accent-hover)] transition cursor-pointer"
            >
              {isDutch ? 'Open hoofdstuk' : 'Open chapter'}
              <ArrowRight size={15} />
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
