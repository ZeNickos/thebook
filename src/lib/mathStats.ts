// Numerically accurate pure-TypeScript statistical distributions & tests (zero extra deps)

const SQRT_2PI = Math.sqrt(2 * Math.PI);

export function erf(x: number): number {
  const sign = x < 0 ? -1 : 1;
  const ax = Math.abs(x);
  const t = 1 / (1 + 0.3275911 * ax);
  const a1 = 0.254829592;
  const a2 = -0.284496736;
  const a3 = 1.421413741;
  const a4 = -1.453152027;
  const a5 = 1.061405429;
  const poly = ((((a5 * t + a4) * t + a3) * t + a2) * t + a1) * t;
  return sign * (1 - poly * Math.exp(-ax * ax));
}

export function normalPdf(z: number): number {
  return Math.exp(-0.5 * z * z) / SQRT_2PI;
}

export function normalCdf(z: number): number {
  return 0.5 * (1 + erf(z / Math.SQRT2));
}

// Acklam's rational approximation for standard normal inverse CDF
export function normalInvCdf(p: number): number {
  if (p <= 0) return -Infinity;
  if (p >= 1) return Infinity;
  const a = [
    -3.969683028665376e1, 2.209460984245205e2, -2.759285104469687e2,
    1.38357751867269e2, -3.066479806614716e1, 2.506628277459239,
  ];
  const b = [
    -5.447609879822406e1, 1.615858368580409e2, -1.556989798598866e2,
    6.680131188771972e1, -1.328068155288572e1,
  ];
  const c = [
    -7.784894002430293e-3, -3.223964580411365e-1, -2.400758277161838,
    -2.549732539343734, 4.374664141464968, 2.938163982698783,
  ];
  const d = [7.784695709041462e-3, 3.224671290700398e-1, 2.445134137142996, 3.754408661907416];
  const plow = 0.02425;
  const phigh = 1 - plow;

  if (p < plow) {
    const q = Math.sqrt(-2 * Math.log(p));
    return (((((c[0] * q + c[1]) * q + c[2]) * q + c[3]) * q + c[4]) * q + c[5]) /
      ((((d[0] * q + d[1]) * q + d[2]) * q + d[3]) * q + 1);
  }
  if (p <= phigh) {
    const q = p - 0.5;
    const r = q * q;
    return ((((((a[0] * r + a[1]) * r + a[2]) * r + a[3]) * r + a[4]) * r + a[5]) * q) /
      (((((b[0] * r + b[1]) * r + b[2]) * r + b[3]) * r + b[4]) * r + 1);
  }
  const q = Math.sqrt(-2 * Math.log(1 - p));
  return -(((((c[0] * q + c[1]) * q + c[2]) * q + c[3]) * q + c[4]) * q + c[5]) /
    ((((d[0] * q + d[1]) * q + d[2]) * q + d[3]) * q + 1);
}

// Lanczos approximation for ln(Gamma(z))
export function logGamma(z: number): number {
  const p = [
    676.5203681218851, -1259.1392167224028, 771.32342877765313,
    -176.61502916214059, 12.507343278686905, -0.13857109526572012,
    9.9843695780195716e-6, 1.5056327351493116e-7,
  ];
  if (z < 0.5) {
    return Math.log(Math.PI) - Math.log(Math.sin(Math.PI * z)) - logGamma(1 - z);
  }
  const zm = z - 1;
  let x = 0.99999999999980993;
  for (let i = 0; i < p.length; i++) {
    x += p[i] / (zm + i + 1);
  }
  const t = zm + p.length - 0.5;
  return 0.5 * Math.log(2 * Math.PI) + (zm + 0.5) * Math.log(t) - t + Math.log(x);
}

function betacf(a: number, b: number, x: number): number {
  const maxIter = 200;
  const eps = 3e-7;
  const fpmin = 1e-30;
  const qab = a + b;
  const qap = a + 1;
  const qam = a - 1;
  let c = 1;
  let d = 1 - (qab * x) / qap;
  if (Math.abs(d) < fpmin) d = fpmin;
  d = 1 / d;
  let h = d;
  for (let m = 1; m <= maxIter; m++) {
    const m2 = 2 * m;
    let aa = (m * (b - m) * x) / ((qam + m2) * (a + m2));
    d = 1 + aa * d;
    if (Math.abs(d) < fpmin) d = fpmin;
    c = 1 + aa / c;
    if (Math.abs(c) < fpmin) c = fpmin;
    d = 1 / d;
    h *= d * c;
    aa = (-(a + m) * (qab + m) * x) / ((a + m2) * (qap + m2));
    d = 1 + aa * d;
    if (Math.abs(d) < fpmin) d = fpmin;
    c = 1 + aa / c;
    if (Math.abs(c) < fpmin) c = fpmin;
    d = 1 / d;
    const del = d * c;
    h *= del;
    if (Math.abs(del - 1) < eps) break;
  }
  return h;
}

