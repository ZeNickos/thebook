import React, { useMemo, useState } from 'react';
import { computeTwoWayAnova, formatPValue } from '../../lib/mathStats';
import { ArrowLeftRight } from 'lucide-react';

interface Preset {
  id: string;
  label: string;
  factorA: [string, string];
  factorB: [string, string];
  factorAName: string;
  factorBName: string;
  yLabel: string;
  means: [[number, number], [number, number]];
  sp: number;
  n: number;
  min: number;
  max: number;
  step: number;
  note: string;
}

const PRESETS: Preset[] = [
  {
    id: 'heart',
    label: 'Hartslag (§13.2)',
    factorAName: 'Sex',
    factorA: ['Female', 'Male'],
    factorBName: 'Group',
    factorB: ['Control', 'Runners'],
    yLabel: 'Hartslag (bpm)',
    means: [
      [148, 116],
      [130, 104],
    ],
    sp: 15.6,
    n: 200,
    min: 80,
    max: 170,
    step: 1,
    note: 'Bij N = 800 is een interactie-afwijking van ±3 slagen statistisch significant (p ≈ .007), maar praktisch klein (3 / 15.6 ≈ 0.19 SD).',
  },
  {
    id: 'music',
    label: 'Muziek: Kruisend (§13.1)',
    factorAName: 'Nationaliteit',
    factorA: ['Fransen', 'Tunesiërs'],
    factorBName: 'Muziek',
    factorB: ['Franse muziek', 'Tunesische muziek'],
    yLabel: 'Synchronisatiescore',
    means: [
      [950, 750],
      [760, 1090],
    ],
    sp: 180,
    n: 30,
    min: 500,
    max: 1250,
    step: 10,
    note: 'Klassieke kruisende interactie (X-vorm): de hoofdeffecten maskeren dat iedereen het best synchroniseert op muziek uit de eigen cultuur!',
  },
  {
    id: 'starbucks',
    label: 'Starbucks (§13.1)',
    factorAName: 'Klantstatus',
    factorA: ['Light', 'Heavy'],
    factorBName: 'Advertentie',
    factorB: ['Regular', 'Added wording'],
    yLabel: 'Koopintentie (1–7)',
    means: [
      [4.56, 5.74],
      [5.0, 5.19],
    ],
    sp: 1.72,
    n: 25,
    min: 2,
    max: 7,
    step: 0.05,
    note: 'De extra tekst ("Limited Time Offer") helpt vooral bij light-consumenten (+1.18) en nauwelijks bij heavy-consumenten (+0.19).',
  },
  {
    id: 'parallel',
    label: 'Geen interactie (Parallel)',
    factorAName: 'Factor A',
    factorA: ['A₁', 'A₂'],
    factorBName: 'Factor B',
    factorB: ['B₁', 'B₂'],
    yLabel: 'Gemiddelde score',
    means: [
      [40, 55],
      [50, 65],
    ],
    sp: 10,
    n: 25,
    min: 20,
    max: 85,
    step: 1,
    note: 'Volledig parallelle profielen: het verschil tussen B₁ en B₂ is bij A₁ (+15) exact gelijk aan dat bij A₂ (+15). Interactie F = 0!',
  },
];

