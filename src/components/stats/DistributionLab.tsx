import React, { useMemo, useState } from 'react';
import {
  chiSqCdf,
  chiSqPdf,
  fCdf,
  fPdf,
  formatPValue,
  invCdfBisect,
  normalCdf,
  normalInvCdf,
  normalPdf,
  tCdf,
  tPdf,
} from '../../lib/mathStats';

type DistType = 'normal' | 't' | 'chi2' | 'f';

export const DistributionLab: React.FC<{ isDutch?: boolean }> = ({ isDutch = false }) => {
  const [dist, setDist] = useState<DistType>('t');
  const [stat, setStat] = useState<number>(2.1);
  const [df1, setDf1] = useState<number>(24);
  const [df2, setDf2] = useState<number>(57);
  const [alpha, setAlpha] = useState<number>(0.05);
  const [twoTailed, setTwoTailed] = useState<boolean>(true);

  const handleDistChange = (next: DistType) => {
    setDist(next);
    if (next === 'normal') {
      setStat(1.96);
      setTwoTailed(true);
    } else if (next === 't') {
      setDf1(24);
      setStat(2.1);
      setTwoTailed(true);
    } else if (next === 'chi2') {
      setDf1(4);
      setStat(9.5);
      setTwoTailed(false);
    } else {
      setDf1(2);
      setDf2(57);
      setStat(3.6);
      setTwoTailed(false);
    }
  };

  const chart = useMemo(() => {
    const W = 680;
    const H = 260;
    const pad = { l: 42, r: 24, t: 24, b: 34 };
    const iw = W - pad.l - pad.r;
    const ih = H - pad.t - pad.b;

    const isSymmetric = dist === 'normal' || dist === 't';
    const xMin = isSymmetric ? -4.5 : 0.01;
    const xMax =
      dist === 'normal'
        ? 4.5
        : dist === 't'
          ? 4.5
          : dist === 'chi2'
            ? Math.max(16, df1 + 4 * Math.sqrt(2 * df1))
            : Math.max(6, Math.min(18, 4 + 14 / Math.max(1, df1)));

    const pdf = (x: number) => {
      if (dist === 'normal') return normalPdf(x);
      if (dist === 't') return tPdf(x, df1);
      if (dist === 'chi2') return chiSqPdf(x, df1);
      return fPdf(x, df1, df2);
    };
    const cdf = (x: number) => {
      if (dist === 'normal') return normalCdf(x);
      if (dist === 't') return tCdf(x, df1);
      if (dist === 'chi2') return chiSqCdf(x, df1);
      return fCdf(x, df1, df2);
    };

    const steps = 220;
    const pts: { x: number; y: number }[] = [];
    let maxY = 0;
    for (let i = 0; i <= steps; i++) {
      const x = xMin + (i / steps) * (xMax - xMin);
      const y = Number.isFinite(pdf(x)) ? Math.min(pdf(x), 3) : 0;
      if (y > maxY) maxY = y;
      pts.push({ x, y });
    }
    maxY = maxY > 0 ? maxY * 1.12 : 1;

    const sx = (x: number) => pad.l + ((x - xMin) / (xMax - xMin)) * iw;
    const sy = (y: number) => pad.t + ih - (y / maxY) * ih;
    const baseY = pad.t + ih;

    const linePath = pts.map((p, i) => `${i === 0 ? 'M' : 'L'} ${sx(p.x).toFixed(2)} ${sy(p.y).toFixed(2)}`).join(' ');

    const buildArea = (fromX: number, toX: number) => {
      const lo = Math.max(xMin, fromX);
      const hi = Math.min(xMax, toX);
      if (hi <= lo) return '';
      const sub = pts.filter((p) => p.x >= lo && p.x <= hi);
      const coords = [{ x: lo, y: pdf(lo) }, ...sub, { x: hi, y: pdf(hi) }];
      return (
        `M ${sx(lo).toFixed(2)} ${baseY.toFixed(2)} ` +
        coords.map((p) => `L ${sx(p.x).toFixed(2)} ${sy(Math.min(p.y, maxY)).toFixed(2)}`).join(' ') +
        ` L ${sx(hi).toFixed(2)} ${baseY.toFixed(2)} Z`
      );
    };

    let critPos: number;
    if (dist === 'normal') {
      critPos = normalInvCdf(twoTailed ? 1 - alpha / 2 : 1 - alpha);
    } else if (dist === 't') {
      critPos = invCdfBisect((x) => tCdf(x, df1), twoTailed ? 1 - alpha / 2 : 1 - alpha, 0, 12);
    } else if (dist === 'chi2') {
      critPos = invCdfBisect((x) => chiSqCdf(x, df1), 1 - alpha, 0, xMax * 2.5);
    } else {
      critPos = invCdfBisect((x) => fCdf(x, df1, df2), 1 - alpha, 0, xMax * 3);
    }

    const pValue = isSymmetric && twoTailed
      ? Math.max(0, Math.min(1, 2 * (1 - cdf(Math.abs(stat)))))
      : Math.max(0, Math.min(1, 1 - cdf(stat)));

    const reject = pValue < alpha;

    const critAreas: string[] = [];
    critAreas.push(buildArea(critPos, xMax));
    if (isSymmetric && twoTailed) {
      critAreas.push(buildArea(xMin, -critPos));
    }

    const pAreas: string[] = [];
    if (isSymmetric && twoTailed) {
      const a = Math.abs(stat);
      pAreas.push(buildArea(a, xMax));
      pAreas.push(buildArea(xMin, -a));
    } else {
      pAreas.push(buildArea(stat, xMax));
    }

    const ticks: number[] = [];
    const tickCount = 6;
    for (let i = 0; i <= tickCount; i++) {
      ticks.push(xMin + (i / tickCount) * (xMax - xMin));
    }

    return {
      W,
      H,
      pad,
      baseY,
      sx,
      xMin,
      xMax,
      linePath,
      critAreas,
      pAreas,
      critPos,
      pValue,
      reject,
      isSymmetric,
      ticks,
    };
  }, [dist, stat, df1, df2, alpha, twoTailed]);

  const statMax = dist === 'normal' || dist === 't' ? 4.2 : chart.xMax * 0.95;
  const statMin = dist === 'normal' || dist === 't' ? -4.2 : 0.1;

  return (
    <div className="paper-card rounded-2xl p-6 space-y-5">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h3 className="text-xl font-semibold text-[var(--text-primary)]">
            {isDutch ? 'Toetsingsverdelingen & p-waarde Lab' : 'Test Distributions & p-value Lab'}
          </h3>
          <p className="text-sm text-[var(--text-secondary)] mt-1">
            {isDutch
              ? 'Visualiseer kritieke gebieden (α) en de p-waarde voor normale (z), Student’s t, Chi-kwadraat en F-verdelingen.'
              : 'Visualize critical rejection regions (α) and exact p-values across Normal (z), t, Chi-square, and F distributions.'}
          </p>
        </div>

        <div className="flex rounded-lg border border-[var(--border)] bg-[var(--bg-subtle)] p-1 gap-1">
          {(
            [
              ['normal', 'z (Normal)'],
              ['t', "t (Student's)"],
              ['chi2', 'χ²'],
              ['f', 'F (ANOVA)'],
            ] as [DistType, string][]
          ).map(([id, label]) => (
            <button
              key={id}
              onClick={() => handleDistChange(id)}
              className={`px-3 py-1.5 rounded-md text-xs font-medium transition cursor-pointer ${
                dist === id
                  ? 'bg-[var(--bg-card)] text-[var(--accent)] shadow-sm'
                  : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {/* Verdict banner */}
      <div
        className={`rounded-xl px-4 py-3 border flex flex-wrap items-center justify-between gap-3 ${
          chart.reject
            ? 'bg-[var(--success-soft)] border-[var(--success)]/30 text-[var(--success)]'
            : 'bg-[var(--bg-subtle)] border-[var(--border)] text-[var(--text-primary)]'
        }`}
      >
        <div className="flex items-center gap-4 text-sm font-mono">
          <span>
            {dist === 'chi2' ? 'χ²' : dist} = <strong>{stat.toFixed(2)}</strong>
          </span>
          <span>
            {dist === 'chi2' ? 'χ²' : dist}<sub>crit</sub> = <strong>{chart.isSymmetric && twoTailed ? '±' : ''}{chart.critPos.toFixed(2)}</strong>
          </span>
          <span>
            p = <strong>{formatPValue(chart.pValue)}</strong>
          </span>
        </div>
        <div className="text-sm font-semibold">
          {chart.reject
            ? isDutch
              ? `Verwerp H₀ (p < ${alpha})`
              : `Reject H₀ (p < ${alpha})`
            : isDutch
              ? `Behoud H₀ (p ≥ ${alpha})`
              : `Fail to reject H₀ (p ≥ ${alpha})`}
        </div>
      </div>

      {/* Plot */}
      <div className="w-full overflow-x-auto">
        <svg viewBox={`0 0 ${chart.W} ${chart.H}`} className="w-full max-w-[740px] mx-auto block">
          {/* Shaded critical area */}
          {chart.critAreas.map((d, i) => (
            <path key={`c-${i}`} d={d} fill="var(--warm)" opacity={0.22} />
          ))}
          {/* Shaded p-value area */}
          {chart.pAreas.map((d, i) => (
            <path key={`p-${i}`} d={d} fill="var(--accent)" opacity={0.34} />
          ))}
          {/* Curve */}
          <path d={chart.linePath} fill="none" stroke="var(--text-primary)" strokeWidth={2.2} />
          {/* Axis */}
          <line
            x1={chart.pad.l}
            y1={chart.baseY}
            x2={chart.W - chart.pad.r}
            y2={chart.baseY}
            stroke="var(--border-strong)"
            strokeWidth={1.5}
          />
          {/* Ticks */}
          {chart.ticks.map((t, i) => (
            <g key={i} transform={`translate(${chart.sx(t)}, ${chart.baseY})`}>
              <line y2={5} stroke="var(--border-strong)" />
              <text y={20} textAnchor="middle" fontSize="11" fill="var(--text-muted)" className="font-mono">
                {t.toFixed(1)}
              </text>
            </g>
          ))}
          {/* Critical dashed lines */}
          <line
            x1={chart.sx(chart.critPos)}
            y1={chart.pad.t}
            x2={chart.sx(chart.critPos)}
            y2={chart.baseY}
            stroke="var(--warm)"
            strokeWidth={1.5}
            strokeDasharray="4 4"
          />
          {chart.isSymmetric && twoTailed && (
            <line
              x1={chart.sx(-chart.critPos)}
              y1={chart.pad.t}
              x2={chart.sx(-chart.critPos)}
              y2={chart.baseY}
              stroke="var(--warm)"
              strokeWidth={1.5}
              strokeDasharray="4 4"
            />
          )}
          {/* Observed stat line */}
          {stat >= chart.xMin && stat <= chart.xMax && (
            <g>
              <line
                x1={chart.sx(stat)}
                y1={chart.pad.t + 6}
                x2={chart.sx(stat)}
                y2={chart.baseY}
                stroke="var(--accent)"
                strokeWidth={2.5}
              />
              <circle cx={chart.sx(stat)} cy={chart.baseY} r={4.5} fill="var(--accent)" />
              <text
                x={chart.sx(stat)}
                y={chart.pad.t}
                textAnchor="middle"
                fontSize="11"
                fontWeight="600"
                fill="var(--accent)"
                className="font-mono"
              >
                obs={stat.toFixed(2)}
              </text>
            </g>
          )}
        </svg>
      </div>

      {/* Legend */}
      <div className="flex flex-wrap gap-5 text-xs text-[var(--text-secondary)] justify-center">
        <span className="inline-flex items-center gap-1.5">
          <span className="w-3 h-3 rounded-sm" style={{ background: 'var(--warm)', opacity: 0.45 }} />
          {isDutch ? 'Kritiek gebied (α)' : 'Critical region (α)'}
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="w-3 h-3 rounded-sm" style={{ background: 'var(--accent)', opacity: 0.55 }} />
          {isDutch ? 'Geobserveerde p-waarde' : 'Observed p-value area'}
        </span>
      </div>

      {/* Controls */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 pt-2 border-t border-[var(--border)]">
        <label className="space-y-1.5 text-xs">
          <div className="flex justify-between">
            <span className="font-medium text-[var(--text-secondary)]">
              {isDutch ? 'Toetsingsgrootheid' : 'Test statistic'}
            </span>
            <span className="font-mono font-semibold">{stat.toFixed(2)}</span>
          </div>
          <input
            type="range"
            min={statMin}
            max={statMax}
            step={0.05}
            value={Math.min(statMax, Math.max(statMin, stat))}
            onChange={(e) => setStat(Number(e.target.value))}
            className="w-full"
          />
        </label>

        {dist !== 'normal' && (
          <label className="space-y-1.5 text-xs">
            <div className="flex justify-between">
              <span className="font-medium text-[var(--text-secondary)]">
                {dist === 'f' ? 'df₁ (between)' : 'df'}
              </span>
              <span className="font-mono font-semibold">{df1}</span>
            </div>
            <input
              type="range"
              min={1}
              max={dist === 't' ? 80 : dist === 'chi2' ? 20 : 10}
              step={1}
              value={df1}
              onChange={(e) => setDf1(Number(e.target.value))}
              className="w-full"
            />
          </label>
        )}

        {dist === 'f' && (
          <label className="space-y-1.5 text-xs">
            <div className="flex justify-between">
              <span className="font-medium text-[var(--text-secondary)]">df₂ (within)</span>
              <span className="font-mono font-semibold">{df2}</span>
            </div>
            <input
              type="range"
              min={5}
              max={120}
              step={1}
              value={df2}
              onChange={(e) => setDf2(Number(e.target.value))}
              className="w-full"
            />
          </label>
        )}

        <label className="space-y-1.5 text-xs">
          <span className="font-medium text-[var(--text-secondary)] block">α (significance)</span>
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

        {chart.isSymmetric && (
          <label className="space-y-1.5 text-xs">
            <span className="font-medium text-[var(--text-secondary)] block">
              {isDutch ? 'Toetsrichting' : 'Tailedness'}
            </span>
            <div className="flex gap-1.5">
              <button
                onClick={() => setTwoTailed(true)}
                className={`flex-1 py-1 rounded-md text-xs border cursor-pointer ${
                  twoTailed
                    ? 'bg-[var(--accent)] text-[var(--accent-text)] border-[var(--accent)]'
                    : 'border-[var(--border)] bg-[var(--bg-subtle)] text-[var(--text-secondary)]'
                }`}
              >
                {isDutch ? 'Tweezijdig' : 'Two-tailed'}
              </button>
              <button
                onClick={() => setTwoTailed(false)}
                className={`flex-1 py-1 rounded-md text-xs border cursor-pointer ${
                  !twoTailed
                    ? 'bg-[var(--accent)] text-[var(--accent-text)] border-[var(--accent)]'
                    : 'border-[var(--border)] bg-[var(--bg-subtle)] text-[var(--text-secondary)]'
                }`}
              >
                {isDutch ? 'Eenzijdig' : 'One-tailed'}
              </button>
            </div>
          </label>
        )}
      </div>
    </div>
  );
};