export function regIncompleteBeta(a: number, b: number, x: number): number {
  if (x <= 0) return 0;
  if (x >= 1) return 1;
  const bt = Math.exp(logGamma(a + b) - logGamma(a) - logGamma(b) + a * Math.log(x) + b * Math.log(1 - x));
  if (x < (a + 1) / (a + b + 2)) {
    return (bt * betacf(a, b, x)) / a;
  }
  return 1 - (bt * betacf(b, a, 1 - x)) / b;
}

function regIncompleteGammaLower(a: number, x: number): number {
  if (x <= 0) return 0;
  if (x < a + 1) {
    let ap = a;
    let sum = 1 / a;
    let del = sum;
    for (let n = 1; n <= 200; n++) {
      ap += 1;
      del *= x / ap;
      sum += del;
      if (Math.abs(del) < Math.abs(sum) * 1e-8) break;
    }
    return sum * Math.exp(-x + a * Math.log(x) - logGamma(a));
  }
  let b = x + 1 - a;
  let c = 1 / 1e-30;
  let d = 1 / b;
  let h = d;
  for (let i = 1; i <= 200; i++) {
    const an = -i * (i - a);
    b += 2;
    d = an * d + b;
    if (Math.abs(d) < 1e-30) d = 1e-30;
    c = b + an / c;
    if (Math.abs(c) < 1e-30) c = 1e-30;
    d = 1 / d;
    const del = d * c;
    h *= del;
    if (Math.abs(del - 1) < 1e-8) break;
  }
  const upper = Math.exp(-x + a * Math.log(x) - logGamma(a)) * h;
  return Math.max(0, Math.min(1, 1 - upper));
}

// Student's t distribution
export function tPdf(t: number, df: number): number {
  const num = logGamma((df + 1) / 2);
  const den = 0.5 * Math.log(df * Math.PI) + logGamma(df / 2);
  return Math.exp(num - den - ((df + 1) / 2) * Math.log(1 + (t * t) / df));
}

export function tCdf(t: number, df: number): number {
  const x = df / (df + t * t);
  const ib = regIncompleteBeta(df / 2, 0.5, x);
  return t >= 0 ? 1 - 0.5 * ib : 0.5 * ib;
}

// Chi-square distribution
export function chiSqPdf(x: number, df: number): number {
  if (x <= 0) return df === 2 ? 0.5 : 0;
  const k = df / 2;
  return Math.exp((k - 1) * Math.log(x) - x / 2 - k * Math.log(2) - logGamma(k));
}

export function chiSqCdf(x: number, df: number): number {
  if (x <= 0) return 0;
  return regIncompleteGammaLower(df / 2, x / 2);
}

// F distribution
export function fPdf(x: number, d1: number, d2: number): number {
  if (x <= 0) return 0;
  const num = 0.5 * (d1 * Math.log(d1) + d2 * Math.log(d2)) + (d1 / 2 - 1) * Math.log(x);
  const den =
    logGamma(d1 / 2) +
    logGamma(d2 / 2) -
    logGamma((d1 + d2) / 2) +
    ((d1 + d2) / 2) * Math.log(d1 * x + d2);
  return Math.exp(num - den);
}

export function fCdf(x: number, d1: number, d2: number): number {
  if (x <= 0) return 0;
  const u = (d1 * x) / (d1 * x + d2);
  return regIncompleteBeta(d1 / 2, d2 / 2, u);
}

// Generic bisection inverse CDF for smooth plotting of critical values
export function invCdfBisect(cdfFn: (x: number) => number, targetP: number, lo: number, hi: number): number {
  let a = lo;
  let b = hi;
  for (let i = 0; i < 60; i++) {
    const mid = 0.5 * (a + b);
    if (cdfFn(mid) < targetP) a = mid;
    else b = mid;
  }
  return 0.5 * (a + b);
}

export function formatPValue(p: number): string {
  if (p < 0.001) return '< .001';
  return p.toFixed(3).replace(/^0/, '');
}

// Simple OLS Linear Regression
export interface RegressionResult {
  n: number;
  meanX: number;
  meanY: number;
  sdX: number;
  sdY: number;
  r: number;
  r2: number;
  b0: number;
  b1: number;
  seSlope: number;
  tStat: number;
  df: number;
  pValue: number;
  ssResidual: number;
  ssTotal: number;
}

