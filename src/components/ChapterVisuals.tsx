import React, { useEffect, useState } from 'react';
import type { LabId } from '../types/book';
import { ArrowDown, ArrowRight, ArrowUpRight, Maximize2, X } from 'lucide-react';

interface ChapterVisualProps {
  visualId: string;
  caption: string;
  linkedLab?: LabId;
  onOpenLab?: (labId: LabId) => void;
  isDutch?: boolean;
}

// Helper for crisp normal bell curves inside SVGs
function bellPath(cx: number, cy: number, rx: number, ry: number, steps = 40): string {
  const pts: string[] = [];
  for (let i = 0; i <= steps; i++) {
    const z = -2.8 + (i / steps) * 5.6;
    const x = cx + (z / 2.8) * rx;
    const y = cy - Math.exp(-0.5 * z * z) * ry;
    pts.push(`${i === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`);
  }
  return pts.join(' ');
}

function verticalBellPath(lineX: number, cy: number, height: number, spread: number, steps = 36): string {
  const pts: string[] = [];
  for (let i = 0; i <= steps; i++) {
    const z = -2.6 + (i / steps) * 5.2;
    const y = cy + (z / 2.6) * spread;
    const x = lineX + Math.exp(-0.5 * z * z) * height;
    pts.push(`${i === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`);
  }
  return pts.join(' ');
}

const LAB_NAMES: Record<LabId, string> = {
  regression: 'Regressie Lab',
  distribution: 'Verdelingen Lab',
  anova: 'One-Way ANOVA Lab',
  twoway: 'Two-Way ANOVA Lab',
  power: 'Power Lab',
  bayes: 'Bayes & Fisher Z Lab',
  'concept-map': 'Conceptenkaart',
};

