import React, { useMemo, useState } from 'react';
import { computeRegression, formatPValue } from '../../lib/mathStats';

interface Point {
  x: number;
  y: number;
  outlier?: boolean;
}

const PRESETS: Record<string, { label: string; xLabel: string; yLabel: string; points: Point[] }> = {
  study: {
    label: 'Studie-uren vs. Cijfer',
    xLabel: 'Studie-uren / week',
    yLabel: 'Tentamencijfer',
    points: [
      { x: 1.5, y: 4.8 }, { x: 2.2, y: 5.3 }, { x: 3.0, y: 5.6 }, { x: 3.8, y: 6.2 },
      { x: 4.5, y: 6.1 }, { x: 5.2, y: 6.9 }, { x: 6.0, y: 7.4 }, { x: 6.8, y: 7.2 },
      { x: 7.4, y: 8.1 }, { x: 8.2, y: 8.5 }, { x: 8.8, y: 8.2 }, { x: 9.2, y: 9.1 },
    ],
  },
  stress: {
    label: 'Stress vs. Slaapkwaliteit',
    xLabel: 'Stressniveau (1–10)',
    yLabel: 'Slaapkwaliteit (1–10)',
    points: [
      { x: 1.5, y: 8.8 }, { x: 2.4, y: 8.1 }, { x: 3.0, y: 7.8 }, { x: 4.0, y: 7.0 },
      { x: 4.6, y: 6.8 }, { x: 5.5, y: 6.1 }, { x: 6.2, y: 5.4 }, { x: 7.0, y: 4.9 },
      { x: 7.8, y: 4.3 }, { x: 8.5, y: 3.8 }, { x: 9.1, y: 3.2 },
    ],
  },
};

