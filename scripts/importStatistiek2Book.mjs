import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { chaptersPart1 } from './bookData/chaptersPart1.mjs';
import { chaptersPart2 } from './bookData/chaptersPart2.mjs';
import { chaptersPart3 } from './bookData/chaptersPart3.mjs';
import { stat2QuizPart1 } from './bookData/quizPart1.mjs';
import { stat2QuizPart2 } from './bookData/quizPart2.mjs';
import { stat2QuizPart3 } from './bookData/quizPart3.mjs';
import { attachQuizAnchors } from './lib/attachQuizAnchors.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DATA_DIR = path.resolve(__dirname, '..', '.data');

const NOTEBOOK_ID = 'local-statistiek-2-samenvatting';
const NOW = new Date().toISOString();

function readJson(name, fallback) {
  const fp = path.join(DATA_DIR, name);
  if (!fs.existsSync(fp)) return fallback;
  try {
    return JSON.parse(fs.readFileSync(fp, 'utf8'));
  } catch {
    return fallback;
  }
}

function writeJson(name, data) {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  const fp = path.join(DATA_DIR, name);
  fs.writeFileSync(fp, JSON.stringify(data, null, 2), 'utf8');
}

const notebook = {
  id: NOTEBOOK_ID,
  title: 'Statistiek 2 — Jouw Samenvatting (H10–13 + Agresti)',
  description:
    'Volledig interactief leerboek opgebouwd uit jouw 57-pagina samenvatting (Moore, McCabe & Craig H10–13 + Agresti H10 & §11.6–11.7).',
  sourceCount: 1,
  updateTime: NOW,
  origin: 'local',
};

const sourceEntry = {
  id: 'src-statistiek2-57p-pdf',
  title: 'Statistiek 2 Samenvatting (57 pagina’s: 10.1–13.2 + Agresti).pdf',
  origin: 'upload',
  kind: 'pdf',
  mimeType: 'application/pdf',
  pageCount: 57,
  wordCount: 12400,
  hasFullText: true,
  addedAt: NOW,
  text: 'Inhoud: 10.1 (p.2), 10.2 (p.11), Agresti Chapter 10 (p.18), 11.1 (p.25), Agresti 11.6 & 11.7 (p.30), 11.2 (p.34), 12.1 (p.38), 12.2 (p.42), 13.1 (p.48), 13.2 (p.53). Alle voorbeelden (BMI & PA, navelstrengdiameter, Florida criminaliteit, LIFE & SES, GPA, muziekstudie, Facebook-studie, Starbucks, NHANES frisdrank, lunchduur, muzieksynchronisatie, hartslagstudie) zijn volledig verwerkt in de 10 hoofdstukken.',
};

