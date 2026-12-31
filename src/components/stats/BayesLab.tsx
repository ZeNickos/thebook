import React, { useMemo, useState } from 'react';
import { betaMedian, betaPdf, correlationCI95, fisherZ, invFisherZ } from '../../lib/mathStats';

const BETA_PRESETS = [
  { id: 'exam', label: 'Tentamen: Beta(9,7) → (27,17)', a0: 9, b0: 7, k: 18, m: 10 },
  { id: 'weak', label: 'Zwakke prior + 15/20', a0: 1, b0: 1, k: 15, m: 5 },
  { id: 'strong', label: 'Sterke prior + 8/10', a0: 20, b0: 20, k: 8, m: 2 },
  { id: 'zeros', label: 'Alles mislukt (0/25)', a0: 3, b0: 6, k: 0, m: 25 },
];

export const BayesLab: React.FC<{ isDutch?: boolean }> = ({ isDutch = true }) => {
  // Panel A: Beta-Binomial
  const [a0, setA0] = useState(9);
  const [b0, setB0] = useState(7);
  const [k, setK] = useState(18);
  const [m, setM] = useState(10);

  // Panel B: Bayes Theorem
  const [pA, setPA] = useState(0.3);
  const [pBGivenA, setPBGivenA] = useState(0.5);
  const [pBGivenNotA, setPBGivenNotA] = useState(1 / 7); // makes P(File) ≈ 0.25 at P(Regen)=0.30

  // Panel C: Fisher Z converter
  const [zInput, setZInput] = useState(-0.27);
  const [ciR, setCiR] = useState(0.75);
  const [ciN, setCiN] = useState(67);

  const betaChart = useMemo(() => {
    const aPost = a0 + k;
    const bPost = b0 + m;
    const aLik = Math.max(1, k + 1);
    const bLik = Math.max(1, m + 1);

    const W = 680;
    const H = 240;
    const pad = { l: 38, r: 22, t: 24, b: 34 };
    const iw = W - pad.l - pad.r;
    const ih = H - pad.t - pad.b;
    const baseY = pad.t + ih;

    const steps = 160;
    const xs: number[] = [];
    const priorY: number[] = [];
    const likY: number[] = [];
    const postY: number[] = [];
    let maxY = 1;

    for (let i = 1; i < steps; i++) {
      const p = i / steps;
      const py = betaPdf(p, a0, b0);
      const ly = betaPdf(p, aLik, bLik);
      const qy = betaPdf(p, aPost, bPost);
      xs.push(p);
      priorY.push(py);
      likY.push(ly);
      postY.push(qy);
      maxY = Math.max(maxY, py, ly, qy);
    }
    maxY *= 1.12;

    const sx = (p: number) => pad.l + p * iw;
    const sy = (y: number) => pad.t + ih - (y / maxY) * ih;
    const toPath = (ys: number[]) =>
      xs.map((p, i) => `${i === 0 ? 'M' : 'L'} ${sx(p).toFixed(2)} ${sy(ys[i]).toFixed(2)}`).join(' ');

    const medPrior = betaMedian(a0, b0);
    const medLik = betaMedian(aLik, bLik);
    const medPost = betaMedian(aPost, bPost);

    return {
      W,
      H,
      pad,
      baseY,
      sx,
      aPost,
      bPost,
      priorPath: toPath(priorY),
      likPath: toPath(likY),
      postPath: toPath(postY),
      medPrior,
      medLik,
      medPost,
    };
  }, [a0, b0, k, m]);

  const pB = pA * pBGivenA + (1 - pA) * pBGivenNotA;
  const pAGivenB = pB > 0 ? (pBGivenA * pA) / pB : 0;

  const rFromZ = invFisherZ(zInput);
  const ci = correlationCI95(ciR, ciN);
  const distLower = ciR - ci.lower;
  const distUpper = ci.upper - ciR;

  return (
    <div className="space-y-5">
      {/* Panel A: Beta-Binomial */}
      <div className="paper-card rounded-2xl p-6 space-y-5">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <h3 className="text-xl font-semibold">
              {isDutch ? 'Bayesiaanse Beta-Binomial Updater' : 'Bayesian Beta-Binomial Updater'}
            </h3>
            <p className="text-sm text-[var(--text-secondary)] mt-1">
              {isDutch
                ? 'Zie live hoe Prior + Data (Likelihood) samensmelten tot de Posterior — en dat de mediaan van de Posterior altijd tussen beide in ligt.'
                : 'Watch how Prior + Data (Likelihood) combine into the Posterior, with the posterior median always sitting in between.'}
            </p>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {BETA_PRESETS.map((pr) => (
              <button
                key={pr.id}
                onClick={() => {
                  setA0(pr.a0);
                  setB0(pr.b0);
                  setK(pr.k);
                  setM(pr.m);
                }}
                className="px-2.5 py-1.5 rounded-lg text-[11px] font-medium border border-[var(--border)] bg-[var(--bg-subtle)] hover:border-[var(--accent)] cursor-pointer"
              >
                {pr.label}
              </button>
            ))}
          </div>
        </div>

        {/* Summary pills */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center">
          <div className="rounded-xl p-3 bg-[var(--bg-subtle)] border border-[var(--border)]">
            <div className="text-[10px] uppercase tracking-wider text-[var(--text-muted)] font-semibold">Prior</div>
            <div className="text-sm font-mono font-bold mt-0.5">Beta({a0}, {b0})</div>
            <div className="text-[11px] font-mono text-[var(--text-muted)]">med = {betaChart.medPrior.toFixed(3)}</div>
          </div>
          <div className="rounded-xl p-3 bg-[var(--warm-soft)] border border-[var(--warm)]/25">
            <div className="text-[10px] uppercase tracking-wider text-[var(--warm)] font-semibold">Data (n = {k + m})</div>
            <div className="text-sm font-mono font-bold text-[var(--warm)] mt-0.5">{k} succ / {m} fail</div>
            <div className="text-[11px] font-mono text-[var(--warm)]/80">lik med = {betaChart.medLik.toFixed(3)}</div>
          </div>
          <div className="rounded-xl p-3 bg-[var(--accent-soft)] border border-[var(--accent)]/25 sm:col-span-2">
            <div className="text-[10px] uppercase tracking-wider text-[var(--accent)] font-semibold">Posterior (compromis)</div>
            <div className="text-base font-mono font-bold text-[var(--accent)] mt-0.5">
              Beta({betaChart.aPost}, {betaChart.bPost})
            </div>
            <div className="text-[11px] font-mono text-[var(--accent)]">
              med = {betaChart.medPost.toFixed(3)} (tussen {Math.min(betaChart.medPrior, betaChart.medLik).toFixed(3)} en {Math.max(betaChart.medPrior, betaChart.medLik).toFixed(3)})
            </div>
          </div>
        </div>

        {/* SVG Plot */}
        <svg viewBox={`0 0 ${betaChart.W} ${betaChart.H}`} className="w-full max-w-[740px] mx-auto block rounded-xl bg-[var(--bg-page)] border border-[var(--border)]">
          {[0, 0.25, 0.5, 0.75, 1].map((p) => (
            <g key={p}>
              <line x1={betaChart.sx(p)} y1={betaChart.pad.t} x2={betaChart.sx(p)} y2={betaChart.baseY} stroke="var(--border)" strokeDasharray="2 4" />
              <text x={betaChart.sx(p)} y={betaChart.baseY + 18} textAnchor="middle" fontSize="10" fill="var(--text-muted)" className="font-mono">
                {p.toFixed(2)}
              </text>
            </g>
          ))}
          <line x1={betaChart.pad.l} y1={betaChart.baseY} x2={betaChart.W - betaChart.pad.r} y2={betaChart.baseY} stroke="var(--border-strong)" strokeWidth={1.4} />

          {/* Prior */}
          <path d={betaChart.priorPath} fill="none" stroke="var(--text-muted)" strokeWidth={2} strokeDasharray="5 4" />
          {/* Likelihood */}
          <path d={betaChart.likPath} fill="none" stroke="var(--warm)" strokeWidth={2} opacity={0.85} />
          {/* Posterior */}
          <path d={betaChart.postPath} fill="none" stroke="var(--accent)" strokeWidth={3} />

          {/* Median markers */}
          <line x1={betaChart.sx(betaChart.medPrior)} y1={betaChart.pad.t} x2={betaChart.sx(betaChart.medPrior)} y2={betaChart.baseY} stroke="var(--text-muted)" strokeDasharray="2 3" opacity={0.7} />
          <line x1={betaChart.sx(betaChart.medLik)} y1={betaChart.pad.t} x2={betaChart.sx(betaChart.medLik)} y2={betaChart.baseY} stroke="var(--warm)" strokeDasharray="2 3" opacity={0.7} />
          <line x1={betaChart.sx(betaChart.medPost)} y1={betaChart.pad.t} x2={betaChart.sx(betaChart.medPost)} y2={betaChart.baseY} stroke="var(--accent)" strokeWidth={1.8} />
        </svg>

        <div className="flex flex-wrap justify-center gap-5 text-xs text-[var(--text-secondary)]">
          <span className="inline-flex items-center gap-1.5">
            <span className="w-4 border-t-2 border-dashed border-[var(--text-muted)]" /> Prior
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="w-4 border-t-2 border-[var(--warm)]" /> Likelihood (data)
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="w-4 border-t-[3px] border-[var(--accent)]" /> Posterior
          </span>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 pt-2 border-t border-[var(--border)] text-xs">
          <label className="space-y-1">
            <div className="flex justify-between"><span>Prior α₀</span><span className="font-mono font-semibold">{a0}</span></div>
            <input type="range" min={1} max={30} value={a0} onChange={(e) => setA0(Number(e.target.value))} className="w-full" />
          </label>
          <label className="space-y-1">
            <div className="flex justify-between"><span>Prior β₀</span><span className="font-mono font-semibold">{b0}</span></div>
            <input type="range" min={1} max={30} value={b0} onChange={(e) => setB0(Number(e.target.value))} className="w-full" />
          </label>
          <label className="space-y-1">
            <div className="flex justify-between"><span>Successen (k)</span><span className="font-mono font-semibold">{k}</span></div>
            <input type="range" min={0} max={40} value={k} onChange={(e) => setK(Number(e.target.value))} className="w-full" />
          </label>
          <label className="space-y-1">
            <div className="flex justify-between"><span>Mislukkingen (m)</span><span className="font-mono font-semibold">{m}</span></div>
            <input type="range" min={0} max={40} value={m} onChange={(e) => setM(Number(e.target.value))} className="w-full" />
          </label>
        </div>
      </div>

      {/* Panel B & C side-by-side */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {/* Regel van Bayes */}
        <div className="paper-card rounded-2xl p-5 space-y-4">
          <div className="flex items-start justify-between gap-2">
            <div>
              <h4 className="text-lg font-semibold">Regel van Bayes Rekenhulp</h4>
              <p className="text-xs text-[var(--text-secondary)]">Preset: Regen (30%), File|Regen (50%), File (25%) → 60%</p>
            </div>
            <button
              onClick={() => {
                setPA(0.3);
                setPBGivenA(0.5);
                setPBGivenNotA(1 / 7);
              }}
              className="px-2.5 py-1 rounded-md border border-[var(--border)] bg-[var(--bg-subtle)] text-[11px] font-medium cursor-pointer"
            >
              Regen &amp; File
            </button>
          </div>

          <div className="rounded-xl bg-[var(--accent-soft)] border border-[var(--accent)]/25 p-3.5 text-center font-mono">
            <div className="text-[11px] text-[var(--accent)] uppercase tracking-wider font-semibold">P(A | B) = P(B|A)·P(A) / P(B)</div>
            <div className="text-2xl font-bold text-[var(--accent)] mt-1">{(pAGivenB * 100).toFixed(1)}%</div>
            <div className="text-[11px] text-[var(--text-secondary)] mt-0.5">P(B) = {(pB * 100).toFixed(1)}%</div>
          </div>

          <div className="space-y-2.5 text-xs">
            <label className="block space-y-1">
              <div className="flex justify-between"><span>P(A) — bijv. Regen</span><span className="font-mono font-semibold">{(pA * 100).toFixed(0)}%</span></div>
              <input type="range" min={0.01} max={0.99} step={0.01} value={pA} onChange={(e) => setPA(Number(e.target.value))} className="w-full" />
            </label>
            <label className="block space-y-1">
              <div className="flex justify-between"><span>P(B | A) — bijv. File als regen</span><span className="font-mono font-semibold">{(pBGivenA * 100).toFixed(0)}%</span></div>
              <input type="range" min={0} max={1} step={0.01} value={pBGivenA} onChange={(e) => setPBGivenA(Number(e.target.value))} className="w-full" />
            </label>
            <label className="block space-y-1">
              <div className="flex justify-between"><span>P(B | ¬A) — bijv. File zonder regen</span><span className="font-mono font-semibold">{(pBGivenNotA * 100).toFixed(1)}%</span></div>
              <input type="range" min={0} max={1} step={0.005} value={pBGivenNotA} onChange={(e) => setPBGivenNotA(Number(e.target.value))} className="w-full" />
            </label>
          </div>
        </div>

        {/* Fisher Z Converter & Asymmetric CI */}
        <div className="paper-card rounded-2xl p-5 space-y-4">
          <div>
            <h4 className="text-lg font-semibold">Fisher’s Z &amp; Asymmetrisch BI voor ρ</h4>
            <p className="text-xs text-[var(--text-secondary)]">
              Reken r<sub>Z</sub> ↔ r om en zie waarom het 95%-BI rond r <strong>scheef</strong> is!
            </p>
          </div>

          <div className="rounded-xl bg-[var(--bg-subtle)] border border-[var(--border)] p-3.5 space-y-2">
            <label className="block space-y-1 text-xs">
              <div className="flex justify-between">
                <span>Fisher r<sub>Z</sub> = ½ ln((1+r)/(1−r))</span>
                <span className="font-mono font-bold text-[var(--accent)]">r = {rFromZ.toFixed(3)}</span>
              </div>
              <input type="range" min={-2.0} max={2.0} step={0.01} value={zInput} onChange={(e) => setZInput(Number(e.target.value))} className="w-full" />
            </label>
            <div className="flex justify-between items-center text-[11px] font-mono text-[var(--text-muted)]">
              <span>r<sub>Z</sub> = {zInput.toFixed(2)} → r = tanh({zInput.toFixed(2)}) = {rFromZ.toFixed(3)}</span>
              <button onClick={() => setZInput(-0.27)} className="text-[var(--accent)] underline cursor-pointer">
                Tentamen (−0.27)
              </button>
            </div>
          </div>

          <div className="rounded-xl bg-[var(--warm-soft)] border border-[var(--warm)]/25 p-3.5 space-y-2 text-xs">
            <div className="flex justify-between font-mono font-semibold text-[var(--warm)]">
              <span>95%-BI voor ρ (n={ciN}, r={ciR.toFixed(2)})</span>
              <span>[{ci.lower.toFixed(3)}; {ci.upper.toFixed(3)}]</span>
            </div>
            <div className="text-[11px] font-mono text-[var(--text-secondary)]">
              Afstand links: −{distLower.toFixed(3)} · Afstand rechts: +{distUpper.toFixed(3)} (niet symmetrisch!)
            </div>
            <div className="grid grid-cols-2 gap-2 pt-1">
              <label className="space-y-0.5">
                <span className="text-[10px]">r = {ciR.toFixed(2)}</span>
                <input type="range" min={-0.9} max={0.9} step={0.05} value={ciR} onChange={(e) => setCiR(Number(e.target.value))} className="w-full" />
              </label>
              <label className="space-y-0.5">
                <span className="text-[10px]">n = {ciN} (z={fisherZ(ciR).toFixed(2)})</span>
                <input type="range" min={10} max={200} step={1} value={ciN} onChange={(e) => setCiN(Number(e.target.value))} className="w-full" />
              </label>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