export const TwoWayLab: React.FC<{ isDutch?: boolean }> = ({ isDutch = true }) => {
  const [presetId, setPresetId] = useState<string>('heart');
  const preset = PRESETS.find((p) => p.id === presetId) || PRESETS[0];

  const [means, setMeans] = useState<[[number, number], [number, number]]>(preset.means);
  const [sp, setSp] = useState<number>(preset.sp);
  const [nPerCell, setNPerCell] = useState<number>(preset.n);
  const [swapAxes, setSwapAxes] = useState<boolean>(false);

  const loadPreset = (id: string) => {
    const p = PRESETS.find((x) => x.id === id) || PRESETS[0];
    setPresetId(p.id);
    setMeans([
      [p.means[0][0], p.means[0][1]],
      [p.means[1][0], p.means[1][1]],
    ]);
    setSp(p.sp);
    setNPerCell(p.n);
  };

  const setCell = (i: 0 | 1, j: 0 | 1, val: number) => {
    setMeans((prev) => {
      const next: [[number, number], [number, number]] = [
        [prev[0][0], prev[0][1]],
        [prev[1][0], prev[1][1]],
      ];
      next[i][j] = val;
      return next;
    });
  };

  const res = useMemo(() => computeTwoWayAnova(means, sp, nPerCell), [means, sp, nPerCell]);

  // SVG Interaction Plot
  const W = 640;
  const H = 260;
  const pad = { l: 56, r: 130, t: 24, b: 40 };
  const iw = W - pad.l - pad.r;
  const ih = H - pad.t - pad.b;

  const allVals = [means[0][0], means[0][1], means[1][0], means[1][1]];
  const vMin = Math.min(...allVals);
  const vMax = Math.max(...allVals);
  const margin = Math.max((vMax - vMin) * 0.25, (preset.max - preset.min) * 0.08);
  const yMin = vMin - margin;
  const yMax = vMax + margin;

  const sy = (y: number) => pad.t + ih - ((y - yMin) / Math.max(1e-6, yMax - yMin)) * ih;
  const xPos = [pad.l + iw * 0.22, pad.l + iw * 0.78];

  const xLabels = swapAxes ? preset.factorB : preset.factorA;
  const xAxisName = swapAxes ? preset.factorBName : preset.factorAName;
  const lineLabels = swapAxes ? preset.factorA : preset.factorB;
  const lineVals: [[number, number], [number, number]] = swapAxes
    ? [
        [means[0][0], means[0][1]],
        [means[1][0], means[1][1]],
      ]
    : [
        [means[0][0], means[1][0]],
        [means[0][1], means[1][1]],
      ];

  const lineColors = ['var(--accent)', 'var(--warm)'];

  const yTicks = [0, 0.25, 0.5, 0.75, 1].map((t) => yMin + t * (yMax - yMin));
  const fmt = (v: number) => (Math.abs(v) >= 20 ? v.toFixed(1) : v.toFixed(2));

  return (
    <div className="paper-card rounded-2xl p-6 space-y-5">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h3 className="text-xl font-semibold">
            {isDutch ? 'Two-Way ANOVA & Interactieplot Lab' : 'Two-Way ANOVA & Interaction Plot Lab'}
          </h3>
          <p className="text-sm text-[var(--text-secondary)] mt-1">
            {isDutch
              ? 'Verken de 2×2-voorbeelden direct uit jouw samenvatting: pas celgemiddelden, s_p en n aan en zie hoofdeffecten + interactie live bewegen.'
              : 'Explore balanced 2×2 designs, swap plot axes, and watch main effects vs. interaction F-tests update live.'}
          </p>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {PRESETS.map((p) => (
            <button
              key={p.id}
              onClick={() => loadPreset(p.id)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium border cursor-pointer transition ${
                presetId === p.id
                  ? 'bg-[var(--accent)] text-[var(--accent-text)] border-[var(--accent)]'
                  : 'bg-[var(--bg-subtle)] text-[var(--text-secondary)] border-[var(--border)] hover:border-[var(--border-strong)]'
              }`}
            >
              {p.label}
            </button>
          ))}
        </div>
      </div>

      {/* Insight Banner */}
      <div className="rounded-xl bg-[var(--accent-soft)] border border-[var(--accent)]/20 px-4 py-2.5 text-xs text-[var(--text-primary)] flex flex-wrap items-center justify-between gap-3">
        <span>{preset.note}</span>
        <button
          onClick={() => setSwapAxes((s) => !s)}
          className="shrink-0 inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-[var(--bg-card)] border border-[var(--border)] text-xs font-semibold text-[var(--accent)] cursor-pointer hover:opacity-90"
        >
          <ArrowLeftRight size={13} />
          {isDutch ? 'Wissel assen' : 'Swap axes'}
        </button>
      </div>

      {/* Interaction Plot */}
      <div className="w-full overflow-x-auto">
        <svg viewBox={`0 0 ${W} ${H}`} className="w-full max-w-[680px] mx-auto block rounded-xl bg-[var(--bg-page)] border border-[var(--border)]">
          {yTicks.map((t, i) => (
            <g key={i}>
              <line x1={pad.l} y1={sy(t)} x2={W - pad.r} y2={sy(t)} stroke="var(--border)" strokeDasharray="2 4" />
              <text x={pad.l - 10} y={sy(t) + 4} textAnchor="end" fontSize="10" fill="var(--text-muted)" className="font-mono">
                {fmt(t)}
              </text>
            </g>
          ))}

          {/* Grand mean dashed */}
          <line x1={pad.l} y1={sy(res.grandMean)} x2={W - pad.r} y2={sy(res.grandMean)} stroke="var(--text-muted)" strokeWidth={1.2} strokeDasharray="5 5" opacity={0.7} />

          {/* Axes */}
          <line x1={pad.l} y1={pad.t} x2={pad.l} y2={pad.t + ih} stroke="var(--border-strong)" strokeWidth={1.4} />
          <line x1={pad.l} y1={pad.t + ih} x2={W - pad.r} y2={pad.t + ih} stroke="var(--border-strong)" strokeWidth={1.4} />

          {/* Two profile lines */}
          {[0, 1].map((li) => (
            <g key={li}>
              <line
                x1={xPos[0]}
                y1={sy(lineVals[li][0])}
                x2={xPos[1]}
                y2={sy(lineVals[li][1])}
                stroke={lineColors[li]}
                strokeWidth={3}
              />
              {[0, 1].map((xi) => (
                <g key={xi}>
                  <circle cx={xPos[xi]} cy={sy(lineVals[li][xi])} r={6} fill={lineColors[li]} stroke="var(--bg-card)" strokeWidth={2} />
                  <text
                    x={xPos[xi]}
                    y={sy(lineVals[li][xi]) - 10}
                    textAnchor="middle"
                    fontSize="10.5"
                    fontWeight={600}
                    fill={lineColors[li]}
                    className="font-mono"
                  >
                    {fmt(lineVals[li][xi])}
                  </text>
                </g>
              ))}
              {/* Right legend label */}
              <g transform={`translate(${W - pad.r + 14}, ${pad.t + 26 + li * 26})`}>
                <line x1={0} y1={0} x2={16} y2={0} stroke={lineColors[li]} strokeWidth={3} />
                <text x={22} y={4} fontSize="11" fontWeight={600} fill="var(--text-primary)">
                  {lineLabels[li]}
                </text>
              </g>
            </g>
          ))}

          {/* X-axis category labels */}
          {xLabels.map((lbl, i) => (
            <text key={lbl} x={xPos[i]} y={pad.t + ih + 18} textAnchor="middle" fontSize="12" fontWeight={600} fill="var(--text-primary)">
              {lbl}
            </text>
          ))}
          <text x={pad.l + iw / 2} y={H - 6} textAnchor="middle" fontSize="11" fill="var(--text-secondary)">
            {xAxisName}
          </text>
        </svg>
      </div>

      {/* Live Two-Way Metrics */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center">
        <div className="rounded-xl p-3 bg-[var(--bg-subtle)] border border-[var(--border)]">
          <div className="text-[10px] uppercase tracking-wider text-[var(--text-muted)] font-semibold">R² (Model)</div>
          <div className="text-lg font-mono font-bold text-[var(--accent)]">{(res.rSquared * 100).toFixed(1)}%</div>
        </div>
        <div className="rounded-xl p-3 bg-[var(--bg-subtle)] border border-[var(--border)]">
          <div className="text-[10px] uppercase tracking-wider text-[var(--text-muted)] font-semibold">
            {isDutch ? 'Hoofdeffect' : 'Main'} {preset.factorAName}
          </div>
          <div className="text-lg font-mono font-bold">{fmt(res.mainEffectA)}</div>
        </div>
        <div className="rounded-xl p-3 bg-[var(--bg-subtle)] border border-[var(--border)]">
          <div className="text-[10px] uppercase tracking-wider text-[var(--text-muted)] font-semibold">
            {isDutch ? 'Hoofdeffect' : 'Main'} {preset.factorBName}
          </div>
          <div className="text-lg font-mono font-bold">{fmt(res.mainEffectB)}</div>
        </div>
        <div className="rounded-xl p-3 bg-[var(--warm-soft)] border border-[var(--warm)]/25">
          <div className="text-[10px] uppercase tracking-wider text-[var(--warm)] font-semibold">
            {isDutch ? 'Interactie / s_p' : 'Int. / s_p'}
          </div>
          <div className="text-lg font-mono font-bold text-[var(--warm)]">
            {res.practicalRatio.toFixed(2)} SD
          </div>
        </div>
      </div>

      {/* Live Balanced ANOVA Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-xs font-mono border-collapse">
          <thead>
            <tr className="border-b border-[var(--border-strong)] text-[var(--text-muted)] text-left">
              <th className="py-2">Source</th>
              <th className="py-2">DF</th>
              <th className="py-2">SS</th>
              <th className="py-2">MS</th>
              <th className="py-2">F</th>
              <th className="py-2">p</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[var(--border)]">
            <tr>
              <td className="py-2 font-sans font-medium">{preset.factorAName}</td>
              <td>{res.dfA}</td>
              <td>{res.ssA.toFixed(1)}</td>
              <td>{res.msA.toFixed(1)}</td>
              <td className="font-bold text-[var(--accent)]">{res.fA.toFixed(2)}</td>
              <td className={res.pA < 0.05 ? 'font-bold text-[var(--success)]' : ''}>{formatPValue(res.pA)}</td>
            </tr>
            <tr>
              <td className="py-2 font-sans font-medium">{preset.factorBName}</td>
              <td>{res.dfB}</td>
              <td>{res.ssB.toFixed(1)}</td>
              <td>{res.msB.toFixed(1)}</td>
              <td className="font-bold text-[var(--accent)]">{res.fB.toFixed(2)}</td>
              <td className={res.pB < 0.05 ? 'font-bold text-[var(--success)]' : ''}>{formatPValue(res.pB)}</td>
            </tr>
            <tr>
              <td className="py-2 font-sans font-semibold text-[var(--warm)]">
                {preset.factorAName} × {preset.factorBName}
              </td>
              <td>{res.dfAB}</td>
              <td>{res.ssAB.toFixed(1)}</td>
              <td>{res.msAB.toFixed(1)}</td>
              <td className="font-bold text-[var(--warm)]">{res.fAB.toFixed(2)}</td>
              <td className={res.pAB < 0.05 ? 'font-bold text-[var(--success)]' : ''}>{formatPValue(res.pAB)}</td>
            </tr>
            <tr>
              <td className="py-2 font-sans text-[var(--text-secondary)]">Error (Within)</td>
              <td>{res.dfError}</td>
              <td>{res.ssError.toFixed(1)}</td>
              <td>{res.msError.toFixed(2)}</td>
              <td>—</td>
              <td>—</td>
            </tr>
            <tr className="text-[var(--text-muted)]">
              <td className="py-2 font-sans">Total</td>
              <td>{res.dfTotal}</td>
              <td>{res.ssTotal.toFixed(1)}</td>
              <td>—</td>
              <td>—</td>
              <td>—</td>
            </tr>
          </tbody>
        </table>
      </div>

      {/* Controls */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 pt-2 border-t border-[var(--border)] text-xs">
        <label className="space-y-1">
          <div className="flex justify-between gap-1">
            <span className="truncate">{preset.factorA[0]}/{preset.factorB[0]}</span>
            <span className="font-mono font-semibold">{fmt(means[0][0])}</span>
          </div>
          <input type="range" min={preset.min} max={preset.max} step={preset.step} value={means[0][0]} onChange={(e) => setCell(0, 0, Number(e.target.value))} className="w-full" />
        </label>
        <label className="space-y-1">
          <div className="flex justify-between gap-1">
            <span className="truncate">{preset.factorA[0]}/{preset.factorB[1]}</span>
            <span className="font-mono font-semibold">{fmt(means[0][1])}</span>
          </div>
          <input type="range" min={preset.min} max={preset.max} step={preset.step} value={means[0][1]} onChange={(e) => setCell(0, 1, Number(e.target.value))} className="w-full" />
        </label>
        <label className="space-y-1">
          <div className="flex justify-between gap-1">
            <span className="truncate">{preset.factorA[1]}/{preset.factorB[0]}</span>
            <span className="font-mono font-semibold">{fmt(means[1][0])}</span>
          </div>
          <input type="range" min={preset.min} max={preset.max} step={preset.step} value={means[1][0]} onChange={(e) => setCell(1, 0, Number(e.target.value))} className="w-full" />
        </label>
        <label className="space-y-1">
          <div className="flex justify-between gap-1">
            <span className="truncate">{preset.factorA[1]}/{preset.factorB[1]}</span>
            <span className="font-mono font-semibold">{fmt(means[1][1])}</span>
          </div>
          <input type="range" min={preset.min} max={preset.max} step={preset.step} value={means[1][1]} onChange={(e) => setCell(1, 1, Number(e.target.value))} className="w-full" />
        </label>
        <label className="space-y-1">
          <div className="flex justify-between">
            <span>s<sub>p</sub></span>
            <span className="font-mono font-semibold">{sp.toFixed(sp >= 20 ? 0 : 2)}</span>
          </div>
          <input
            type="range"
            min={Math.max(0.2, preset.sp * 0.25)}
            max={preset.sp * 2.5}
            step={preset.sp >= 20 ? 2 : 0.1}
            value={sp}
            onChange={(e) => setSp(Number(e.target.value))}
            className="w-full"
          />
        </label>
        <label className="space-y-1">
          <div className="flex justify-between">
            <span>n / cel</span>
            <span className="font-mono font-semibold">{nPerCell}</span>
          </div>
          <input
            type="range"
            min={5}
            max={250}
            step={5}
            value={nPerCell}
            onChange={(e) => setNPerCell(Number(e.target.value))}
            className="w-full"
          />
        </label>
      </div>
    </div>
  );
};
