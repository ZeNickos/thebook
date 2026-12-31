import React, { useMemo, useState } from 'react';
import { computeTwoSamplePower, normalPdf } from '../../lib/mathStats';

export const PowerLab: React.FC<{ isDutch?: boolean }> = ({ isDutch = false }) => {
  const [effectD, setEffectD] = useState(0.5);
  const [nPerGroup, setNPerGroup] = useState(40);
  const [alpha, setAlpha] = useState(0.05);
  const [twoTailed, setTwoTailed] = useState(true);

  const res = useMemo(() => computeTwoSamplePower(effectD, nPerGroup, alpha, twoTailed), [
    effectD,
    nPerGroup,
    alpha,
    twoTailed,
  ]);

  const W = 680;
  const H = 250;
  const pad = { l: 36, r: 24, t: 24, b: 34 };
  const iw = W - pad.l - pad.r;
  const ih = H - pad.t - pad.b;
  const xMin = -4;
  const xMax = Math.max(6, res.ncp + 3.5);
  const maxY = 0.45;
  const baseY = pad.t + ih;
  const sx = (x: number) => pad.l + ((x - xMin) / (xMax - xMin)) * iw;
  const sy = (y: number) => pad.t + ih - (y / maxY) * ih;

  const makeCurve = (mean: number) => {
    const pts: string[] = [];
    for (let i = 0; i <= 200; i++) {
      const x = xMin + (i / 200) * (xMax - xMin);
      pts.push(`${i === 0 ? 'M' : 'L'} ${sx(x).toFixed(2)} ${sy(normalPdf(x - mean)).toFixed(2)}`);
    }
    return pts.join(' ');
  };

  const makeArea = (mean: number, fromX: number, toX: number) => {
    const lo = Math.max(xMin, fromX);
    const hi = Math.min(xMax, toX);
    if (hi <= lo) return '';
    const steps = 100;
    let d = `M ${sx(lo).toFixed(2)} ${baseY.toFixed(2)}`;
    for (let i = 0; i <= steps; i++) {
      const x = lo + (i / steps) * (hi - lo);
      d += ` L ${sx(x).toFixed(2)} ${sy(normalPdf(x - mean)).toFixed(2)}`;
    }
    return d + ` L ${sx(hi).toFixed(2)} ${baseY.toFixed(2)} Z`;
  };

  const requiredN = useMemo(() => {
    for (let n = 5; n <= 400; n++) {
      if (computeTwoSamplePower(effectD, n, alpha, twoTailed).power >= 0.8) return n;
    }
    return 400;
  }, [effectD, alpha, twoTailed]);

  return (
    <div className="paper-card rounded-2xl p-6 space-y-5">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h3 className="text-xl font-semibold">
            {isDutch ? 'Power, α & β Visualizer' : 'Statistical Power (α vs β) Lab'}
          </h3>
          <p className="text-sm text-[var(--text-secondary)] mt-1">
            {isDutch
              ? 'Zie direct hoe Cohen’s d, steekproefgrootte n en α de overlap tussen H₀ en H₁ bepalen.'
              : 'Watch how Cohen’s d, sample size n, and α move the overlap between H₀ and H₁.'}
          </p>
        </div>
        <div className="flex gap-3 text-center">
          <div className="rounded-xl px-4 py-2 bg-[var(--accent-soft)] border border-[var(--accent)]/25">
            <div className="text-[10px] uppercase tracking-wider text-[var(--accent)] font-semibold">Power (1 − β)</div>
            <div className="text-lg font-mono font-bold text-[var(--accent)]">{(res.power * 100).toFixed(1)}%</div>
          </div>
          <div className="rounded-xl px-4 py-2 bg-[var(--warm-soft)] border border-[var(--warm)]/25">
            <div className="text-[10px] uppercase tracking-wider text-[var(--warm)] font-semibold">Type II (β)</div>
            <div className="text-lg font-mono font-bold text-[var(--warm)]">{(res.beta * 100).toFixed(1)}%</div>
          </div>
          <div className="rounded-xl px-4 py-2 bg-[var(--bg-subtle)] border border-[var(--border)]">
            <div className="text-[10px] uppercase tracking-wider text-[var(--text-muted)] font-semibold">n for 80%</div>
            <div className="text-lg font-mono font-bold text-[var(--text-primary)]">{requiredN}/grp</div>
          </div>
        </div>
      </div>

      <svg viewBox={`0 0 ${W} ${H}`} className="w-full max-w-[740px] mx-auto block">
        {/* Power shaded under H1 */}
        <path d={makeArea(res.ncp, res.zCrit, xMax)} fill="var(--accent)" opacity={0.28} />
        {/* Beta shaded under H1 */}
        <path d={makeArea(res.ncp, xMin, res.zCrit)} fill="var(--warm)" opacity={0.22} />
        {/* Alpha line */}
        <path d={makeArea(0, res.zCrit, xMax)} fill="var(--danger)" opacity={0.22} />
        {/* Curves */}
        <path d={makeCurve(0)} fill="none" stroke="var(--text-muted)" strokeWidth={2} />
        <path d={makeCurve(res.ncp)} fill="none" stroke="var(--accent)" strokeWidth={2.4} />
        {/* Critical threshold */}
        <line x1={sx(res.zCrit)} y1={pad.t} x2={sx(res.zCrit)} y2={baseY} stroke="var(--danger)" strokeWidth={1.8} strokeDasharray="5 4" />
        <text x={sx(res.zCrit)} y={pad.t - 6} textAnchor="middle" fontSize="11" fill="var(--danger)" className="font-mono font-semibold">
          z_crit={res.zCrit.toFixed(2)}
        </text>
        <text x={sx(0)} y={sy(0.415)} textAnchor="middle" fontSize="12" fill="var(--text-muted)" fontWeight={600}>
          H₀
        </text>
        <text x={sx(Math.min(xMax - 0.5, res.ncp))} y={sy(0.415)} textAnchor="middle" fontSize="12" fill="var(--accent)" fontWeight={600}>
          H₁
        </text>
        <line x1={pad.l} y1={baseY} x2={W - pad.r} y2={baseY} stroke="var(--border-strong)" strokeWidth={1.5} />
      </svg>

      <div className="flex flex-wrap justify-center gap-5 text-xs text-[var(--text-secondary)]">
        <span className="inline-flex items-center gap-1.5">
          <span className="w-3 h-3 rounded-sm" style={{ background: 'var(--accent)', opacity: 0.45 }} />
          Power (1 − β)
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="w-3 h-3 rounded-sm" style={{ background: 'var(--warm)', opacity: 0.45 }} />
          Type II error (β)
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="w-3 h-3 rounded-sm" style={{ background: 'var(--danger)', opacity: 0.45 }} />
          Type I error (α)
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 pt-3 border-t border-[var(--border)]">
        <label className="space-y-1.5 text-xs">
          <div className="flex justify-between">
            <span className="font-medium text-[var(--text-secondary)]">Cohen&apos;s d</span>
            <span className="font-mono font-semibold">{effectD.toFixed(2)}</span>
          </div>
          <input type="range" min={0.15} max={1.4} step={0.05} value={effectD} onChange={(e) => setEffectD(Number(e.target.value))} className="w-full" />
        </label>

        <label className="space-y-1.5 text-xs">
          <div className="flex justify-between">
            <span className="font-medium text-[var(--text-secondary)]">n per group</span>
            <span className="font-mono font-semibold">{nPerGroup}</span>
          </div>
          <input type="range" min={8} max={150} step={2} value={nPerGroup} onChange={(e) => setNPerGroup(Number(e.target.value))} className="w-full" />
        </label>

        <label className="space-y-1.5 text-xs">
          <span className="font-medium text-[var(--text-secondary)] block">α level</span>
          <div className="flex gap-1.5">
            {[0.1, 0.05, 0.01].map((a) => (
              <button
                key={a}
                onClick={() => setAlpha(a)}
                className={`flex-1 py-1 rounded-md font-mono text-xs border cursor-pointer ${
                  alpha === a
                    ? 'bg-[var(--accent)] text-[var(--accent-text)] border-[var(--accent)]'
                    : 'border-[var(--border)] bg-[var(--bg-subtle)] text-[var(--text-secondary)]'
                }`}
              >
                {a}
              </button>
            ))}
          </div>
        </label>

        <label className="space-y-1.5 text-xs">
          <span className="font-medium text-[var(--text-secondary)] block">Test</span>
          <div className="flex gap-1.5">
            <button
              onClick={() => setTwoTailed(true)}
              className={`flex-1 py-1 rounded-md text-xs border cursor-pointer ${
                twoTailed ? 'bg-[var(--accent)] text-[var(--accent-text)] border-[var(--accent)]' : 'border-[var(--border)] bg-[var(--bg-subtle)]'
              }`}
            >
              2-tailed
            </button>
            <button
              onClick={() => setTwoTailed(false)}
              className={`flex-1 py-1 rounded-md text-xs border cursor-pointer ${
                !twoTailed ? 'bg-[var(--accent)] text-[var(--accent-text)] border-[var(--accent)]' : 'border-[var(--border)] bg-[var(--bg-subtle)]'
              }`}
            >
              1-tailed
            </button>
          </div>
        </label>
      </div>
    </div>
  );
};