const book = {
  notebookId: NOTEBOOK_ID,
  generatedAt: NOW,
  modelUsed: '57p samenvatting + 12 hoofdstuk-PDF’s + 12 college-PPT’s + 11 practica-PDF’s (0 API-kosten)',
  sourceCount: 36,
  totalSourceWords: 113090,
  title: 'Statistiek 2 — Interactief Leerboek (College 0–11, Practica 2–11, H10–13, Agresti & Bayes)',
  subtitle: 'Volledige tentamenstof: Stats1-opfrisser, 2.5 & 2.7, regressie, JASP, sr/Ballentine, ANOVA, interacties, Bayes, QRP’s & officiële practica',
  language: 'nl',
  isStatisticsCourse: true,
  estimatedTotalMinutes: 850,
  overviewSummary:
    'Dit interactieve leerboek combineert nu **alle 12 hoofdstuk-PDF’s** (`2.5`, `2.7`, `10.1`–`13.2`, `Agresti H10` & `11.6–11.7`), **alle 12 college PowerPoint-PDF’s** (**College 0 t/m 11**, 492 slides), **alle 11 practica-PDF’s** (**Week 2 t/m 11** vragen + officiële uitwerkingen), jouw **57-pagina samenvatting** en **alle 12 oefenvragen-screenshots**.\n\nElk hoofdstuk heeft nu zowel een blauw **`College-accent`**-blok als (voor Week 2–11) een groen **`Practicum & JASP-check`**-blok met exacte JASP-stappen en officiële antwoorden — inclusief **23 visuele SVG-schema’s** (met een compleet **JASP-spiekbriefje**!), **28 uitgewerkte opgaven** (waarvan 11 officiële practica met `Alleen Practica`-filter), **68 tentamenvragen** en **70 SM-2 flashcards**!',
  studyStrategy: [
    'Start met **0 — Opfrisser Statistiek 1 (College 0)** en bekijk daar direct het **JASP Practicum-spiekbriefje** (alle menupaden Week 2–11 in één oogopslag).',
    'Werk **2.5**, **2.7**, **10.1–13.2**, **Agresti** en **14 (Bayes & Good/Bad Statistics)** af; let extra op de blauwe **`College-accent`**- én groene **`Practicum & JASP-check`**-blokken.',
    'Oefen in **Opgaven & Quiz → Uitgewerkte Opgaven (28)** met het **`Alleen Practica`**-filter om alle officiële weekopgaven (met hints en geverifieerde antwoorden) door te rekenen.',
    'Maak daarna alle **68 tentamenvragen** gemixt als proeftentamen (echt tentamenformat: **28 meerkeuzevragen**, 4 opties, digitale rekenmachine & formulekaart).',
  ],
  recommendedLabs: ['regression', 'distribution', 'anova', 'twoway', 'bayes', 'power', 'concept-map'],
  dataCoverageNote:
    'Volledig opgebouwd uit **alle 12 gescande hoofdstuk-PDF’s** (315p, Windows OCR in `chapters_clean/`), **alle 12 college PowerPoint-PDF’s** (492 slides, 33.203 woorden in `lectures_clean/`), **alle 11 practica-PDF’s** (50p, 21.147 woorden in `practicals_clean/`), jouw **57-pagina samenvatting** en **alle 12 screenshots van oefenvragen**. Opgeslagen in `.data/books.json` (**0 tokens** per studiesessie).',
  readingList: [
    {
      id: 'rl-0',
      title: '0 — Opfrisser Statistiek 1 & Toetskeuze in Stats2 (College 0)',
      authorOrSource: 'lectures_clean/college-0-overzicht-stats1-copy.md (29 slides)',
      chapterId: 'ch-0',
      priority: 'mandatory',
      estimatedMinutes: 30,
      focusPoints: [
        'Centrale Limietstelling ($\\bar{Y} \\approx N(\\mu, \\sigma/\\sqrt{n})$) & universeel toets-/BHI-sjabloon',
        'Pooled two-sample $t$-test (Sesamstraat `POSTLET`) & 3 factoren voor kleinere *margin of error*',
        'Overzicht: **welke toets wanneer in Stats2** ($t$, $F$, Fisher’s $Z$)',
      ],
    },
    {
      id: 'rl-25',
      title: '2.5 — Cautions about Correlation and Regression',
      authorOrSource: 'chapters_clean/chapter-2-5.md (22 pagina’s)',
      chapterId: 'ch-25',
      priority: 'mandatory',
      estimatedMinutes: 45,
      focusPoints: [
        'Extrapolatie (Target stores), residuen (Californië/Texas) & residuplots',
        'Outliers vs. *influential observations* (Diabetes FPG/HbA1c, *leaving one out*)',
        '*Lurking variables*, correlaties op gemiddelden & *restricted-range problem*',
      ],
    },
    {
      id: 'rl-27',
      title: '2.7 — The Question of Causation',
      authorOrSource: 'chapters_clean/chapter-2-7.md (9 pagina’s)',
      chapterId: 'ch-27',
      priority: 'mandatory',
      estimatedMinutes: 35,
      focusPoints: [
        'Directe causaliteit vs. *common response* vs. *confounding*',
        'Experiment als enige sluitend bewijs (hoogspanningsmasten & leukemie)',
        'De **5 criteria** voor causaliteit zonder experiment (roken & longkanker)',
      ],
    },
    {
      id: 'rl-1',
      title: '10.1 — Enkelvoudige Lineaire Regressie: Model, Voorwaarden & Intervallen',
      authorOrSource: 'Jouw samenvatting pp. 2–10',
      chapterId: 'ch-1',
      priority: 'mandatory',
      estimatedMinutes: 55,
      focusPoints: [
        'DATA = FIT + RESIDU ($y_i = \\beta_0 + \\beta_1 x_i + \\epsilon_i$)',
        '4 modelvoorwaarden (residuplot & normaliteit van residuen)',
        'Betrouwbaarheidsinterval ($\\mu_y$) vs. Voorspellingsinterval ($\\hat{y}$)',
      ],
    },
    {
      id: 'rl-2',
      title: '10.2 — ANOVA voor Regressie, Handmatige Inferentie & Correlatie $\\rho$',
      authorOrSource: 'Jouw samenvatting pp. 11–18',
      chapterId: 'ch-2',
      priority: 'mandatory',
      estimatedMinutes: 60,
      focusPoints: [
        'Kwadratensommen $SST = SSM + SSE$, $F = MSM/MSE$ en $t^2 = F$',
        'Handmatig stappenplan (navelstrengdiameter, $\\sum e_i = 0$, $SE_{b_1}$)',
        'Toets $H_0: \\rho = 0$ en eenheid van $t_{\\text{helling}} = t_{\\text{correlatie}}$',
      ],
    },
    {
      id: 'rl-3',
      title: 'Agresti Ch. 10 — Multivariate Relaties, Causaliteit & Statistische Controle',
      authorOrSource: 'Jouw samenvatting pp. 19–25',
      chapterId: 'ch-3',
      priority: 'mandatory',
      estimatedMinutes: 55,
      focusPoints: [
        '3 causaliteitscriteria, randomisatie & partiële tabellen',
        'Alle 7 typen multivariate relaties (incl. suppressor & Simpson’s paradox)',
        'Schijnverband vs. ketenrelatie, confounding & interactie-BI',
      ],
    },
    {
      id: 'rl-4',
      title: '11.1 — Meervoudige Lineaire Regressie: Theorie & ANOVA',
      authorOrSource: 'Jouw samenvatting pp. 26–30',
      chapterId: 'ch-4',
      priority: 'mandatory',
      estimatedMinutes: 45,
      focusPoints: [
        'Ceteris paribus interpretatie van $\\beta_j$ & $df = n - p - 1$',
        'Voorwaardelijke $t$-toets vs. globale ANOVA $F$-toets',
        '4 klassieke tentamendenkfouten herkennen',
      ],
    },
    {
      id: 'rl-5',
      title: 'Agresti 11.6 & 11.7 — Partiële Correlatie & Gestandaardiseerde $b^*$',
      authorOrSource: 'Jouw samenvatting pp. 31–34',
      chapterId: 'ch-5',
      priority: 'mandatory',
      estimatedMinutes: 50,
      focusPoints: [
        'Eerste-orde partiële correlatie $r_{yx_1 \\cdot x_2}$ (Florida-casus)',
        'PRE-interpretatie van $r_{yx_2 \\cdot x_1}^2$ (LIFE & SES)',
        'Omrekenformule $b_j^* = b_j (s_{x_j}/s_y)$ en $z$-score vergelijking',
      ],
    },
    {
      id: 'rl-6',
      title: '11.2 — Meervoudige Regressie in de Praktijk: GPA-casus & Partiële $F$-toets',
      authorOrSource: 'Jouw samenvatting pp. 35–38',
      chapterId: 'ch-6',
      priority: 'mandatory',
      estimatedMinutes: 55,
      focusPoints: [
        'Z-scores, aantal scatterplots $p(p+1)/2$ & plafond-effect',
        'Multicollineariteit, modelselectie ($s$ / Adjusted $R^2$)',
        'Partiële $F$-toets voor groepen variabelen (SAT vs. schoolcijfers)',
      ],
    },
    {
      id: 'rl-7',
      title: '12.1 — One-Way ANOVA: Model, Gepoolde $s_p$ & Variantieanalyse',
      authorOrSource: 'Jouw samenvatting pp. 39–42',
      chapterId: 'ch-7',
      priority: 'mandatory',
      estimatedMinutes: 50,
      focusPoints: [
        'Brug $F = t^2$, 3 aannames & vuistregel $\\max(s_i) < 2\\min(s_i)$',
        'Gepoolde variantie $s_p^2$ en ANOVA-tabel ($DFG, DFE, DFT$)',
        'Muziekstudie ($R^2 = 1.4\\%$): statistisch vs. praktisch significant',
      ],
    },
    {
      id: 'rl-8',
      title: '12.2 — Contrasten, Bonferroni & ANOVA Power',
      authorOrSource: 'Jouw samenvatting pp. 43–48',
      chapterId: 'ch-8',
      priority: 'mandatory',
      estimatedMinutes: 60,
      focusPoints: [
        'Contrasten $\\psi = \\sum a_i \\mu_i$ ($\\sum a_i = 0$) & terugtransformeren',
        'Bonferroni-correctie ($\\alpha / m$, $t^{**}$ en SPSS *Sig.*)',
        'Letterweergave & niet-centrale $F$-power (JMP vs. Minitab)',
      ],
    },
    {
      id: 'rl-9',
      title: '13.1 — Two-Way ANOVA: Voordelen, Marginale Gemiddelden & Interactieplots',
      authorOrSource: 'Jouw samenvatting pp. 49–53',
      chapterId: 'ch-9',
      priority: 'mandatory',
      estimatedMinutes: 55,
      focusPoints: [
        '3 voordelen: efficiëntie, hogere power, interacties ontdekken',
        'Model $x_{ijk} = \\mu_{ij} + \\epsilon_{ijk}$, $DFE = N - IJ$ & $DFAB=(I-1)(J-1)$',
        '3 vormen van interactie (omvang, divergerend, kruisend)',
      ],
    },
    {
      id: 'rl-10',
      title: '13.2 — Two-Way ANOVA: Inferentie, ANOVA-tabel & Praktische Significantie',
      authorOrSource: 'Jouw samenvatting pp. 54–57',
      chapterId: 'ch-10',
      priority: 'mandatory',
      estimatedMinutes: 55,
      focusPoints: [
        'Gebalanceerd design: $SST = SSA + SSB + SSAB + SSE$',
        '3 aparte $F$-toetsen & assumptiecheck $s_{\\max}/s_{\\min} < 2$',
        'Praktische significantie via interactie-afwijking $/ s_p$ & softwarelabels',
      ],
    },
    {
      id: 'rl-11',
      title: '14 — Bayesiaanse Statistiek, Regel van Bayes & QRP’s',
      authorOrSource: 'Oefenvragen-screenshots (Set 4)',
      chapterId: 'ch-11',
      priority: 'mandatory',
      estimatedMinutes: 60,
      focusPoints: [
        'Regel van Bayes ($P(A\\mid B) = P(B\\mid A)P(A)/P(B)$) — Regen & File',
        'Beta-Binomial updating: $\\text{Beta}(\\alpha_0+k, \\beta_0+m)$ & mediaan-regel',
        'QRP’s herkennen: *Optional stopping* & *HARKing* vs. geldige praktijken',
      ],
    },
  ],
  chapters: [...chaptersPart1, ...chaptersPart2, ...chaptersPart3],
  drills: [
    {
      id: 'dr-1',
      chapterId: 'ch-1',
      title: '10.1 — BMI voorspellen, residu & BI voor helling',
      difficulty: 'Foundational',
      prompt: 'Voor $\\widehat{BMI} = 29.578 - 0.655 \\cdot PA$ ($n = 100, SE_{b_1} = 0.158336$) loopt iemand 8000 stappen ($PA = 8$) en weegt met een BMI van $25.655$. Bereken (a) het residu, (b) de $t$-waarde voor $H_0: \\beta_1 = 0$, en (c) het 95%-BI met conservatieve $t^* = 1.990$ ($df = 80$).',
      hints: [
        'Vul eerst $PA = 8$ in om $\\hat{y}$ te vinden; daarna $e = y - \\hat{y}$.',
        'Gebruik $t = b_1 / SE_{b_1}$ en $b_1 \\pm t^* SE_{b_1}$.',
      ],
      solutionSteps: [
        '1. **Voorspelling**: $\\hat{y} = 29.578 - (0.655 \\times 8) = 24.338$.',
        '2. **Residu**: $e = 25.655 - 24.338 = +1.317$ (punt ligt boven de lijn).',
        '3. **t-toets**: $t = -0.654686 / 0.158336 = -4.13$ ($p < 0.0001$, verwerp $H_0$).',
        '4. **95%-BI**: $-0.655 \\pm (1.990 \\times 0.158) = -0.655 \\pm 0.314 \\Rightarrow (-0.969,\\, -0.341)$.',
      ],
      apaReport: 'Met 95% zekerheid daalt de gemiddelde BMI tussen 0.341 en 0.969 voor elke extra 1000 stappen per dag.',
    },
    {
      id: 'dr-2',
      chapterId: 'ch-2',
      title: '10.2 — Handmatige inferentie (navelstrengdiameter, n = 6)',
      difficulty: 'Exam Level',
      prompt: 'Gegeven $n = 6, \\bar{x} = 12.5, s_x = 8.36062, \\bar{y} = 26.66667, s_y = 8.75595, r = 0.87699$ en $s = 4.70397$. Bereken $\\sum(x_i - \\bar{x})^2$, $b_1$, $b_0$, $SE_{b_1}$ en de $t$-waarde voor $H_0: \\beta_1 = 0$ (check ook via de correlatie-formule!).',
      hints: [
        '$\\sum(x_i - \\bar{x})^2 = (n - 1) s_x^2$.',
        '$b_1 = r(s_y / s_x)$ en $SE_{b_1} = s / \\sqrt{\\sum(x_i - \\bar{x})^2}$.',
      ],
      solutionSteps: [
        '1. **Kwadratensom $x$**: $5 \\times (8.36062)^2 = 349.5$.',
        '2. **Helling & intercept**: $b_1 = 0.87699 \\cdot (8.75595 / 8.36062) = 0.91846$; $b_0 = 26.66667 - (0.91846 \\times 12.5) = 15.18592$.',
        '3. **Standaardfout**: $SE_{b_1} = 4.70397 / \\sqrt{349.5} = 0.25162$.',
        '4. **t-toets (helling)**: $t = 0.91846 / 0.25162 = 3.65$ ($df = 4, P = 0.022$).',
        '5. **Check via correlatie**: $t = \\frac{0.87699 \\sqrt{4}}{\\sqrt{1 - 0.87699^2}} = 3.65$ — exact gelijk!',
      ],
    },
    {
      id: 'dr-3',
      chapterId: 'ch-3',
      title: 'Agresti H10 — Interactietoets tussen twee groepen',
      difficulty: 'Exam Level',
      prompt: 'Het verband tussen algemeen geluk en huwelijksgeluk is $0.674$ ($se = 0.0614$) bij mannen en $0.689$ ($se = 0.0599$) bij vrouwen. Toets met een 95%-BI of er sprake is van interactie met geslacht.',
      hints: [
        'Bereken $SE_{\\text{verschil}} = \\sqrt{se_1^2 + se_2^2}$.',
        'Kijk of $0$ binnen het interval $(\\text{Est}_2 - \\text{Est}_1) \\pm 1.96 \\cdot SE_{\\text{verschil}}$ ligt.',
      ],
      solutionSteps: [
        '1. **Verschil**: $0.689 - 0.674 = 0.015$.',
        '2. **SE van verschil**: $\\sqrt{0.0614^2 + 0.0599^2} = \\sqrt{0.007358} \\approx 0.0858$.',
        '3. **95%-BI**: $0.015 \\pm 1.96(0.0858) = (-0.153;\\, 0.183)$.',
        '4. **Conclusie**: $0$ ligt ruim binnen het interval → géén significant bewijs voor interactie.',
      ],
    },
    {
      id: 'dr-4',
      chapterId: 'ch-4',
      title: '11.1 — Vrijheidsgraden & ANOVA-tabel controleren',
      difficulty: 'Foundational',
      prompt: 'Een onderzoeker fit een meervoudige regressie met $n = 150$ studenten en $p = 3$ predictoren (`HSM`, `HSS`, `HSE`). De software geeft $SSM = 22.700$ en $SSE = 76.975$. Bereken $DFM, DFE, DFT, MSM, MSE, F, s$ en $R^2$.',
      hints: [
        '$DFM = p$, $DFE = n - p - 1$, $DFT = n - 1$.',
        'Onthoud: $s = \\sqrt{MSE}$ en $R^2 = SSM / SST$.',
      ],
      solutionSteps: [
        '1. **DF**: $DFM = 3$, $DFE = 150 - 3 - 1 = 146$, $DFT = 149$.',
        '2. **SST**: $22.700 + 76.975 = 99.675$.',
        '3. **MS**: $MSM = 22.700 / 3 = 7.567$, $MSE = 76.975 / 146 = 0.5272$.',
        '4. **F & fit**: $F = 7.567 / 0.5272 = 14.35$, $s = \\sqrt{0.5272} = 0.726$, $R^2 = 22.700 / 99.675 = 22.8\\%$.',
      ],
    },
    {
      id: 'dr-5',
      chapterId: 'ch-5',
      title: 'Agresti 11.6 — Partiële correlatie & PRE (Florida)',
      difficulty: 'Challenge',
      prompt: 'In Florida is de correlatie tussen criminaliteit ($y$) en opleiding ($x_1$) $r_{yx_1} = 0.468$. Beiden correleren met verstedelijking ($x_2$): $r_{yx_2} = 0.678$ en $r_{x_1x_2} = 0.791$. Bereken $r_{yx_1 \\cdot x_2}$ en geef de inhoudelijke conclusie.',
      hints: [
        'Teller: $r_{yx_1} - r_{yx_2} r_{x_1 x_2}$.',
        'Noemer: $\\sqrt{(1 - r_{yx_2}^2)(1 - r_{x_1 x_2}^2)}$.',
      ],
      solutionSteps: [
        '1. **Teller**: $0.468 - (0.678 \\times 0.791) = 0.468 - 0.5363 = -0.0683$.',
        '2. **Noemer**: $\\sqrt{(1 - 0.4597)(1 - 0.6257)} = \\sqrt{0.5403 \\times 0.3743} = \\sqrt{0.2022} \\approx 0.4497$.',
        '3. **Deling**: $r_{yx_1 \\cdot x_2} = -0.0683 / 0.4497 = -0.152$.',
        '4. **Conclusie**: Simpson’s paradox / schijnverband! Gecontroleerd voor verstedelijking klapt het verband om van $+0.468$ naar $-0.152$.',
      ],
    },
    {
      id: 'dr-6',
      chapterId: 'ch-5',
      title: 'Agresti 11.7 — Omrekenen naar gestandaardiseerde b*',
      difficulty: 'Foundational',
      prompt: 'Voor mentale klachten ($s_y = 5.5$) geldt $\\hat{y} = 28.23 + 0.103 x_1 - 0.097 x_2$, met $s_{x_1} = 22.6$ (LIFE) en $s_{x_2} = 25.3$ (SES). Bereken $b_1^*$, $b_2^*$ en voorspel $\\hat{z}_y$ voor iemand met $z_{x_1} = +2$ en $z_{x_2} = -2$.',
      hints: [
        'Gebruik $b_j^* = b_j \\cdot (s_{x_j} / s_y)$.',
        'In de $z$-score vergelijking valt het intercept weg.',
      ],
      solutionSteps: [
        '1. **$b_1^*$ (LIFE)**: $0.103 \\times (22.6 / 5.5) \\approx 0.43$.',
        '2. **$b_2^*$ (SES)**: $-0.097 \\times (25.3 / 5.5) \\approx -0.45$.',
        '3. **Voorspelling**: $\\hat{z}_y = 0.43(2) - 0.45(-2) = 0.86 + 0.90 = +1.76 \\approx 1.8$ SD boven het gemiddelde.',
        '4. **Interpretatie**: SES heeft een iets sterker partieel effect ($|-0.45| > |0.43|$), maar ze liggen dicht bij elkaar.',
      ],
    },
    {
      id: 'dr-7',
      chapterId: 'ch-6',
      title: '11.2 — Partiële F-toets voor SAT bovenop schoolcijfers',
      difficulty: 'Challenge',
      prompt: 'Het beperkte model (alleen 3 schoolcijfers) heeft $RSS = 76.975$ ($df = 146$). Het volledige model (schoolcijfers + 3 SAT-scores) heeft $RSS = 72.465$ ($df = 143$). Toets of de 3 SAT-scores samen significante informatie toevoegen.',
      hints: [
        '$\\Delta df = 146 - 143 = 3$.',
        'Deel de daling in $RSS$ per extra df door $MSE_{\\text{volledig}} = 72.465 / 143$.',
      ],
      solutionSteps: [
        '1. **Teller**: $(76.975 - 72.465) / 3 = 4.510 / 3 = 1.5035$.',
        '2. **Noemer**: $72.465 / 143 = 0.50675$.',
        '3. **Partiële F**: $F = 1.5035 / 0.50675 = 2.97$ bij $df = (3, 143)$.',
        '4. **Conclusie**: $p = 0.0341 < 0.05$ — als **groep** voegen de SAT-scores wél significante voorspellende waarde toe!',
      ],
    },
    {
      id: 'dr-8',
      chapterId: 'ch-7',
      title: '12.1 — Gepoolde variantie s_p & One-Way ANOVA (Muziek)',
      difficulty: 'Exam Level',
      prompt: 'Muziekstudie ($N = 447$): Stilte ($n=152, s=4.690$), Zonder tekst ($n=149, s=4.175$), Met tekst ($n=146, s=4.238$). Check de SD-vuistregel en bereken $s_p^2$, $s_p$ en $F$ als $SSG = 116.4167$.',
      hints: [
        'Check $\\max(s_i) < 2\\min(s_i)$.',
        '$s_p^2 = \\frac{\\sum(n_i - 1)s_i^2}{N - I}$ en $MSG = SSG / (I - 1)$.',
      ],
      solutionSteps: [
        '1. **Vuistregel**: $4.690 < 2 \\times 4.175 = 8.350$ → gelijke SD’s aannemelijk.',
        '2. **SSE**: $151(4.690^2) + 148(4.175^2) + 145(4.238^2) = 8505.437$.',
        '3. **$s_p^2$ & $s_p$**: $8505.437 / 444 = 19.156 \\Rightarrow s_p = 4.377$.',
        '4. **F-toets**: $MSG = 116.4167 / 2 = 58.2084 \\Rightarrow F(2, 444) = 58.2084 / 19.156 = 3.04$ ($p = 0.0489$, maar $R^2$ is slechts $1.4\\%$).',
      ],
    },
    {
      id: 'dr-9',
      chapterId: 'ch-8',
      title: '12.2 — Contrast & Terugtransformeren (Facebook-studie)',
      difficulty: 'Challenge',
      prompt: 'In de Facebook-studie ($I=5, n=21, s_p = 0.911, DFE = 100$) wil je het gemiddelde van de 2 negatieve groepen ($2.405$ en $2.615$) vergelijken met de neutrale groep ($1.600$). De data staan in $\\sqrt{\\text{minuten}}$. Bereken $c_2, SE_{c_2}, t$ en het teruggetransformeerde 95%-BI ($t^* = 1.984$).',
      hints: [
        'Kies coëfficiënten $(0, 0, 0.5, 0.5, -1)$ (check: som = 0).',
        'Kwadrateer aan het eind beide grenzen van het BI om terug te gaan naar minuten!',
      ],
      solutionSteps: [
        '1. **Contrast**: $c_2 = 0.5(2.405) + 0.5(2.615) - 1(1.600) = +0.91$.',
        '2. **SE**: $0.911 \\sqrt{\\frac{0.25 + 0.25 + 1}{21}} = 0.911 \\sqrt{1.5/21} = 0.2435$.',
        '3. **t-toets**: $t = 0.91 / 0.2435 = 3.74$ ($p = 0.0003$).',
        '4. **95%-BI**: $0.91 \\pm 1.984(0.2435) = (0.43;\\, 1.39)$ in $\\sqrt{\\text{min}}$.',
        '5. **Terugtransformeren**: $0.43^2 = 0.18$ en $1.39^2 = 1.93$ → **0.18 tot 1.93 minuten** langer.',
      ],
    },
    {
      id: 'dr-10',
      chapterId: 'ch-10',
      title: '13.2 — Two-Way ANOVA-tabel & praktische significantie',
      difficulty: 'Exam Level',
      prompt: 'Hartslagstudie ($2 \\times 2, n = 200$ per cel, $N = 800$): $SS_{\\text{Sex}} = 45030, SS_{\\text{Group}} = 168432.08, SS_{\\text{Int}} = 1794, SSE = 192729.83$. De interactie-afwijking is $\\pm 3$ bpm. Bereken $DFE, MSE, s_p$, de 3 $F$-waarden en de praktische significantie van de interactie.',
      hints: [
        '$DFE = N - IJ = 800 - 4 = 796$.',
        'Praktische significantie = interactie-afwijking gedeeld door $s_p = \\sqrt{MSE}$.',
      ],
      solutionSteps: [
        '1. **DF**: $DFA=1, DFB=1, DFAB=1, DFE=796, DFT=799$.',
        '2. **MSE & $s_p$**: $MSE = 192729.83 / 796 = 242.1229 \\Rightarrow s_p = 15.56$.',
        '3. **3 F-waarden**: $F_{\\text{Sex}} = 185.98$, $F_{\\text{Group}} = 695.65$, $F_{\\text{Int}} = 1794 / 242.1229 = 7.41$ ($p = 0.0066$).',
        '4. **Praktische significantie**: $3 / 15.56 \\approx 0.19$ SD — statistisch significant door $N = 800$, maar klinisch klein!',
      ],
    },
    {
      id: 'dr-11',
      chapterId: 'ch-1',
      title: 'SPSS-output lezen: GPA op TV-kijken (N = 60)',
      difficulty: 'Exam Level',
      prompt: 'Uit de SPSS-output: $SS_{\\text{Reg}} = 0.892, SS_{\\text{Res}} = 11.574, SS_{\\text{Tot}} = 12.466, df_{\\text{Res}} = 58$, helling $b = -0.018$, $SE_b = 0.009$. Bereken (a) de correlatie $R$ tussen waargenomen en voorspelde GPA, en (b) de ondergrens van het 95%-BI voor $\\beta_1$ ($t^* = 2.000$).',
      hints: [
        '$R^2 = SS_{\\text{Reg}} / SS_{\\text{Tot}}$, en $R = \\sqrt{R^2}$.',
        'Ondergrens = $b - t^* \\times SE_b$.',
      ],
      solutionSteps: [
        '1. **$R^2$**: $0.892 / 12.466 = 0.07155 \\approx 0.072$.',
        '2. **$R$**: $\\sqrt{0.07155} = 0.267 \\approx 0.27$.',
        '3. **Ondergrens 95%-BI**: $-0.018 - (2.000 \\times 0.009) = -0.036$ (afgerond $\\approx -0.04$).',
      ],
    },
    {
      id: 'dr-12',
      chapterId: 'ch-5',
      title: 'Fisher’s Z & partiële correlatie uit R²',
      difficulty: 'Exam Level',
      prompt: '(a) Reken Fisher $r_Z = -0.27$ terug naar gewone $r$. (b) In een meervoudige regressie ($n = 40$) geldt $R^2 = 0.59, r_{y,x_1} = 0.13, r_{y,x_2} = 0.58$. Bereken de partiële correlatie $r_{y,x_1 \\cdot x_2}$.',
      hints: [
        'Gebruik $r = \\tanh(r_Z) = (e^{2r_Z}-1)/(e^{2r_Z}+1)$.',
        'Gebruik $r_{y,x_1 \\cdot x_2}^2 = (R^2 - r_{y,x_2}^2) / (1 - r_{y,x_2}^2)$ en trek de wortel.',
      ],
      solutionSteps: [
        '1. **Fisher Z → r**: $r = \\tanh(-0.27) = -0.2636 \\approx -0.26$.',
        '2. **$r_{y,x_2}^2$**: $0.58^2 = 0.3364$.',
        '3. **Partiële $r^2$**: $(0.59 - 0.3364) / (1 - 0.3364) = 0.2536 / 0.6636 = 0.3822$.',
        '4. **Wortel**: $\\sqrt{0.3822} \\approx 0.618$ (tentamenoptie: **`0.61`**).',
      ],
    },
    {
      id: 'dr-13',
      chapterId: 'ch-8',
      title: 'ANOVA Contrast, groeps-BI & Two-Way df-puzzel',
      difficulty: 'Challenge',
      prompt: '(a) $I=4$ groepen, $n_i=24, MSE=5.71$, $\\bar{x}_1=10.83, \\bar{x}_4=16.34$. Bereken $t$ voor $H_0: \\mu_1 = \\mu_4$.\n(b) Mindfulness Groep C: $\\bar{y}=8.00, sd=2.80, n=15$. Bovengrens 95%-BI (eigen $sd$, $t^*_{14}=2.145$)?\n(c) Two-Way ANOVA geeft $F(5,32)$ voor dosering en $F(2,32)$ voor muizengroep. Hoeveel niveaus heeft elke factor?',
      hints: [
        '$s_p = \\sqrt{5.71}$, $SE = s_p\\sqrt{1/24 + 1/24}$.',
        'Bovengrens = $\\bar{y} + t^* (sd / \\sqrt{n})$.',
      ],
      solutionSteps: [
        '1. **(a) Contrast**: $s_p = 2.3896$, $SE = 2.3896 \\times \\sqrt{2/24} = 0.6898$, $t = (10.83 - 16.34)/0.6898 = -7.99$.',
        '2. **(b) Bovengrens BI**: $8.00 + 2.145 \\times (2.80 / \\sqrt{15}) = 8.00 + 1.551 = 9.551$.',
        '3. **(c) Factorniveaus**: dosering = $5 + 1 = 6$ niveaus; muizengroep = $2 + 1 = 3$ groepen (check interactie: $5 \\times 2 = 10$).',
      ],
    },
    {
      id: 'dr-14',
      chapterId: 'ch-11',
      title: 'Bayesiaans rekenen: Beta(9,7) & Regen/File',
      difficulty: 'Foundational',
      prompt: '(a) Prior is $\\text{Beta}(9, 7)$, posterior na experimenten is $\\text{Beta}(27, 17)$. Hoeveel onafhankelijke experimenten zijn uitgevoerd?\n(b) $P(\\text{Regen}) = 30\\%$, $P(\\text{File}) = 25\\%$, $P(\\text{File} \\mid \\text{Regen}) = 50\\%$. Bereken $P(\\text{Regen} \\mid \\text{File})$.',
      hints: [
        'Bij Beta-Binomial: $k = \\alpha_{\\text{post}} - \\alpha_0$, $m = \\beta_{\\text{post}} - \\beta_0$, $n = k + m$.',
        'Regel van Bayes: $P(R \\mid F) = P(F \\mid R)P(R) / P(F)$.',
      ],
      solutionSteps: [
        '1. **(a) Experimenten**: $k = 27 - 9 = 18$ successen, $m = 17 - 7 = 10$ mislukkingen $\\Rightarrow n = 18 + 10 = 28$.',
        '2. **(b) Bayes**: $P(\\text{Regen} \\mid \\text{File}) = (0.50 \\times 0.30) / 0.25 = 0.15 / 0.25 = 0.60 = 60\\%$.',
      ],
    },
    {
      id: 'dr-15',
      chapterId: 'ch-25',
      title: '2.5 — Residu voor Texas vs. Californië (Check-in 2.21)',
      difficulty: 'Foundational',
      prompt: 'Onderwijsuitgaven: $\\hat{y} = 1.38017 + 2.82654x$ ($x$ = bevolking in miljoenen). Texas gaf `$95.3` miljoen uit met $x = 28.7$ miljoen. Californië had residu $-10.18$. Bereken (a) voorspelde uitgaven voor Texas, (b) residu voor Texas, en (c) welke staat verder van de lijn ligt.',
      hints: [
        'Vul $x = 28.7$ in de vergelijking in.',
        'Residu = `observed y − predicted ŷ`.',
      ],
      solutionSteps: [
        '1. **(a) Voorspelling Texas**: $1.38017 + 2.82654(28.7) = 82.50$ miljoen.',
        '2. **(b) Residu Texas**: $95.30 - 82.50 = \\mathbf{+12.80}$ miljoen (boven de lijn).',
        '3. **(c) Vergelijking**: $|+12.80| > |-10.18|$ → **Texas** wijkt sterker af van de kleinste-kwadratenlijn dan Californië.',
      ],
    },
    {
      id: 'dr-16',
      chapterId: 'ch-25',
      title: '2.5 — Outlier in x vs. Outlier in y (Diabetesstudie)',
      difficulty: 'Exam Level',
      prompt: 'In de diabetesstudie ($n = 18$, FPG op HbA1c) ligt **Subject 15** ver boven de lijn (groot residu) en **Subject 18** ver naar rechts op de $x$-as (klein residu). Leg uit hoe je hun *invloed* meet en waarom Subject 18 toch invloedrijk kan zijn.',
      hints: [
        'Denk aan de kleinste-kwadratenregel: de lijn minimaliseert gekwadrateerde verticale afstanden.',
        'Welke berekening is de enige zekere test voor invloed?',
      ],
      solutionSteps: [
        '1. **Subject 15**: outlier in $y$, verzwakt het lineaire verband → weglaten *verhoogt* $r$ en trekt de lijn omlaag.',
        '2. **Subject 18**: outlier in $x$, trekt de lijn naar zich toe waardoor zijn residu klein lijkt, maar verlengt het patroon → weglaten *verlaagt* $r$.',
        '3. **Testmethode**: voer de regressie **met en zonder** het verdachte punt uit (***leaving one out***) — de enige zekere manier om invloed vast te stellen.',
      ],
    },
    {
      id: 'dr-17',
      chapterId: 'ch-27',
      title: '2.7 — Causation, Common Response of Confounding?',
      difficulty: 'Exam Level',
      prompt: 'Benoem het type verklaring bij: (a) gas- & elektriciteitsrekening (seizoen), (b) BMI van moeder & dochter (erfelijkheid vs. eetgewoonten), en (c) leg uit waarom "geen bewijs" bij hoogspanningsmasten & leukemie niet betekent dat er geen risico is.',
      hints: [
        'Bij *common response* stuurt één $z$ zowel $x$ als $y$ aan.',
        'Bij *confounding* zijn effecten op $y$ verstrikt.',
      ],
      solutionSteps: [
        '1. **(a) Gas/elektra**: *Common response* ($z$ = tijd van het jaar / seizoen).',
        '2. **(b) BMI moeder/dochter**: *Confounding* (erfelijkheid is verweven met leefstijl/omgeving).',
        '3. **(c) Hoogspanningsmasten**: *"No evidence"* betekent alleen dat geen effect boven toeval werd gevonden — niet dat bewezen is dat het risico exact $0$ is.',
      ],
    },
    // --- Officiële Practica (Week 2 t/m 11) ---
    {
      id: 'dr-18',
      chapterId: 'ch-2',
      practicalRef: 'Practicum 2 (2.2)',
      title: 'Practicum 2 — van_apeldoorn.sav: ANOVA-tabel, s & t² = F',
      difficulty: 'Foundational',
      prompt: 'In `van_apeldoorn.sav` ($n = 153$) voorspellen we agorafobie (`agv`) uit psychische distress (`scl`) met $\\widehat{agv} = -0.745 + 0.071\\,scl$. Uit de output: $SSM = 2587.086$, $SSE = 10879.749$ en $t = 5.992$. Bereken (a) $df_{\\text{reg}}$ en $df_{\\text{res}}$, (b) $MSM, MSE, s$ en $F$, (c) check $t^2 = F$, en (d) $r^2$ en $r$.',
      givenData: 'n = 153, p = 1, SSM = 2587.086, SSE = 10879.749, t = 5.992',
      hints: [
        '$df_{\\text{reg}} = p = 1$ en $df_{\\text{res}} = n - p - 1$.',
        '$s = \\sqrt{MSE}$, $SST = SSM + SSE$ en $r^2 = SSM / SST$.',
      ],
      solutionSteps: [
        '1. **Stap 1 — Vrijheidsgraden bepalen:** omdat we $p = 1$ predictor gebruiken is $df_{\\text{reg}} = 1$. Voor de foutterm trekken we zowel de helling als het intercept ($2$ parameters) van $n = 153$ af: $df_{\\text{res}} = 153 - 1 - 1 = \\mathbf{151}$ ($df_{\\text{tot}} = 152$).',
        '2. **Stap 2 — Mean Squares & modelstandaardfout $s$:** deel elke kwadratensom door zijn eigen vrijheidsgraden: $MSM = 2587.086/1 = \\mathbf{2587.086}$ en $MSE = 10879.749/151 = \\mathbf{72.051}$. Voor de typische grootte van een voorspelfout trekken we de wortel uit $MSE$: $s = \\sqrt{72.051} = \\mathbf{8.488}$ (afgerond $8.49$).',
        '3. **Stap 3 — De $F$-toets en onze mooie controle ($t^2 = F$):** deel het verklaarde deel ($MSM$) door de ruis ($MSE$): $F = 2587.086/72.051 = \\mathbf{35.906}$. In enkelvoudige regressie moet dat exact gelijk zijn aan $t^2$: $5.992^2 = 35.904 \\approx 35.9$ — klopt dus helemaal!',
        '4. **Stap 4 — Hoeveel verklaart het model ($r^2$ en $r$)?** Tel eerst beide kwadratensommen op: $SST = 2587.086 + 10879.749 = 13466.835$. Deel dan het verklaarde stuk door het totaal: $r^2 = 2587.086/13466.835 = \\mathbf{0.192}$ ($19.2\\%$ verklaarde variantie). De correlatie is de wortel: $r = \\sqrt{0.192} = \\mathbf{0.438}$ (positief omdat $b_1 > 0$).',
      ],
      apaReport: 'Psychische distress verklaarde een significant deel van de variantie in agorafobie ($R^2 = .192$, $F(1, 151) = 35.91$, $p < .001$; $b_1 = 0.071$, $t = 5.99$).',
    },
    {
      id: 'dr-19',
      chapterId: 'ch-2',
      practicalRef: 'Practicum 3 (3.1–3.2)',
      title: 'Practicum 3 — SE_μ̂ vs. SE_ŷ (scl = 130) & Fisher’s Z-toets',
      difficulty: 'Exam Level',
      prompt: 'Vervolg `van_apeldoorn.sav` ($n = 153, r = 0.438, s = 8.49, \\bar{x} = 192.942, s_x = 58.024, \\widehat{agv} = -0.745 + 0.071\\,scl$).\n(a) Bereken $SE_{\\hat{\\mu}}$ en $SE_{\\hat{y}}$ bij $scl = 130$.\n(b) Toets met de hand via Fisher’s $Z$: $H_0: \\rho = 0.3$ vs. $H_a: \\rho > 0.3$, en geef het 95%-BI voor $\\rho$.',
      givenData: 'n = 153, r = 0.438, s = 8.49, x̄ = 192.942, s_x = 58.024, x* = 130',
      hints: [
        '$\\sum(x_i - \\bar{x})^2 = 152 \\times 58.024^2 = 511\\,751.3$.',
        'Gebruik `ln` voor $r_Z = \\frac{1}{2}\\ln\\frac{1+r}{1-r}$ en $SE_{r_Z} = 1/\\sqrt{n-3}$.',
      ],
      solutionSteps: [
        '1. **Stap 1 — De puntvoorspelling:** zowel voor het gemiddelde van alle cliënten met $scl = 130$ ($\\hat{\\mu}_y$) als voor één unieke cliënt ($\\hat{y}$) vullen we $130$ gewoon in de regressielijn in: $-0.745 + 0.071(130) = \\mathbf{8.485}$.',
        '2. **Stap 2 — Bouwstenen voor de standaardfout:** kijk hoe ver $130$ afligt van het gemiddelde $\\bar{x} = 192.942$: $(130 - 192.942)^2 = 3961.695$. De term voor de onzekerheid van de lijn wordt dan $1/153 + 3961.695/511\\,751.3 = 0.01428$.',
        '3. **Stap 3 — Vergelijk $SE_{\\hat{\\mu}}$ en $SE_{\\hat{y}}$:** voor het *groepsgemiddelde* krijgen we $SE_{\\hat{\\mu}} = 8.49\\sqrt{0.01428} = \\mathbf{1.01}$. Voor *één nieuwe persoon* tellen we de extra `$1 +$` mee onder de wortel (de eigen menselijke variatie!): $SE_{\\hat{y}} = 8.49\\sqrt{1.01428} = \\mathbf{8.55}$ — dat is ruim **8× zo breed**!',
        '4. **Stap 4 — Fisher’s $Z$-toets tegen $\\rho_0 = 0.3$:** vergeet niet **allebei** de correlaties om te rekenen met `ln`! We vinden $r_Z = 0.470$ en $\\rho_Z = 0.310$, met $SE_{r_Z} = 1/\\sqrt{150} = 0.0816$. Zo wordt $Z = (0.470 - 0.310)/0.0816 \\approx \\mathbf{1.96}$ (eenzijdig $p \\approx 0.025 < 0.05$ → we verwerpen $H_0$).',
        '5. **Stap 5 — Het 95%-BI voor $\\rho$:** eerst symmetrisch op de $Z$-schaal: $0.470 \\pm 1.96(0.0816) = (0.310;\\; 0.630)$. Daarna draaien we beide grenzen via $\\tanh$ netjes terug naar de gewone correlatieschaal: **$(0.30;\\; 0.56)$**.',
      ],
    },
    {
      id: 'dr-20',
      chapterId: 'ch-3',
      practicalRef: 'Practicum 4 (4.2)',
      title: 'Practicum 4 — Partiële tabellen: videogames & geweldpleging (N = 800)',
      difficulty: 'Foundational',
      prompt: 'Tabel 4.2 (opgesplitst naar gewelddadige vrienden):\n- **Low**: Spelers `2/48` (ja/nee); Niet-spelers `8/192`.\n- **Moderate**: Spelers `18/132`; Niet-spelers `18/132`.\n- **High**: Spelers `40/160`; Niet-spelers `10/40`.\n(a) Reconstrueer de bivariate tabel (Tabel 4.1). (b) Vergelijk de percentages binnen elke deeltabel.',
      givenData: 'N = 800, 3 partial tables for Violent Peer Affiliation',
      hints: [
        'Tel de drie cellen per rij/kolom op om Tabel 4.1 terug te krijgen.',
      ],
      solutionSteps: [
        '1. **Stap 1 — De drie deeltabellen weer optellen (Tabel 4.1):** bij de *Spelers* krijgen we $2+18+40 = \\mathbf{60}$ ja en $48+132+160 = 340$ nee (samen $400$, dus **$15\\%$** pleegde geweld). Bij de *Niet-spelers* tellen we $8+18+10 = \\mathbf{36}$ ja en $192+132+40 = 364$ nee (samen $400$, dus **$9\\%$**). Op het eerste gezicht lijkt gamen dus samen te hangen met meer geweld!',
        '2. **Stap 2 — Eerlijk kijken per vriendengroep (Tabel 4.2):** bereken nu het percentage geweldplegers binnen elk niveau van *gewelddadige vrienden*. Low: $2/50 = \\mathbf{4\\%}$ vs. $8/200 = \\mathbf{4\\%}$. Moderate: $18/150 = \\mathbf{12\\%}$ vs. $18/150 = \\mathbf{12\\%}$. High: $40/200 = \\mathbf{20\\%}$ vs. $10/50 = \\mathbf{20\\%}$.',
        '3. **Stap 3 — Wat vertelt ons dit?** Binnen élke vriendengroep is het percentage voor gamers en niet-gamers **exact gelijk**! Het hele oorspronkelijke verschil werd dus verklaard door de derde variabele (*violent peer affiliation*), en we hebben geen bewijs dat videogames geweld veroorzaken.',
      ],
    },
    {
      id: 'dr-21',
      chapterId: 'ch-4',
      practicalRef: 'Practicum 5 (5.2)',
      title: 'Practicum 5 — schuppert.sav: Opvoedingsstress bij BPD (n = 96)',
      difficulty: 'Exam Level',
      prompt: 'Gefilterd op de BPD-groep (`group = 2`, $n = 96$): $\\widehat{stress} = 65.191 - 0.371\\,EW + 1.004\\,REJ + 0.608\\,OP$ ($R^2 = 0.190, s = 22.83$). Alleen `REJchild` is significant ($p = .021$, 95%-BI $(0.154;\\; 1.854)$).\nGeef (a) $df_{\\text{reg}}$ en $df_{\\text{res}}$, (b) interpretatie van $b_{\\text{REJ}}$ en $R^2$, en (c) voorspelling voor $(EW=50, REJ=30, OP=25)$.',
      givenData: 'n = 96, p = 3, b₀ = 65.191, b_EW = -0.371, b_REJ = 1.004, b_OP = 0.608',
      hints: [
        '$df_{\\text{res}} = n - p - 1$.',
        'Let op het minteken bij `EW`!',
      ],
      solutionSteps: [
        '1. **Stap 1 — Vrijheidsgraden:** er zitten $p = 3$ predictoren in het model, dus $df_{\\text{reg}} = 3$. We verliezen $3$ hellingen plus $1$ intercept uit onze $n = 96$ moeders: $df_{\\text{res}} = 96 - 3 - 1 = \\mathbf{92}$.',
        '2. **Stap 2 — Inhoudelijke betekenis:** voor elk extra punt op `REJchild` (ervaren afwijzing) voorspellen we **$+1.004$ punten** meer opvoedingsstress, *mits `EWchild` en `OPchild` constant blijven* (*ceteris paribus*). En $R^2 = 0.190$ betekent dat de drie opvoedschalen samen **$19.0\\%$** van de verschillen in stress verklaren (dus zo’n $81\\%$ komt door andere factoren).',
        '3. **Stap 3 — Voorspelling uitrekenen:** vul de drie scores rustig in en let goed op het minteken bij `EW`: $65.191 - 0.371(50) + 1.004(30) + 0.608(25) = 65.191 - 18.550 + 30.120 + 15.200 = \\mathbf{91.961}$.',
      ],
      apaReport: 'De drie EMBU-C-schalen verklaarden 19.0% van de variantie ($s = 22.83$); alleen afwijzing was significant ($b = 1.004$, $p = .021$, 95% BI $[0.154, 1.854]$).',
    },
    {
      id: 'dr-22',
      chapterId: 'ch-5',
      practicalRef: 'Practicum 6 (6.1)',
      title: 'Practicum 6 — Holzer 1977: Handmatige sr, pr & Wherry’s R²_adj',
      difficulty: 'Challenge',
      prompt: 'In `Holzer 1977.sav` ($n = 40, p = 2$) is `mental` ($y$) voorspeld uit `life` ($x_1$) en `ses` ($x_2$): $r_{y1}=0.372, r_{y2}=-0.399, r_{12}=0.123, R^2=0.339$.\nBereken handmatig (a) $sr_{\\text{life}}$ en $sr_{\\text{ses}}$, (b) $pr_{\\text{life}}$, en (c) Wherry’s $R^2_{\\text{adj}}$.',
      givenData: 'n = 40, p = 2, r_y1 = 0.372, r_y2 = -0.399, r_12 = 0.123, R² = 0.339',
      hints: [
        'Gedeelde wortel: $\\sqrt{1 - 0.123^2} = 0.9924$.',
        'Wherry: $R^2_{\\text{adj}} = R^2 - \\frac{p}{n-p-1}(1-R^2)$.',
      ],
      solutionSteps: [
        '1. **Stap 1 — Semi-partiële correlatie $sr_{\\text{life}}$:** we zuiveren *alleen `life`* voor `ses` (niet `mental`). De gedeelde noemer is $\\sqrt{1 - 0.123^2} = 0.9924$. Daarmee wordt $sr_{\\text{life}} = \\frac{0.372 - (-0.399)(0.123)}{0.9924} = \\frac{0.4211}{0.9924} = \\mathbf{0.424}$.',
        '2. **Stap 2 — Semi-partiële correlatie $sr_{\\text{ses}}$:** op precies dezelfde manier voor `ses`: $\\frac{-0.399 - (0.372)(0.123)}{0.9924} = \\frac{-0.4448}{0.9924} = \\mathbf{-0.448}$.',
        '3. **Stap 3 — Partiële correlatie $pr_{\\text{life}}$:** nu zuiveren we **zowel `mental` als `life`** voor `ses`, dus komt $\\sqrt{1 - (-0.399)^2} = 0.9170$ er in de noemer bij: $pr_{\\text{life}} = \\frac{0.4211}{0.9170 \\times 0.9924} = \\mathbf{0.463}$. Mooie check: $|pr| = 0.463$ is inderdaad net iets groter dan $|sr| = 0.424$!',
        '4. **Stap 4 — Wherry’s Adjusted $R^2$:** we trekken een eerlijke straf af voor het schatten van $p = 2$ predictoren op $n = 40$ mensen: $0.339 - \\frac{2}{40-2-1}(1 - 0.339) = 0.339 - \\frac{2}{37}(0.661) = \\mathbf{0.303}$.',
      ],
    },
    {
      id: 'dr-23',
      chapterId: 'ch-6',
      practicalRef: 'Practicum 7 (7.2–7.3)',
      title: 'Practicum 7 — Assumptiecheck & modelwaarde (Halloween Candy)',
      difficulty: 'Foundational',
      prompt: 'In `candy-data.csv`: $\\widehat{\\text{winpercent}} = 39.787 + 15.586\\,\\text{pricepercent} + 6.731\\,\\text{sugarpercent}$. De Q-Q-plot volgt de diagonaal goed en residuplots tonen willekeurige spreiding, maar $R^2$ is laag en slechts één predictor is significant.\n(a) Hoe formuleer je de normaliteits-, lineariteits- en homoscedasticiteitsconclusie? (b) Welk extra plot checkt symmetrie? (c) Is dit een sterk voorspelmodel?',
      hints: [
        'Gebruik nooit de formulering "aan de normaliteitsaanname is voldaan".',
      ],
      solutionSteps: [
        '1. **Stap 1 — De exacte, bescheiden formulering:** omdat we in de plots geen duidelijke afwijkingen zien, schrijven we netjes op dat er ***“geen bewijs voor een schending”*** is van normaliteit, lineariteit of homoscedasticiteit. Zeg nooit dat een aanname “bewezen voldaan” is!',
        '2. **Stap 2 — Extra symmetriecheck:** wil je naast de Q-Q-plot nog even extra gerustgesteld zijn over de vorm van de residuen? Maak dan een **boxplot** (of histogram) van de opgeslagen residuen langs de $x$-as om symmetrie en mogelijke uitschieters te zien.',
        '3. **Stap 3 — Eerlijk over modelwaarde:** dat alle assumpties netjes lijken, betekent helaas nog niet dat we een *goed* voorspelmodel hebben! Met een lage $R^2$ missen er nog belangrijke eigenschappen van snoep (zoals of er chocolade in zit!).',
      ],
    },
    {
      id: 'dr-24',
      chapterId: 'ch-7',
      practicalRef: 'Practicum 8 (8.3)',
      title: 'Practicum 8 — Volledige handmatige One-Way ANOVA (3 × 4, N = 12)',
      difficulty: 'Exam Level',
      prompt: 'Bereken met de hand de One-Way ANOVA-tabel ($H_0: \\mu_A = \\mu_B = \\mu_C$) en $s_p$:\n- A: `8, 10, 12, 14`\n- B: `7, 8, 11, 12`\n- C: `10, 12, 12, 16`',
      givenData: 'A = [8, 10, 12, 14] | B = [7, 8, 11, 12] | C = [10, 12, 12, 16]',
      hints: [
        'Check $SSG + SSE = SST$ én $df_G + df_E = df_T$.',
      ],
      solutionSteps: [
        '1. **Stap 1 — Groepsgemiddelden & groot gemiddelde:** tel elke groep op en deel door $4$: $\\bar{y}_A = 44/4 = 11.0$, $\\bar{y}_B = 38/4 = 9.5$, $\\bar{y}_C = 50/4 = 12.5$. Het grote gemiddelde over alle $12$ getallen is $\\bar{y} = 132/12 = 11.0$.',
        '2. **Stap 2 — Vrijheidsgraden & kwadratensommen:** $df_G = 3 - 1 = 2$, $df_E = 12 - 3 = 9$, $df_T = 11$. Voor het *signaal* tussen groepen: $SSG = 4[(11-11)^2 + (9.5-11)^2 + (12.5-11)^2] = 4(0 + 2.25 + 2.25) = \\mathbf{18}$. Voor de *ruis* binnen groepen: $SSE = 20 + 17 + 19 = \\mathbf{56}$. Controleer de optelsom: $SST = 18 + 56 = \\mathbf{74}$!',
        '3. **Stap 3 — Mean Squares, $s_p$ en $F$:** deel elke $SS$ door zijn eigen $df$: $MSG = 18/2 = 9.000$ en $MSE = 56/9 = 6.222$ (dus $s_p = \\sqrt{6.222} = 2.494$). De toetsingsgrootheid is $F(2,9) = 9.000/6.222 = \\mathbf{1.446}$. In de $F$-tabel geeft dat $p > 0.10$ (computer: $p = 0.285$) — geen bewijs om $H_0$ te verwerpen.',
      ],
      apaReport: 'De eenweg-ANOVA toonde geen significant verschil tussen de drie groepen, $F(2, 9) = 1.45$, $p = .285$.',
    },
    {
      id: 'dr-25',
      chapterId: 'ch-8',
      practicalRef: 'Practicum 9 (9.1–9.2)',
      title: 'Practicum 9 — Helmert-contrasten & 95%-BI’s (Allen et al., 1991)',
      difficulty: 'Challenge',
      prompt: 'Allen et al. (1991, $N = 45, n_i = 15, MSE = 84.793, df_E = 42$): condities `Control`, `Friend`, `Pet`. Contrastschattingen: $c_1 = 0.12$ (`Control` vs. gem. `Friend & Pet`) en $c_2 = 17.84$ (`Friend` vs. `Pet`).\n(a) Geef de coëfficiënten en het contrasttype. (b) Bereken $s_p, SE_{c_1}, SE_{c_2}$ en beide 95%-BI’s ($t^*_{40} = 2.021$).',
      hints: [
        'Kwadrateer de coëfficiënten in $SE_c = s_p\\sqrt{\\sum a_i^2 / n_i}$!',
      ],
      solutionSteps: [
        '1. **Stap 1 — Coëfficiënten & contrasttype:** de gewichtjes zijn $\\psi_1(1, -0.5, -0.5)$ (Control vs. gemiddelde van de 2 steuncondities) en $\\psi_2(0, 1, -1)$ (Friend vs. Pet). Check even: allebei tellen ze netjes op tot $0$! Dit vaste patroon (elk niveau vs. het gemiddelde van de *volgende* niveaus) heet het **Helmert-contrast**.',
        '2. **Stap 2 — Gepoolde SD en standaardfouten:** eerst $s_p = \\sqrt{MSE} = \\sqrt{84.793} = \\mathbf{9.208}$. Vergeet niet elk gewichtje te **kwadrateren**! Zo krijg je $SE_{c_1} = 9.208\\sqrt{(1^2 + (-0.5)^2 + (-0.5)^2)/15} = 9.208\\sqrt{1.5/15} = \\mathbf{2.9119}$, en $SE_{c_2} = 9.208\\sqrt{(0^2 + 1^2 + (-1)^2)/15} = 9.208\\sqrt{2/15} = \\mathbf{3.3624}$.',
        '3. **Stap 3 — De twee 95%-BI’s:** met $t^*_{40} = 2.021$ vinden we voor $c_1$: $0.12 \\pm 2.021(2.9119) = \\mathbf{(-5.76;\\; 6.00)}$ (`Friend` $+9$ en `Pet` $-9$ heffen elkaar in het gemiddelde precies op!). Voor $c_2$: $17.84 \\pm 2.021(3.3624) = \\mathbf{(11.04;\\; 24.64)}$ — hier ligt `0` héél ver buiten het interval!',
      ],
      apaReport: 'Het contrast Control vs. steun was niet significant ($c_1 = 0.12$, 95%-BI $[-5.76, 6.00]$); bij een vriendin lag de hartslag fors hoger dan bij een hond ($c_2 = 17.84$, 95%-BI $[11.04, 24.64]$).',
    },
    {
      id: 'dr-26',
      chapterId: 'ch-10',
      practicalRef: 'Practicum 10 (10.3 & 10.5)',
      title: 'Practicum 10 — Eysenck (1974) Two-Way ANOVA & gepoolde 95%-BI’s',
      difficulty: 'Exam Level',
      prompt: 'Eysenck (1974, $2\\times 5, n=10$ per cel, $N=100$): $SS_{\\text{Age}}=240.250, SS_{\\text{Process}}=1514.940, SS_{\\text{Int}}=190.300, SS_{\\text{Error}}=722.300$.\n(a) Maak de ANOVA-tabel compleet ($df, MS, F, R^2$). (b) Bereken de gepoolde 95%-BI’s ($t^*_{80}=1.990$) voor `Younger–Counting` ($\\bar{x}=6.50$) en `Older–Intentional` ($\\bar{x}=12.00$).',
      givenData: 'I = 2, J = 5, n = 10, N = 100, SSE = 722.300, t* = 1.990',
      hints: [
        '$df_E = 100 - 10 = 90$ en $SE = s_p / \\sqrt{10}$.',
      ],
      solutionSteps: [
        '1. **Stap 1 — De complete ANOVA-tabel:** tel eerst alle $SS$’en op: $SST = 2667.790$ (met $DFT = 99$). De vrijheidsgraden zijn $df_A = 1$, $df_B = 4$, $df_{AB} = 4$ en $df_E = 100 - 10 = 90$. Delen door $90$ geeft $MSE = 722.300/90 = \\mathbf{8.026}$. Daarmee vinden we $F_{\\text{Age}} = \\mathbf{29.936}$, $F_{\\text{Process}} = \\mathbf{47.191}$ en $F_{\\text{Int}} = \\mathbf{5.928}$ (alle drie $p < .001$!). Samen verklaren ze maar liefst $R^2 = \\mathbf{72.9\\%}$ van de variantie.',
        '2. **Stap 2 — Gepoolde foutmarge voor één cel:** trek eerst de wortel uit $MSE$: $s_p = \\sqrt{8.026} = 2.8330$. Deel door $\\sqrt{n} = \\sqrt{10}$ om de standaardfout per cel te krijgen: $SE = 0.8959$. Vermenigvuldig met $t^*_{80} = 1.990$: de foutmarge is **$\\mathbf{1.78}$** woorden.',
        '3. **Stap 3 — De twee 95%-BI’s:** tel $1.78$ links en rechts bij elk celgemiddelde op. Voor `Younger–Counting` ($6.50$): **$(4.72;\\; 8.28)$**. Voor `Older–Intentional` ($12.00$): **$(10.22;\\; 13.78)$**.',
      ],
    },
    {
      id: 'dr-27',
      chapterId: 'ch-11',
      practicalRef: 'Practicum 11 (11.1)',
      title: 'Practicum 11 — Mammogram-screening & Regel van Bayes (vals-positief)',
      difficulty: 'Foundational',
      prompt: 'Borstkankerscreening: prevalentie $P(BC) = 0.008$, sensitiviteit $P(Po \\mid BC) = 0.90$, vals-positievenkans $P(Po \\mid nBC) = 0.07$. Bereken $P(nBC \\mid Po)$ en verklaar de hoogte.',
      givenData: 'P(BC) = 0.008, P(nBC) = 0.992, P(Po|BC) = 0.90, P(Po|nBC) = 0.07',
      hints: [
        'Bereken eerst $P(Po)$ over beide takken van de kansboom.',
      ],
      solutionSteps: [
        '1. **Stap 1 — Beide takken van de kansboom:** eerst de kans op een *terecht* positieve uitslag: $P(BC \\cap Po) = 0.008 \\times 0.90 = 0.0072$. Nu de kans op een *vals* positieve uitslag: $P(nBC \\cap Po) = 0.992 \\times 0.07 = 0.06944$.',
        '2. **Stap 2 — Totale kans & Regel van Bayes:** samen geven beide takken de totale kans op een positieve test: $P(Po) = 0.0072 + 0.06944 = 0.07664$. Deel de foute tak door het totaal: $P(nBC \\mid Po) = 0.06944 / 0.07664 = \\mathbf{0.906}$ (**90.6%** vals positief!).',
        '3. **Stap 3 — Waarom voelt dit zo gek?** Dit heet de *base-rate fallacy*. Omdat $99.2\\%$ van de vrouwen gelukkig gezond is, levert zelfs een kleine $7\\%$ foutkans in absolute aantallen bijna tien keer zoveel positieve testuitslagen op als $90\\%$ van de kleine groep zieken ($0.8\\%$).',
      ],
    },
    {
      id: 'dr-28',
      chapterId: 'ch-11',
      practicalRef: 'Practicum 11 (11.2)',
      title: 'Practicum 11 — Sequentiële Beta-Binomial update (coin.csv vs. coin2.csv)',
      difficulty: 'Exam Level',
      prompt: 'In `coin.csv` wordt 22 keer gegooid (**15× Kop, 7× Munt**), met default prior $\\text{Beta}(1, 1)$.\n(a) De eerste drie worpen zijn `Heads, Tails, Heads`. Geef de posterior na worp 1, 2, 3 én na alle $N = 22$ worpen.\n(b) Geef de posterior voor `coin2.csv` ($10\\times$ herhaald: $N = 220, x = 150$) en vergelijk de 95% credible intervals.',
      givenData: 'Prior Beta(1, 1) | coin.csv: N=22, x=15 | coin2.csv: N=220, x=150',
      hints: [
        'Elke `Heads` telt $+1$ op bij $\\alpha$; elke `Tails` telt $+1$ op bij $\\beta$.',
      ],
      solutionSteps: [
        '1. **Stap 1 — Rustig per worp optellen (Lindley’s regel):** we beginnen bij de neutrale prior $\\text{Beta}(1, 1)$. Bij elke `Heads` komt er $+1$ bij $\\alpha$; bij elke `Tails` komt er $+1$ bij $\\beta$. Zo krijg je: worp 1 (`H`) → **$\\text{Beta}(2, 1)$**; worp 2 (`T`) → **$\\text{Beta}(2, 2)$**; worp 3 (`H`) → **$\\text{Beta}(3, 2)$**. Ga je zo door tot worp 22 ($15$ Kop, $7$ Munt), dan eindig je op **$\\text{Beta}(1+15,\\; 1+7) = \\text{Beta}(16, 8)$** — exact gelijk aan alle data tegelijk invoeren!',
        '2. **Stap 2 — Wat doet $10\\times$ zoveel data (`coin2.csv`)?** Nu tellen we $150$ Kop en $70$ Munt op bij $\\text{Beta}(1, 1)$: **$\\text{Beta}(151, 71)$**. Omdat de verhouding Kop/Munt gelijk blijft, blijven *beide* posteriors rond dezelfde mediaan (**`0.67`**) liggen — maar het 95% credible interval van `coin2.csv` wordt veel **smaller**, omdat we door al die extra worpen veel zekerder zijn van onze schatting!',
      ],
    },
  ],
  quiz: [...stat2QuizPart1, ...stat2QuizPart2, ...stat2QuizPart3],
  flashcards: [
    { id: 'fc-1', chapterId: 'ch-1', tag: 'Model', front: 'De basisvergelijking van het hele vak', back: '**DATA = FIT + RESIDU**\n$$y_i = \\beta_0 + \\beta_1 x_i + \\epsilon_i$$' },
    { id: 'fc-2', chapterId: 'ch-1', tag: 'Valkuil', front: 'Welke variabele check je op normaliteit bij regressie?', back: 'Uitsluitend de **residuen** ($e_i = y_i - \\hat{y}_i$) via een normale kwantielplot — **niet** $x$ of $y$!' },
    { id: 'fc-3', chapterId: 'ch-1', tag: 'Interval', front: 'Verschil tussen $SE_{\\hat{\\mu}}$ en $SE_{\\hat{y}}$', back: 'Het voorspellingsinterval voor één individu ($SE_{\\hat{y}}$) heeft een extra **$1 +$** onder het wortelteken $\\rightarrow$ altijd veel breder.' },
    { id: 'fc-4', chapterId: 'ch-2', tag: 'Formule', front: 'Kwadratensommen & $r^2$ in regressie-ANOVA', back: '$SST = SSM + SSE$\n$$r^2 = \\frac{SSM}{SST} = 1 - \\frac{SSE}{SST}$$' },
    { id: 'fc-5', chapterId: 'ch-2', tag: 'Check', front: 'Zelfcontrole bij handmatig residuen berekenen', back: '$$\\sum e_i = 0$$\nWijkt dit af, dan zit er een rekenfout in de residuen of $b_0$.' },
    { id: 'fc-6', chapterId: 'ch-2', tag: 'Identiteit', front: 'Verband tussen $F_{\\text{ANOVA}}$, $t_{\\text{helling}}$ en $t_{\\text{correlatie}}$', back: '$$F_{\\text{ANOVA}} = t_{\\text{helling}}^2 = t_{\\text{correlatie}}^2$$\n(tweezijdig, enkelvoudige regressie)' },
    { id: 'fc-7', chapterId: 'ch-2', tag: 'Formule', front: 'Snel $\\sum(x_i - \\bar{x})^2$ vinden uit $s_x$', back: '$$\\sum(x_i - \\bar{x})^2 = (n - 1) s_x^2$$' },
    { id: 'fc-8', chapterId: 'ch-3', tag: 'Causaliteit', front: 'De 3 noodzakelijke criteria voor causaliteit', back: '1. **Associatie**\n2. **Juiste tijdsvolgorde**\n3. **Uitsluiten alternatieve verklaringen**' },
    { id: 'fc-9', chapterId: 'ch-3', tag: 'Nuance', front: 'Verschil tussen schijnverband en ketenrelatie', back: 'Statistisch **identiek** (verband verdwijnt na controle). Alleen inhoudelijke tijdsvolgorde maakt onderscheid!' },
    { id: 'fc-10', chapterId: 'ch-3', tag: 'Begrip', front: 'Wat is een suppressorvariabele?', back: 'Een controlevariabele die het bivariate verband onderdrukt ($r \\approx 0$), waardoor het verband pas **verschijnt of sterker wordt** na controle.' },
    { id: 'fc-11', chapterId: 'ch-3', tag: 'Formule', front: 'BI voor interactie tussen 2 onafhankelijke subgroepen', back: '$$(\\text{Est}_2 - \\text{Est}_1) \\pm z\\sqrt{se_1^2 + se_2^2}$$\nLigt 0 erbuiten $\\rightarrow$ bewijs voor interactie.' },
    { id: 'fc-12', chapterId: 'ch-4', tag: 'Formule', front: 'Vrijheidsgraden in meervoudige regressie ($n$ cases, $p$ predictoren)', back: '$DFM = p$, $DFE = n - p - 1$, $DFT = n - 1$\nParameters: $p + 2$.' },
    { id: 'fc-13', chapterId: 'ch-4', tag: 'Hypothese', front: 'Wat is $H_0$ van de globale $F$-toets in meervoudige regressie?', back: '$H_0: \\beta_1 = \\beta_2 = \\dots = \\beta_p = 0$\n(Let op: het intercept **$\\beta_0$ valt erbuiten!**)' },
    { id: 'fc-14', chapterId: 'ch-5', tag: 'Formule', front: 'PRE-formule voor gekwadrateerde partiële correlatie', back: '$$r_{yx_2 \\cdot x_1}^2 = \\frac{R^2 - r_{yx_1}^2}{1 - r_{yx_1}^2}$$\nExtra unieke variantie / nog onverklaarde variantie.' },
    { id: 'fc-15', chapterId: 'ch-5', tag: 'Formule', front: 'Omrekenen van ongestandaardiseerde $b_j$ naar $b_j^*$', back: '$$b_j^* = b_j \\left(\\frac{s_{x_j}}{s_y}\\right)$$\nLet op: $|b_j^*|$ mag $> 1$ zijn bij multicollineariteit!' },
    { id: 'fc-16', chapterId: 'ch-6', tag: 'Formule', front: 'Aantal scatterplots & deelmodellen bij $p$ predictoren', back: 'Plots: $\\frac{p(p+1)}{2}$ · Deelmodellen: $2^p - 1$' },
    { id: 'fc-17', chapterId: 'ch-6', tag: 'Formule', front: 'Partiële $F$-toets (groep variabelen)', back: '$$F = \\frac{(RSS_{\\text{bep}} - RSS_{\\text{vol}}) / \\Delta df}{RSS_{\\text{vol}} / df_{\\text{vol}}}$$' },
    { id: 'fc-18', chapterId: 'ch-7', tag: 'Vuistregel', front: 'Vuistregel gelijke standaarddeviaties (ANOVA)', back: '$$\\max(s_i) < 2 \\times \\min(s_i)$$' },
    { id: 'fc-19', chapterId: 'ch-7', tag: 'Valkuil', front: 'Mag je Mean Squares optellen in de ANOVA-tabel?', back: '**NOOIT!** $MST \\neq MSG + MSE$. (Alleen $SS$ en $DF$ tel je op.)' },
    { id: 'fc-20', chapterId: 'ch-8', tag: 'Formule', front: 'Eis & standaardfout van een contrast $\\psi$', back: '$\\sum a_i = 0$ · $SE_c = s_p\\sqrt{\\sum \\frac{a_i^2}{n_i}}$\n(Plan contrasten altijd **vóóraf**!)' },
    { id: 'fc-21', chapterId: 'ch-8', tag: 'Bonferroni', front: 'Hoe werkt Bonferroni in SPSS vs. met de hand?', back: 'Hand: $\\alpha_{\\text{per}} = \\alpha / m$ en $t^{**}$.\nSPSS: vermenigvuldigt de ruwe $p$-waarde met $m$ (max `1.000`).' },
    { id: 'fc-22', chapterId: 'ch-9', tag: 'Voordelen', front: 'De 3 voordelen van Two-Way ANOVA boven losse One-Way’s', back: '1. **Efficiëntie** (halve tijd/metingen)\n2. **Lagere ruis / hogere power**\n3. **Interacties ontdekken**' },
    { id: 'fc-23', chapterId: 'ch-9', tag: 'Formule', front: 'Vrijheidsgraden in een $I \\times J$ Two-Way ANOVA', back: '$DFA = I-1$, $DFB = J-1$, $DFAB = (I-1)(J-1)$, $DFE = N - IJ$' },
    { id: 'fc-24', chapterId: 'ch-10', tag: 'Praktisch', front: 'Praktische significantie van een interactie-afwijking', back: 'Deel de afwijking door $s_p = \\sqrt{MSE}$.\n(Hartslag: $3 / 15.56 \\approx 0.19$ SD → statistisch significant maar klein!)' },
    { id: 'fc-25', chapterId: 'ch-2', tag: 'Fisher Z', front: 'Fisher’s $Z$-transformatie & waarom nodig?', back: '$$r_Z = \\frac{1}{2}\\ln\\frac{1+r}{1-r}, \\quad r = \\tanh(r_Z)$$\nNodig omdat het 95%-BI voor $\\rho$ **asymmetrisch** rond $r$ ligt!' },
    { id: 'fc-26', chapterId: 'ch-6', tag: 'Adjusted R²', front: 'Stijgt Adjusted $R^2$ altijd als $p$ groter wordt?', back: '**NEE!** Onnuttige predictoren laten $R^2_{\\text{adj}}$ juist *dalen*. Hij is altijd kleiner dan gewone $R^2$.' },
    { id: 'fc-27', chapterId: 'ch-6', tag: 'Plots', front: 'Welke 2 aannames checkt een residuen vs. $\\hat{y}$ plot?', back: '**Lineariteit** en **homogeniteit van varianties** (géén normaliteit — daarvoor heb je een Q-Q-plot nodig!).' },
    { id: 'fc-28', chapterId: 'ch-7', tag: 'Plots', front: 'Beste visuele check voor homoscedasticiteit in One-Way ANOVA?', back: 'Een **boxplot per groep van de residuen**.' },
    { id: 'fc-29', chapterId: 'ch-11', tag: 'Bayes', front: 'Waar ligt de mediaan van de posterior altijd?', back: 'Altijd **tussen** de mediaan van de **prior** en de mediaan van de **likelihood**.' },
    { id: 'fc-30', chapterId: 'ch-11', tag: 'Bayes', front: 'Beta-Binomial update: $\\text{Beta}(\\alpha_0, \\beta_0) + (k, m)$', back: '$$\\text{Beta}(\\alpha_0 + k,\\; \\beta_0 + m)$$\nTotaal aantal experimenten: $n = k + m$.' },
    { id: 'fc-31', chapterId: 'ch-11', tag: 'Bayes', front: 'Regel van Bayes formule', back: '$$P(A \\mid B) = \\frac{P(B \\mid A)\\,P(A)}{P(B)}$$' },
    { id: 'fc-32', chapterId: 'ch-11', tag: 'QRP', front: 'Verschil tussen HARKing en Optional Stopping', back: '**HARKing**: achteraf hypothesen verzinnen (*after results are known*).\n**Optional stopping**: data blijven bijverzamelen tot $p < .05$ (blaast Type I-fout op!).' },
    { id: 'fc-33', chapterId: 'ch-25', tag: '2.5', front: 'Wat is extrapolatie en waarom gevaarlijk?', back: 'Voorspellen **ver buiten het bereik** van de gemeten $x$-waarden. Zelfs bij $r^2 = 0.9992$ vaak onbetrouwbaar (Target stores).' },
    { id: 'fc-34', chapterId: 'ch-25', tag: '2.5', front: 'Outlier vs. Influential observation', back: '**Outlier**: valt buiten het patroon (in $y$: groot residu).\n**Influential**: weglaten verandert de lijn/$r$ sterk (vaak in $x$, soms met klein residu!).' },
    { id: 'fc-35', chapterId: 'ch-25', tag: '2.5', front: 'Beste manier om invloed (*influence*) in regressie te checken?', back: '**Leaving one out**: de regressie opnieuw berekenen met én zonder het verdachte punt.' },
    { id: 'fc-36', chapterId: 'ch-25', tag: '2.5', front: 'Correlatie op gemiddelden vs. individuen', back: 'Correlaties op **averaged data** zijn meestal **hoger** dan op individuele data (spreiding wordt weggemiddeld).' },
    { id: 'fc-37', chapterId: 'ch-25', tag: '2.5', front: 'Wat is het restricted-range problem?', back: 'Een **smal $x$-bereik** (bijv. 1 leerjaar) verbergt of verzwakt een verband dat over een breed bereik wél sterk is.' },
    { id: 'fc-38', chapterId: 'ch-27', tag: '2.7', front: 'Verschil tussen Common Response en Confounding', back: '**Common response**: $x \\leftarrow z \\rightarrow y$ ($z$ veroorzaakt beide).\n**Confounding**: effecten van $x$ en $z$ op $y$ zijn niet van elkaar te scheiden.' },
    { id: 'fc-39', chapterId: 'ch-27', tag: '2.7', front: 'Betekent *"no evidence"* in een studie dat er géén risico is?', back: '**Nee!** Alleen dat deze studie geen effect boven de toevalsgrens kon aantonen (hoogspanningsmasten & leukemie).' },
    { id: 'fc-40', chapterId: 'ch-27', tag: '2.7', front: 'De 5 criteria voor causaliteit zonder experiment', back: '1. **Sterk**\n2. **Consistent**\n3. **Dosis-respons**\n4. **Tijdsvolgorde**\n5. **Plausibel**' },
    { id: 'fc-41', chapterId: 'ch-1', tag: '10.1', front: 'Effect van $4\\times$ grotere $n$ op CI- vs. PI-breedte', back: 'CI-foutmarge **halveert** (via $1/\\sqrt{n}$); PI-foutmarge blijft **bijna gelijk** (gedomineerd door $+1$).' },
    { id: 'fc-42', chapterId: 'ch-1', tag: '10.1', front: 'Wat is het *errors-in-variables* probleem?', back: 'Regressie veronderstelt dat $x$ **zonder meetfout** gemeten is; grote meetfout in $x$ verstoort de inferentie.' },
    { id: 'fc-43', chapterId: 'ch-2', tag: '10.2', front: 'Exacte definitie van *jointly Normal*', back: '1. $x$ is normaal verdeeld, **én**\n2. de voorwaardelijke verdeling van $y$ gegeven elke vaste $x$ is normaal.' },
    { id: 'fc-44', chapterId: 'ch-5', tag: '11.6–7', front: 'Wanneer geldt $F = t^2$ en wanneer geldt $b_1^* = r$?', back: '$F = t^2$: alleen als $H_0$ **1 parameter** toetst.\n$b_1^* = r$: bij enkelvoudige regressie ($p = 1$).' },
    { id: 'fc-45', chapterId: 'ch-7', tag: '12.1', front: 'JMP `Std Error`-valkuil in One-Way ANOVA', back: '`Means for Oneway Anova` gebruikt **gepoolde** $s_p/\\sqrt{n_i}$; `Tabulate` gebruikt ongepoolde $s_i/\\sqrt{n_i}$.' },
    { id: 'fc-46', chapterId: 'ch-8', tag: '12.2', front: 'Moet omnibus $F$ significant zijn voor een vooraf gepland contrast?', back: '**NEE!** Vóóraf geplande contrasten mogen altijd getoetst worden en hebben hogere power. (Bonferroni pas ná significante $F$!)' },
    { id: 'fc-47', chapterId: 'ch-8', tag: '12.2', front: 'Simultane Bonferroni-BI dualiteit', back: '$$(\\bar{x}_i - \\bar{x}_j) \\pm t^{**} s_p\\sqrt{\\frac{1}{n_i} + \\frac{1}{n_j}}$$\nSignificant $\\iff$ **0 ligt buiten het interval**!' },
    { id: 'fc-48', chapterId: 'ch-10', tag: '13.2', front: '2 gouden regels voor Two-Way ANOVA', back: '1. Toets **eerst de interactie ($F_{AB}$)**!\n2. Bij ongelijke $n_{ij}$ tellen **$DF$’s altijd op** (ook al telt $SS$ niet altijd op).' },
    { id: 'fc-49', chapterId: 'ch-0', tag: 'College 0', front: 'Welke 3 factoren maken de *margin of error* van een BHI kleiner?', back: '1. Betrouwbaarheidsniveau **$C$ daalt**\n2. Steekproefgrootte **$n$ stijgt**\n3. Standaarddeviatie **$SD$ daalt**' },
    { id: 'fc-50', chapterId: 'ch-1', tag: 'JASP / OLS', front: 'Wat betekent **BLUE** en waar zet je predictoren in JASP?', back: '**BLUE** = *Best Linear Unbiased Estimators* (OLS).\nIn JASP: `Regression → Linear regression` → predictoren bij **`Covariates`**!' },
    { id: 'fc-51', chapterId: 'ch-2', tag: 'Notatie', front: 'Wat betekent `log` in Stats2/Stats3 en wanneer gebruik je de $t$-toets voor $\\rho$?', back: '`log` = **natuurlijke logaritme (`ln`)**.\nDe $t$-toets werkt **alleen** voor $H_0: \\rho = 0$; voor $\\rho_0 \\neq 0$ gebruik je **handmatig** Fisher’s $Z$!' },
    { id: 'fc-52', chapterId: 'ch-2', tag: 'Fisher Z', front: 'Fisher’s $Z$-toets voor $H_0: \\rho = \\rho_0$ ($\\rho_0 \\neq 0$)', back: 'Transformeer **zowel $r$ als $\\rho_0$**:\n$$Z = \\frac{r_Z - \\rho_Z}{1/\\sqrt{n-3}} \\sim N(0, 1)$$' },
    { id: 'fc-53', chapterId: 'ch-25', tag: 'College 4', front: 'College-drempelwaarden voor $y$-outliers vs. *influential observations*', back: '- **$y$-outlier**: standardized residual **$> 3$ of $< -3$**\n- **Influential**: **Cook’s distance $> 1$** *(niet zelf uitrekenen)*' },
    { id: 'fc-54', chapterId: 'ch-4', tag: 'Formulekaart', front: 'Wherry’s Adjusted $R^2$ (niet in M&M, wél tentamenstof!)', back: '$$R^2_{\\text{adj}} = R^2 - \\frac{p}{n - p - 1}(1 - R^2)$$' },
    { id: 'fc-55', chapterId: 'ch-5', tag: 'College 6', front: 'Semi-partieel ($sr_1$, `Part`) vs. partieel ($pr_1$, `Partial`)', back: '**$sr_1$**: controleert **alleen $x_1$** voor $x_2$; $sr_1^2 = a = R^2 - r_{yx_2}^2$ (t.o.v. totale $Y$).\n**$pr_1$**: controleert **$y$ én $x_1$**; $pr_1^2 = \\frac{a}{a+e}$ (t.o.v. onverklaarde $Y$). Altijd $|sr_1| \\le |pr_1|$!' },
    { id: 'fc-56', chapterId: 'ch-5', tag: 'College 6', front: 'VIF-vuistregel & tast multicollineariteit assumpties aan?', back: 'Vuistregel: **$VIF_j < 4$** is OK.\nMulticollineariteit tast modelassumpties **NIET** aan — alleen grotere $SE$’s en brede BI’s.' },
    { id: 'fc-57', chapterId: 'ch-6', tag: 'College 7', front: 'Welke schending raakt $b$ én $SE$, en welke alleen $SE$?', back: '**Lineariteit**: zowel $b$ als $SE$ onbetrouwbaar!\n**Homoscedasticiteit / onafhankelijkheid**: $b$ blijft heel, maar **$SE$** ($t, p$, BI) wordt onbetrouwbaar.' },
    { id: 'fc-58', chapterId: 'ch-8', tag: 'College 9', front: 'Effect van het schalen van contrastcoëfficiënten op $t$, $p$ en het BI', back: 'Vermenigvuldigen (bv. $(1,-1,0) \\to (2,-2,0)$) verandert **$t$ en $p$ NIET**, maar verandert **wél het betrouwbaarheidsinterval** voor $\\psi$!' },
    { id: 'fc-59', chapterId: 'ch-9', tag: 'College 10', front: 'Marginal means & default SS-type bij ongebalanceerde Two-Way ANOVA', back: 'Marginal means zijn **ongewogen** gemiddelden.\nDefault in JASP & SPSS: **`SS Type III`**.' },
    { id: 'fc-60', chapterId: 'ch-11', tag: 'College 11', front: 'Cromwell’s rule & verschil tussen likelihood en kansverdeling', back: '**Cromwell’s rule**: vermijd prior **0 of 1**.\n**Likelihood $\\neq$ kansverdeling**: rijen (vaste $\\theta$) tellen op tot 1, kolommen (vaste data) **niet**.' },
    { id: 'fc-61', chapterId: 'ch-1', tag: 'JASP', front: 'JASP-stappen: complete $n$, BI’s & `Casewise diagnostics`', back: '- Complete $n$: `Correlation` → `Sample size`.\n- BI’s: `Linear Regression > Statistics` → `Confidence intervals` + `Descriptives`.\n- Outliers: `Residuals` → `Casewise diagnostics`, `|z| > 3` & `Cook’s D > 1`.' },
    { id: 'fc-62', chapterId: 'ch-2', tag: 'Practicum 3', front: '`Mean response` ($\\hat{\\mu}_y$) vs. `Predicted value` ($\\hat{y}$)', back: 'Zelfde puntvoorspelling, maar **$SE_{\\hat{y}}$ is véél groter** (`van_apeldoorn` bij `scl=130`: `8.55` vs. `1.01`, ~8×!).' },
    { id: 'fc-63', chapterId: 'ch-25', tag: 'Practicum 4', front: '68-95-99.7-regel voor `|std. residual| > 3`', back: 'Komt bij normale residuen in **$0.3\\%$** ($100-99.7\\%$, exact $0.27\\%$) voor — **niet** `0.03%` (typfout in Practicum 4 PDF!).' },
    { id: 'fc-64', chapterId: 'ch-4', tag: 'JASP Filter', front: 'Hoe filter je een subgroep (`group = 2`) in JASP?', back: '1. Check dat `group` op **Nominaal** staat.\n2. Klik links op **Filter** → sleep `group` erin → `=` `2` → **Apply filter**.\n3. Valideer met $n$ en $\\bar{y}$!' },
    { id: 'fc-65', chapterId: 'ch-5', tag: 'Practicum 6', front: 'Verbale interpretatie van $sr_{\\text{life}}$ vs. $pr_{\\text{life}}$ (Holzer)', back: '**$sr$**: `MENTAL` met *`LIFE` los van `SES`*.\n**$pr$**: *`MENTAL` los van `SES`* met *`LIFE` los van `SES`*.' },
    { id: 'fc-66', chapterId: 'ch-6', tag: 'Practicum 7', front: 'Hoe formuleer je de conclusie bij een rechte Q-Q-plot?', back: '*"Er is **geen bewijs voor een schending** van de normaliteitsaanname."* (Nooit: "voldaan"!)' },
    { id: 'fc-67', chapterId: 'ch-8', tag: 'Practicum 9', front: 'De 5 ingebouwde contrasttypen in JASP', back: '*Deviation* (vs. grand mean), *Simple* (vs. ref.), *Difference* (vs. vorige), *Helmert* (vs. volgende), *Repeated* (vs. eerstvolgende).' },
    { id: 'fc-68', chapterId: 'ch-8', tag: 'Practicum 9', front: 'Welke typfout staat bij $SE_c$ in Practicum 9.2.4?', back: 'Het **kwadraat** op $a_i$ ontbreekt! Juiste formule: $SE_c = s_p\\sqrt{\\sum a_i^{\\mathbf{2}} / n_i}$.' },
    { id: 'fc-69', chapterId: 'ch-10', tag: 'Practicum 10', front: 'Wanneer gebruik je **aparte** i.p.v. **gepoolde** BI’s in een plot?', back: 'Bij een **ernstige schending** van homoscedasticiteit (zoals Eysenck: ratio `3.14 > 2`), volgens Masson & Loftus (2003).' },
    { id: 'fc-70', chapterId: 'ch-11', tag: 'Practicum 11', front: 'Lindley’s regel (1970) & $10\\times$ grotere $n$ in Bayes', back: '*"Today’s posterior is tomorrow’s prior."* $10\\times$ grotere $n$ houdt de mediaan gelijk (`0.67`) en maakt het **95%-CrI veel smaller**.' },
  ],
  glossary: [
    { term: 'FIT & RESIDU', symbol: 'e_i', definition: 'Opsplitsing van elke waarneming: voorspelde groepsgemiddelde + individuele afwijking ($y_i - \\hat{y}_i$).', chapterId: 'ch-1' },
    { term: 'Residuplot', symbol: 'e_i\\text{ vs }x', definition: 'Grafiek om lineariteit en constante spreiding (geen boog, geen trechter) visueel te checken.', chapterId: 'ch-1' },
    { term: 'Normale kwantielplot', symbol: 'Q\\text{-}Q', definition: 'Visuele check of de **residuen** een normale verdeling volgen (rechte diagonaal).', chapterId: 'ch-1' },
    { term: 'Betrouwbaarheidsinterval (μ̂)', symbol: 'SE_{\\hat{\\mu}}', definition: 'Interval voor het **gemiddelde** van een subpopulatie bij $x^*$. Altijd smaller dan voorspellingsinterval.', chapterId: 'ch-2' },
    { term: 'Voorspellingsinterval (ŷ)', symbol: 'SE_{\\hat{y}}', definition: 'Interval voor **één toekomstig individu** bij $x^*$. Altijd breder door de extra $+1$ onder de wortel.', chapterId: 'ch-2' },
    { term: 'Sum of Squares Model', symbol: 'SSM', definition: 'Verklaarde kwadratensom: $\\sum(\\hat{y}_i - \\bar{y})^2$.', chapterId: 'ch-2' },
    { term: 'Sum of Squares Error', symbol: 'SSE', definition: 'Onverklaarde residu-kwadratensom: $\\sum(y_i - \\hat{y}_i)^2$.', chapterId: 'ch-2' },
    { term: 'Jointly Normal', symbol: '(\\rho=0)', definition: 'Als $x$ en $y$ gezamenlijk normaal zijn, betekent $\\rho = 0$ volledige onafhankelijkheid.', chapterId: 'ch-2' },
    { term: 'Fisher’s Z-transformatie', symbol: 'r_Z', definition: 'Zet scheve $r$ om naar normale $r_Z = \\frac{1}{2}\\ln\\frac{1+r}{1-r}$ ($r = \\tanh(r_Z)$) voor het BI van $\\rho$.', chapterId: 'ch-2' },
    { term: 'Lurking variable', symbol: 'z', definition: 'Niet-gemeten variabele die een bestudeerd verband sterk beïnvloedt.', chapterId: 'ch-3' },
    { term: 'Schijnverband (Spurious)', symbol: 'x_1 \\leftarrow x_2 \\rightarrow y', definition: 'Verband verdwijnt na controle omdat $x_2$ de gemeenschappelijke oorzaak is.', chapterId: 'ch-3' },
    { term: 'Ketenrelatie (Mediator)', symbol: 'x_1 \\rightarrow x_2 \\rightarrow y', definition: 'Verband verdwijnt na controle omdat $x_2$ oorzakelijk tussen $x_1$ en $y$ ligt.', chapterId: 'ch-3' },
    { term: 'Suppressorvariabele', symbol: 'x_2', definition: 'Onderdrukt het bivariate verband zodat het pas verschijnt of sterker wordt na controle.', chapterId: 'ch-3' },
    { term: 'Simpson’s paradox', symbol: 'x_2', definition: 'Extreme confounding waarbij de richting van het verband in elke partiële tabel omkeert.', chapterId: 'ch-3' },
    { term: 'Omitted variable bias', symbol: 'Bias', definition: 'Vertekening van schattingen doordat een confounder uit het model is weggelaten.', chapterId: 'ch-3' },
    { term: 'Ceteris paribus', symbol: '\\beta_j', definition: 'Effect van 1 eenheid stijging in $x_j$, **alle andere predictoren constant gehouden**.', chapterId: 'ch-4' },
    { term: 'Dummy / indicatorvariabele', symbol: '0/1', definition: 'Numerieke 0/1-codering om een categorische predictor in regressie op te nemen.', chapterId: 'ch-4' },
    { term: 'Partiële correlatie', symbol: 'r_{yx_1\\cdot x_2}', definition: 'Sterkte en richting ($[-1,1]$) van het verband tussen $y$ en $x_1$ gecontroleerd voor $x_2$.', chapterId: 'ch-5' },
    { term: 'PRE-interpretatie', symbol: 'r_{yx_2\\cdot x_1}^2', definition: 'Proportie van de *nog onverklaarde* variantie die wordt opgeruimd door $x_2$ toe te voegen.', chapterId: 'ch-5' },
    { term: 'Beta weight (b*)', symbol: 'b_j^*', definition: 'Gestandaardiseerde regressiecoëfficiënt: verandering in SD van $y$ per 1 SD in $x_j$.', chapterId: 'ch-5' },
    { term: 'Adjusted R²', symbol: 'R^2_{adj}', definition: 'Voor $p$ gecorrigeerde verklaarde variantie; schat populatiewaarde en daalt bij onnuttige predictoren.', chapterId: 'ch-6' },
    { term: 'Plafond-effect (Ceiling)', symbol: 'max', definition: 'Harde bovengrens (bijv. GPA 4.0) die linksscheve residuen veroorzaakt.', chapterId: 'ch-6' },
    { term: 'Partiële F-toets', symbol: 'F_{\\text{part}}', definition: 'Toetst of een **groep** variabelen samen significante variantie toevoegt bovenop een beperkt model.', chapterId: 'ch-6' },
    { term: 'Gepoolde SD (s_p)', symbol: 's_p', definition: 'Wortel van $MSE$; gewogen gemiddelde spreiding binnen groepen/cellen.', chapterId: 'ch-7' },
    { term: 'Boxplot residuen per groep', symbol: 'Box', definition: 'Beste visuele check voor homoscedasticiteit binnen een One-Way ANOVA.', chapterId: 'ch-7' },
    { term: 'Contrast', symbol: '\\psi', definition: 'Vooraf geplande gewogen vergelijking van gemiddelden met $\\sum a_i = 0$.', chapterId: 'ch-8' },
    { term: 'Bonferroni-correctie', symbol: '\\alpha / m', definition: 'Deelt $\\alpha$ eerlijk over $m = I(I-1)/2$ paarsgewijze vergelijkingen (SPSS vermenigvuldigt $p$).', chapterId: 'ch-8' },
    { term: 'Marginale gemiddelden', symbol: '\\bar{x}_{i\\cdot}', definition: 'Rij- of kolomgemiddelden in een Two-Way ANOVA-tabel om hoofdeffecten te berekenen.', chapterId: 'ch-9' },
    { term: 'Gebalanceerd design', symbol: 'n_{ij} = n', definition: 'Elke cel in Two-Way ANOVA heeft exact evenveel observaties $\\Rightarrow$ $SS$ telt zuiver op.', chapterId: 'ch-10' },
    { term: 'Regel van Bayes', symbol: 'P(A\\mid B)', definition: 'Rekent voorwaardelijke kansen om: $P(B\\mid A)P(A)/P(B)$.', chapterId: 'ch-11' },
    { term: 'Beta-Binomial updating', symbol: 'Beta(\\alpha,\\beta)', definition: 'Voegt $k$ successen en $m$ mislukkingen rechtstreeks toe aan $\\text{Beta}(\\alpha_0, \\beta_0)$.', chapterId: 'ch-11' },
    { term: 'Prior / Likelihood / Posterior', symbol: 'Post', definition: 'Voorkennis + data → bijgestelde overtuiging (mediaan posterior ligt altijd tussen beide in).', chapterId: 'ch-11' },
    { term: 'HARKing', symbol: 'QRP', definition: '*Hypothesizing After the Results are Known*: achteraf een hypothese verzinnen op basis van data.', chapterId: 'ch-11' },
    { term: 'Optional stopping', symbol: 'QRP', definition: 'Data in batches meten en stoppen zodra $p < .05$ → verhoogt Type I-fout sterk.', chapterId: 'ch-11' },
    { term: 'Extrapolatie', symbol: 'x', definition: 'Voorspellen ver buiten het gemeten bereik van $x$ — vaak onbetrouwbaar.', chapterId: 'ch-25' },
    { term: 'Influential observation', symbol: 'x\\text{-out}', definition: 'Punt waarvan het weglaten $r$ of de regressielijn sterk verandert (test: *leaving one out*).', chapterId: 'ch-25' },
    { term: 'Niet-resistent (non-resistant)', symbol: 'OLS', definition: 'Correlatie $r$ en kleinste-kwadratenregressie zijn gevoelig voor uitschieters.', chapterId: 'ch-25' },
    { term: 'Averaged data', symbol: '\\bar{y}', definition: 'Correlaties op groepsgemiddelden zijn doorgaans hoger dan op individuele data.', chapterId: 'ch-25' },
    { term: 'Restricted-range problem', symbol: '\\Delta x', definition: 'Smal bereik van $x$ maakt een werkelijk verband schijnbaar zwak.', chapterId: 'ch-25' },
    { term: 'Common response', symbol: 'x \\leftarrow z \\rightarrow y', definition: 'Zowel $x$ als $y$ veranderen als reactie op een *lurking variable* $z$.', chapterId: 'ch-27' },
    { term: 'Confounding', symbol: 'x, z \\rightarrow y', definition: 'Effecten van twee variabelen op $y$ zijn niet van elkaar te onderscheiden.', chapterId: 'ch-27' },
    { term: 'BLUE', symbol: 'OLS', definition: '*Best Linear Unbiased Estimators* — eigenschap van kleinste-kwadratenschatters.', chapterId: 'ch-1' },
    { term: 'Cook’s distance', symbol: 'D > 1', definition: 'Diagnostiek voor invloedrijke observaties in regressie (vuistregel College 4/7: $D > 1$).', chapterId: 'ch-25' },
    { term: 'Wherry’s Adjusted R²', symbol: 'R^2_{adj}', definition: '$R^2 - \\frac{p}{n-p-1}(1-R^2)$ — formulekaart-formule (niet in M&M!).', chapterId: 'ch-4' },
    { term: 'Semi-partiële correlatie', symbol: 'sr_1', definition: 'Kolom `Part` in JASP/SPSS: controleert **alleen $x_1$** voor $x_2$; $sr_1^2 = R^2 - r_{yx_2}^2$.', chapterId: 'ch-5' },
    { term: 'Ballentine Venn-diagram', symbol: 'a,b,c,e', definition: 'Drie overlappende cirkels ($Y, X_1, X_2$) om $sr^2 = a$ en $pr^2 = a/(a+e)$ visueel te zien.', chapterId: 'ch-5' },
    { term: 'VIF', symbol: '< 4', definition: '*Variance Inflation Factor* voor multicollineariteit; vuistregel College 6/7: $VIF_j < 4$.', chapterId: 'ch-5' },
    { term: 'Kans-kapitalisatie', symbol: '1-(1-\\alpha)^k', definition: 'Opgeblazen kans op $\\ge 1$ Type I-fout bij $k$ ongecorrigeerde toetsen.', chapterId: 'ch-8' },
    { term: 'SS Type III', symbol: 'Type\\;III', definition: 'Default kwadratensom-decompositie in JASP en SPSS bij ongebalanceerde Two-Way ANOVA.', chapterId: 'ch-9' },
    { term: 'Cromwell’s rule', symbol: '0<p<1', definition: 'Vermijd een Bayesiaanse prior van exact 0 of 1, anders kan geen data je overtuiging veranderen.', chapterId: 'ch-11' },
    { term: 'Casewise diagnostics', symbol: 'JASP', definition: 'JASP-optie (`Statistics > Residuals`) die cases markeert met $|z_e| > 3$ en/of `Cook’s distance > 1`.', chapterId: 'ch-25' },
    { term: 'Standardized residual', symbol: 'z_e', definition: 'Residu in SD’s; $|z_e| > 3$ komt bij normale residuen slechts in **0.3%** van de cases voor.', chapterId: 'ch-25' },
    { term: 'Mean response vs. Predicted value', symbol: '\\hat{\\mu}_y\\text{ vs }\\hat{y}', definition: 'Zelfde puntvoorspelling bij $x^*$, maar $\\hat{\\mu}_y$ is voor een groepsgemiddelde (smalle $SE$) en $\\hat{y}$ voor 1 individu (brede $SE$).', chapterId: 'ch-2' },
    { term: 'Partiële tabel', symbol: 'x_1,y\\mid x_2', definition: 'Opsplitsing van een kruistabel per niveau van een controlevariabele (zoals videogames & geweld).', chapterId: 'ch-3' },
    { term: 'JASP Filter', symbol: 'Filter', definition: 'Subset-selectie in JASP (check eerst het meetniveau-icoon **Nominaal** en valideer $n$ en $\\bar{y}$).', chapterId: 'ch-4' },
    { term: 'Helmert-contrast', symbol: '\\psi', definition: 'Vergelijkt elk factorniveau met het gemiddelde van de *volgende* niveaus (bijv. Control vs. Friend & Pet).', chapterId: 'ch-8' },
    { term: 'Credible interval', symbol: '95\\%\\;CrI', definition: 'Bayesiaans interval: er is 95% kans dat parameter $\\theta$ binnen de grenzen ligt.', chapterId: 'ch-11' },
    { term: 'Lindley’s regel', symbol: 'Beta', definition: '*"Today’s posterior is tomorrow’s prior"* — sequentieel updaten is exact gelijk aan alles tegelijk.', chapterId: 'ch-11' },
    { term: 'Base-rate fallacy (vals-positief)', symbol: 'P(nBC\\mid Po)', definition: 'Bij lage prevalentie (0.8%) kan een gevoelige test toch 90.6% valse positieven opleveren.', chapterId: 'ch-11' },
  ],
  conceptMap: {
    nodes: [
      { id: 'n-0', label: '0 Stats1-opfrisser', chapterId: 'ch-0', summary: 'CLT, pooled t, universeel sjabloon & Stats2 roadmap.', tier: 0 },
      { id: 'n-25', label: '2.5 Valkuilen', chapterId: 'ch-25', summary: 'Extrapolatie, |z|>3, Cook>1, averaged data & restricted range.', tier: 0 },
      { id: 'n-27', label: '2.7 Causaliteit', chapterId: 'ch-27', summary: 'Common response, confounding & 5 criteria.', tier: 0 },
      { id: 'n-1', label: '10.1 Enkelv. Regressie', chapterId: 'ch-1', summary: 'DATA = FIT + RESIDU, 4 voorwaarden, BI vs. PI.', tier: 0 },
      { id: 'n-2', label: '10.2 ANOVA, ρ & Z', chapterId: 'ch-2', summary: 'SST = SSM + SSE, t² = F, Fisher’s Z & handmatig rekenen.', tier: 0 },
      { id: 'n-3', label: 'Ag. H10 Causaliteit', chapterId: 'ch-3', summary: '3 criteria, partiële tabellen & 7 relatietypen.', tier: 0 },
      { id: 'n-4', label: '11.1 Meerv. Regressie', chapterId: 'ch-4', summary: 'Ceteris paribus, DFE = n−p−1, F vs. losse t.', tier: 1 },
      { id: 'n-5', label: 'Ag. 11.6–7 r & b*', chapterId: 'ch-5', summary: 'Partiële correlatie (PRE) & gestandaardiseerde b*.', tier: 1 },
      { id: 'n-6', label: '11.2 GPA & Adj. R²', chapterId: 'ch-6', summary: 'Multicollineariteit, plafond-effect & Partiële F.', tier: 2 },
      { id: 'n-7', label: '12.1 One-Way ANOVA', chapterId: 'ch-7', summary: 'Gepoolde s_p, residu-boxplot & F = MSG/MSE.', tier: 2 },
      { id: 'n-8', label: '12.2 Contrasten/Bonf.', chapterId: 'ch-8', summary: 'ψ (Σa=0), Bonferroni, terugtransformeren & power.', tier: 3 },
      { id: 'n-9', label: '13.1 Two-Way Plots', chapterId: 'ch-9', summary: 'Marginale gemiddelden & 3 smaken interactie.', tier: 3 },
      { id: 'n-10', label: '13.2 Two-Way Infer.', chapterId: 'ch-10', summary: '3 F-toetsen, gebalanceerd design & effect/s_p.', tier: 3 },
      { id: 'n-11', label: '14 Bayes & QRP’s', chapterId: 'ch-11', summary: 'Regel van Bayes, Beta-Binomial, HARKing & optional stopping.', tier: 3 },
    ],
    edges: [
      { from: 'n-0', to: 'n-1', label: 'toetssjabloon' },
      { from: 'n-0', to: 'n-7', label: 'pooled t → F' },
      { from: 'n-25', to: 'n-1', label: 'valkuilen' },
      { from: 'n-27', to: 'n-3', label: 'uitgebreid' },
      { from: 'n-1', to: 'n-2', label: 't² = F' },
      { from: 'n-1', to: 'n-4', label: 'p predictoren' },
      { from: 'n-3', to: 'n-5', label: 'stat. controle' },
      { from: 'n-4', to: 'n-5', label: 'b → b*' },
      { from: 'n-4', to: 'n-6', label: 'praktijk' },
      { from: 'n-5', to: 'n-6', label: 'groeps-F' },
      { from: 'n-2', to: 'n-7', label: 'SSM/SSE' },
      { from: 'n-7', to: 'n-8', label: 'vervolg' },
      { from: 'n-7', to: 'n-9', label: '2 factoren' },
      { from: 'n-9', to: 'n-10', label: 'toetsen' },
      { from: 'n-2', to: 'n-11', label: 'p vs. Bayes' },
    ],
  },
};