export function computeRegression(points: { x: number; y: number }[]): RegressionResult | null {
  const n = points.length;
  if (n < 3) return null;
  const meanX = points.reduce((s, p) => s + p.x, 0) / n;
  const meanY = points.reduce((s, p) => s + p.y, 0) / n;
  let sxx = 0;
  let syy = 0;
  let sxy = 0;
  for (const p of points) {
    const dx = p.x - meanX;
    const dy = p.y - meanY;
    sxx += dx * dx;
    syy += dy * dy;
    sxy += dx * dy;
  }
  if (sxx === 0 || syy === 0) return null;
  const b1 = sxy / sxx;
  const b0 = meanY - b1 * meanX;
  const r = sxy / Math.sqrt(sxx * syy);
  const r2 = r * r;
  let ssResidual = 0;
  for (const p of points) {
    const err = p.y - (b0 + b1 * p.x);
    ssResidual += err * err;
  }
  const df = n - 2;
  const mse = ssResidual / df;
  const seSlope = Math.sqrt(mse / sxx);
  const tStat = seSlope > 0 ? b1 / seSlope : 0;
  const pValue = Math.min(1, 2 * (1 - tCdf(Math.abs(tStat), df)));

  return {
    n,
    meanX,
    meanY,
    sdX: Math.sqrt(sxx / (n - 1)),
    sdY: Math.sqrt(syy / (n - 1)),
    r,
    r2,
    b0,
    b1,
    seSlope,
    tStat,
    df,
    pValue,
    ssResidual,
    ssTotal: syy,
  };
}

// One-Way ANOVA from summary groups
export interface AnovaGroup {
  name: string;
  mean: number;
  sd: number;
  n: number;
}

export interface AnovaResult {
  k: number;
  totalN: number;
  grandMean: number;
  ssBetween: number;
  ssWithin: number;
  ssTotal: number;
  dfBetween: number;
  dfWithin: number;
  msBetween: number;
  msWithin: number;
  fStat: number;
  pValue: number;
  etaSquared: number;
}

export function computeOneWayAnova(groups: AnovaGroup[]): AnovaResult {
  const k = groups.length;
  const totalN = groups.reduce((s, g) => s + g.n, 0);
  const grandMean = groups.reduce((s, g) => s + g.n * g.mean, 0) / totalN;
  const ssBetween = groups.reduce((s, g) => s + g.n * (g.mean - grandMean) ** 2, 0);
  const ssWithin = groups.reduce((s, g) => s + (g.n - 1) * g.sd * g.sd, 0);
  const ssTotal = ssBetween + ssWithin;
  const dfBetween = k - 1;
  const dfWithin = totalN - k;
  const msBetween = ssBetween / dfBetween;
  const msWithin = ssWithin / dfWithin;
  const fStat = msWithin > 0 ? msBetween / msWithin : 0;
  const pValue = Math.max(0, Math.min(1, 1 - fCdf(fStat, dfBetween, dfWithin)));
  const etaSquared = ssTotal > 0 ? ssBetween / ssTotal : 0;

  return {
    k,
    totalN,
    grandMean,
    ssBetween,
    ssWithin,
    ssTotal,
    dfBetween,
    dfWithin,
    msBetween,
    msWithin,
    fStat,
    pValue,
    etaSquared,
  };
}

// Two-independent-groups power calculation (normal approximation to t)
export function computeTwoSamplePower(d: number, nPerGroup: number, alpha: number, twoTailed: boolean) {
  const se = Math.sqrt(2 / Math.max(2, nPerGroup));
  const ncp = Math.abs(d) / se;
  const zCrit = twoTailed ? normalInvCdf(1 - alpha / 2) : normalInvCdf(1 - alpha);
  const beta = twoTailed
    ? normalCdf(zCrit - ncp) - normalCdf(-zCrit - ncp)
    : normalCdf(zCrit - ncp);
  const power = Math.max(0, Math.min(1, 1 - beta));
  return { zCrit, ncp, beta, power };
}

// Balanced 2x2 Two-Way ANOVA (I=2, J=2, N=4n)
export interface TwoWayAnovaResult {
  rowMeans: [number, number];
  colMeans: [number, number];
  grandMean: number;
  mainEffectA: number;
  mainEffectB: number;
  interactionDeviation: number;
  practicalRatio: number;
  dfA: number;
  dfB: number;
  dfAB: number;
  dfError: number;
  dfTotal: number;
  ssA: number;
  ssB: number;
  ssAB: number;
  ssModel: number;
  ssError: number;
  ssTotal: number;
  msA: number;
  msB: number;
  msAB: number;
  msError: number;
  fA: number;
  fB: number;
  fAB: number;
  pA: number;
  pB: number;
  pAB: number;
  rSquared: number;
}