const renderDiagram = (id: string) => {
  switch (id) {
    // 1. Fig. 2.26 Residual patterns
    case 'residual-patterns': {
      const goodDots = [[24,62],[36,42],[48,68],[60,48],[74,58],[86,40],[98,64],[110,50],[124,66],[136,44],[148,60],[162,52],[174,64]];
      const curveDots = [[24,78],[38,62],[52,48],[68,38],[84,32],[100,30],[116,32],[132,39],[148,50],[164,64],[176,78]];
      const funnelDots = [[24,52],[34,58],[48,50],[58,62],[74,44],[88,68],[102,38],[118,74],[134,30],[150,82],[166,24],[174,88]];
      const panels = [
        { x: 10, title: '(a) Goede fit ✓', sub: 'Willekeurig rond 0', dots: goodDots, ok: true, curve: '' },
        { x: 225, title: '(b) Kromming ✗', sub: 'Niet-lineair verband', dots: curveDots, ok: false, curve: 'M 22 80 Q 100 10 178 80' },
        { x: 440, title: '(c) Trechtervorm ✗', sub: 'Ongelijke spreiding', dots: funnelDots, ok: false, curve: 'M 22 50 L 178 18 M 22 60 L 178 92' },
      ];
      return (
        <svg viewBox="0 0 640 165" className="w-full block">
          {panels.map((p) => (
            <g key={p.title} transform={`translate(${p.x}, 10)`}>
              <rect x={0} y={0} width={190} height={112} rx={10} fill="var(--bg-page)" stroke="var(--border)" />
              <line x1={16} y1={55} x2={176} y2={55} stroke="var(--border-strong)" strokeDasharray="4 3" strokeWidth={1.3} />
              {p.curve && <path d={p.curve} fill="none" stroke="var(--warm)" strokeWidth={1.8} strokeDasharray="3 3" opacity={0.85} />}
              {p.dots.map(([dx, dy], i) => (
                <circle key={i} cx={dx} cy={dy} r={3.6} fill={p.ok ? 'var(--accent)' : 'var(--warm)'} />
              ))}
              <text x={95} y={132} textAnchor="middle" fontSize="11.5" fontWeight={700} fill={p.ok ? 'var(--success)' : 'var(--warm)'}>
                {p.title}
              </text>
              <text x={95} y={147} textAnchor="middle" fontSize="10" fill="var(--text-muted)">
                {p.sub}
              </text>
            </g>
          ))}
        </svg>
      );
    }

    // 2. Outlier in y vs Influential in x (Diabetes) + Restricted range inset
    case 'outlier-vs-influential': {
      const basePts = [[32,126],[46,118],[58,122],[66,110],[78,105],[92,102],[104,96],[116,92]];
      return (
        <svg viewBox="0 0 640 185" className="w-full block">
          {/* Panel A: Diabetes */}
          <g transform="translate(12, 10)">
            <rect x={0} y={0} width={365} height={148} rx={10} fill="var(--bg-page)" stroke="var(--border)" />
            <text x={14} y={20} fontSize="11" fontWeight={700} fill="var(--text-primary)">
              Diabetes: Subject 15 (y-outlier) vs. Subject 18 (x-outlier)
            </text>
            <line x1={22} y1={134} x2={345} y2={134} stroke="var(--border-strong)" />
            <line x1={22} y1={30} x2={22} y2={134} stroke="var(--border-strong)" />
            {/* Main OLS line */}
            <line x1={26} y1={128} x2={326} y2={58} stroke="var(--accent)" strokeWidth={2.2} />
            {/* Without Subject 18 (dotted) */}
            <line x1={26} y1={126} x2={326} y2={38} stroke="var(--text-muted)" strokeWidth={1.6} strokeDasharray="5 4" />
            {/* Cluster dots */}
            {basePts.map(([x, y], i) => (
              <circle key={i} cx={x} cy={y} r={3.8} fill="var(--accent)" />
            ))}
            {/* Subject 15: outlier in y */}
            <line x1={96} y1={42} x2={96} y2={108} stroke="var(--danger)" strokeWidth={1.4} strokeDasharray="3 2" />
            <circle cx={96} cy={42} r={6} fill="var(--danger)" stroke="var(--bg-card)" strokeWidth={1.5} />
            <text x={108} y={45} fontSize="10" fontWeight={600} fill="var(--danger)">Subj. 15: groot residu!</text>
            {/* Subject 18: outlier in x */}
            <circle cx={312} cy={62} r={6} fill="var(--warm)" stroke="var(--bg-card)" strokeWidth={1.5} />
            <text x={225} y={84} fontSize="10" fontWeight={600} fill="var(--warm)">Subj. 18: klein residu,</text>
            <text x={225} y={96} fontSize="9.5" fill="var(--warm)">maar trekt de lijn mee!</text>
            <text x={190} y={144} textAnchor="middle" fontSize="9" fill="var(--text-muted)">HbA1c (x) · stippellijn = zonder Subj. 18 (leaving one out)</text>
          </g>

          {/* Panel B: Restricted range */}
          <g transform="translate(392, 10)">
            <rect x={0} y={0} width={236} height={148} rx={10} fill="var(--bg-page)" stroke="var(--border)" />
            <text x={14} y={20} fontSize="11" fontWeight={700} fill="var(--text-primary)">Restricted-Range Problem</text>
            <line x1={22} y1={130} x2={216} y2={130} stroke="var(--border-strong)" />
            <line x1={22} y1={32} x2={22} y2={130} stroke="var(--border-strong)" />
            {/* Highlight narrow window */}
            <rect x={92} y={36} width={44} height={92} fill="var(--warm)" opacity={0.14} stroke="var(--warm)" strokeDasharray="3 3" />
            <line x1={28} y1={120} x2={206} y2={42} stroke="var(--accent)" strokeWidth={1.8} opacity={0.7} />
            {[[36,118],[52,110],[68,105],[82,92],[98,86],[104,96],[112,76],[120,88],[128,74],[144,68],[162,60],[182,52],[198,46]].map(([x,y],i)=>(
              <circle key={i} cx={x} cy={y} r={3.4} fill={x>=92 && x<=136 ? 'var(--warm)' : 'var(--accent)'} />
            ))}
            <text x={114} y={144} textAnchor="middle" fontSize="9.5" fill="var(--warm)" fontWeight={600}>1 leerjaar: r ≈ 0</text>
            <text x={176} y={120} textAnchor="middle" fontSize="9" fill="var(--accent)">Breed: r sterk!</text>
          </g>
        </svg>
      );
    }

    // 3. Fig 2.34 Causation triad + 5 criteria
    case 'causation-triad':
      return (
        <svg viewBox="0 0 640 185" className="w-full block">
          <defs>
            <marker id="arr-solid" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
              <polygon points="0 0, 7 3.5, 0 7" fill="var(--accent)" />
            </marker>
            <marker id="arr-warm" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
              <polygon points="0 0, 7 3.5, 0 7" fill="var(--warm)" />
            </marker>
          </defs>
          {[
            { x: 12, title: '(a) Directe causaliteit', sub: 'Bijv. saccharine → tumoren' },
            { x: 226, title: '(b) Common response', sub: 'z stuurt zowel x als y aan' },
            { x: 440, title: '(c) Confounding', sub: 'x en z op y niet te scheiden' },
          ].map((p, idx) => (
            <g key={p.title} transform={`translate(${p.x}, 8)`}>
              <rect x={0} y={0} width={188} height={116} rx={10} fill="var(--bg-page)" stroke="var(--border)" />
              {/* Nodes */}
              <circle cx={42} cy={74} r={17} fill="var(--bg-card)" stroke="var(--accent)" strokeWidth={2} />
              <text x={42} y={78} textAnchor="middle" fontSize="13" fontWeight={700} fill="var(--text-primary)">x</text>
              <circle cx={146} cy={74} r={17} fill="var(--bg-card)" stroke="var(--accent)" strokeWidth={2} />
              <text x={146} y={78} textAnchor="middle" fontSize="13" fontWeight={700} fill="var(--text-primary)">y</text>

              {idx === 0 && (
                <line x1={60} y1={74} x2={127} y2={74} stroke="var(--accent)" strokeWidth={2.5} markerEnd="url(#arr-solid)" />
              )}
              {idx >= 1 && (
                <>
                  <circle cx={94} cy={28} r={16} fill="var(--warm-soft)" stroke="var(--warm)" strokeWidth={2} />
                  <text x={94} y={32} textAnchor="middle" fontSize="13" fontWeight={700} fill="var(--warm)">z</text>
                  <line x1={81} y1={40} x2={54} y2={59} stroke="var(--warm)" strokeWidth={2} markerEnd="url(#arr-warm)" />
                  <line x1={107} y1={40} x2={134} y2={59} stroke="var(--warm)" strokeWidth={2} markerEnd="url(#arr-warm)" />
                  <line x1={60} y1={74} x2={127} y2={74} stroke="var(--border-strong)" strokeWidth={1.8} strokeDasharray="4 3" />
                </>
              )}
              {idx === 2 && (
                <line x1={60} y1={74} x2={127} y2={74} stroke="var(--accent)" strokeWidth={2} strokeDasharray="4 3" markerEnd="url(#arr-solid)" />
              )}
              <text x={94} y={108} textAnchor="middle" fontSize="10.5" fontWeight={700} fill="var(--text-primary)">{p.title}</text>
              <text x={94} y={132} textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">{p.sub}</text>
            </g>
          ))}

          {/* 5 criteria pill strip */}
          <text x={320} y={156} textAnchor="middle" fontSize="10" fontWeight={700} fill="var(--accent)">
            5 criteria zonder experiment (roken &amp; longkanker):
          </text>
          {['1. Sterk', '2. Consistent', '3. Dosis-respons', '4. Tijdsvolgorde', '5. Plausibel'].map((c, i) => (
            <g key={c} transform={`translate(${54 + i * 108}, 163)`}>
              <rect x={0} y={0} width={100} height={20} rx={10} fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth={0.8} />
              <text x={50} y={13} textAnchor="middle" fontSize="9.5" fontWeight={600} fill="var(--accent)">{c}</text>
            </g>
          ))}
        </svg>
      );

    // 4. SLR stacked subpopulations (DATA = FIT + RESIDU)
    case 'slr-subpopulations':
      return (
        <svg viewBox="0 0 640 205" className="w-full block">
          <rect x={16} y={10} width={608} height={168} rx={12} fill="var(--bg-page)" stroke="var(--border)" />
          <line x1={54} y1={154} x2={592} y2={154} stroke="var(--border-strong)" strokeWidth={1.6} />
          <line x1={54} y1={24} x2={54} y2={154} stroke="var(--border-strong)" strokeWidth={1.6} />
          {/* Regression line FIT */}
          <line x1={80} y1={134} x2={540} y2={58} stroke="var(--accent)" strokeWidth={2.6} />
          <text x={598} y={50} textAnchor="end" fontSize="11" fontWeight={700} fill="var(--accent)">μy = β₀ + β₁x (FIT)</text>

          {/* 3 vertical Normal bells showing constant σ */}
          {[
            { x: 150, y: 122, lbl: 'x₁' },
            { x: 300, y: 97, lbl: 'x₂' },
            { x: 450, y: 73, lbl: 'x₃' },
          ].map((b) => (
            <g key={b.lbl}>
              <line x1={b.x} y1={b.y - 42} x2={b.x} y2={b.y + 42} stroke="var(--text-muted)" strokeWidth={1.2} strokeDasharray="3 3" />
              <path d={verticalBellPath(b.x, b.y, 44, 38)} fill="var(--warm)" fillOpacity={0.22} stroke="var(--warm)" strokeWidth={1.8} />
              <circle cx={b.x} cy={b.y} r={4.5} fill="var(--accent)" />
              <text x={b.x} y={168} textAnchor="middle" fontSize="10.5" fontWeight={600} fill="var(--text-secondary)">{b.lbl}</text>
            </g>
          ))}
          {/* Sample residual example */}
          <circle cx={300} cy={66} r={5} fill="var(--text-primary)" stroke="var(--bg-card)" strokeWidth={1.5} />
          <line x1={300} y1={66} x2={300} y2={97} stroke="var(--danger)" strokeWidth={2} />
          <text x={306} y={82} fontSize="10" fontWeight={700} fill="var(--danger)">εᵢ (residu)</text>

          {/* Equal spread label */}
          <text x={450} y={28} fontSize="10" fontWeight={600} fill="var(--warm)" textAnchor="middle">
            Gelijke σ op elke x (constante spreiding)
          </text>
          <text x={320} y={194} textAnchor="middle" fontSize="10.5" fontWeight={600} fill="var(--text-secondary)">
            Elk individu = FIT (op de lijn) + RESIDU (afwijking uit een N(0, σ)-klokcurve)
          </text>
        </svg>
      );

    // 5. Narrow CI band vs wide PI band + 4x n scaling
    case 'ci-vs-pi-bands':
      return (
        <svg viewBox="0 0 640 190" className="w-full block">
          <rect x={16} y={10} width={420} height={162} rx={12} fill="var(--bg-page)" stroke="var(--border)" />
          <line x1={48} y1={152} x2={416} y2={152} stroke="var(--border-strong)" strokeWidth={1.5} />
          <line x1={48} y1={24} x2={48} y2={152} stroke="var(--border-strong)" strokeWidth={1.5} />

          {/* Wide PI band */}
          <path d="M 62 96 Q 232 62 402 18 L 402 90 Q 232 126 62 152 Z" fill="var(--warm)" opacity={0.18} />
          {/* Narrow CI band */}
          <path d="M 62 126 Q 232 90 402 44 L 402 64 Q 232 100 62 142 Z" fill="var(--accent)" opacity={0.32} />
          {/* OLS line */}
          <line x1={62} y1={134} x2={402} y2={54} stroke="var(--accent)" strokeWidth={2.4} />
          {/* Dots inside PI, many outside CI */}
          {[[80,140],[98,112],[122,126],[145,94],[168,128],[192,86],[218,112],[232,90],[256,74],[282,98],[308,64],[332,92],[358,50],[380,68]].map(([x,y],i)=>(
            <circle key={i} cx={x} cy={y} r={3.4} fill="var(--text-primary)" opacity={0.7} />
          ))}
          <text x={232} y={168} textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">x̄ (smalste punt van CI-band!)</text>
          <line x1={232} y1={24} x2={232} y2={152} stroke="var(--text-muted)" strokeDasharray="3 3" opacity={0.5} />

          {/* Right legend & 4x n rule */}
          <g transform="translate(454, 14)">
            <rect x={0} y={0} width={170} height={154} rx={12} fill="var(--bg-subtle)" stroke="var(--border)" />
            <text x={14} y={24} fontSize="11" fontWeight={700} fill="var(--text-primary)">Vergelijking:</text>
            <rect x={14} y={36} width={14} height={10} rx={2} fill="var(--accent)" opacity={0.5} />
            <text x={34} y={45} fontSize="10" fontWeight={600} fill="var(--accent)">95%-CI voor μ̂_y</text>
            <text x={34} y={58} fontSize="9.5" fill="var(--text-secondary)">Gemiddelde (smal)</text>

            <rect x={14} y={72} width={14} height={10} rx={2} fill="var(--warm)" opacity={0.4} />
            <text x={34} y={81} fontSize="10" fontWeight={600} fill="var(--warm)">95%-PI voor ŷ</text>
            <text x={34} y={94} fontSize="9.5" fill="var(--text-secondary)">1 individu (+1 extra!)</text>

            <line x1={14} y1={106} x2={156} y2={106} stroke="var(--border-strong)" />
            <text x={14} y={124} fontSize="10" fontWeight={700} fill="var(--text-primary)">Als n × 4 (100→400):</text>
            <text x={14} y={138} fontSize="9.5" fill="var(--accent)">• CI-breedte: halveert!</text>
            <text x={14} y={150} fontSize="9.5" fill="var(--warm)">• PI-breedte: bijna gelijk</text>
          </g>
        </svg>
      );

    // 6. ANOVA deviation decomposition + F curve
    case 'anova-decomposition':
      return (
        <svg viewBox="0 0 640 185" className="w-full block">
          {/* Left: geometric decomposition */}
          <g transform="translate(12, 10)">
            <rect x={0} y={0} width={310} height={160} rx={12} fill="var(--bg-page)" stroke="var(--border)" />
            <text x={16} y={20} fontSize="11" fontWeight={700} fill="var(--text-primary)">SST = SSM + SSE (voor één punt)</text>
            {/* y-bar */}
            <line x1={26} y1={126} x2={288} y2={126} stroke="var(--text-muted)" strokeWidth={1.6} strokeDasharray="5 4" />
            <text x={290} y={130} fontSize="10" fill="var(--text-muted)">ȳ</text>
            {/* OLS line */}
            <line x1={28} y1={142} x2={282} y2={62} stroke="var(--accent)" strokeWidth={2.4} />
            <text x={274} y={56} fontSize="10" fontWeight={700} fill="var(--accent)">ŷ</text>
            {/* Observed point */}
            <circle cx={200} cy={38} r={5.5} fill="var(--text-primary)" />
            <text x={210} y={42} fontSize="10" fontWeight={700} fill="var(--text-primary)">(xᵢ, yᵢ)</text>
            {/* SSE segment */}
            <line x1={200} y1={38} x2={200} y2={88} stroke="var(--warm)" strokeWidth={2.8} />
            <text x={208} y={66} fontSize="9.5" fontWeight={700} fill="var(--warm)">Error: yᵢ − ŷᵢ</text>
            {/* SSM segment */}
            <line x1={200} y1={88} x2={200} y2={126} stroke="var(--accent)" strokeWidth={2.8} />
            <text x={208} y={110} fontSize="9.5" fontWeight={700} fill="var(--accent)">Model: ŷᵢ − ȳ</text>
            {/* Total brace */}
            <line x1={182} y1={38} x2={182} y2={126} stroke="var(--text-secondary)" strokeWidth={1.5} />
            <text x={118} y={84} fontSize="9.5" fontWeight={600} fill="var(--text-secondary)">Total: yᵢ − ȳ</text>
          </g>

          {/* Right: right-skewed F distribution */}
          <g transform="translate(338, 10)">
            <rect x={0} y={0} width={290} height={160} rx={12} fill="var(--bg-page)" stroke="var(--border)" />
            <text x={16} y={20} fontSize="11" fontWeight={700} fill="var(--text-primary)">F-verdeling (altijd rechtszijdig)</text>
            <line x1={26} y1={132} x2={270} y2={132} stroke="var(--border-strong)" strokeWidth={1.5} />
            {/* F-curve */}
            <path d="M 26 132 C 36 52, 58 34, 88 64 C 122 98, 170 124, 264 131" fill="none" stroke="var(--text-primary)" strokeWidth={2.2} />
            {/* Shaded right tail p-value */}
            <path d="M 164 114 C 194 126, 228 130, 264 131 L 264 132 L 164 132 Z" fill="var(--warm)" opacity={0.48} />
            <line x1={164} y1={88} x2={164} y2={132} stroke="var(--warm)" strokeWidth={2} />
            <text x={164} y={82} textAnchor="middle" fontSize="10" fontWeight={700} fill="var(--warm)">F = t²</text>
            <text x={214} y={108} textAnchor="middle" fontSize="9.5" fontWeight={600} fill="var(--warm)">p-waarde</text>
            <text x={66} y={42} textAnchor="middle" fontSize="9" fill="var(--text-muted)">piek ≈ 1</text>
          </g>
        </svg>
      );

    // 7. Fisher Z skew -> symmetric
    case 'fisher-z-skew':
      return (
        <svg viewBox="0 0 640 165" className="w-full block">
          {/* Left: skewed r */}
          <g transform="translate(12, 10)">
            <rect x={0} y={0} width={275} height={140} rx={12} fill="var(--bg-page)" stroke="var(--border)" />
            <text x={138} y={20} textAnchor="middle" fontSize="11" fontWeight={700} fill="var(--warm)">Verdeling van r (scheef bij r = 0.75!)</text>
            <line x1={22} y1={116} x2={252} y2={116} stroke="var(--border-strong)" />
            <path d="M 38 116 C 95 112, 165 92, 196 42 C 216 20, 232 62, 240 116" fill="var(--warm)" fillOpacity={0.22} stroke="var(--warm)" strokeWidth={2.2} />
            <line x1={194} y1={42} x2={194} y2={116} stroke="var(--warm)" strokeWidth={1.6} strokeDasharray="3 3" />
            <text x={194} y={130} textAnchor="middle" fontSize="9.5" fontWeight={700} fill="var(--warm)">r = 0.75</text>
            <text x={144} y={130} textAnchor="middle" fontSize="8.5" fill="var(--text-muted)">−0.128</text>
            <text x={228} y={130} textAnchor="middle" fontSize="8.5" fill="var(--text-muted)">+0.089</text>
          </g>

          {/* Arrow */}
          <text x={320} y={80} textAnchor="middle" fontSize="18" fontWeight={700} fill="var(--accent)">⇄</text>
          <text x={320} y={96} textAnchor="middle" fontSize="9" fontWeight={600} fill="var(--accent)">Fisher Z</text>

          {/* Right: symmetric r_Z */}
          <g transform="translate(352, 10)">
            <rect x={0} y={0} width={275} height={140} rx={12} fill="var(--bg-page)" stroke="var(--border)" />
            <text x={138} y={20} textAnchor="middle" fontSize="11" fontWeight={700} fill="var(--accent)">Op r_Z-schaal: mooi symmetrisch!</text>
            <line x1={22} y1={116} x2={252} y2={116} stroke="var(--border-strong)" />
            <path d={`${bellPath(138, 116, 98, 76)}`} fill="var(--accent)" fillOpacity={0.22} stroke="var(--accent)" strokeWidth={2.2} />
            <line x1={138} y1={40} x2={138} y2={116} stroke="var(--accent)" strokeWidth={1.6} strokeDasharray="3 3" />
            <text x={138} y={130} textAnchor="middle" fontSize="9.5" fontWeight={700} fill="var(--accent)">r_Z = 0.973</text>
            <text x={78} y={108} textAnchor="middle" fontSize="8.5" fill="var(--text-muted)">−1.96·SE</text>
            <text x={198} y={108} textAnchor="middle" fontSize="8.5" fill="var(--text-muted)">+1.96·SE</text>
          </g>
        </svg>
      );

    // 8. Agresti H10 — 6-panel multivariate patterns + Simpson's paradox
    case 'multivariate-patterns': {
      const cards = [
        { x: 10, y: 8, title: 'Schijnverband', code: 'x₁ ← x₂ → y', desc: 'Verdwijnt na controle', color: 'var(--warm)' },
        { x: 220, y: 8, title: 'Keten (Mediatie)', code: 'x₁ → x₂ → y', desc: 'Statistisch identiek!', color: 'var(--accent)' },
        { x: 430, y: 8, title: 'Onafh. oorzaken', code: 'x₁ ⊥ x₂', desc: 'Verandert NIET', color: 'var(--success)' },
        { x: 10, y: 96, title: 'Suppressor', code: 'r ≈ 0 → sterk!', desc: 'Verschijnt ná controle', color: 'var(--accent)' },
        { x: 220, y: 96, title: 'Interactie', code: 'x₂ → (x₁ → y)', desc: 'Helling verschilt / groep', color: 'var(--warm)' },
      ];
      return (
        <svg viewBox="0 0 640 185" className="w-full block">
          {cards.map((c) => (
            <g key={c.title} transform={`translate(${c.x}, ${c.y})`}>
              <rect x={0} y={0} width={198} height={78} rx={10} fill="var(--bg-page)" stroke="var(--border)" />
              <text x={12} y={22} fontSize="11.5" fontWeight={700} fill={c.color}>{c.title}</text>
              <text x={12} y={44} fontSize="13" fontWeight={700} fill="var(--text-primary)" className="font-mono">{c.code}</text>
              <text x={12} y={64} fontSize="9.8" fill="var(--text-secondary)">{c.desc}</text>
            </g>
          ))}
          {/* 6th panel: Simpson's Paradox visual */}
          <g transform="translate(430, 96)">
            <rect x={0} y={0} width={198} height={78} rx={10} fill="var(--danger-soft)" stroke="var(--danger)" strokeOpacity={0.35} />
            <text x={10} y={18} fontSize="11" fontWeight={700} fill="var(--danger)">Simpson’s Paradox</text>
            {/* Overall positive dashed line */}
            <line x1={26} y1={66} x2={174} y2={24} stroke="var(--text-primary)" strokeWidth={1.6} strokeDasharray="4 3" />
            {/* 3 negative subgroup lines */}
            <line x1={32} y1={48} x2={76} y2={68} stroke="var(--danger)" strokeWidth={2.5} />
            <line x1={78} y1={34} x2={122} y2={54} stroke="var(--danger)" strokeWidth={2.5} />
            <line x1={124} y1={20} x2={168} y2={40} stroke="var(--danger)" strokeWidth={2.5} />
            <text x={102} y={72} textAnchor="middle" fontSize="8.8" fill="var(--danger)">Totaal (+), per groep (−)!</text>
          </g>
        </svg>
      );
    }

    // 9. Multiple regression isometric 3D plane + DF bar
    case 'multiple-reg-plane':
      return (
        <svg viewBox="0 0 640 185" className="w-full block">
          {/* Isometric 3D plane */}
          <g transform="translate(20, 12)">
            <rect x={0} y={0} width={350} height={156} rx={12} fill="var(--bg-page)" stroke="var(--border)" />
            <text x={14} y={20} fontSize="11" fontWeight={700} fill="var(--text-primary)">Regressievlak: ŷ = b₀ + b₁x₁ + b₂x₂</text>
            {/* Plane polygon */}
            <polygon points="62,118 228,104 294,46 128,60" fill="var(--accent)" fillOpacity={0.22} stroke="var(--accent)" strokeWidth={2} />
            {/* Ceteris paribus slice */}
            <line x1={96} y1={88} x2={260} y2={74} stroke="var(--warm)" strokeWidth={2.6} />
            <circle cx={178} cy={81} r={4} fill="var(--warm)" />
            <text x={182} y={72} fontSize="9.5" fontWeight={700} fill="var(--warm)">x₂ constant → helling b₁</text>
            {/* Sample vertical residual */}
            <circle cx={210} cy={46} r={4} fill="var(--text-primary)" />
            <line x1={210} y1={46} x2={210} y2={78} stroke="var(--danger)" strokeWidth={1.6} strokeDasharray="3 2" />
            <text x={218} y={54} fontSize="9" fill="var(--danger)">eᵢ</text>
            <text x={145} y={136} fontSize="10" fill="var(--text-secondary)">x₁ →</text>
            <text x={282} y={96} fontSize="10" fill="var(--text-secondary)">x₂ ↗</text>
            <text x={38} y={76} fontSize="10" fill="var(--text-secondary)">y ↑</text>
          </g>
          {/* DF allocation bar */}
          <g transform="translate(388, 12)">
            <rect x={0} y={0} width={236} height={156} rx={12} fill="var(--bg-subtle)" stroke="var(--border)" />
            <text x={14} y={24} fontSize="11" fontWeight={700} fill="var(--text-primary)">Vrijheidsgraden (n cases)</text>
            <rect x={14} y={44} width={26} height={30} rx={5} fill="var(--text-muted)" />
            <text x={27} y={63} textAnchor="middle" fontSize="10" fontWeight={700} fill="var(--bg-card)">1</text>
            <rect x={44} y={44} width={58} height={30} rx={5} fill="var(--accent)" />
            <text x={73} y={63} textAnchor="middle" fontSize="10" fontWeight={700} fill="var(--accent-text)">p</text>
            <rect x={106} y={44} width={116} height={30} rx={5} fill="var(--warm)" />
            <text x={164} y={63} textAnchor="middle" fontSize="10" fontWeight={700} fill="#fff">n − p − 1</text>

            <text x={27} y={90} textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">b₀</text>
            <text x={73} y={90} textAnchor="middle" fontSize="8.8" fill="var(--accent)">DFM</text>
            <text x={164} y={90} textAnchor="middle" fontSize="8.8" fill="var(--warm)">DFE (ruis)</text>
            <text x={14} y={120} fontSize="9.8" fill="var(--text-secondary)">• Totaal parameters: <tspan fontWeight="700">p + 2</tspan></text>
            <text x={14} y={136} fontSize="9.8" fill="var(--text-secondary)">• Check: DFM + DFE = <tspan fontWeight="700">n − 1</tspan></text>
          </g>
        </svg>
      );

    // 10. Agresti Fig 11.11 PRE 0-to-1 Variance Bar
    case 'pre-bar-diagram':
      return (
        <svg viewBox="0 0 640 155" className="w-full block">
          <rect x={14} y={10} width={612} height={135} rx={12} fill="var(--bg-page)" stroke="var(--border)" />
          <text x={320} y={32} textAnchor="middle" fontSize="12" fontWeight={700} fill="var(--text-primary)">
            PRE-balk (0 → 1): hoeveel van de OVERGEBLEVEN variantie verklaart x₂?
          </text>
          {/* Full bar 0..1 */}
          <rect x={54} y={54} width={96} height={38} rx={6} fill="var(--accent)" />
          <text x={102} y={77} textAnchor="middle" fontSize="10.5" fontWeight={700} fill="var(--accent-text)">r²_yx₂ = 0.16</text>

          <rect x={154} y={54} width={108} height={38} rx={6} fill="var(--warm)" />
          <text x={208} y={77} textAnchor="middle" fontSize="10.5" fontWeight={700} fill="#fff">extra = 0.18</text>

          <rect x={266} y={54} width={316} height={38} rx={6} fill="var(--bg-subtle)" stroke="var(--border-strong)" />
          <text x={424} y={77} textAnchor="middle" fontSize="10.5" fontWeight={600} fill="var(--text-muted)">nog onverklaard = 0.66</text>

          {/* Brackets */}
          <line x1={154} y1={104} x2={582} y2={104} stroke="var(--text-secondary)" strokeWidth={1.6} />
          <text x={368} y={120} textAnchor="middle" fontSize="10" fontWeight={600} fill="var(--text-secondary)">
            1 − r²_yx₂ = 0.84 (overgebleven taart) → 0.18 / 0.84 = 21% (LIFE &amp; SES!)
          </text>
          <text x={54} y={48} fontSize="9.5" fill="var(--text-muted)" className="font-mono">0</text>
          <text x={262} y={48} textAnchor="middle" fontSize="9.5" fill="var(--accent)" fontWeight={700} className="font-mono">R² = 0.34</text>
          <text x={582} y={48} textAnchor="end" fontSize="9.5" fill="var(--text-muted)" className="font-mono">1</text>
        </svg>
      );

    // 11. Ceiling effect & Partial F nested model
    case 'ceiling-and-partial-f':
      return (
        <svg viewBox="0 0 640 175" className="w-full block">
          {/* Left: GPA 4.0 ceiling */}
          <g transform="translate(12, 10)">
            <rect x={0} y={0} width={300} height={152} rx={12} fill="var(--bg-page)" stroke="var(--border)" />
            <text x={14} y={20} fontSize="11" fontWeight={700} fill="var(--text-primary)">Plafond-effect (GPA max 4.0)</text>
            <line x1={26} y1={134} x2={278} y2={134} stroke="var(--border-strong)" />
            <line x1={26} y1={32} x2={26} y2={134} stroke="var(--border-strong)" />
            {/* Hard diagonal boundary */}
            <line x1={120} y1={36} x2={266} y2={106} stroke="var(--danger)" strokeWidth={2.2} strokeDasharray="5 3" />
            <text x={182} y={50} fontSize="9.5" fontWeight={700} fill="var(--danger)">Harde grens GPA = 4.0!</text>
            <line x1={26} y1={84} x2={274} y2={84} stroke="var(--text-muted)" strokeDasharray="2 3" />
            {[[52,78],[74,88],[96,74],[118,92],[140,76],[164,98],[186,80],[208,112],[226,98],[242,124]].map(([x,y],i)=>(
              <circle key={i} cx={x} cy={y} r={3.6} fill="var(--accent)" />
            ))}
            <text x={152} y={146} textAnchor="middle" fontSize="9" fill="var(--text-muted)">Hoge ŷ → alleen negatieve residuen (linksscheef!)</text>
          </g>

          {/* Right: Partial F nested comparison */}
          <g transform="translate(328, 10)">
            <rect x={0} y={0} width={300} height={152} rx={12} fill="var(--bg-subtle)" stroke="var(--border)" />
            <text x={14} y={20} fontSize="11" fontWeight={700} fill="var(--text-primary)">Partiële F-toets (geneste modellen)</text>
            <rect x={18} y={36} width={264} height={34} rx={8} fill="var(--bg-card)" stroke="var(--border-strong)" />
            <text x={28} y={57} fontSize="10.5" fontWeight={600} fill="var(--text-secondary)">Beperkt (3 schoolcijfers): RSS = 76.98</text>
            <text x={150} y={88} textAnchor="middle" fontSize="11" fontWeight={700} fill="var(--accent)">↓ + 3 SAT-scores (Δdf = 3)</text>
            <rect x={18} y={98} width={264} height={34} rx={8} fill="var(--accent-soft)" stroke="var(--accent)" />
            <text x={28} y={119} fontSize="10.5" fontWeight={700} fill="var(--accent)">Volledig (6 vars): RSS = 72.47 (F = 2.97*)</text>
          </g>
        </svg>
      );

    // 12. One-Way ANOVA Signal vs Noise + mini residual boxplot
    case 'anova-signal-noise':
      return (
        <svg viewBox="0 0 640 170" className="w-full block">
          {/* High F */}
          <g transform="translate(12, 10)">
            <rect x={0} y={0} width={240} height={145} rx={12} fill="var(--bg-page)" stroke="var(--border)" />
            <text x={120} y={20} textAnchor="middle" fontSize="11" fontWeight={700} fill="var(--success)">Grote F (veel signaal, weinig ruis)</text>
            <line x1={18} y1={118} x2={222} y2={118} stroke="var(--border-strong)" />
            <path d={bellPath(62, 118, 28, 72)} fill="var(--accent)" fillOpacity={0.22} stroke="var(--accent)" strokeWidth={2} />
            <path d={bellPath(122, 118, 28, 72)} fill="var(--warm)" fillOpacity={0.22} stroke="var(--warm)" strokeWidth={2} />
            <path d={bellPath(180, 118, 28, 72)} fill="var(--success)" fillOpacity={0.22} stroke="var(--success)" strokeWidth={2} />
            <text x={120} y={136} textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">Kleine overlap → verwerp H₀</text>
          </g>
          {/* Low F */}
          <g transform="translate(264, 10)">
            <rect x={0} y={0} width={210} height={145} rx={12} fill="var(--bg-page)" stroke="var(--border)" />
            <text x={105} y={20} textAnchor="middle" fontSize="11" fontWeight={700} fill="var(--text-secondary)">Kleine F (veel ruis/overlap)</text>
            <line x1={14} y1={118} x2={196} y2={118} stroke="var(--border-strong)" />
            <path d={bellPath(90, 118, 56, 62)} fill="var(--accent)" fillOpacity={0.18} stroke="var(--accent)" strokeWidth={1.8} />
            <path d={bellPath(106, 118, 56, 62)} fill="var(--warm)" fillOpacity={0.18} stroke="var(--warm)" strokeWidth={1.8} />
            <path d={bellPath(122, 118, 56, 62)} fill="var(--text-muted)" fillOpacity={0.18} stroke="var(--text-muted)" strokeWidth={1.8} />
            <text x={105} y={136} textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">F ≈ 1 → behoud H₀</text>
          </g>
          {/* Boxplot check */}
          <g transform="translate(486, 10)">
            <rect x={0} y={0} width={142} height={145} rx={12} fill="var(--bg-subtle)" stroke="var(--border)" />
            <text x={71} y={20} textAnchor="middle" fontSize="10" fontWeight={700} fill="var(--text-primary)">Check: Residu-box</text>
            {[36, 71, 106].map((cx, i) => (
              <g key={i}>
                <line x1={cx} y1={42} x2={cx} y2={108} stroke="var(--text-secondary)" strokeWidth={1.5} />
                <rect x={cx - 10} y={56} width={20} height={38} rx={3} fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth={1.6} />
                <line x1={cx - 10} y1={75} x2={cx + 10} y2={75} stroke="var(--accent)" strokeWidth={2} />
              </g>
            ))}
            <text x={71} y={130} textAnchor="middle" fontSize="9" fontWeight={600} fill="var(--accent)">max(sᵢ) &lt; 2·min(sᵢ)</text>
          </g>
        </svg>
      );

    // 13. Contrast balance beam + LSD vs Bonferroni
    case 'contrast-and-bonferroni':
      return (
        <svg viewBox="0 0 640 165" className="w-full block">
          {/* Contrast balance beam */}
          <g transform="translate(12, 10)">
            <rect x={0} y={0} width={295} height={142} rx={12} fill="var(--bg-page)" stroke="var(--border)" />
            <text x={148} y={22} textAnchor="middle" fontSize="11" fontWeight={700} fill="var(--accent)">Contrast-balans: Σaᵢ = 0</text>
            <line x1={40} y1={82} x2={255} y2={82} stroke="var(--text-primary)" strokeWidth={3} />
            <polygon points="148,84 136,104 160,104" fill="var(--accent)" />
            {/* Left weights */}
            <rect x={44} y={48} width={44} height={32} rx={6} fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth={1.5} />
            <text x={66} y={68} textAnchor="middle" fontSize="10.5" fontWeight={700} fill="var(--accent)">+0.5</text>
            <rect x={94} y={48} width={44} height={32} rx={6} fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth={1.5} />
            <text x={116} y={68} textAnchor="middle" fontSize="10.5" fontWeight={700} fill="var(--accent)">+0.5</text>
            {/* Right weight */}
            <rect x={190} y={42} width={58} height={38} rx={6} fill="var(--warm-soft)" stroke="var(--warm)" strokeWidth={1.5} />
            <text x={219} y={65} textAnchor="middle" fontSize="11" fontWeight={700} fill="var(--warm)">−1.0</text>
            <text x={148} y={124} textAnchor="middle" fontSize="9.5" fill="var(--text-secondary)">
              Geldig óók zonder significante omnibus F (vóóraf!)
            </text>
          </g>

          {/* LSD vs Bonferroni */}
          <g transform="translate(322, 10)">
            <rect x={0} y={0} width={306} height={142} rx={12} fill="var(--bg-page)" stroke="var(--border)" />
            <text x={153} y={22} textAnchor="middle" fontSize="11" fontWeight={700} fill="var(--warm)">Type I-fouten bij I = 20 groepen (190 paren)</text>
            {/* LSD bar */}
            <text x={20} y={54} fontSize="10" fontWeight={600} fill="var(--danger)">LSD (zonder corr.)</text>
            <rect x={20} y={60} width={235} height={22} rx={5} fill="var(--danger)" opacity={0.8} />
            <text x={262} y={75} fontSize="10" fontWeight={700} fill="var(--danger)">9.5 vals!</text>
            {/* Bonferroni bar */}
            <text x={20} y={102} fontSize="10" fontWeight={600} fill="var(--success)">Bonferroni (α / m)</text>
            <rect x={20} y={108} width={16} height={22} rx={5} fill="var(--success)" />
            <text x={44} y={123} fontSize="10" fontWeight={700} fill="var(--success)">≤ 0.05 totaal</text>
          </g>
        </svg>
      );

    // 14. Four interaction plot shapes
    case 'interaction-types': {
      const plots = [
        { x: 10, title: 'Geen interactie', sub: 'Parallelle lijnen', l1: 'M 22 68 L 122 34', l2: 'M 22 92 L 122 58', ok: true },
        { x: 168, title: 'Omvang (Frisdrank)', sub: 'Zelfde vorm, kloof verschilt', l1: 'M 22 62 L 72 28 L 122 58', l2: 'M 22 74 L 72 68 L 122 72', ok: false },
        { x: 326, title: 'Divergerend (Lunch)', sub: 'Waaieren uit elkaar', l1: 'M 22 86 L 122 24', l2: 'M 22 88 L 122 68', ok: false },
        { x: 484, title: 'Kruisend (Muziek)', sub: 'X-vorm! Pas op hoofdeff.', l1: 'M 22 36 L 122 82', l2: 'M 22 82 L 122 30', ok: false },
      ];
      return (
        <svg viewBox="0 0 640 160" className="w-full block">
          {plots.map((p) => (
            <g key={p.title} transform={`translate(${p.x}, 10)`}>
              <rect x={0} y={0} width={146} height={110} rx={10} fill="var(--bg-page)" stroke="var(--border)" />
              <line x1={18} y1={98} x2={132} y2={98} stroke="var(--border-strong)" />
              <line x1={18} y1={18} x2={18} y2={98} stroke="var(--border-strong)" />
              <path d={p.l1} fill="none" stroke="var(--accent)" strokeWidth={2.6} />
              <path d={p.l2} fill="none" stroke="var(--warm)" strokeWidth={2.6} />
              <text x={73} y={128} textAnchor="middle" fontSize="10.5" fontWeight={700} fill={p.ok ? 'var(--success)' : 'var(--text-primary)'}>{p.title}</text>
              <text x={73} y={142} textAnchor="middle" fontSize="9.2" fill="var(--text-muted)">{p.sub}</text>
            </g>
          ))}
        </svg>
      );
    }

    // 15. Two-Way SST proportion bar + practical significance
    case 'twoway-ss-and-practical':
      return (
        <svg viewBox="0 0 640 165" className="w-full block">
          {/* SST proportion bar */}
          <g transform="translate(14, 10)">
            <rect x={0} y={0} width={612} height={70} rx={12} fill="var(--bg-page)" stroke="var(--border)" />
            <text x={16} y={20} fontSize="11" fontWeight={700} fill="var(--text-primary)">Hartslagstudie (N = 800): Verdeling van totale variantie (SST = 407.986)</text>
            <rect x={16} y={30} width={238} height={26} rx={4} fill="var(--accent)" />
            <text x={135} y={47} textAnchor="middle" fontSize="10" fontWeight={700} fill="var(--accent-text)">Group: 41.3%</text>
            <rect x={256} y={30} width={64} height={26} rx={4} fill="var(--success)" />
            <text x={288} y={47} textAnchor="middle" fontSize="9.5" fontWeight={700} fill="#fff">Sex 11%</text>
            <rect x={322} y={30} width={10} height={26} rx={2} fill="var(--warm)" />
            <rect x={334} y={30} width={262} height={26} rx={4} fill="var(--bg-subtle)" stroke="var(--border-strong)" />
            <text x={465} y={47} textAnchor="middle" fontSize="10" fontWeight={600} fill="var(--text-muted)">Error (ruis): 47.2%</text>
            <text x={327} y={66} textAnchor="middle" fontSize="8.5" fontWeight={700} fill="var(--warm)">Int: 0.4%!</text>
          </g>
          {/* Practical significance curve */}
          <g transform="translate(14, 90)">
            <rect x={0} y={0} width={612} height={68} rx={12} fill="var(--bg-subtle)" stroke="var(--border)" />
            <path d={bellPath(306, 58, 120, 42)} fill="var(--accent)" fillOpacity={0.18} stroke="var(--accent)" strokeWidth={2} />
            <line x1={306} y1={16} x2={306} y2={58} stroke="var(--text-muted)" strokeDasharray="3 3" />
            <line x1={328} y1={18} x2={328} y2={58} stroke="var(--warm)" strokeWidth={2.5} />
            <text x={340} y={34} fontSize="10.5" fontWeight={700} fill="var(--warm)">+3 bpm = 0.19 SD (s_p = 15.6)</text>
            <text x={340} y={49} fontSize="9.5" fill="var(--text-secondary)">Sign. door N=800 (p=.007), maar klinisch klein!</text>
          </g>
        </svg>
      );

    // 16. Bayes compromise + Regen & File
    case 'bayes-compromise':
      return (
        <svg viewBox="0 0 640 165" className="w-full block">
          {/* Prior + Likelihood -> Posterior */}
          <g transform="translate(12, 10)">
            <rect x={0} y={0} width={370} height={145} rx={12} fill="var(--bg-page)" stroke="var(--border)" />
            <text x={14} y={20} fontSize="11" fontWeight={700} fill="var(--text-primary)">Prior + Data → Posterior (altijd ertussen!)</text>
            <line x1={22} y1={122} x2={348} y2={122} stroke="var(--border-strong)" />
            <path d={bellPath(112, 122, 68, 66)} fill="none" stroke="var(--text-muted)" strokeWidth={2} strokeDasharray="5 4" />
            <path d={bellPath(264, 122, 64, 72)} fill="none" stroke="var(--warm)" strokeWidth={2.2} />
            <path d={bellPath(194, 122, 50, 88)} fill="var(--accent)" fillOpacity={0.22} stroke="var(--accent)" strokeWidth={2.8} />
            <line x1={112} y1={56} x2={112} y2={122} stroke="var(--text-muted)" strokeDasharray="2 3" />
            <line x1={194} y1={34} x2={194} y2={122} stroke="var(--accent)" strokeWidth={1.8} />
            <line x1={264} y1={50} x2={264} y2={122} stroke="var(--warm)" strokeDasharray="2 3" />
            <text x={112} y={136} textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">Prior</text>
            <text x={194} y={136} textAnchor="middle" fontSize="9.5" fontWeight={700} fill="var(--accent)">Posterior</text>
            <text x={264} y={136} textAnchor="middle" fontSize="9.5" fill="var(--warm)">Likelihood</text>
          </g>

          {/* Regen & File diagram */}
          <g transform="translate(396, 10)">
            <rect x={0} y={0} width={232} height={145} rx={12} fill="var(--bg-subtle)" stroke="var(--border)" />
            <text x={116} y={20} textAnchor="middle" fontSize="11" fontWeight={700} fill="var(--text-primary)">Regen &amp; File (Bayes)</text>
            <rect x={22} y={36} width={188} height={36} rx={8} fill="var(--bg-card)" stroke="var(--border-strong)" />
            <rect x={22} y={36} width={113} height={36} rx={8} fill="var(--accent)" opacity={0.85} />
            <text x={78} y={58} textAnchor="middle" fontSize="10" fontWeight={700} fill="var(--accent-text)">Regen: 15%</text>
            <text x={172} y={58} textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">Droog: 10%</text>
            <text x={116} y={90} textAnchor="middle" fontSize="10" fill="var(--text-secondary)">Totale file = 25%</text>
            <text x={116} y={114} textAnchor="middle" fontSize="13" fontWeight={700} fill="var(--accent)" className="font-mono">15% / 25% = 60%</text>
            <text x={116} y={131} textAnchor="middle" fontSize="9" fill="var(--text-muted)">P(Regen | File) = 0.60</text>
          </g>
        </svg>
      );

    // 17. QRP visual: Optional Stopping & HARKing
    case 'qrp-visual':
      return (
        <svg viewBox="0 0 640 165" className="w-full block">
          {/* Optional stopping */}
          <g transform="translate(12, 10)">
            <rect x={0} y={0} width={300} height={145} rx={12} fill="var(--bg-page)" stroke="var(--border)" />
            <text x={14} y={20} fontSize="11" fontWeight={700} fill="var(--danger)">Optional Stopping (data peeking)</text>
            <line x1={26} y1={120} x2={278} y2={120} stroke="var(--border-strong)" />
            <line x1={26} y1={92} x2={278} y2={92} stroke="var(--danger)" strokeWidth={1.6} strokeDasharray="5 3" />
            <text x={274} y={87} textAnchor="end" fontSize="9" fontWeight={700} fill="var(--danger)">p = 0.05</text>
            <polyline points="32,54 78,74 124,48 170,84 212,102" fill="none" stroke="var(--warm)" strokeWidth={2.5} />
            <circle cx={212} cy={102} r={5.5} fill="var(--danger)" />
            <text x={212} y={116} textAnchor="middle" fontSize="9" fontWeight={700} fill="var(--danger)">STOP! ("sign.")</text>
            <text x={150} y={136} textAnchor="middle" fontSize="9" fill="var(--text-muted)">Steeds spieken → Type I-fout schiet omhoog!</text>
          </g>

          {/* HARKing */}
          <g transform="translate(328, 10)">
            <rect x={0} y={0} width={300} height={145} rx={12} fill="var(--bg-page)" stroke="var(--border)" />
            <text x={14} y={20} fontSize="11" fontWeight={700} fill="var(--warm)">HARKing (schietschijf achteraf tekenen!)</text>
            {/* Scattered hits */}
            <circle cx={68} cy={62} r={3.5} fill="var(--text-muted)" />
            <circle cx={112} cy={98} r={3.5} fill="var(--text-muted)" />
            <circle cx={236} cy={54} r={3.5} fill="var(--text-muted)" />
            <circle cx={96} cy={46} r={3.5} fill="var(--text-muted)" />
            {/* Painted target around lucky cluster */}
            <circle cx={190} cy={88} r={28} fill="var(--warm-soft)" stroke="var(--warm)" strokeWidth={2} strokeDasharray="4 2" />
            <circle cx={190} cy={88} r={14} fill="none" stroke="var(--warm)" strokeWidth={1.6} />
            <circle cx={184} cy={86} r={3.5} fill="var(--danger)" />
            <circle cx={195} cy={90} r={3.5} fill="var(--danger)" />
            <circle cx={192} cy={82} r={3.5} fill="var(--danger)" />
            <text x={150} y={136} textAnchor="middle" fontSize="9" fill="var(--text-muted)">"Grumpy old men": hypothese pas ná de data!</text>
          </g>
        </svg>
      );

    // 18. Stats 1 -> Stats 2 Test Roadmap (College 0)
    case 'stats1-test-roadmap':
      return (
        <svg viewBox="0 0 640 218" className="w-full block">
          {/* Top universal templates */}
          <g transform="translate(12, 10)">
            <rect x={0} y={0} width={302} height={54} rx={10} fill="var(--lecture-soft)" stroke="var(--lecture)" strokeWidth={1.2} />
            <text x={151} y={19} textAnchor="middle" fontSize="10" fontWeight={700} fill="var(--lecture)">UNIVERSAL TOETSSJABLOON</text>
            <text x={151} y={39} textAnchor="middle" fontSize="11.5" fontWeight={600} fill="var(--text-primary)">test = (estimate − H₀) / SE</text>
          </g>
          <g transform="translate(326, 10)">
            <rect x={0} y={0} width={302} height={54} rx={10} fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth={1.2} />
            <text x={151} y={19} textAnchor="middle" fontSize="10" fontWeight={700} fill="var(--accent)">UNIVERSAL BHI-SJABLOON</text>
            <text x={151} y={39} textAnchor="middle" fontSize="11.5" fontWeight={600} fill="var(--text-primary)">estimate ± (kritieke waarde × SE)</text>
          </g>

          {/* Left: CLT & Stats 1 */}
          <g transform="translate(12, 78)">
            <rect x={0} y={0} width={220} height={128} rx={12} fill="var(--bg-page)" stroke="var(--border)" />
            <text x={14} y={20} fontSize="10.5" fontWeight={700} fill="var(--text-primary)">Stats 1 basis (CLT)</text>
            {/* Skewed population mini curve */}
            <path d="M 18 76 Q 30 32 52 58 T 94 76" fill="var(--warm-soft)" stroke="var(--warm)" strokeWidth={1.6} />
            <text x={54} y={90} textAnchor="middle" fontSize="8.5" fill="var(--text-muted)">Scheve populatie</text>
            {/* Arrow */}
            <path d="M 102 62 L 122 62" stroke="var(--text-muted)" strokeWidth={1.8} />
            <polygon points="122,58 130,62 122,66" fill="var(--text-muted)" />
            {/* Normal sampling distribution */}
            <path d={bellPath(168, 76, 36, 34)} fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth={1.8} />
            <text x={168} y={90} textAnchor="middle" fontSize="8.5" fill="var(--accent)" fontWeight={600}>Ȳ ~ N(μ, σ/√n)</text>
            <line x1={14} y1={100} x2={206} y2={100} stroke="var(--border)" />
            <text x={14} y={116} fontSize="8.8" fill="var(--text-secondary)">1 gem: z / t(n−1) · 2 gem: pooled t(n₁+n₂−2)</text>
          </g>

          {/* Right: Stats 2 Roadmap */}
          <g transform="translate(246, 78)">
            <rect x={0} y={0} width={382} height={128} rx={12} fill="var(--bg-page)" stroke="var(--border)" />
            <text x={14} y={20} fontSize="10.5" fontWeight={700} fill="var(--lecture)">Welke toets wanneer in Stats 2?</text>

            {/* Row 1: Regression */}
            <rect x={14} y={32} width={110} height={82} rx={8} fill="var(--accent-soft)" stroke="var(--accent)" strokeOpacity={0.45} />
            <text x={69} y={50} textAnchor="middle" fontSize="10" fontWeight={700} fill="var(--accent)">Regressie</text>
            <text x={69} y={67} textAnchor="middle" fontSize="9" fill="var(--text-primary)">Model fit → F</text>
            <text x={69} y={82} textAnchor="middle" fontSize="9" fill="var(--text-primary)">Coëfficiënten → t</text>
            <text x={69} y={102} textAnchor="middle" fontSize="8" fill="var(--text-muted)">dfₑ = n − p − 1</text>

            {/* Row 2: Correlation */}
            <rect x={136} y={32} width={110} height={82} rx={8} fill="var(--lecture-soft)" stroke="var(--lecture)" strokeOpacity={0.45} />
            <text x={191} y={50} textAnchor="middle" fontSize="10" fontWeight={700} fill="var(--lecture)">Correlatie</text>
            <text x={191} y={67} textAnchor="middle" fontSize="9" fill="var(--text-primary)">H₀: ρ = 0 → t</text>
            <text x={191} y={82} textAnchor="middle" fontSize="9" fill="var(--text-primary)">H₀: ρ = ρ₀ → z</text>
            <text x={191} y={102} textAnchor="middle" fontSize="8" fill="var(--text-muted)">Fisher’s Z (hand!)</text>

            {/* Row 3: ANOVA */}
            <rect x={258} y={32} width={110} height={82} rx={8} fill="var(--warm-soft)" stroke="var(--warm)" strokeOpacity={0.45} />
            <text x={313} y={50} textAnchor="middle" fontSize="10" fontWeight={700} fill="var(--warm)">ANOVA</text>
            <text x={313} y={67} textAnchor="middle" fontSize="9" fill="var(--text-primary)">Model fit → F</text>
            <text x={313} y={82} textAnchor="middle" fontSize="9" fill="var(--text-primary)">Contrasten → t</text>
            <text x={313} y={102} textAnchor="middle" fontSize="8" fill="var(--text-muted)">Bonf: α / k</text>
          </g>
        </svg>
      );

    // 19. Annotated JASP Regression Output Map (College 2 — World Happiness 2017)
    case 'jasp-regression-map':
      return (
        <svg viewBox="0 0 640 232" className="w-full block">
          {/* Header badge */}
          <text x={16} y={20} fontSize="11" fontWeight={700} fill="var(--lecture)">
            JASP Outputkaart — World Happiness 2017 (n = 155, HAPPY ~ LIFE)
          </text>
          <rect x={470} y={7} width={156} height={20} rx={6} fill="var(--warm-soft)" stroke="var(--warm)" strokeOpacity={0.5} />
          <text x={548} y={21} textAnchor="middle" fontSize="8.5" fontWeight={700} fill="var(--warm)">
            Afrondingsverschil ≠ rekenfout!
          </text>

          {/* Table 1: Model Summary */}
          <g transform="translate(14, 34)">
            <rect x={0} y={0} width={290} height={74} rx={8} fill="var(--bg-page)" stroke="var(--border-strong)" />
            <rect x={0} y={0} width={290} height={22} rx={8} fill="var(--accent-soft)" />
            <text x={10} y={15} fontSize="9.5" fontWeight={700} fill="var(--accent)">Model Summary</text>
            <text x={14} y={39} fontSize="9" fontWeight={600} fill="var(--text-muted)">R</text>
            <text x={74} y={39} fontSize="9" fontWeight={600} fill="var(--text-muted)">R²</text>
            <text x={136} y={39} fontSize="9" fontWeight={600} fill="var(--text-muted)">Adj. R²</text>
            <text x={208} y={39} fontSize="9" fontWeight={700} fill="var(--lecture)">RMSE (= s)</text>
            <text x={14} y={59} fontSize="10.5" fontWeight={700} fill="var(--text-primary)">0.782</text>
            <text x={74} y={59} fontSize="10.5" fontWeight={700} fill="var(--accent)">0.611</text>
            <text x={136} y={59} fontSize="10.5" fontWeight={600} fill="var(--text-secondary)">0.609</text>
            <text x={208} y={59} fontSize="10.5" fontWeight={700} fill="var(--lecture)">0.707</text>
          </g>

          {/* Table 2: ANOVA */}
          <g transform="translate(324, 34)">
            <rect x={0} y={0} width={302} height={92} rx={8} fill="var(--bg-page)" stroke="var(--border-strong)" />
            <rect x={0} y={0} width={302} height={22} rx={8} fill="var(--lecture-soft)" />
            <text x={10} y={15} fontSize="9.5" fontWeight={700} fill="var(--lecture)">ANOVA</text>
            <text x={12} y={38} fontSize="8.5" fontWeight={600} fill="var(--text-muted)">Bron</text>
            <text x={78} y={38} fontSize="8.5" fontWeight={600} fill="var(--text-muted)">SS</text>
            <text x={138} y={38} fontSize="8.5" fontWeight={600} fill="var(--text-muted)">df</text>
            <text x={168} y={38} fontSize="8.5" fontWeight={600} fill="var(--text-muted)">MS</text>
            <text x={224} y={38} fontSize="8.5" fontWeight={700} fill="var(--warm)">F</text>
            <text x={12} y={55} fontSize="9.2" fill="var(--text-primary)">Regressie</text>
            <text x={78} y={55} fontSize="9.2" fontWeight={700} fill="var(--accent)">120.498</text>
            <text x={138} y={55} fontSize="9.2" fill="var(--text-primary)">1</text>
            <text x={168} y={55} fontSize="9.2" fill="var(--text-primary)">120.498</text>
            <text x={224} y={55} fontSize="9.5" fontWeight={700} fill="var(--warm)">240.768</text>
            <text x={12} y={70} fontSize="9.2" fill="var(--text-primary)">Residual</text>
            <text x={78} y={70} fontSize="9.2" fill="var(--text-primary)">76.573</text>
            <text x={138} y={70} fontSize="9.2" fill="var(--text-primary)">153</text>
            <text x={168} y={70} fontSize="9.2" fontWeight={700} fill="var(--lecture)">0.500</text>
            <text x={12} y={84} fontSize="9.2" fontWeight={600} fill="var(--text-secondary)">Total</text>
            <text x={78} y={84} fontSize="9.2" fontWeight={700} fill="var(--accent)">197.071</text>
            <text x={138} y={84} fontSize="9.2" fill="var(--text-secondary)">154</text>
          </g>

          {/* Table 3: Coefficients */}
          <g transform="translate(14, 140)">
            <rect x={0} y={0} width={356} height={78} rx={8} fill="var(--bg-page)" stroke="var(--border-strong)" />
            <rect x={0} y={0} width={356} height={22} rx={8} fill="var(--warm-soft)" />
            <text x={10} y={15} fontSize="9.5" fontWeight={700} fill="var(--warm)">Coefficients</text>
            <text x={12} y={38} fontSize="8.5" fontWeight={600} fill="var(--text-muted)">Term</text>
            <text x={82} y={38} fontSize="8.5" fontWeight={600} fill="var(--text-muted)">Unstd. b</text>
            <text x={144} y={38} fontSize="8.5" fontWeight={600} fill="var(--text-muted)">SE</text>
            <text x={198} y={38} fontSize="8.5" fontWeight={600} fill="var(--text-muted)">Std. b*</text>
            <text x={256} y={38} fontSize="8.5" fontWeight={700} fill="var(--warm)">t</text>
            <text x={312} y={38} fontSize="8.5" fontWeight={600} fill="var(--text-muted)">p</text>
            <text x={12} y={55} fontSize="9.2" fill="var(--text-primary)">(Intercept)</text>
            <text x={82} y={55} fontSize="9.2" fill="var(--text-primary)">3.300</text>
            <text x={144} y={55} fontSize="9.2" fill="var(--text-primary)">0.144</text>
            <text x={256} y={55} fontSize="9.2" fill="var(--text-primary)">22.92</text>
            <text x={312} y={55} fontSize="9.2" fill="var(--text-primary)">&lt; .001</text>
            <text x={12} y={70} fontSize="9.2" fontWeight={700} fill="var(--text-primary)">LIFE</text>
            <text x={82} y={70} fontSize="9.2" fontWeight={700} fill="var(--text-primary)">3.731</text>
            <text x={144} y={70} fontSize="9.2" fill="var(--text-primary)">0.240</text>
            <text x={198} y={70} fontSize="9.2" fontWeight={600} fill="var(--accent)">0.782</text>
            <text x={256} y={70} fontSize="9.5" fontWeight={700} fill="var(--warm)">15.517</text>
            <text x={312} y={70} fontSize="9.2" fill="var(--text-primary)">&lt; .001</text>
          </g>

          {/* Identity checklist panel */}
          <g transform="translate(384, 140)">
            <rect x={0} y={0} width={242} height={78} rx={8} fill="var(--bg-subtle)" stroke="var(--border)" />
            <text x={12} y={18} fontSize="9.5" fontWeight={700} fill="var(--text-primary)">4 Controle-identiteiten:</text>
            <text x={12} y={34} fontSize="8.8" fill="var(--accent)" fontWeight={600}>1. R² = SSM / SST = 120.498 / 197.071 = 0.611</text>
            <text x={12} y={48} fontSize="8.8" fill="var(--lecture)" fontWeight={600}>2. s = RMSE = √MSE = √0.500 = 0.707</text>
            <text x={12} y={62} fontSize="8.8" fill="var(--warm)" fontWeight={600}>3. F = t² = 15.517² = 240.768 (alleen SLR!)</text>
            <text x={12} y={74} fontSize="8.6" fill="var(--text-secondary)">4. t = b / SE  (3.731/0.240 = 15.55 ≈ 15.52)</text>
          </g>
        </svg>
      );

    // 20. Ballentine Venn Diagram: Semi-partial (sr) vs Partial (pr) (College 6 — Sesamstraat)
    case 'ballentine-venn':
      return (
        <svg viewBox="0 0 640 228" className="w-full block">
          <text x={16} y={20} fontSize="11" fontWeight={700} fill="var(--lecture)">
            Ballentine Venn-diagram — Semi-partieel (sr) vs. Partieel (pr) (College 6, niet in Agresti!)
          </text>

          {/* Left: Venn diagram */}
          <g transform="translate(14, 30)">
            <rect x={0} y={0} width={286} height={186} rx={12} fill="var(--bg-page)" stroke="var(--border)" />
            {/* Y circle (top) */}
            <circle cx={143} cy={62} r={49} fill="var(--bg-subtle)" stroke="var(--text-primary)" strokeWidth={1.8} />
            {/* X1 circle (bottom left) */}
            <circle cx={106} cy={110} r={42} fill="var(--accent)" fillOpacity={0.22} stroke="var(--accent)" strokeWidth={1.8} />
            {/* X2 circle (bottom right) */}
            <circle cx={180} cy={110} r={42} fill="var(--warm)" fillOpacity={0.22} stroke="var(--warm)" strokeWidth={1.8} />

            {/* Region labels */}
            <text x={143} y={40} textAnchor="middle" fontSize="12.5" fontWeight={700} fill="var(--text-muted)">e</text>
            <text x={143} y={52} textAnchor="middle" fontSize="7.8" fill="var(--text-muted)">(onverklaard)</text>
            <text x={114} y={84} textAnchor="middle" fontSize="12.5" fontWeight={700} fill="var(--accent)">a</text>
            <text x={143} y={91} textAnchor="middle" fontSize="11.5" fontWeight={700} fill="var(--text-primary)">b</text>
            <text x={172} y={84} textAnchor="middle" fontSize="12.5" fontWeight={700} fill="var(--warm)">c</text>

            {/* Circle titles */}
            <text x={143} y={9} textAnchor="middle" fontSize="9.2" fontWeight={700} fill="var(--text-primary)">Y (POSTBODY)</text>
            <text x={54} y={160} textAnchor="middle" fontSize="8.8" fontWeight={700} fill="var(--accent)">X₁ (PREBODY)</text>
            <text x={232} y={160} textAnchor="middle" fontSize="8.8" fontWeight={700} fill="var(--warm)">X₂ (PRENUMB)</text>
            <text x={143} y={175} textAnchor="middle" fontSize="8.5" fontWeight={600} fill="var(--text-muted)">R² = a + b + c = 0.425</text>
          </g>

          {/* Right: Visual fraction bars + JASP/SPSS mapping */}
          <g transform="translate(314, 30)">
            <rect x={0} y={0} width={312} height={186} rx={12} fill="var(--bg-page)" stroke="var(--border)" />

            {/* Semi-partial sr2 */}
            <text x={14} y={24} fontSize="10.2" fontWeight={700} fill="var(--warm)">
              Semi-partieel: sr₂² = c / (a + b + c + e)   [kolom Part]
            </text>
            <rect x={14} y={32} width={284} height={18} rx={5} fill="var(--bg-subtle)" stroke="var(--border-strong)" />
            <rect x={14} y={32} width={45} height={18} rx={4} fill="var(--accent)" fillOpacity={0.35} />
            <rect x={59} y={32} width={73} height={18} fill="var(--lecture)" fillOpacity={0.3} />
            <rect x={132} y={32} width={14} height={18} fill="var(--warm)" />
            <text x={36} y={44} textAnchor="middle" fontSize="8" fontWeight={700} fill="var(--accent)">a</text>
            <text x={95} y={44} textAnchor="middle" fontSize="8" fontWeight={700} fill="var(--lecture)">b</text>
            <text x={139} y={44} textAnchor="middle" fontSize="8" fontWeight={700} fill="#ffffff">c</text>
            <text x={222} y={44} textAnchor="middle" fontSize="8" fontWeight={600} fill="var(--text-muted)">e (hele Y = 100%!)</text>
            <text x={14} y={64} fontSize="8.6" fill="var(--text-secondary)">
              Noemer = TOTALE Y-variantie · Sesamstraat: sr₂ = 0.091 (c ≈ 0.009)
            </text>

            {/* Partial pr2 */}
            <text x={14} y={89} fontSize="10.2" fontWeight={700} fill="var(--accent)">
              Partieel: pr₂² = c / (c + e)   [kolom Partial]
            </text>
            <rect x={14} y={97} width={284} height={18} rx={5} fill="var(--bg-subtle)" stroke="var(--border-strong)" />
            <rect x={14} y={97} width={24} height={18} rx={4} fill="var(--warm)" />
            <text x={26} y={109} textAnchor="middle" fontSize="8" fontWeight={700} fill="#ffffff">c</text>
            <text x={164} y={109} textAnchor="middle" fontSize="8" fontWeight={600} fill="var(--text-muted)">e (alleen nog ONVERKLAARDE Y!)</text>
            <text x={14} y={129} fontSize="8.6" fill="var(--text-secondary)">
              Noemer = 1 − r²y1 · Sesamstraat: pr₂ = 0.119 (altijd ≥ |sr₂|!)
            </text>

            {/* VIF badge */}
            <rect x={14} y={142} width={284} height={24} rx={6} fill="var(--lecture-soft)" stroke="var(--lecture)" strokeOpacity={0.35} />
            <text x={156} y={158} textAnchor="middle" fontSize="9" fontWeight={700} fill="var(--lecture)">
              Multicollineariteit: VIFⱼ &lt; 4 is OK · tast assumpties NIET aan!
            </text>
          </g>
        </svg>
      );

    // 21. Complete Multiple Regression 6-Step Workflow (College 7)
    case 'mlr-complete-workflow':
      return (
        <svg viewBox="0 0 640 198" className="w-full block">
          <text x={16} y={19} fontSize="11" fontWeight={700} fill="var(--lecture)">
            Complete Multiple Regression Workflow — 6 stappen (College 7)
          </text>

          {/* 3-step top row */}
          {[
            { x: 14, num: '1–2', title: 'Preliminary', l1: 'Plots per variabele', l2: 'Paarsgewijze r &', l3: 'collineariteit check', bg: 'var(--bg-page)', col: 'var(--text-primary)' },
            { x: 222, num: '3', title: 'Model fitten', l1: 'JASP: Linear regression', l2: 'Predictoren → Covariates', l3: 'R², s (RMSE), F, b, t', bg: 'var(--accent-soft)', col: 'var(--accent)' },
            { x: 430, num: '5–6', title: 'Interpretatie', l1: 'Globale F → lokale t/BI', l2: 'pr (Partial) & sr (Part)', l3: 'Verfijnen in Stats 3', bg: 'var(--lecture-soft)', col: 'var(--lecture)' },
          ].map((s, idx) => (
            <g key={s.num} transform={`translate(${s.x}, 30)`}>
              <rect x={0} y={0} width={196} height={74} rx={10} fill={s.bg} stroke="var(--border-strong)" />
              <text x={12} y={20} fontSize="9.5" fontWeight={700} fill={s.col}>Stap {s.num} · {s.title}</text>
              <text x={12} y={37} fontSize="9" fill="var(--text-primary)">{s.l1}</text>
              <text x={12} y={51} fontSize="9" fill="var(--text-primary)">{s.l2}</text>
              <text x={12} y={65} fontSize="8.8" fill="var(--text-muted)">{s.l3}</text>
              {idx < 2 && (
                <g transform="translate(198, 37)">
                  <line x1={0} y1={0} x2={8} y2={0} stroke="var(--text-muted)" strokeWidth={1.6} />
                  <polygon points="8,-3 12,0 8,3" fill="var(--text-muted)" />
                </g>
              )}
            </g>
          ))}

          {/* Bottom bar: Step 4 Assumption & Diagnostic Gate */}
          <g transform="translate(14, 118)">
            <rect x={0} y={0} width={612} height={70} rx={10} fill="var(--bg-subtle)" stroke="var(--border-strong)" />
            <text x={12} y={17} fontSize="9.5" fontWeight={700} fill="var(--warm)">
              Stap 4 · De 4 assumpties + 2 vaste extra checks (kleur = wat er stuk gaat!)
            </text>
            {[
              { x: 12, w: 94, t: 'Onafhankelijk', sub: 'SE fout', bg: 'var(--warm-soft)', c: 'var(--warm)' },
              { x: 112, w: 94, t: 'Lineariteit', sub: 'b én SE fout!', bg: 'var(--danger-soft)', c: 'var(--danger)' },
              { x: 212, w: 98, t: 'Homosced.', sub: 'SE fout', bg: 'var(--warm-soft)', c: 'var(--warm)' },
              { x: 316, w: 90, t: 'Normaliteit', sub: 'Q-Q plot', bg: 'var(--accent-soft)', c: 'var(--accent)' },
              { x: 412, w: 100, t: 'Outliers', sub: '|z|>3 · Cook>1', bg: 'var(--lecture-soft)', c: 'var(--lecture)' },
              { x: 518, w: 82, t: 'Collinear.', sub: 'VIF < 4', bg: 'var(--lecture-soft)', c: 'var(--lecture)' },
            ].map((b) => (
              <g key={b.t} transform={`translate(${b.x}, 26)`}>
                <rect x={0} y={0} width={b.w} height={36} rx={7} fill={b.bg} stroke={b.c} strokeOpacity={0.4} />
                <text x={b.w / 2} y={15} textAnchor="middle" fontSize="8.8" fontWeight={700} fill={b.c}>{b.t}</text>
                <text x={b.w / 2} y={29} textAnchor="middle" fontSize="8" fill="var(--text-primary)">{b.sub}</text>
              </g>
            ))}
          </g>
        </svg>
      );

    // 22. Good & Bad Statistics: QRP Prevalences + Trust but Verify (College 11)
    case 'good-bad-stats-crisis': {
      const bars = [
        { label: 'Niet alle DV’s melden', pct: 64, color: 'var(--danger)' },
        { label: 'n aanpassen (stopping)', pct: 56, color: 'var(--danger)' },
        { label: 'Selectief studies melden', pct: 46, color: 'var(--warm)' },
        { label: 'Outliers schrappen (p↓)', pct: 38, color: 'var(--warm)' },
        { label: 'Niet alle condities', pct: 28, color: 'var(--warm)' },
        { label: 'HARKing (achteraf)', pct: 27, color: 'var(--lecture)' },
        { label: 'p naar beneden afronden', pct: 22, color: 'var(--lecture)' },
        { label: 'Data vervalsen (fraude)', pct: 1, color: 'var(--text-muted)' },
      ];
      return (
        <svg viewBox="0 0 640 218" className="w-full block">
          {/* Left: John, Loewenstein & Prelec (2012) bar chart */}
          <g transform="translate(12, 10)">
            <rect x={0} y={0} width={382} height={196} rx={12} fill="var(--bg-page)" stroke="var(--border)" />
            <text x={14} y={20} fontSize="10.2" fontWeight={700} fill="var(--danger)">
              QRP-prevalenties — John, Loewenstein &amp; Prelec (2012)
            </text>
            {bars.map((b, i) => {
              const y = 32 + i * 20;
              const bw = Math.max(3, b.pct * 2.55);
              return (
                <g key={b.label}>
                  <text x={14} y={y + 11} fontSize="8.7" fill="var(--text-primary)">{b.label}</text>
                  <rect x={162} y={y + 1} width={166} height={12} rx={4} fill="var(--bg-subtle)" />
                  <rect x={162} y={y + 1} width={bw} height={12} rx={4} fill={b.color} />
                  <text x={335} y={y + 11} fontSize="9" fontWeight={700} fill={b.color}>{b.pct}%</text>
                </g>
              );
            })}
          </g>

          {/* Right: 5 Trust but Verify solutions + Cromwell's rule */}
          <g transform="translate(408, 10)">
            <rect x={0} y={0} width={220} height={196} rx={12} fill="var(--bg-page)" stroke="var(--border)" />
            <text x={14} y={20} fontSize="10.2" fontWeight={700} fill="var(--success)">
              5× “Trust but verify”
            </text>
            {[
              '1. Methodologische training',
              '2. Open Science (data & code)',
              '3. Pre-registratie (plan vooraf)',
              '4. Replicatie-onderzoek',
              '5. Meta-analyses',
            ].map((item, i) => (
              <g key={item} transform={`translate(14, ${34 + i * 23})`}>
                <rect x={0} y={0} width={192} height={18} rx={5} fill="var(--success-soft)" />
                <text x={8} y={12.5} fontSize="8.9" fontWeight={600} fill="var(--success)">{item}</text>
              </g>
            ))}

            <rect x={14} y={154} width={192} height={30} rx={7} fill="var(--lecture-soft)" stroke="var(--lecture)" strokeOpacity={0.4} />
            <text x={110} y={166} textAnchor="middle" fontSize="8.4" fontWeight={700} fill="var(--lecture)">
              Bayes: Cromwell’s rule
            </text>
            <text x={110} y={178} textAnchor="middle" fontSize="8" fill="var(--text-primary)">
              Vermijd prior = 0 of prior = 1!
            </text>
          </g>
        </svg>
      );
    }

    // 23. JASP Practicals Cheat-Sheet (Weeks 2–11 overview)
    case 'jasp-practicals-cheatsheet': {
      const cards = [
        {
          x: 14, y: 34, w: 196, h: 92, color: 'var(--accent)', bg: 'var(--accent-soft)',
          week: 'Practicum 2–3 · SLR & r',
          menu: 'Regression → Linear / Correlation',
          ticks: ['• Dependent: y · Covariates: x', '• CI’s + Descriptives + Sample size', '• H₀: ρ = ρ₀ ≠ 0 → met de hand!'],
        },
        {
          x: 222, y: 34, w: 196, h: 92, color: 'var(--warm)', bg: 'var(--warm-soft)',
          week: 'Practicum 4 · Outliers & Filter',
          menu: 'Statistics → Residuals + Filter',
          ticks: ['• Casewise diagnostics', '• |Std. res.| > 3 (0.3%!) & Cook > 1', '• Filter: check eerst Nominaal icoon'],
        },
        {
          x: 430, y: 34, w: 196, h: 92, color: 'var(--lecture)', bg: 'var(--lecture-soft)',
          week: 'Practicum 5–7 · MLR & sr/pr',
          menu: 'Regression → Linear Regression',
          ticks: ['• Part (= sr) & Partial (= pr)', '• Q-Q plot std. residuals + VIF < 4', '• Zeg: “geen bewijs voor schending”'],
        },
        {
          x: 14, y: 138, w: 196, h: 92, color: 'var(--success)', bg: 'var(--success-soft)',
          week: 'Practicum 8–9 · One-Way ANOVA',
          menu: 'ANOVA → ANOVA',
          ticks: ['• Contrasts → Helmert + CI’s', '• Post Hoc → Bonferroni', '• Check: SE_c kwadrateert aᵢ²!'],
        },
        {
          x: 222, y: 138, w: 196, h: 92, color: 'var(--accent)', bg: 'var(--accent-soft)',
          week: 'Practicum 10 · Two-Way ANOVA',
          menu: 'ANOVA → Fixed Factors (2×)',
          ticks: ['• Descriptives Plots + error bars', '• Default SS Type III (unweighted)', '• SD-ratio > 2 → aparte BI’s'],
        },
        {
          x: 430, y: 138, w: 196, h: 92, color: 'var(--lecture)', bg: 'var(--lecture-soft)',
          week: 'Practicum 11 · Bayes & QRP’s',
          menu: 'Frequencies → Bayesian Binomial',
          ticks: ['• Test value θ = 0.5 · Prior & Post.', '• Negeer Bayes Factor in Stats 2', '• Alt. Hyp. = Cromwell-check!'],
        },
      ];
      return (
        <svg viewBox="0 0 640 246" className="w-full block">
          <text x={16} y={20} fontSize="11" fontWeight={700} fill="var(--success)">
            JASP Practicum-spiekbriefje — Alle menupaden van Week 2 t/m Week 11 in één oogopslag
          </text>
          {cards.map((c) => (
            <g key={c.week} transform={`translate(${c.x}, ${c.y})`}>
              <rect x={0} y={0} width={c.w} height={c.h} rx={10} fill="var(--bg-page)" stroke={c.color} strokeOpacity={0.45} strokeWidth={1.3} />
              <rect x={0} y={0} width={c.w} height={24} rx={10} fill={c.bg} />
              <text x={10} y={16} fontSize="9.1" fontWeight={700} fill={c.color}>{c.week}</text>
              <text x={10} y={39} fontSize="8.3" fontWeight={700} fill="var(--text-primary)" fontFamily="monospace">{c.menu}</text>
              {c.ticks.map((t, i) => (
                <text key={i} x={10} y={56 + i * 14} fontSize="8.2" fill="var(--text-secondary)">{t}</text>
              ))}
            </g>
          ))}
        </svg>
      );
    }

    // 24. Philosophy in Psychology — Course Arc (Sessions 1–5 + Assessment)
    case 'philpsy-course-arc': {
      const row1 = [
        { num: 'S1', title: 'Taal & Argument', authors: ['O’Donohue', 'Racine', 'Dutilh Novaes'], color: 'var(--accent)', bg: 'var(--accent-soft)' },
        { num: 'S2', title: 'Zijn & Worden', authors: ['Neufeld', 'O’Doherty', 'Van Geert & De Ruiter'], color: 'var(--calm)', bg: 'var(--calm-soft)' },
        { num: 'S3', title: 'Taal & Constructie', authors: ['Billig', 'Edley', 'Haslanger'], color: 'var(--lecture)', bg: 'var(--lecture-soft)' },
      ];
      const row2 = [
        { num: 'S4', title: 'Praktijk & Bewijs', authors: ['Goldenberg', 'Johnson', 'Willemsen', 'Truijens'], color: 'var(--warm)', bg: 'var(--warm-soft)' },
        { num: 'S5', title: 'Meten & Construct', authors: ['Uher', 'Eronen', 'Markus & Borsboom'], color: 'var(--success)', bg: 'var(--success-soft)' },
      ];
      const renderSessionCard = (s: (typeof row1)[number]) => (
        <div
          key={s.num}
          className="flex-1 min-w-0 rounded-xl border bg-[var(--bg-page)] overflow-hidden flex flex-col"
          style={{ borderColor: s.color }}
        >
          <div
            className="px-3.5 py-2 text-xs font-bold tracking-wide flex items-center justify-between"
            style={{ backgroundColor: s.bg, color: s.color }}
          >
            <span>{s.num}</span>
            <span className="text-[11px] font-semibold opacity-90">{s.title.split(' ')[0]}</span>
          </div>
          <div className="p-3.5 space-y-2.5 flex-1">
            <div className="text-sm font-bold text-[var(--text-primary)] leading-snug">{s.title}</div>
            <div className="flex flex-wrap gap-1.5">
              {s.authors.map((a) => (
                <span
                  key={a}
                  className="px-2 py-0.5 rounded-md bg-[var(--bg-subtle)] border border-[var(--border)] text-[12px] text-[var(--text-secondary)]"
                >
                  {a}
                </span>
              ))}
            </div>
          </div>
        </div>
      );
      return (
        <div className="space-y-4">
          <div className="text-[15px] font-bold text-[var(--text-primary)]">
            De Rode Draad — Van conceptuele fundering naar praktijk en meting (Sessie 1 t/m 5)
          </div>

          {/* Row 1: S1 -> S2 -> S3 */}
          <div className="grid grid-cols-1 md:grid-cols-[1fr_auto_1fr_auto_1fr] gap-2.5 items-stretch">
            {renderSessionCard(row1[0])}
            <div className="hidden md:flex items-center justify-center text-[var(--text-muted)]">
              <ArrowRight size={18} />
            </div>
            {renderSessionCard(row1[1])}
            <div className="hidden md:flex items-center justify-center text-[var(--text-muted)]">
              <ArrowRight size={18} />
            </div>
            {renderSessionCard(row1[2])}
          </div>

          <div className="flex justify-center text-[var(--text-muted)]">
            <ArrowDown size={18} />
          </div>

          {/* Row 2: S4 -> S5 */}
          <div className="grid grid-cols-1 md:grid-cols-[1fr_auto_1fr] gap-2.5 items-stretch md:max-w-[82%] md:mx-auto">
            {renderSessionCard(row2[0])}
            <div className="hidden md:flex items-center justify-center text-[var(--text-muted)]">
              <ArrowRight size={18} />
            </div>
            {renderSessionCard(row2[1])}
          </div>

          {/* Three core questions */}
          <div className="rounded-xl bg-[var(--calm-soft)] border border-[var(--calm-border)] px-4 py-3.5 space-y-2">
            <div className="text-xs font-bold uppercase tracking-wider text-[var(--calm)]">
              3 Kernvragen door het hele vak
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-[13px] text-[var(--text-primary)]">
              <div><strong>1. Ontologie</strong> — wat bestaat er?</div>
              <div><strong>2. Epistemologie</strong> — hoe weten we dat?</div>
              <div><strong>3. Ethiek &amp; Praktijk</strong> — wat doen we?</div>
            </div>
          </div>

          {/* Exam weight bar */}
          <div className="space-y-1.5">
            <div className="text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
              Echte tentamenweging
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-[3fr_1fr_1fr] gap-2">
              <div className="rounded-xl bg-[var(--accent-soft)] border border-[var(--accent)]/40 px-3.5 py-2.5 text-[13px] font-bold text-[var(--accent)] text-center">
                MC-Tentamen: 60% (~50 vragen · 3 opties)
              </div>
              <div className="rounded-xl bg-[var(--lecture-soft)] border border-[var(--lecture)]/40 px-3.5 py-2.5 text-[13px] font-bold text-[var(--lecture)] text-center">
                Perusall: 20%
              </div>
              <div className="rounded-xl bg-[var(--warm-soft)] border border-[var(--warm)]/40 px-3.5 py-2.5 text-[13px] font-bold text-[var(--warm)] text-center">
                Open Vraag: 20%
              </div>
            </div>
          </div>
        </div>
      );
    }

    // 25. Philosophy in Psychology — Session 1: Conceptual Check & Argumentation Pipeline
    case 'philpsy-conceptual-argument': {
      const types = [
        {
          title: 'Deduction',
          badges: ['Gegarandeerd', 'Niet-ampliatief', 'Monotoon'],
          sub: 'Geldige vorm (valid) vs. echt ware premissen (sound).',
          color: 'var(--accent)',
          bg: 'var(--accent-soft)',
        },
        {
          title: 'Induction',
          badges: ['Waarschijnlijk', 'Ampliatief', 'Defeasible'],
          sub: 'Van waargenomen patroon naar algemene regel (Uniformity Principle).',
          color: 'var(--calm)',
          bg: 'var(--calm-soft)',
        },
        {
          title: 'Abduction (IBE)',
          badges: ['Best verklarend', 'Ampliatief', 'Defeasible'],
          sub: 'Kiest een verklarend mechanisme; lijkt op affirming the consequent.',
          color: 'var(--lecture)',
          bg: 'var(--lecture-soft)',
        },
        {
          title: 'Analogy',
          badges: ['Bron → doel', 'Overdracht'],
          sub: 'Leunt op relevante overeenkomst; gevaar: faulty analogy.',
          color: 'var(--warm)',
          bg: 'var(--warm-soft)',
        },
      ];
      return (
        <div className="space-y-3.5">
          <div className="text-[15px] font-bold text-[var(--text-primary)]">
            Sessie 1 Pipeline — Eerst begrippen checken (Racine), dan redeneren (Dutilh Novaes &amp; Quine)
          </div>

          {/* Stap 1: Racine */}
          <div className="rounded-2xl border border-[var(--accent)]/50 bg-[var(--bg-page)] overflow-hidden">
            <div className="px-4 py-2.5 bg-[var(--accent-soft)] text-sm font-bold text-[var(--accent)]">
              Stap 1 · Pre-empirische Check (Racine &amp; Wittgenstein)
            </div>
            <div className="p-4 grid grid-cols-1 sm:grid-cols-2 gap-4 items-start">
              <div className="space-y-2 text-[13.5px] leading-relaxed text-[var(--text-primary)]">
                <div className="font-bold">Alledaagse taal (Meaning as Use)</div>
                <ul className="space-y-1.5 text-[var(--text-secondary)]">
                  <li>• <strong>Language-games</strong> &amp; <strong>family resemblance</strong></li>
                  <li>• <strong>Logische ≠ temporele prioriteit</strong>: eerst weten wat als X telt</li>
                  <li>• <strong>Autonomy of grammar</strong>: objecten benoemen zichzelf niet</li>
                </ul>
              </div>
              <div className="rounded-xl bg-[var(--calm-soft)] border border-[var(--calm-border)] p-3.5 space-y-1.5">
                <div className="text-xs font-bold uppercase tracking-wider text-[var(--calm)]">
                  3-stappenplan (Racine)
                </div>
                <ol className="space-y-1 text-[13px] text-[var(--text-primary)] list-decimal pl-4">
                  <li>Vergelijk gewoon woordgebruik</li>
                  <li>Check verwarring of drogreden</li>
                  <li>Herformuleer de claim eerlijk</li>
                </ol>
              </div>
            </div>
          </div>

          <div className="flex justify-center text-[var(--accent)]">
            <ArrowDown size={22} />
          </div>

          {/* Stap 2: Vier Redeneervormen */}
          <div className="rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-page)] overflow-hidden">
            <div className="px-4 py-2.5 bg-[var(--bg-subtle)] text-sm font-bold text-[var(--text-primary)]">
              Stap 2 · Vier Redeneervormen (Dutilh Novaes, 2021)
            </div>
            <div className="p-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
              {types.map((t) => (
                <div
                  key={t.title}
                  className="rounded-xl p-3.5 border space-y-2"
                  style={{ backgroundColor: t.bg, borderColor: t.color }}
                >
                  <div className="text-[14px] font-bold" style={{ color: t.color }}>
                    {t.title}
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {t.badges.map((b) => (
                      <span
                        key={b}
                        className="px-2 py-0.5 rounded-full text-[11px] font-semibold bg-[var(--bg-card)]/85 border border-[var(--border)] text-[var(--text-primary)]"
                      >
                        {b}
                      </span>
                    ))}
                  </div>
                  <div className="text-[12.5px] leading-snug text-[var(--text-secondary)]">
                    {t.sub}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="flex justify-center text-[var(--lecture)]">
            <ArrowDown size={22} />
          </div>

          {/* Stap 3: Sociale Filter & Valkuilen */}
          <div className="rounded-2xl border border-[var(--lecture)]/50 bg-[var(--bg-page)] overflow-hidden">
            <div className="px-4 py-2.5 bg-[var(--lecture-soft)] text-sm font-bold text-[var(--lecture)]">
              Stap 3 · Sociale &amp; Valkuil-filter
            </div>
            <div className="p-4 grid grid-cols-1 sm:grid-cols-2 gap-4 items-start">
              <div className="space-y-1.5 text-[13.5px] leading-relaxed">
                <div className="font-bold text-[var(--text-primary)]">Mercier &amp; Sperber (2017)</div>
                <p className="text-[var(--text-secondary)]">
                  <strong>Myside bias</strong> is in een groepsdebat geen <em>bug</em> maar een <strong>feature</strong>: dankzij de <em>division of cognitive labor</em> verdedigt ieder het eigen idee sterk en prikt scherp door andermans fouten heen.
                </p>
              </div>
              <div className="rounded-xl bg-[var(--warm-soft)] border border-[var(--warm)]/35 p-3.5 space-y-1.5">
                <div className="text-xs font-bold uppercase tracking-wider text-[var(--warm)]">
                  Pas op voor deze valkuilen
                </div>
                <ul className="space-y-1 text-[13px] text-[var(--text-primary)]">
                  <li>• <strong>Mereological fallacy</strong> (brein = hele mens)</li>
                  <li>• <strong>Equivocation</strong> (woord verschuift)</li>
                  <li>• <strong>Psychologism</strong> / <strong>Logicism</strong></li>
                </ul>
              </div>
            </div>
          </div>

          {/* Fundament: Quine's Web of Belief */}
          <div className="rounded-xl border-2 border-dashed border-[var(--border-strong)] bg-[var(--bg-page)] px-4 py-3.5 text-center space-y-1">
            <div className="text-sm font-bold text-[var(--accent)]">
              Fundament · Quine’s Web of Belief (einde van de strikte Received View!)
            </div>
            <div className="text-[13px] text-[var(--text-secondary)]">
              Feiten, theorieën, waarden en taalbegrippen hangen samen als één web — observatie is altijd <strong>theory-laden</strong> (Kuhn).
            </div>
          </div>
        </div>
      );
    }

    // 26. Philosophy in Psychology — Session 2: Three Ontological Lenses
    case 'philpsy-substance-vs-process': {
      return (
        <div className="space-y-3.5">
          <div className="text-[15px] font-bold text-[var(--text-primary)]">
            Drie Ontologische Lenzen — Dezelfde persoon (bijv. angst of persoonlijkheid) door 3 brillen
          </div>

          {/* Lens A: Substance / Essentialism */}
          <div className="rounded-2xl border border-[var(--warm)]/50 bg-[var(--bg-page)] overflow-hidden">
            <div className="px-4 py-2.5 bg-[var(--warm-soft)] text-sm font-bold text-[var(--warm)]">
              Lens A · Substance / Essentialism (Neufeld 2022 · Parmenides)
            </div>
            <div className="p-4 grid grid-cols-1 sm:grid-cols-[210px_1fr] gap-4 items-center">
              <svg viewBox="0 0 210 112" className="w-full max-w-[220px] mx-auto block">
                <rect x={25} y={6} width={160} height={40} rx={20} fill="var(--warm-soft)" stroke="var(--warm)" strokeWidth={1.6} />
                <text x={105} y={24} textAnchor="middle" fontSize="11.5" fontWeight={700} fill="var(--warm)">Verborgen Essentie</text>
                <text x={105} y={38} textAnchor="middle" fontSize="9.5" fill="var(--text-secondary)">(genen / brein óf trait)</text>
                <line x1={70} y1={46} x2={36} y2={76} stroke="var(--warm)" strokeWidth={1.8} />
                <line x1={105} y1={46} x2={105} y2={76} stroke="var(--warm)" strokeWidth={1.8} />
                <line x1={140} y1={46} x2={174} y2={76} stroke="var(--warm)" strokeWidth={1.8} />
                {[{ x: 6, label: 'Gedrag' }, { x: 75, label: 'Gevoel' }, { x: 144, label: 'Gedachte' }].map((b) => (
                  <g key={b.label}>
                    <rect x={b.x} y={76} width={60} height={28} rx={7} fill="var(--bg-subtle)" stroke="var(--border-strong)" />
                    <text x={b.x + 30} y={94} textAnchor="middle" fontSize="10.5" fontWeight={600} fill="var(--text-primary)">{b.label}</text>
                  </g>
                ))}
              </svg>
              <ul className="space-y-1.5 text-[13.5px] leading-relaxed text-[var(--text-primary)]">
                <li>• <strong>Component-dominant</strong> causaliteit (strategie: <em>decomposition</em>).</li>
                <li>• Zowel <strong>bio-determinisme</strong> (<em>specific essences</em>) als <strong>sociaal determinisme</strong> (<em>nonspecific essences</em>) delen deze vaste kern.</li>
                <li className="text-[var(--warm)] font-semibold">⚠ Risico: circulaire causaliteit (&ldquo;de trait verklaart het gedrag dat de trait definieert&rdquo;).</li>
              </ul>
            </div>
          </div>

          {/* Lens B: Process-Relational / CDS */}
          <div className="rounded-2xl border border-[var(--calm)]/65 bg-[var(--bg-page)] overflow-hidden">
            <div className="px-4 py-2.5 bg-[var(--calm-soft)] text-sm font-bold text-[var(--calm)]">
              Lens B · Process-Relational / CDS (Van Geert &amp; De Ruiter · Heraclitus)
            </div>
            <div className="p-4 grid grid-cols-1 sm:grid-cols-[210px_1fr] gap-4 items-center">
              <div className="rounded-xl p-2.5 bg-[var(--calm-soft)] border border-dashed border-[var(--calm)] space-y-1.5">
                <div className="text-[11px] font-bold text-[var(--calm)] px-1">Macro (maanden / jaren)</div>
                <div className="rounded-lg p-2 bg-[var(--bg-card)] border border-[var(--accent)]/60 space-y-1.5">
                  <div className="text-[11px] font-bold text-[var(--accent)]">Meso (dagen / weken)</div>
                  <div className="rounded-md px-2 py-2 bg-[var(--accent-soft)] text-center">
                    <div className="text-[12px] font-bold text-[var(--accent)]">Micro: t → t+1 → t+2</div>
                    <div className="text-[10.5px] text-[var(--text-secondary)]">iteratief &amp; verweven</div>
                  </div>
                </div>
              </div>
              <ul className="space-y-1.5 text-[13.5px] leading-relaxed text-[var(--text-primary)]">
                <li>• <strong>Interaction-dominant</strong> causaliteit (netwerk &amp; <em>understanding dynamics</em>).</li>
                <li>• <strong>Verandering is primair</strong>; stabiliteit <em>emergeert</em> pas op grotere tijdschalen (achtbaan-metafoor).</li>
                <li>• Keuze van de auteurs: <strong>integratie &amp; complementariteit</strong> (<em>critical realism</em>).</li>
              </ul>
            </div>
          </div>

          {/* Lens C: Implicit Ontology / Social Practice */}
          <div className="rounded-2xl border border-[var(--lecture)]/55 bg-[var(--bg-page)] overflow-hidden">
            <div className="px-4 py-2.5 bg-[var(--lecture-soft)] text-sm font-bold text-[var(--lecture)]">
              Lens C · Impliciete Ontologie (O’Doherty et al. 2024 · Hacking)
            </div>
            <div className="p-4 grid grid-cols-1 sm:grid-cols-[210px_1fr] gap-4 items-center">
              <div className="space-y-2">
                <div className="rounded-lg px-3 py-2 bg-[var(--lecture-soft)] border border-[var(--lecture)]/50 text-center text-[12px] font-bold text-[var(--lecture)]">
                  Taal, labels &amp; praktijken
                </div>
                <div className="flex items-center justify-center gap-2 text-[11.5px] font-semibold text-[var(--lecture)]">
                  <span>⇅</span>
                  <span>looping effect / script</span>
                </div>
                <div className="rounded-lg px-3 py-2 bg-[var(--bg-subtle)] border border-[var(--border-strong)] text-center text-[12px] font-bold text-[var(--text-primary)]">
                  Hoe mensen zichzelf zien
                </div>
              </div>
              <ul className="space-y-1.5 text-[13.5px] leading-relaxed text-[var(--text-primary)]">
                <li>• <strong>A-ontologisme is onmogelijk</strong> — elke variabele en vragenlijst kiest een wereldbeeld.</li>
                <li>• <strong>4 gevolgen:</strong> (1) waarden, (2) meetlat (<em>metrics</em>), (3) vakgebied en (4) institutioneel gezag.</li>
              </ul>
            </div>
          </div>
        </div>
      );
    }

    // 27. Philosophy in Psychology — Session 3: Social Construction, Discourse & Reality
    case 'philpsy-social-construction': {
      return (
        <div className="space-y-3.5">
          <div className="text-[15px] font-bold text-[var(--text-primary)]">
            Sessie 3 — Sociale Constructie zonder in idealisme te vervallen (Edley, Haslanger &amp; Billig)
          </div>

          {/* Edley (2001) */}
          <div className="rounded-2xl border border-[var(--accent)]/50 bg-[var(--bg-page)] overflow-hidden">
            <div className="px-4 py-2.5 bg-[var(--accent-soft)] text-sm font-bold text-[var(--accent)]">
              Edley (2001) · Epistemisch vs. Ontologisch
            </div>
            <div className="p-4 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div className="rounded-xl bg-[var(--calm-soft)] border border-[var(--calm-border)] p-3.5 space-y-1.5">
                <div className="text-sm font-bold text-[var(--calm)]">Epistemisch (kennis &amp; taal)</div>
                <p className="text-[13px] leading-relaxed text-[var(--text-primary)]">
                  Onze <em>beschrijving</em> van de berg is sociaal geconstrueerd — maar de berg zelf blijft echt liggen als iedereen naar huis gaat.
                </p>
              </div>
              <div className="rounded-xl bg-[var(--warm-soft)] border border-[var(--warm)]/35 p-3.5 space-y-1.5">
                <div className="text-sm font-bold text-[var(--warm)]">Ontologisch (bestaan zelf)</div>
                <p className="text-[13px] leading-relaxed text-[var(--text-primary)]">
                  <em>Autodiefstal</em> of geld bestaan echt pas door sociale regels. Zeggen dat bergen pas ontstaan door taal is een mislezing van SC!
                </p>
              </div>
            </div>
          </div>

          {/* Haslanger (2012) */}
          <div className="rounded-2xl border border-[var(--lecture)]/50 bg-[var(--bg-page)] overflow-hidden">
            <div className="px-4 py-2.5 bg-[var(--lecture-soft)] text-sm font-bold text-[var(--lecture)]">
              Haslanger (2012) · Manifest vs. Operative Concept
            </div>
            <div className="p-4 space-y-3">
              <div className="grid grid-cols-1 sm:grid-cols-[1fr_auto_1fr] gap-2.5 items-center">
                <div className="rounded-xl bg-[var(--bg-subtle)] border border-[var(--border-strong)] p-3.5 space-y-1 text-center">
                  <div className="text-sm font-bold text-[var(--text-primary)]">Manifest Concept</div>
                  <div className="text-[13px] text-[var(--text-secondary)]">
                    Wat mensen <strong>denken</strong> dat ze gebruiken (bijv. &ldquo;natuurlijk cool&rdquo;)
                  </div>
                </div>
                <div className="flex justify-center text-[var(--lecture)]">
                  <ArrowRight size={20} className="hidden sm:block" />
                  <ArrowDown size={20} className="sm:hidden" />
                </div>
                <div className="rounded-xl bg-[var(--lecture-soft)] border border-[var(--lecture)]/45 p-3.5 space-y-1 text-center">
                  <div className="text-sm font-bold text-[var(--lecture)]">Operative Concept</div>
                  <div className="text-[13px] text-[var(--text-primary)]">
                    Wat <strong>echt stuurt</strong> wie het label krijgt (groepsnorm / macht)
                  </div>
                </div>
              </div>
              <div className="rounded-xl bg-[var(--warm-soft)] border border-[var(--warm)]/40 px-4 py-3 text-[13px] text-[var(--text-primary)]">
                <strong className="text-[var(--warm)]">MacKinnon’s Brughoofd:</strong> Sociaal geconstrueerd betekent <strong>niet</strong> &ldquo;verzonnen&rdquo;! Je botst er met 100 km/u keihard tegenaan (<em>criteria ≠ content</em>).
              </div>
            </div>
          </div>

          {/* Billig (2009) */}
          <div className="rounded-2xl border border-[var(--calm-border)] bg-[var(--calm-soft)] p-4 space-y-2">
            <div className="text-sm font-bold text-[var(--calm)]">
              Billig (2009) — &ldquo;Anti-Cognitivism, NOT Anti-Cognition&rdquo;
            </div>
            <ul className="space-y-1.5 text-[13.5px] leading-relaxed text-[var(--text-primary)]">
              <li>• Geen onzichtbare &ldquo;interne machine&rdquo; voorop, maar sociale dialoog &amp; retorica.</li>
              <li>• <strong>Presuppositie</strong> (vanzelfsprekende aanname) → <strong>Naturalisatie</strong> → <strong>Subjectificatie</strong>.</li>
              <li className="text-[var(--text-secondary)]"><em>&ldquo;We think because we can talk&rdquo;</em> — een attitude is een stellingname in gesprek.</li>
            </ul>
          </div>
        </div>
      );
    }

    // 28. Philosophy in Psychology — Session 4: Practice, Evidence & Biopower
    case 'philpsy-evidence-biopower': {
      return (
        <div className="space-y-3.5">
          <div className="text-[15px] font-bold text-[var(--text-primary)]">
            Sessie 4 — Van statistische &ldquo;Evidence&rdquo; naar echte klinische wijsheid
          </div>

          {/* Willemsen (2022) + Ergodicity */}
          <div className="rounded-2xl border border-[var(--accent)]/50 bg-[var(--bg-page)] overflow-hidden">
            <div className="px-4 py-2.5 bg-[var(--accent-soft)] text-sm font-bold text-[var(--accent)]">
              Willemsen (2022) + Slides · Groepsdata vs. Unieke Cliënt
            </div>
            <div className="p-4 space-y-3">
              <div className="grid grid-cols-1 sm:grid-cols-[1fr_auto_1fr] gap-2.5 items-center">
                <div className="rounded-xl bg-[var(--bg-subtle)] border border-[var(--border-strong)] p-3.5 text-center space-y-1">
                  <div className="text-sm font-bold text-[var(--text-primary)]">Statistical Thinking</div>
                  <div className="text-[13px] text-[var(--text-secondary)]"><em>Epistemè</em> (algemene kennis)</div>
                  <div className="text-[12px] text-[var(--text-muted)]">Gemiddelde over een groep</div>
                </div>
                <div className="text-center px-1">
                  <div className="text-2xl font-bold text-[var(--warm)] leading-none">≠</div>
                  <div className="text-[11.5px] font-bold text-[var(--warm)] mt-0.5">Ergodicity?</div>
                </div>
                <div className="rounded-xl bg-[var(--calm-soft)] border border-[var(--calm-border)] p-3.5 text-center space-y-1">
                  <div className="text-sm font-bold text-[var(--calm)]">Thinking in Cases</div>
                  <div className="text-[13px] text-[var(--text-primary)]"><em>Phronesis</em> (praktische wijsheid)</div>
                  <div className="text-[12px] text-[var(--text-muted)]">Uniek verhaal &amp; ethische keuze</div>
                </div>
              </div>
              <div className="text-center text-[13px] text-[var(--text-secondary)]">
                <strong>Aristoteles:</strong> <em>Epistemè</em> (weten) · <em>Technè</em> (ambacht) · <em>Phronesis</em> (praktische wijsheid)
              </div>
            </div>
          </div>

          {/* Truijens et al. (2021) */}
          <div className="rounded-2xl border border-[var(--warm)]/50 bg-[var(--bg-page)] overflow-hidden">
            <div className="px-4 py-2.5 bg-[var(--warm-soft)] text-sm font-bold text-[var(--warm)]">
              Truijens et al. (2021) · &ldquo;Numbers are words too&rdquo;
            </div>
            <div className="p-4 space-y-3">
              <div className="grid grid-cols-1 sm:grid-cols-[1fr_auto_1fr] gap-2.5 items-center">
                <div className="rounded-xl bg-[var(--bg-subtle)] border border-[var(--border-strong)] p-3.5 text-center space-y-1">
                  <div className="text-sm font-bold text-[var(--text-primary)]">Validated Measure</div>
                  <div className="text-[12.5px] text-[var(--text-muted)]">Goede psychometrie (α)</div>
                </div>
                <div className="text-center text-2xl font-bold text-[var(--warm)] leading-none">≠</div>
                <div className="rounded-xl bg-[var(--warm-soft)] border border-[var(--warm)]/40 p-3.5 text-center space-y-1">
                  <div className="text-sm font-bold text-[var(--warm)]">Valid Data</div>
                  <div className="text-[12.5px] text-[var(--text-primary)]">Hermeneutiek &amp; reactiviteit</div>
                </div>
              </div>
              <div className="text-[13px] text-center text-[var(--text-secondary)]">
                <strong>Amy, June &amp; John:</strong> dezelfde vragenlijstscores betekenen heel andere dingen — invullen verandert de ervaring zelf (<em>measurement reactivity</em>).
              </div>
            </div>
          </div>

          {/* Goldenberg & Johnson */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div className="rounded-2xl bg-[var(--lecture-soft)] border border-[var(--lecture)]/40 p-4 space-y-2">
              <div className="text-sm font-bold text-[var(--lecture)]">Goldenberg (2006) — Evidence ≠ Neutral Facts</div>
              <ul className="space-y-1 text-[13px] text-[var(--text-primary)]">
                <li>• <em>Theory-ladenness</em> &amp; Duhem–Quine</li>
                <li>• Feministische kritiek (85%/95% mannen)</li>
                <li>• Fenomenologie (<em>cure vs. care</em>)</li>
              </ul>
            </div>
            <div className="rounded-2xl bg-[var(--calm-soft)] border border-[var(--calm-border)] p-4 space-y-2">
              <div className="text-sm font-bold text-[var(--calm)]">Johnson (2008) — Brain Imaging &amp; Biopower</div>
              <ul className="space-y-1 text-[13px] text-[var(--text-primary)]">
                <li>• SPECT-scans &amp; <em>equivocal vocabulary</em></li>
                <li>• Neoliberalisme: <em>&ldquo;duty to be well&rdquo;</em></li>
                <li>• <em>Objective self-fashioning</em></li>
              </ul>
            </div>
          </div>
        </div>
      );
    }

    // 29. Philosophy in Psychology — Session 5: Three Arenas of Psychological Measurement
    case 'philpsy-measurement-constructs': {
      return (
        <div className="space-y-3.5">
          <div className="text-[15px] font-bold text-[var(--text-primary)]">
            Sessie 5 — De Drie Arena’s van Psychologische Meting (Uher, Trendler/M&amp;B &amp; Eronen)
          </div>

          {/* Arena 1: Uher */}
          <div className="rounded-2xl border border-[var(--accent)]/50 bg-[var(--bg-page)] overflow-hidden">
            <div className="px-4 py-2.5 bg-[var(--accent-soft)] text-sm font-bold text-[var(--accent)]">
              Arena 1 · Uher (2023): Wat zijn constructen?
            </div>
            <div className="p-4 grid grid-cols-1 sm:grid-cols-[200px_1fr] gap-4 items-center">
              <svg viewBox="0 0 200 120" className="w-full max-w-[210px] mx-auto block">
                <polygon points="100,26 32,96 168,96" fill="none" stroke="var(--accent)" strokeWidth={2} />
                <circle cx={100} cy={26} r={6} fill="var(--accent)" />
                <circle cx={32} cy={96} r={6} fill="var(--calm)" />
                <circle cx={168} cy={96} r={6} fill="var(--warm)" />
                <text x={100} y={14} textAnchor="middle" fontSize="11.5" fontWeight={700} fill="var(--accent)">Woord / Term</text>
                <text x={36} y={114} textAnchor="middle" fontSize="11" fontWeight={700} fill="var(--calm)">Construct</text>
                <text x={164} y={114} textAnchor="middle" fontSize="11" fontWeight={700} fill="var(--warm)">Referent</text>
              </svg>
              <div className="space-y-1.5 text-[13.5px] leading-relaxed text-[var(--text-primary)]">
                <div>
                  <strong className="text-[var(--warm)]">Kardinaalfout (reïficatie / entificatie):</strong> het abstracte <em>construct</em> (idee) verwarren met de echte <em>referent</em> (gedrag, gevoel, fysiologie).
                </div>
                <div className="text-[13px] text-[var(--text-secondary)]">
                  Een vragenlijst standaardiseert <strong>data format</strong>, niet <strong>data generation</strong>!
                </div>
              </div>
            </div>
          </div>

          {/* Arena 2: Trendler vs M&B */}
          <div className="rounded-2xl border border-[var(--warm)]/50 bg-[var(--bg-page)] overflow-hidden">
            <div className="px-4 py-2.5 bg-[var(--warm-soft)] text-sm font-bold text-[var(--warm)]">
              Arena 2 · Trendler (2009) vs. Markus &amp; Borsboom (2011)
            </div>
            <div className="p-4 space-y-3">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="rounded-xl bg-[var(--warm-soft)] border border-[var(--warm)]/35 p-3.5 space-y-1">
                  <div className="text-sm font-bold text-[var(--warm)]">Trendler: Onmogelijk!</div>
                  <div className="text-[13px] text-[var(--text-primary)]">
                    Geen onafhankelijke manipulatie → geen empirisch bewijs voor <em>Half Hölder’s Axiom</em> (HHA).
                  </div>
                </div>
                <div className="rounded-xl bg-[var(--calm-soft)] border border-[var(--calm-border)] p-3.5 space-y-1">
                  <div className="text-sm font-bold text-[var(--calm)]">M&amp;B: Misschien mogelijk</div>
                  <div className="text-[13px] text-[var(--text-primary)]">
                    Meetbaar ≠ bekend meetbaar (<em>ontologie ≠ epistemologie</em>) · alternatief: <strong>triangulatie</strong>.
                  </div>
                </div>
              </div>
              <div className="rounded-xl bg-[var(--lecture-soft)] border border-[var(--lecture)]/40 px-4 py-2.5 text-[13px] text-[var(--text-primary)]">
                <strong className="text-[var(--lecture)]">🎓 Docentkritiek (Sessie 5):</strong> Echte triangulatie eist onafhankelijkheid in <strong>mechanism, theory en methodology</strong> — en dat faalt in de psychologie vaak (vragenlijst ↔ vragenlijst)!
              </div>
            </div>
          </div>

          {/* Arena 3: Eronen */}
          <div className="rounded-2xl border border-[var(--success)]/50 bg-[var(--bg-page)] overflow-hidden">
            <div className="px-4 py-2.5 bg-[var(--success-soft)] text-sm font-bold text-[var(--success)]">
              Arena 3 · Eronen (2025): Causaliteit &amp; Fractionation
            </div>
            <div className="p-4 grid grid-cols-1 sm:grid-cols-[220px_1fr] gap-4 items-center">
              <svg viewBox="0 0 220 100" className="w-full max-w-[230px] mx-auto block">
                <rect x={36} y={6} width={148} height={30} rx={8} fill="var(--success-soft)" stroke="var(--success)" strokeWidth={1.4} />
                <text x={110} y={25} textAnchor="middle" fontSize="11" fontWeight={700} fill="var(--success)">“Impaired conc.”</text>
                <line x1={74} y1={36} x2={34} y2={66} stroke="var(--success)" strokeWidth={1.8} />
                <line x1={110} y1={36} x2={110} y2={66} stroke="var(--success)" strokeWidth={1.8} />
                <line x1={146} y1={36} x2={186} y2={66} stroke="var(--success)" strokeWidth={1.8} />
                {[{ x: 4, label: 'Blank' }, { x: 74, label: 'Intrusies' }, { x: 146, label: 'Afdwalen' }].map((b) => (
                  <g key={b.label}>
                    <rect x={b.x} y={66} width={68} height={26} rx={6} fill="var(--bg-subtle)" stroke="var(--border-strong)" />
                    <text x={b.x + 34} y={83} textAnchor="middle" fontSize="10.5" fontWeight={600} fill="var(--text-primary)">{b.label}</text>
                  </g>
                ))}
              </svg>
              <ul className="space-y-1.5 text-[13.5px] leading-relaxed text-[var(--text-primary)]">
                <li>• <strong>Fractionation ≠ multiple realizability</strong>: één label verhult verschillende causale fenomenen!</li>
                <li>• Oplossing: <strong>soft / use-specific measurement</strong> &amp; <strong>argument-based validity</strong> (Kane).</li>
              </ul>
            </div>
          </div>

          {/* Mirror banner */}
          <div className="rounded-xl bg-[var(--calm-soft)] border border-[var(--calm-border)] px-4 py-3.5 text-center space-y-1">
            <div className="text-sm font-bold text-[var(--calm)]">
              Onthoud de &ldquo;spiegelbeeld-valkuil&rdquo; voor het tentamen!
            </div>
            <div className="text-[13px] text-[var(--text-primary)]">
              <strong>M&amp;B</strong> remmen Trendler af (<em>ontologie ≠ epistemologie</em>) · <strong>Uher</strong> remt psychometrie af (<em>construct ≠ echt ding</em>) · <strong>Truijens</strong> checkt reactiviteit!
            </div>
          </div>
        </div>
      );
    }

    // 30. Personality Psychology — 6 Domains + 3 Levels + Exact Exam Rules
    case 'perspsy-six-domains': {
      const domains = [
        { id: 'I', title: 'Dispositioneel', ch: 'H2–H5 · C2–C3', desc: 'Stabiele trekken, Big Five/HEXACO, meting & stabiliteit', color: 'var(--accent)', bg: 'var(--accent-soft)' },
        { id: 'II', title: 'Biologisch', ch: 'H6–H8 · C1', desc: 'Erfelijkheid (h²), fysiologie (ARAS, BIS/BAS, MAO) & evolutie', color: 'var(--calm)', bg: 'var(--calm-soft)' },
        { id: 'III', title: 'Intrapsychisch', ch: 'H9–H10', desc: 'Freud, afweer, Erikson, motieven (nAch/nPow/nInt) & humanisme', color: 'var(--lecture)', bg: 'var(--lecture-soft)' },
        { id: 'IV', title: 'Cognitief / Ervaringsgericht', ch: 'H11–H14 · C5–C6', desc: 'Schema’s, intelligentie (g, Gf/Gc), emoties & het Zelf', color: 'var(--warm)', bg: 'var(--warm-soft)' },
        { id: 'V', title: 'Sociaal & Cultureel', ch: 'H15–H17 · C4', desc: 'Relaties (VSA, ZD), gender & cultuur (WEIRD, evoked/transmitted)', color: 'var(--success)', bg: 'var(--success-soft)' },
        { id: 'VI', title: 'Aanpassing (Adjustment)', ch: 'H18–H20 · C7', desc: 'Stress, coping, gezondheid & persoonlijkheidsstoornissen', color: 'var(--danger)', bg: 'var(--danger-soft)' },
      ];
      return (
        <div className="space-y-4">
          <div className="text-[15px] font-bold text-[var(--text-primary)]">
            Persoonlijkheid in één oogopslag — De 6 Domeinen van Larsen &amp; Buss (2025, 20 hoofdstukken)
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {domains.map((d) => (
              <div
                key={d.id}
                className="rounded-xl border bg-[var(--bg-page)] overflow-hidden flex flex-col"
                style={{ borderColor: d.color }}
              >
                <div
                  className="px-3.5 py-2 text-xs font-bold flex items-center justify-between"
                  style={{ backgroundColor: d.bg, color: d.color }}
                >
                  <span>Domein {d.id}</span>
                  <span className="font-semibold opacity-90">{d.ch}</span>
                </div>
                <div className="p-3.5 space-y-1.5 flex-1">
                  <div className="text-sm font-bold text-[var(--text-primary)]">{d.title}</div>
                  <div className="text-[13px] text-[var(--text-secondary)] leading-snug">{d.desc}</div>
                </div>
              </div>
            ))}
          </div>

          <div className="rounded-xl bg-[var(--calm-soft)] border border-[var(--calm-border)] px-4 py-3.5 space-y-2">
            <div className="text-xs font-bold uppercase tracking-wider text-[var(--calm)]">
              Kluckhohn &amp; Murray (1948) — 3 niveaus van persoonlijkheidsanalyse
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-[13px] text-[var(--text-primary)]">
              <div><strong>1. Menselijke natuur</strong> — zoals <em>alle</em> andere mensen (evolutie)</div>
              <div><strong>2. Individuele / groepsverschillen</strong> — zoals <em>sommige</em> anderen (trekken)</div>
              <div><strong>3. Uniek individu</strong> — zoals <em>geen enkele</em> ander (idiografisch)</div>
            </div>
          </div>

          <div className="space-y-1.5">
            <div className="text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
              Echte tentamenregels (PSBA1-12 — Dick Barelds)
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-[2fr_1fr_1fr] gap-2">
              <div className="rounded-xl bg-[var(--accent-soft)] border border-[var(--accent)]/40 px-3.5 py-2.5 text-[13px] font-bold text-[var(--accent)] text-center">
                ~40 MC (3-opties) + ~10 Open (SA) · 75% Boek / 25% College
              </div>
              <div className="rounded-xl bg-[var(--success-soft)] border border-[var(--success)]/40 px-3.5 py-2.5 text-[13px] font-bold text-[var(--success)] text-center">
                Cesuur: 34 / 50 (gokkans 13,3)
              </div>
              <div className="rounded-xl bg-[var(--lecture-soft)] border border-[var(--lecture)]/40 px-3.5 py-2.5 text-[13px] font-bold text-[var(--lecture)] text-center">
                18 jan &amp; 5 apr (AJ-hal)
              </div>
            </div>
          </div>
        </div>
      );
    }

    // 31. Personality Psychology — Traits, Taxonomies & Assessment (COTAN/NIP)
    case 'perspsy-traits-assessment': {
      return (
        <div className="space-y-4">
          <div className="text-[15px] font-bold text-[var(--text-primary)]">
            Trekken &amp; Meten — Van Lexicale Taxonomieën naar Betrouwbare Psychodiagnostiek
          </div>

          {/* Taxonomies */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            <div className="rounded-xl border border-[var(--accent)] bg-[var(--bg-page)] p-3.5 space-y-1.5">
              <div className="text-xs font-bold uppercase tracking-wider text-[var(--accent)]">Big Five vs. FFM</div>
              <div className="text-[13px] text-[var(--text-primary)] leading-snug">
                <strong>Big Five</strong> = <em>lexicaal model</em> (O = Intellect/Autonomie).<br />
                <strong>FFM</strong> = <em>vragenlijst</em> (NEO-PI-R: Openness). Fiske (1949) was de eerste!
              </div>
            </div>
            <div className="rounded-xl border border-[var(--calm)] bg-[var(--bg-page)] p-3.5 space-y-1.5">
              <div className="text-xs font-bold uppercase tracking-wider text-[var(--calm)]">HEXACO &amp; Big Eight</div>
              <div className="text-[13px] text-[var(--text-primary)] leading-snug">
                <strong>HEXACO</strong> voegt <em>Honesty-Humility</em> toe (boosheid: N→lage A).<br />
                <strong>De Raad &amp; Barelds (2008)</strong>: + <em>Virtue, Competence, Hedonism</em>.
              </div>
            </div>
            <div className="rounded-xl border border-[var(--lecture)] bg-[var(--bg-page)] p-3.5 space-y-1.5">
              <div className="text-xs font-bold uppercase tracking-wider text-[var(--lecture)]">Cross-cultureel (2010)</div>
              <div className="text-[13px] text-[var(--text-primary)] leading-snug">
                14 talen vergeleken → alleen <strong>ACE</strong> echt universeel (<em>Agreeableness, Conscientiousness, Extraversion</em>). <strong>Etic ≠ Emic</strong>.
              </div>
            </div>
          </div>

          {/* 4 Data sources */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
            {[
              { code: 'S-data', name: 'Zelfrapportage', note: 'Let op faking good/bad & acquiescence' },
              { code: 'O-data', name: 'Observatie', note: 'Vrienden/partners; gedrag > gevoel' },
              { code: 'T-data', name: 'Test / Lab', note: 'Objectieve taak, reactietijd, MEG/fMRI' },
              { code: 'L-data', name: 'Levensuitkomsten', note: 'Scheiding, strafblad, loopbaan, gezondheid' },
            ].map((item) => (
              <div key={item.code} className="rounded-xl bg-[var(--bg-subtle)] border border-[var(--border)] p-3 space-y-1">
                <div className="text-xs font-bold text-[var(--accent)]">{item.code}</div>
                <div className="text-[13px] font-bold text-[var(--text-primary)]">{item.name}</div>
                <div className="text-[12px] text-[var(--text-secondary)] leading-snug">{item.note}</div>
              </div>
            ))}
          </div>

          {/* COTAN + Smf */}
          <div className="grid grid-cols-1 md:grid-cols-[3fr_2fr] gap-3">
            <div className="rounded-xl bg-[var(--calm-soft)] border border-[var(--calm-border)] p-3.5 space-y-1.5">
              <div className="text-xs font-bold uppercase tracking-wider text-[var(--calm)]">
                NIP · AST · 7 COTAN-criteria (o / v / g)
              </div>
              <div className="text-[13px] text-[var(--text-primary)] leading-snug">
                1. Uitgangspunten · 2. Handleiding · 3. Testmateriaal · 4. Normen · 5. Betrouwbaarheid · 6. Begripsvaliditeit · 7. <strong>Criteriumvaliditeit</strong> (<em>vaakst onvoldoende!</em>). Bij ≥1 &lsquo;o&rsquo; eerst <em>afdoende argumenteren</em>!
              </div>
            </div>
            <div className="rounded-xl bg-[var(--formula-bg)] border-l-[3px] border-[var(--accent)] p-3.5 space-y-1">
              <div className="text-xs font-bold uppercase tracking-wider text-[var(--accent)]">Standaardmeetfout &amp; Klassieke Testtheorie</div>
              <div className="text-[14px] font-mono font-bold text-[var(--text-primary)]">
                Smf = SD × √(1 − r_xx) &nbsp;|&nbsp; X = T + E
              </div>
              <div className="text-[12px] text-[var(--text-secondary)]">
                Voorbeeld college: SD = 10, r_xx = .84 → <strong>Smf = 4</strong>. Type-tests (MBTI, Enneagram, DTP) afraden!
              </div>
            </div>
          </div>
        </div>
      );
    }

    // 32. Personality Psychology — Biology, Arousal, Genetics & Evolution
    case 'perspsy-biology-arousal': {
      const models = [
        {
          name: 'Eysenck (PEN)',
          sys: 'ARAS + Limbisch + Testosteron',
          key: 'Verschil zit in arousability (prikkelreactie), NIET in rustniveau! (Geen 1984: 72 dB vs. 55 dB)',
          color: 'var(--accent)',
          bg: 'var(--accent-soft)',
        },
        {
          name: 'Gray (RST)',
          sys: 'BAS (gaspedaal) & BIS (rem)',
          key: 'BAS = beloning / impulsiviteit (≈ E) · BIS = straf / angst (≈ N). Impulsieven leren beter van beloning.',
          color: 'var(--calm)',
          bg: 'var(--calm-soft)',
        },
        {
          name: 'Zuckerman (SS)',
          sys: 'Synaps & MAO (remenzym)',
          key: 'Hoge sensatiezucht = LAAG MAO! ~60% erfelijk. 4 schalen (TAS, ES, Dis, BS). NL-norm: 17–19 zeer hoog.',
          color: 'var(--warm)',
          bg: 'var(--warm-soft)',
        },
        {
          name: 'Cloninger (3D)',
          sys: 'Dopamine · Serotonine · NE',
          key: 'Novelty seeking = laag DA (DRD4) · Harm avoidance = serotonine/5-HIAA · Reward dep. = laag NE.',
          color: 'var(--lecture)',
          bg: 'var(--lecture-soft)',
        },
      ];
      return (
        <div className="space-y-4">
          <div className="text-[15px] font-bold text-[var(--text-primary)]">
            Biologie van Persoonlijkheid — 4 Zoomniveaus + Erfelijkheid &amp; Evolutie
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {models.map((m) => (
              <div key={m.name} className="rounded-xl border bg-[var(--bg-page)] overflow-hidden" style={{ borderColor: m.color }}>
                <div className="px-3.5 py-2 text-xs font-bold flex items-center justify-between" style={{ backgroundColor: m.bg, color: m.color }}>
                  <span>{m.name}</span>
                  <span className="font-semibold opacity-90">{m.sys}</span>
                </div>
                <div className="p-3.5 text-[13px] text-[var(--text-primary)] leading-snug">{m.key}</div>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <div className="rounded-xl bg-[var(--bg-subtle)] border border-[var(--border)] p-3.5 space-y-1.5">
              <div className="text-xs font-bold uppercase tracking-wider text-[var(--text-muted)]">
                Galenus (4 temperamenten) × EEG-asymmetrie
              </div>
              <div className="text-[13px] text-[var(--text-primary)] leading-snug">
                <strong>Sanguïnisch</strong> (bloed, E+N−) · <strong>Flegmatisch</strong> (slijm, E−N−) · <strong>Cholerisch</strong> (gele gal, E+N+, BAS/SS) · <strong>Melancholisch</strong> (zwarte gal, E−N+).<br />
                <strong>EEG-alfa is omgekeerd!</strong> Minder alfa links = méér linker activatie (positief/BAS).
              </div>
            </div>
            <div className="rounded-xl bg-[var(--formula-bg)] border-l-[3px] border-[var(--calm)] p-3.5 space-y-1.5">
              <div className="text-xs font-bold uppercase tracking-wider text-[var(--calm)]">
                Gedragsgenetica (H6) — h² &amp; Interacties
              </div>
              <div className="text-[14px] font-mono font-bold text-[var(--text-primary)]">
                h² = 2 × (r_MZ − r_DZ) &nbsp;(~30–50% Big Five)
              </div>
              <div className="text-[12px] text-[var(--text-secondary)] leading-snug">
                Gedeelde omgeving ≈ 0% (uitzonderingen: religie, attitudes). <strong>rGE</strong>: passief, reactief, actief. <strong>G×E</strong>: genen × omgeving (missing heritability / GWAS).
              </div>
            </div>
          </div>
        </div>
      );
    }

    // 33. Personality Psychology — Intrapsychic, Development & Humanistic Motives
    case 'perspsy-intrapsychic-motives': {
      return (
        <div className="space-y-4">
          <div className="text-[15px] font-bold text-[var(--text-primary)]">
            Binnenwereld &amp; Drijfveren — Freud, Neo-analytisch, Motieven &amp; Humanisme
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            <div className="rounded-xl border border-[var(--lecture)] bg-[var(--bg-page)] overflow-hidden">
              <div className="px-3.5 py-2 text-xs font-bold bg-[var(--lecture-soft)] text-[var(--lecture)]">
                Id · Lustprincipe (Actor)
              </div>
              <div className="p-3.5 text-[13px] text-[var(--text-primary)] leading-snug">
                Libido (seksualiteit) &amp; Thanatos (agressie). Volledig onbewust; wil <em>directe</em> ontlading (hydraulisch model).
              </div>
            </div>
            <div className="rounded-xl border border-[var(--accent)] bg-[var(--bg-page)] overflow-hidden">
              <div className="px-3.5 py-2 text-xs font-bold bg-[var(--accent-soft)] text-[var(--accent)]">
                Ego · Realiteitsprincipe (Agent)
              </div>
              <div className="p-3.5 text-[13px] text-[var(--text-primary)] leading-snug">
                Bemiddelt tussen Id, Superego &amp; werkelijkheid. Schakelt <strong>afweermechanismen</strong> in (verdringing, projectie, sublimatie…).
              </div>
            </div>
            <div className="rounded-xl border border-[var(--calm)] bg-[var(--bg-page)] overflow-hidden">
              <div className="px-3.5 py-2 text-xs font-bold bg-[var(--calm-soft)] text-[var(--calm)]">
                Superego · Moraal (Author)
              </div>
              <div className="p-3.5 text-[13px] text-[var(--text-primary)] leading-snug">
                Geïnternaliseerde normen &amp; idealen van ouders. Stuurt schuld/schaamte en (bij McAdams) het levensverhaal.
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <div className="rounded-xl bg-[var(--bg-subtle)] border border-[var(--border)] p-3.5 space-y-1.5">
              <div className="text-xs font-bold uppercase tracking-wider text-[var(--text-muted)]">
                Ontwikkeling: Erikson &amp; Marcia
              </div>
              <div className="text-[13px] text-[var(--text-primary)] leading-snug">
                <strong>Erikson</strong>: 8 psychosociale levensfasen (o.a. <em>Identity vs. Role Confusion</em>).<br />
                <strong>Marcia</strong>: Exploratie × Commitment → <em>Diffusion, Foreclosure, Moratorium, Achievement</em>.
              </div>
            </div>
            <div className="rounded-xl bg-[var(--warm-soft)] border border-[var(--warm)]/40 p-3.5 space-y-1.5">
              <div className="text-xs font-bold uppercase tracking-wider text-[var(--warm)]">
                Motieven (H10): Big Three, SDT &amp; Humanisme
              </div>
              <div className="text-[13px] text-[var(--text-primary)] leading-snug">
                <strong>Impliciet (TAT) ≠ Expliciet (vragenlijst)</strong>: <em>nAch, nPow, nInt</em>.<br />
                <strong>SDT</strong>: Autonomie, Competentie, Verbondenheid. <strong>Rogers</strong>: UPR &amp; 3 kerncondities.
              </div>
            </div>
          </div>
        </div>
      );
    }

    // 34. Personality Psychology — Cognition, Intelligence, Emotion & Self
    case 'perspsy-cognition-self': {
      return (
        <div className="space-y-4">
          <div className="text-[15px] font-bold text-[var(--text-primary)]">
            Domein IV — Cognitie, Intelligentie, Emotie &amp; het Zelf (H11–H14 · Colleges 5 &amp; 6)
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <div className="rounded-xl border border-[var(--accent)] bg-[var(--bg-page)] p-3.5 space-y-1.5">
              <div className="text-xs font-bold uppercase tracking-wider text-[var(--accent)]">Cognitie &amp; Sociale Leertheorie (H11)</div>
              <div className="text-[13px] text-[var(--text-primary)] leading-snug">
                • <strong>Kelly (PCT)</strong>: mens als wetenschapper (constructen).<br />
                • <strong>Rotter</strong>: <em>BP = f(E, RV)</em> &amp; Locus of Control (intern/extern).<br />
                • <strong>Mischel CAPS</strong>: <em>if… then…</em>-profielen (situatie × gedrag).<br />
                • <strong>Dweck</strong>: entity vs. incremental mindset · <strong>Bandura</strong>: self-efficacy.
              </div>
            </div>
            <div className="rounded-xl border border-[var(--calm)] bg-[var(--bg-page)] p-3.5 space-y-1.5">
              <div className="text-xs font-bold uppercase tracking-wider text-[var(--calm)]">Intelligentie &amp; Ergodiciteit (H12 · C5)</div>
              <div className="text-[13px] text-[var(--text-primary)] leading-snug">
                • <strong>CHC</strong>: <em>g</em> bovenaan, <strong>Gf</strong> (fluïde) vs. <strong>Gc</strong> (gekristalliseerd).<br />
                • <strong>Big Five × IQ</strong>: <em>O ≈ .30–.32</em>, <em>N ≈ −.10–.15</em> (Stanek &amp; Ones 2023).<br />
                • <strong>Flynn-effect</strong>: ~3 pt/decennium (Dickens–Flynn).<br />
                • <strong>Zdanowski (2021)</strong>: dagelijkse schommeling <em>d = 1.00</em>!
              </div>
            </div>
          </div>

          {/* Higgins Self-discrepancy + Emotion */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            <div className="rounded-xl bg-[var(--lecture-soft)] border border-[var(--lecture)]/40 p-3.5 space-y-1">
              <div className="text-xs font-bold text-[var(--lecture)]">Actual ↔ Ideal Self</div>
              <div className="text-[13px] text-[var(--text-primary)] leading-snug">
                Discrepantie → <strong>verdriet, teleurstelling, schuld</strong> (depressief spoor).
              </div>
            </div>
            <div className="rounded-xl bg-[var(--danger-soft)] border border-[var(--danger)]/40 p-3.5 space-y-1">
              <div className="text-xs font-bold text-[var(--danger)]">Actual ↔ Ought Self</div>
              <div className="text-[13px] text-[var(--text-primary)] leading-snug">
                Discrepantie → <strong>onrust, spanning, angst</strong> (angstspoor).
              </div>
            </div>
            <div className="rounded-xl bg-[var(--warm-soft)] border border-[var(--warm)]/40 p-3.5 space-y-1">
              <div className="text-xs font-bold text-[var(--warm)]">Buss (1986) Verlegenheid</div>
              <div className="text-[13px] text-[var(--text-primary)] leading-snug">
                <strong>Fearful</strong> (jaar 1, klassiek) vs. <strong>Self-conscious</strong> (jaar 5, operant; <em>ToM beschermt!</em>).
              </div>
            </div>
          </div>

          <div className="rounded-xl bg-[var(--calm-soft)] border border-[var(--calm-border)] px-4 py-3 text-[13px] text-[var(--text-primary)] text-center">
            <strong>3 pijlers van het Zelf (H14):</strong> <em>Zelfconcept</em> (beschrijvend, TST) · <em>Zelfwaardering</em> (evaluatief, 6 mythen van Baumeister) · <em>Sociale identiteit</em> (publiek, Erikson) — plus <strong>Metzinger’s Ego-tunnel</strong> (breinsimulatie).
          </div>
        </div>
      );
    }

    // 35. Personality Psychology — Social, Culture, Stress & Personality Disorders
    case 'perspsy-social-adjustment': {
      return (
        <div className="space-y-4">
          <div className="text-[15px] font-bold text-[var(--text-primary)]">
            Domein V &amp; VI — Relaties, Cultuur, Stress &amp; Persoonlijkheidsstoornissen (H15–H20 · C4 &amp; C7)
          </div>

          {/* Row 1: Social & Culture */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <div className="rounded-xl border border-[var(--success)] bg-[var(--bg-page)] p-3.5 space-y-1.5">
              <div className="text-xs font-bold uppercase tracking-wider text-[var(--success)]">Relaties &amp; Interactie (H15 · Dijkstra C4)</div>
              <div className="text-[13px] text-[var(--text-primary)] leading-snug">
                • 3 kanalen: <strong>Selectie, Evocatie, Manipulatie</strong>.<br />
                • 86% kiest complementair, maar kiest impliciet <strong>gelijksoortig</strong> (Dijkstra &amp; Barelds 2008).<br />
                • <strong>VSA-model</strong> + <strong>PEEP</strong> + <strong>Bowen ZD</strong>: valkuilen <em>fusie</em> (20%/5% pijn) &amp; <em>emotional cut-off</em>.
              </div>
            </div>
            <div className="rounded-xl border border-[var(--accent)] bg-[var(--bg-page)] p-3.5 space-y-1.5">
              <div className="text-xs font-bold uppercase tracking-wider text-[var(--accent)]">Cultuur &amp; Gender (H16–H17)</div>
              <div className="text-[13px] text-[var(--text-primary)] leading-snug">
                • <strong>WEIRD-bias</strong>: 96% proefpersonen uit slechts 12% van wereldbevolking!<br />
                • <strong>Evoked</strong> (ecologie) vs. <strong>Transmitted</strong> (opvoeding) culture.<br />
                • Let op <strong>Tabel 16.2</strong>: tekens (+d / −d) en <em>people–things</em> (d = 0.93).
              </div>
            </div>
          </div>

          {/* Row 2: Health models & Coping */}
          <div className="rounded-xl bg-[var(--calm-soft)] border border-[var(--calm-border)] p-3.5 space-y-1.5">
            <div className="text-xs font-bold uppercase tracking-wider text-[var(--calm)]">
              Stress &amp; Gezondheid (H18 · C7): Stress Bucket + 5 Hoofdmodellen
            </div>
            <div className="text-[13px] text-[var(--text-primary)] leading-snug">
              <strong>Interactional</strong> (coping modereert) · <strong>Transactional</strong> (appraisal: primair=JA &amp; secundair=NEE → stress) · <strong>Health behavior</strong> (leefstijl) · <strong>Predisposition</strong> (3e variabele) · <strong>Illness behavior</strong> (interpretatie symptomen).<br />
              <strong>Coping-match:</strong> <em>probleemgericht</em> = controleerbaar · <em>emotiegericht</em> = oncontroleerbaar · <em>vermijding</em> = alleen kortdurend!
            </div>
          </div>

          {/* Row 3: DSM-5-TR Clusters */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
            <div className="rounded-xl bg-[var(--bg-subtle)] border border-[var(--border)] p-3 space-y-1">
              <div className="text-xs font-bold text-[var(--lecture)]">Cluster A (Vreemd / Excentriek)</div>
              <div className="text-[13px] text-[var(--text-primary)]">Paranoïde · Schizoïde · Schizotypisch</div>
              <div className="text-[11px] text-[var(--text-secondary)]">Schizoïde = geen behoefte aan contact</div>
            </div>
            <div className="rounded-xl bg-[var(--danger-soft)] border border-[var(--danger)]/40 p-3 space-y-1">
              <div className="text-xs font-bold text-[var(--danger)]">Cluster B (Dramatisch / Impulsief)</div>
              <div className="text-[13px] text-[var(--text-primary)]">Antisociaal · <strong>Borderline</strong> · Histrionisch · Narcistisch</div>
              <div className="text-[11px] text-[var(--text-secondary)]">BPD ≥5/9 = <strong>256 combinaties!</strong></div>
            </div>
            <div className="rounded-xl bg-[var(--warm-soft)] border border-[var(--warm)]/40 p-3 space-y-1">
              <div className="text-xs font-bold text-[var(--warm)]">Cluster C (Angstig / Bezorgd)</div>
              <div className="text-[13px] text-[var(--text-primary)]">Ontwijkend · Afhankelijk · OCPD (dwangmatig)</div>
              <div className="text-[11px] text-[var(--text-secondary)]">Ontwijkend = wil wél contact, vreest afwijzing</div>
            </div>
          </div>
        </div>
      );
    }

    default:
      return null;
  }
};

export const ChapterVisual: React.FC<ChapterVisualProps> = ({
  visualId,
  caption,
  linkedLab,
  onOpenLab,
  isDutch = true,
}) => {
  const [expanded, setExpanded] = useState(false);

  useEffect(() => {
    if (!expanded) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setExpanded(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [expanded]);

  const diagram = renderDiagram(visualId);
  if (!diagram) return null;

  return (
    <>
      <figure className="rounded-2xl border border-[var(--border)] bg-[var(--bg-card)] p-5 space-y-3 shadow-sm">
        <div className="w-full overflow-x-auto">{diagram}</div>
        <figcaption className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-[var(--border)]/70">
          <span className="text-xs text-[var(--text-secondary)] leading-snug flex-1 min-w-[200px]">{caption}</span>
          <div className="flex items-center gap-2 shrink-0">
            <button
              onClick={() => setExpanded(true)}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[var(--bg-subtle)] border border-[var(--border)] text-[var(--text-secondary)] hover:border-[var(--accent)] hover:text-[var(--accent)] text-[11px] font-semibold cursor-pointer transition"
              title={isDutch ? 'Open op volledig scherm' : 'Open fullscreen'}
            >
              <Maximize2 size={12} />
              {isDutch ? 'Vergroot' : 'Expand'}
            </button>
            {linkedLab && onOpenLab && (
              <button
                onClick={() => onOpenLab(linkedLab)}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[var(--accent-soft)] text-[var(--accent)] text-[11px] font-semibold hover:opacity-85 cursor-pointer transition"
              >
                {`Open ${LAB_NAMES[linkedLab]}`}
                <ArrowUpRight size={12} />
              </button>
            )}
          </div>
        </figcaption>
      </figure>

      {expanded && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={() => setExpanded(false)}
          className="fixed inset-0 z-50 bg-black/65 backdrop-blur-sm p-4 sm:p-8 flex items-center justify-center overflow-y-auto"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="max-w-5xl w-full max-h-[92vh] overflow-y-auto rounded-2xl bg-[var(--bg-card)] border border-[var(--border-strong)] p-6 space-y-4 shadow-2xl"
          >
            <div className="flex items-center justify-between gap-3 border-b border-[var(--border)] pb-3">
              <span className="text-xs font-semibold uppercase tracking-wider text-[var(--accent)]">
                {isDutch ? 'Vergroot overzicht' : 'Expanded Visual'}
              </span>
              <button
                onClick={() => setExpanded(false)}
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[var(--bg-subtle)] border border-[var(--border)] text-xs font-semibold text-[var(--text-primary)] hover:border-[var(--accent)] cursor-pointer transition"
              >
                <X size={14} />
                {isDutch ? 'Sluiten' : 'Close'}
              </button>
            </div>
            <div className="w-full overflow-x-auto">{renderDiagram(visualId)}</div>
            <div className="text-sm text-[var(--text-secondary)] leading-relaxed pt-2 border-t border-[var(--border)]/70">
              {caption}
            </div>
          </div>
        </div>
      )}
    </>
  );
};