// Attach 23 custom SVG visual diagrams across all 14 chapters
const CHAPTER_VISUALS = {
  'ch-0': [
    { id: 'stats1-test-roadmap', caption: 'College 0 — Universeel toets- en BHI-sjabloon, CLT en de volledige toetskeuze-roadmap van Stats1 naar Stats2.', linkedLab: 'distribution' },
    { id: 'jasp-practicals-cheatsheet', caption: 'Practica 2–11 — Compleet JASP-spiekbriefje met alle menupaden, vinkjes en valkuilen per week in één oogopslag.' },
  ],
  'ch-25': [
    { id: 'residual-patterns', caption: 'Fig. 2.26 — De drie klassieke patronen in een residuplot: goede fit (a), kromming (b) en ongelijke spreiding / trechtervorm (c).' },
    { id: 'outlier-vs-influential', caption: 'Diabetes (Subj. 15 vs. 18): een x-outlier heeft vaak een klein residu maar trekt de lijn mee! Rechts: het restricted-range problem.', linkedLab: 'regression' },
  ],
  'ch-27': [
    { id: 'causation-triad', caption: 'Fig. 2.34 — Drie verklaringen voor een associatie (directe causaliteit, common response, confounding) en de 5 criteria zonder experiment.' },
  ],
  'ch-1': [
    { id: 'slr-subpopulations', caption: 'DATA = FIT + RESIDU: rond elke x-waarde ligt een normale klokcurve met dezelfde constante spreiding σ.' },
    { id: 'ci-vs-pi-bands', caption: 'Smalle 95%-CI-band (gemiddelde μ̂y, smalst bij x̄) vs. brede 95%-PI-band (1 individu ŷ). Viermaal grotere n halveert CI maar nauwelijks PI!', linkedLab: 'regression' },
  ],
  'ch-2': [
    { id: 'jasp-regression-map', caption: 'College 2 — Geannoteerde JASP regressie-outputkaart (World Happiness 2017, n = 155) met de 4 controle-identiteiten.', linkedLab: 'regression' },
    { id: 'anova-decomposition', caption: 'Geometrische opsplitsing SST = SSM + SSE voor één punt (links) en de rechtsscheve F-verdeling met piek rond 1 (rechts).', linkedLab: 'distribution' },
    { id: 'fisher-z-skew', caption: 'Bij r = 0.75 is de steekproevenverdeling scheef (asymmetrisch 95%-BI); op de Fisher r_Z-schaal is hij mooi symmetrisch!', linkedLab: 'bayes' },
  ],
  'ch-3': [
    { id: 'multivariate-patterns', caption: 'Agresti H10 — Alle multivariate relatietypen in één oogopslag, inclusief Simpson’s Paradox (totaal +, per subgroep −!).' },
  ],
  'ch-4': [
    { id: 'multiple-reg-plane', caption: 'Meervoudige regressie als 3D-vlak (ceteris paribus doorsnede) en de visuele verdeling van n vrijheidsgraden (1 + p + (n−p−1)).' },
  ],
  'ch-5': [
    { id: 'ballentine-venn', caption: 'College 6 (tentamenstof buiten Agresti!) — Ballentine Venn-diagram: semi-partieel (sr = Part) vs. partieel (pr = Partial) & VIF < 4.' },
    { id: 'pre-bar-diagram', caption: 'Fig. 11.11 — De 0-tot-1 PRE-balk: gekwadrateerde partiële correlatie meet welk deel van de OVERGEBLEVEN variantie x₂ nog opruimt.' },
  ],
  'ch-6': [
    { id: 'mlr-complete-workflow', caption: 'College 7 — Complete 6-stappen workflow voor meervoudige regressie, inclusief wat er per geschonden assumptie stuk gaat.' },
    { id: 'ceiling-and-partial-f', caption: 'Links: plafond-effect bij GPA = 4.0 (alleen negatieve residuen). Rechts: geneste modellen bij de Partiële F-toets (SAT bovenop schoolcijfers).' },
  ],
  'ch-7': [
    { id: 'anova-signal-noise', caption: 'Signaal vs. ruis: hoge F (kleine overlap) vs. lage F (grote overlap), met rechts de residu-boxplotcheck (max(sᵢ) < 2·min(sᵢ)).', linkedLab: 'anova' },
  ],
  'ch-8': [
    { id: 'contrast-and-bonferroni', caption: 'Links: een contrast is een balans (Σaᵢ = 0) en mag óók zonder significante F. Rechts: waarom LSD faalt (9.5 valse alarmen bij I=20) vs. Bonferroni.', linkedLab: 'power' },
  ],
  'ch-9': [
    { id: 'interaction-types', caption: 'De vier vormen van interactieplots: parallel (geen interactie), omvangsverschil (frisdrank), divergerend (lunchduur) en kruisend X (muziek).', linkedLab: 'twoway' },
  ],
  'ch-10': [
    { id: 'twoway-ss-and-practical', caption: 'Hartslagstudie (N = 800): variantie-opbouw van SST (interactie is slechts 0.4%!) en praktische significantie: +3 bpm = 0.19 SD.', linkedLab: 'twoway' },
  ],
  'ch-11': [
    { id: 'bayes-compromise', caption: 'Links: de posterior-mediaan ligt altijd tussen prior en likelihood. Rechts: visuele uitleg van Regel van Bayes bij Regen & File (15%/25% = 60%).', linkedLab: 'bayes' },
    { id: 'good-bad-stats-crisis', caption: 'College 11 — QRP-prevalenties uit John, Loewenstein & Prelec (2012), 5× “Trust but verify” en Cromwell’s rule.' },
    { id: 'qrp-visual', caption: 'De twee grote QRP’s in beeld: Optional Stopping (stoppen zodra p < 0.05) en HARKing (de schietschijf achteraf om de pijlen tekenen!).' },
  ],
};

// Keep chapter display numbers strictly sequential (1..13) while preserving stable IDs & attaching visuals
book.chapters = book.chapters.map((ch, idx) => ({
  ...ch,
  number: idx + 1,
  visuals: CHAPTER_VISUALS[ch.id] || ch.visuals || [],
}));

// Attach exact sourceAnchor & sourceSectionLabel to every quiz question
book.quiz = attachQuizAnchors(book.quiz, book.chapters);

// Update .data/notebooks.json (keep others, place new real book first)
const notebooks = readJson('notebooks.json', []).filter((n) => n.id !== NOTEBOOK_ID);
notebooks.unshift(notebook);
writeJson('notebooks.json', notebooks);

// Update .data/sources.json
const sources = readJson('sources.json', {});
sources[NOTEBOOK_ID] = [sourceEntry];
writeJson('sources.json', sources);

// Update .data/books.json
const books = readJson('books.json', {});
books[NOTEBOOK_ID] = book;
writeJson('books.json', books);

console.log(
  `Imported "${book.title}" -> ${book.chapters.length} chapters, ${book.readingList.length} reading items, ${book.drills.length} drills, ${book.quiz.length} quiz questions, ${book.flashcards.length} flashcards, ${book.glossary.length} glossary terms.`
);