export function computeTwoWayAnova(
  means: [[number, number], [number, number]],
  sp: number,
  nPerCell: number
): TwoWayAnovaResult {
  const I = 2;
  const J = 2;
  const n = Math.max(2, Math.round(nPerCell));
  const N = I * J * n;

  const rowMeans: [number, number] = [
    (means[0][0] + means[0][1]) / 2,
    (means[1][0] + means[1][1]) / 2,
  ];
  const colMeans: [number, number] = [
    (means[0][0] + means[1][0]) / 2,
    (means[0][1] + means[1][1]) / 2,
  ];
  const grandMean = (rowMeans[0] + rowMeans[1]) / 2;

  const ssA = J * n * ((rowMeans[0] - grandMean) ** 2 + (rowMeans[1] - grandMean) ** 2);
  const ssB = I * n * ((colMeans[0] - grandMean) ** 2 + (colMeans[1] - grandMean) ** 2);

  let ssAB = 0;
  for (let i = 0; i < I; i++) {
    for (let j = 0; j < J; j++) {
      const dev = means[i][j] - rowMeans[i] - colMeans[j] + grandMean;
      ssAB += n * dev * dev;
    }
  }

  const dfA = I - 1;
  const dfB = J - 1;
  const dfAB = (I - 1) * (J - 1);
  const dfError = N - I * J;
  const dfTotal = N - 1;

  const msError = Math.max(1e-9, sp * sp);
  const ssError = dfError * msError;
  const ssModel = ssA + ssB + ssAB;
  const ssTotal = ssModel + ssError;

  const msA = ssA / dfA;
  const msB = ssB / dfB;
  const msAB = ssAB / dfAB;

  const fA = msA / msError;
  const fB = msB / msError;
  const fAB = msAB / msError;

  const pA = Math.max(0, Math.min(1, 1 - fCdf(fA, dfA, dfError)));
  const pB = Math.max(0, Math.min(1, 1 - fCdf(fB, dfB, dfError)));
  const pAB = Math.max(0, Math.min(1, 1 - fCdf(fAB, dfAB, dfError)));

  const mainEffectA = rowMeans[0] - rowMeans[1];
  const mainEffectB = colMeans[0] - colMeans[1];
  // Deviation of each condition's simple effect from the marginal main effect (matches §13.2: 18 vs 15 -> ±3 bpm)
  const interactionDeviation = Math.abs((means[0][0] - means[1][0]) - mainEffectA);
  const practicalRatio = sp > 0 ? interactionDeviation / sp : 0;
  const rSquared = ssTotal > 0 ? ssModel / ssTotal : 0;

  return {
    rowMeans,
    colMeans,
    grandMean,
    mainEffectA,
    mainEffectB,
    interactionDeviation,
    practicalRatio,
    dfA,
    dfB,
    dfAB,
    dfError,
    dfTotal,
    ssA,
    ssB,
    ssAB,
    ssModel,
    ssError,
    ssTotal,
    msA,
    msB,
    msAB,
    msError,
    fA,
    fB,
    fAB,
    pA,
    pB,
    pAB,
    rSquared,
  };
}

// Beta distribution helpers (for Bayesian Beta-Binomial updating)
export function betaPdf(p: number, alpha: number, beta: number): number {
  if (p <= 0 || p >= 1) return 0;
  const logB = logGamma(alpha) + logGamma(beta) - logGamma(alpha + beta);
  return Math.exp((alpha - 1) * Math.log(p) + (beta - 1) * Math.log(1 - p) - logB);
}

export function betaCdf(p: number, alpha: number, beta: number): number {
  if (p <= 0) return 0;
  if (p >= 1) return 1;
  return regIncompleteBeta(alpha, beta, p);
}

export function betaMedian(alpha: number, beta: number): number {
  return invCdfBisect((x) => betaCdf(x, alpha, beta), 0.5, 0.0001, 0.9999);
}

// Fisher's Z transformation for Pearson correlation r
export function fisherZ(r: number): number {
  const clamped = Math.max(-0.99999, Math.min(0.99999, r));
  return 0.5 * Math.log((1 + clamped) / (1 - clamped));
}

export function invFisherZ(z: number): number {
  return Math.tanh(z);
}

export function correlationCI95(r: number, n: number): { z: number; seZ: number; lower: number; upper: number } {
  const z = fisherZ(r);
  const seZ = 1 / Math.sqrt(Math.max(1, n - 3));
  return {
    z,
    seZ,
    lower: invFisherZ(z - 1.96 * seZ),
    upper: invFisherZ(z + 1.96 * seZ),
  };
}