export const RegressionLab: React.FC<{ isDutch?: boolean }> = ({ isDutch = false }) => {
  const [presetKey, setPresetKey] = useState<string>('study');
  const [points, setPoints] = useState<Point[]>(PRESETS.study.points);
  const [showResiduals, setShowResiduals] = useState(true);
  const [withOutlier, setWithOutlier] = useState(false);

  const activePoints = useMemo(
    () => (withOutlier ? [...points, { x: 9.3, y: 2.2, outlier: true }] : points),
    [points, withOutlier]
  );

  const reg = useMemo(() => computeRegression(activePoints), [activePoints]);
  const meta = PRESETS[presetKey];

  const W = 640;
  const H = 300;
  const pad = { l: 48, r: 24, t: 20, b: 40 };
  const iw = W - pad.l - pad.r;
  const ih = H - pad.t - pad.b;
  const sx = (x: number) => pad.l + (x / 10) * iw;
  const sy = (y: number) => pad.t + ih - (y / 10) * ih;

  const handleSvgClick = (e: React.MouseEvent<SVGSVGElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = ((e.clientX - rect.left) / rect.width) * W;
    const py = ((e.clientY - rect.top) / rect.height) * H;
    const x = ((px - pad.l) / iw) * 10;
    const y = ((pad.t + ih - py) / ih) * 10;
    if (x >= 0 && x <= 10 && y >= 0 && y <= 10) {
      setPoints((prev) => [...prev, { x: Math.round(x * 10) / 10, y: Math.round(y * 10) / 10 }]);
    }
  };

  return (
    <div className="paper-card rounded-2xl p-6 space-y-5">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h3 className="text-xl font-semibold">
            {isDutch ? 'Correlatie & OLS Regressie Lab' : 'Correlation & OLS Regression Lab'}
          </h3>
          <p className="text-sm text-[var(--text-secondary)] mt-1">
            {isDutch
              ? 'Klik ergens in de grafiek om zelf een datapunt toe te voegen, of zet een uitbijter aan!'
              : 'Click anywhere in the scatter plot to add data points, or toggle an outlier to see leverage in action.'}
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {Object.entries(PRESETS).map(([k, p]) => (
            <button
              key={k}
              onClick={() => {
                setPresetKey(k);
                setPoints(p.points);
                setWithOutlier(false);
              }}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium border cursor-pointer ${
                presetKey === k
                  ? 'bg-[var(--accent)] text-[var(--accent-text)] border-[var(--accent)]'
                  : 'bg-[var(--bg-subtle)] text-[var(--text-secondary)] border-[var(--border)]'
              }`}
            >
              {p.label}
            </button>
          ))}
        </div>
      </div>

      {/* Live metrics */}
      {reg && (
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <div className="rounded-xl p-3 bg-[var(--bg-subtle)] border border-[var(--border)]">
            <div className="text-[10px] uppercase tracking-wider text-[var(--text-muted)] font-semibold">Pearson r</div>
            <div className="text-lg font-mono font-bold text-[var(--accent)]">{reg.r.toFixed(3)}</div>
          </div>
          <div className="rounded-xl p-3 bg-[var(--bg-subtle)] border border-[var(--border)]">
            <div className="text-[10px] uppercase tracking-wider text-[var(--text-muted)] font-semibold">R² (explained)</div>
            <div className="text-lg font-mono font-bold">{(reg.r2 * 100).toFixed(1)}%</div>
          </div>
          <div className="rounded-xl p-3 bg-[var(--bg-subtle)] border border-[var(--border)]">
            <div className="text-[10px] uppercase tracking-wider text-[var(--text-muted)] font-semibold">Equation</div>
            <div className="text-sm font-mono font-bold mt-1">
              Ŷ = {reg.b0.toFixed(2)} {reg.b1 >= 0 ? '+' : '−'} {Math.abs(reg.b1).toFixed(2)}X
            </div>
          </div>
          <div className="rounded-xl p-3 bg-[var(--bg-subtle)] border border-[var(--border)]">
            <div className="text-[10px] uppercase tracking-wider text-[var(--text-muted)] font-semibold">
              t({reg.df}) / p
            </div>
            <div className="text-sm font-mono font-bold mt-1">
              {reg.tStat.toFixed(2)} ({formatPValue(reg.pValue)})
            </div>
          </div>
        </div>
      )}

      {/* Scatter plot */}
      <svg
        viewBox={`0 0 ${W} ${H}`}
        onClick={handleSvgClick}
        className="w-full max-w-[680px] mx-auto block rounded-xl border border-[var(--border)] bg-[var(--bg-page)] cursor-crosshair"
      >
        {[0, 2, 4, 6, 8, 10].map((v) => (
          <g key={v}>
            <line x1={sx(v)} y1={pad.t} x2={sx(v)} y2={pad.t + ih} stroke="var(--border)" strokeDasharray="2 4" />
            <line x1={pad.l} y1={sy(v)} x2={pad.l + iw} y2={sy(v)} stroke="var(--border)" strokeDasharray="2 4" />
            <text x={sx(v)} y={pad.t + ih + 16} textAnchor="middle" fontSize="10" fill="var(--text-muted)" className="font-mono">
              {v}
            </text>
            <text x={pad.l - 10} y={sy(v) + 3} textAnchor="end" fontSize="10" fill="var(--text-muted)" className="font-mono">
              {v}
            </text>
          </g>
        ))}

        {/* Axes */}
        <line x1={pad.l} y1={pad.t + ih} x2={pad.l + iw} y2={pad.t + ih} stroke="var(--border-strong)" strokeWidth={1.5} />
        <line x1={pad.l} y1={pad.t} x2={pad.l} y2={pad.t + ih} stroke="var(--border-strong)" strokeWidth={1.5} />

        {/* Residual vertical lines */}
        {reg &&
          showResiduals &&
          activePoints.map((p, i) => {
            const yhat = reg.b0 + reg.b1 * p.x;
            return (
              <line
                key={`res-${i}`}
                x1={sx(p.x)}
                y1={sy(p.y)}
                x2={sx(p.x)}
                y2={sy(Math.max(0, Math.min(10, yhat)))}
                stroke={p.outlier ? 'var(--danger)' : 'var(--warm)'}
                strokeWidth={1.4}
                strokeDasharray="3 3"
                opacity={0.7}
              />
            );
          })}

        {/* Regression line */}
        {reg && (
          <line
            x1={sx(0)}
            y1={sy(Math.max(-2, Math.min(12, reg.b0)))}
            x2={sx(10)}
            y2={sy(Math.max(-2, Math.min(12, reg.b0 + reg.b1 * 10)))}
            stroke="var(--accent)"
            strokeWidth={2.6}
          />
        )}

        {/* Points */}
        {activePoints.map((p, i) => (
          <circle
            key={i}
            cx={sx(p.x)}
            cy={sy(p.y)}
            r={p.outlier ? 7 : 5.5}
            fill={p.outlier ? 'var(--danger)' : 'var(--accent)'}
            stroke="var(--bg-card)"
            strokeWidth={1.8}
          />
        ))}

        {/* Labels */}
        <text x={pad.l + iw / 2} y={H - 6} textAnchor="middle" fontSize="11" fill="var(--text-secondary)">
          {meta.xLabel}
        </text>
        <text
          transform={`translate(14, ${pad.t + ih / 2}) rotate(-90)`}
          textAnchor="middle"
          fontSize="11"
          fill="var(--text-secondary)"
        >
          {meta.yLabel}
        </text>
      </svg>

      <div className="flex flex-wrap items-center justify-between gap-3 text-xs">
        <div className="flex flex-wrap gap-3">
          <label className="inline-flex items-center gap-2 cursor-pointer text-[var(--text-secondary)]">
            <input type="checkbox" checked={showResiduals} onChange={(e) => setShowResiduals(e.target.checked)} />
            {isDutch ? 'Toon residuen (foutlijnen)' : 'Show residual lines'}
          </label>
          <label className="inline-flex items-center gap-2 cursor-pointer text-[var(--danger)] font-medium">
            <input type="checkbox" checked={withOutlier} onChange={(e) => setWithOutlier(e.target.checked)} />
            {isDutch ? 'Voeg extreme uitbijter toe' : 'Toggle extreme outlier'}
          </label>
        </div>
        <button
          onClick={() => {
            setPoints(PRESETS[presetKey].points);
            setWithOutlier(false);
          }}
          className="px-3 py-1 rounded-md border border-[var(--border)] bg-[var(--bg-subtle)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer"
        >
          Reset points
        </button>
      </div>
    </div>
  );
};
