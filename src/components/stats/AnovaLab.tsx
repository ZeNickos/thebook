import React, { useMemo, useState } from 'react';
import { computeOneWayAnova, formatPValue } from '../../lib/mathStats';

export const AnovaLab: React.FC<{ isDutch?: boolean }> = ({ isDutch = false }) => {
  const [m1, setM1] = useState(5.8);
  const [m2, setM2] = useState(6.6);
  const [m3, setM3] = useState(7.9);
  const [withinSd, setWithinSd] = useState(1.2);
  const [nPerGroup, setNPerGroup] = useState(20);

  const groups = useMemo(
    () => [
      { name: isDutch ? 'Herlezen' : 'Rereading', mean: m1, sd: withinSd, n: nPerGroup },
      { name: isDutch ? 'Samenvatten' : 'Summarizing', mean: m2, sd: withinSd, n: nPerGroup },
      { name: 'Active Recall', mean: m3, sd: withinSd, n: nPerGroup },
    ],
    [m1, m2, m3, withinSd, nPerGroup, isDutch]
  );

  const res = useMemo(() => computeOneWayAnova(groups), [groups]);

  const W = 640;
  const H = 230;
  const pad = { l: 48, r: 24, t: 24, b: 36 };
  const iw = W - pad.l - pad.r;
  const ih = H - pad.t - pad.b;
  const sy = (y: number) => pad.t + ih - (Math.max(1, Math.min(10, y)) - 1) / 9 * ih;

  const colors = ['var(--text-muted)', 'var(--warm)', 'var(--accent)'];

  return (
    <div className="paper-card rounded-2xl p-6 space-y-5">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h3 className="text-xl font-semibold">
            {isDutch ? 'One-Way ANOVA Signaal-Ruis Lab' : 'One-Way ANOVA Signal-to-Noise Lab'}
          </h3>
          <p className="text-sm text-[var(--text-secondary)] mt-1">
            {isDutch
              ? 'Verschuif de groepsgemiddelden (signaal) en de binnen-groepsspreiding SD (ruis) en bekijk hoe F en η² reageren.'
              : 'Move the group means (between-group signal) vs. within-group SD (noise) to watch F and η² update live.'}
          </p>
        </div>
        <div
          className={`px-4 py-2 rounded-xl border font-mono text-sm ${
            res.pValue < 0.05
              ? 'bg-[var(--success-soft)] border-[var(--success)]/30 text-[var(--success)]'
              : 'bg-[var(--bg-subtle)] border-[var(--border)] text-[var(--text-primary)]'
          }`}
        >
          F({res.dfBetween}, {res.dfWithin}) = <strong>{res.fStat.toFixed(2)}</strong> · p = <strong>{formatPValue(res.pValue)}</strong> · η² = <strong>{res.etaSquared.toFixed(2)}</strong>
        </div>
      </div>

      {/* Group means & ±1 SD error bars */}
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full max-w-[680px] mx-auto block rounded-xl bg-[var(--bg-page)] border border-[var(--border)]">
        {[2, 4, 6, 8, 10].map((v) => (
          <g key={v}>
            <line x1={pad.l} y1={sy(v)} x2={W - pad.r} y2={sy(v)} stroke="var(--border)" strokeDasharray="2 4" />
            <text x={pad.l - 10} y={sy(v) + 4} textAnchor="end" fontSize="10" fill="var(--text-muted)" className="font-mono">
              {v}
            </text>
          </g>
        ))}

        {/* Grand mean line */}
        <line
          x1={pad.l}
          y1={sy(res.grandMean)}
          x2={W - pad.r}
          y2={sy(res.grandMean)}
          stroke="var(--text-secondary)"
          strokeWidth={1.5}
          strokeDasharray="6 4"
        />
        <text x={W - pad.r - 4} y={sy(res.grandMean) - 6} textAnchor="end" fontSize="10" fill="var(--text-secondary)" className="font-mono">
          Grand M = {res.grandMean.toFixed(2)}
        </text>

        {groups.map((g, i) => {
          const cx = pad.l + ((i + 0.5) / 3) * iw;
          const top = sy(g.mean + g.sd);
          const bot = sy(g.mean - g.sd);
          return (
            <g key={g.name}>
              {/* ±1 SD band */}
              <rect x={cx - 26} y={top} width={52} height={Math.max(2, bot - top)} rx={6} fill={colors[i]} opacity={0.18} />
              <line x1={cx} y1={top} x2={cx} y2={bot} stroke={colors[i]} strokeWidth={2} />
              <line x1={cx - 10} y1={top} x2={cx + 10} y2={top} stroke={colors[i]} strokeWidth={2} />
              <line x1={cx - 10} y1={bot} x2={cx + 10} y2={bot} stroke={colors[i]} strokeWidth={2} />
              <circle cx={cx} cy={sy(g.mean)} r={7} fill={colors[i]} stroke="var(--bg-card)" strokeWidth={2} />
              <text x={cx} y={H - 12} textAnchor="middle" fontSize="12" fontWeight={600} fill="var(--text-primary)">
                {g.name} ({g.mean.toFixed(1)})
              </text>
            </g>
          );
        })}
      </svg>

      {/* Compact ANOVA table */}
      <div className="overflow-x-auto">
        <table className="w-full text-xs font-mono border-collapse">
          <thead>
            <tr className="border-b border-[var(--border-strong)] text-[var(--text-muted)] text-left">
              <th className="py-2">Source</th>
              <th className="py-2">SS</th>
              <th className="py-2">df</th>
              <th className="py-2">MS</th>
              <th className="py-2">F</th>
              <th className="py-2">p</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[var(--border)]">
            <tr>
              <td className="py-2 font-sans font-medium">Between (Signal)</td>
              <td>{res.ssBetween.toFixed(2)}</td>
              <td>{res.dfBetween}</td>
              <td>{res.msBetween.toFixed(2)}</td>
              <td className="font-bold text-[var(--accent)]">{res.fStat.toFixed(2)}</td>
              <td className="font-bold">{formatPValue(res.pValue)}</td>
            </tr>
            <tr>
              <td className="py-2 font-sans font-medium">Within (Noise)</td>
              <td>{res.ssWithin.toFixed(2)}</td>
              <td>{res.dfWithin}</td>
              <td>{res.msWithin.toFixed(2)}</td>
              <td>—</td>
              <td>—</td>
            </tr>
            <tr className="text-[var(--text-muted)]">
              <td className="py-2 font-sans">Total</td>
              <td>{res.ssTotal.toFixed(2)}</td>
              <td>{res.totalN - 1}</td>
              <td>—</td>
              <td>—</td>
              <td>—</td>
            </tr>
          </tbody>
        </table>
      </div>

      {/* Sliders */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-3 pt-2 border-t border-[var(--border)] text-xs">
        <label className="space-y-1">
          <div className="flex justify-between"><span>{groups[0].name}</span><span className="font-mono font-semibold">{m1.toFixed(1)}</span></div>
          <input type="range" min={3} max={9.5} step={0.1} value={m1} onChange={(e) => setM1(Number(e.target.value))} className="w-full" />
        </label>
        <label className="space-y-1">
          <div className="flex justify-between"><span>{groups[1].name}</span><span className="font-mono font-semibold">{m2.toFixed(1)}</span></div>
          <input type="range" min={3} max={9.5} step={0.1} value={m2} onChange={(e) => setM2(Number(e.target.value))} className="w-full" />
        </label>
        <label className="space-y-1">
          <div className="flex justify-between"><span>{groups[2].name}</span><span className="font-mono font-semibold">{m3.toFixed(1)}</span></div>
          <input type="range" min={3} max={9.5} step={0.1} value={m3} onChange={(e) => setM3(Number(e.target.value))} className="w-full" />
        </label>
        <label className="space-y-1">
          <div className="flex justify-between"><span>Within SD</span><span className="font-mono font-semibold">{withinSd.toFixed(1)}</span></div>
          <input type="range" min={0.4} max={3.0} step={0.1} value={withinSd} onChange={(e) => setWithinSd(Number(e.target.value))} className="w-full" />
        </label>
        <label className="space-y-1">
          <div className="flex justify-between"><span>n / group</span><span className="font-mono font-semibold">{nPerGroup}</span></div>
          <input type="range" min={6} max={60} step={2} value={nPerGroup} onChange={(e) => setNPerGroup(Number(e.target.value))} className="w-full" />
        </label>
      </div>
    </div>
  );
};
