export const DEMO_NOTEBOOK_ID = 'demo-statistiek-2';

export const DEMO_NOTEBOOK = {
  id: DEMO_NOTEBOOK_ID,
  remoteId: DEMO_NOTEBOOK_ID,
  resourceName: `demo/${DEMO_NOTEBOOK_ID}`,
  title: 'Statistiek 2 — Psychologie',
  description: 'Voorbeeldvak gebaseerd op een universitair bachelorvak Statistiek 2 (Andy Field, H9, 11, 12, 13 & 19). Direct klaar om te testen zonder API-sleutel!',
  sourceCount: 5,
  updateTime: '2026-12-30T10:00:00.000Z',
  origin: 'demo',
};

export const DEMO_SOURCES = [
  {
    id: 'demo-src-1',
    title: 'Syllabus Statistiek 2 — Verplichte Literatuur & Leerdoelen.pdf',
    origin: 'demo',
    kind: 'pdf',
    mimeType: 'application/pdf',
    hasFullText: true,
    wordCount: 420,
    addedAt: '2026-12-20T09:00:00.000Z',
    text: `Syllabus Statistiek 2 (Bachelor Psychologie)
Verplichte literatuur (Andy Field, Discovering Statistics Using IBM SPSS Statistics):
- Week 1: Power, Effectgrootte & Herhaling Hypothesetoetsen (Hoofdstuk 2 & 3)
- Week 2: t-toetsen — Onafhankelijke & Gepaarde metingen (Hoofdstuk 9)
- Week 3: Enkelvoudige variantieanalyse — One-Way ANOVA & Post-hoc (Hoofdstuk 11)
- Week 4: Correlatie & Enkelvoudige lineaire regressie (Hoofdstuk 7 & 8)
- Week 5: Meervoudige regressie, Multicollineariteit & Interactie-effecten (Hoofdstuk 8)
- Week 6: Chi-kwadraattoets & Non-parametrische alternatieven (Hoofdstuk 6 & 19)

Tentameneisen: assumpties kunnen toetsen (Levene, Shapiro-Wilk, VIF), SPSS-output correct interpreteren, toetsingsgrootheden met de hand kunnen narekenen en resultaten rapporteren volgens APA 7.`,
  },
  {
    id: 'demo-src-2',
    title: 'Andy Field — Ch. 9 Comparing Two Means (t-tests).md',
    origin: 'demo',
    kind: 'text',
    mimeType: 'text/markdown',
    hasFullText: true,
    wordCount: 280,
    addedAt: '2026-12-20T09:10:00.000Z',
    text: `Chapter 9 covers independent-samples t-test and dependent (paired-samples) t-test. Assumptions include normality of sampling distributions, homogeneity of variance (checked with Levene's test for independent t-test), and independence of errors. Effect size Cohen's d quantifies standardized mean differences (0.2 small, 0.5 medium, 0.8 large).`,
  },
  {
    id: 'demo-src-3',
    title: 'Andy Field — Ch. 11 Comparing Several Means (One-Way ANOVA).md',
    origin: 'demo',
    kind: 'text',
    mimeType: 'text/markdown',
    hasFullText: true,
    wordCount: 260,
    addedAt: '2026-12-20T09:15:00.000Z',
    text: `One-way independent ANOVA prevents familywise Type I error inflation when comparing 3 or more group means. The F-ratio divides systematic variance (MS_M) by unsystematic variance (MS_R). Significant omnibus F requires planned contrasts or post-hoc tests (Bonferroni, Tukey, Games-Howell when variances differ).`,
  },
  {
    id: 'demo-src-4',
    title: 'Werkcollege — Correlatie & Meervoudige Regressie.pdf',
    origin: 'demo',
    kind: 'pdf',
    mimeType: 'application/pdf',
    hasFullText: true,
    wordCount: 240,
    addedAt: '2026-12-20T09:20:00.000Z',
    text: `Enkelvoudige en meervoudige regressie: ongestandaardiseerde b versus gestandaardiseerde beta, R^2 en adjusted R^2, VIF > 10 wijst op ernstige multicollineariteit, Durbin-Watson rond 2 voor onafhankelijkheid van residuen. Centreren van predictoren bij moderatie/interactie.`,
  },
  {
    id: 'demo-src-5',
    title: 'Samenvatting — Chi-kwadraat & Non-parametrische Toetsen.md',
    origin: 'demo',
    kind: 'text',
    mimeType: 'text/markdown',
    hasFullText: true,
    wordCount: 190,
    addedAt: '2026-12-20T09:25:00.000Z',
    text: `Chi-kwadraat toets voor onafhankelijkheid vergelijkt geobserveerde (O) met verwachte (E) frequenties. Voorwaarde: verwachte frequenties >= 5 in minstens 80% van de cellen. Bij schending van normaliteit: Mann-Whitney U, Wilcoxon signed-rank, Kruskal-Wallis.`,
  },
];

export const DEMO_BOOK = {
  notebookId: DEMO_NOTEBOOK_ID,
  generatedAt: '2026-12-30T10:00:00.000Z',
  modelUsed: 'Built-in Demo (Statistiek 2)',
  sourceCount: 5,
  totalSourceWords: 1390,
  title: 'Statistiek 2 — Interactief Leerboek',
  subtitle: 'Van hypothesetoetsen & ANOVA tot regressie, interactie-effecten en APA-rapportage',
  language: 'nl',
  isStatisticsCourse: true,
  estimatedTotalMinutes: 340,
  overviewSummary:
    'Dit interactieve leerboek vertaalt je volledige **Statistiek 2**-notebook naar een gestructureerde leeromgeving voor het psychologie-tentamen. De rode draad in heel Statistiek 2 is verrassend eenvoudig: bijna elke toets is een **signaal-ruisverhouding** (systematische variantie gedeeld door onsystematische variantie).\n\nOf je nu een $t$-toets, een One-Way ANOVA of een meervoudige regressie doet: je vergelijkt steeds hoeveel effect jouw model verklaart ten opzichte van hoeveel toevallige ruis er overblijft. Combineer de hoofdstukken hieronder met de **Interactieve Labs**, oefen met de **Uitgewerkte Tentamenopgaven** en toets jezelf met de **SM-2 Flashcards**.',
  studyStrategy: [
    'Begin elke sessie met de **Verplichte Literatuurlijst** hieronder en vink af wat je hebt doorgewerkt.',
    'Speel bij elk hoofdstuk even met het bijbehorende **Interactieve Lab** (bijv. schuif aan $n$ en Cohen\'s $d$ in het Power Lab) zodat je de intuïtie *ziet*.',
    'Oefen actief met **Uitgewerkte Opgaven** voordat je naar de uitwerking kijkt — op het tentamen gaat het om assumpties + SPSS-interpretatie + APA-zin.',
    'Herhaal elke dag 5 minuten **Flashcards** zodat formules, kritieke waarden en assumpties parate kennis worden.',
  ],
  recommendedLabs: ['distribution', 'power', 'regression', 'anova', 'concept-map'],
  dataCoverageNote:
    'Dit is een vooraf opgebouwd **Statistiek 2**-voorbeeldboek zodat je alle functies direct gratis kunt verkennen. Voeg je gratis Google AI Studio API-sleutel (en optioneel NotebookLM OAuth) toe via **Setup & Keys** om leerboeken te genereren uit jouw eigen cursussen.',
  readingList: [
    {
      id: 'rl-1',
      title: 'Week 1 — Hypothesetoetsen, Type I/II-fouten & Power',
      authorOrSource: 'Andy Field, Ch. 2 & 3 + Syllabus',
      chapterId: 'ch-1',
      priority: 'mandatory',
      estimatedMinutes: 45,
      focusPoints: [
        'Relatie tussen $\\alpha$, $\\beta$, power ($1-\\beta$) en steekproefgrootte $n$',
        'Statistische significantie vs. praktische effectgrootte',
        'Eenzijdig vs. tweezijdig toetsen en betrouwbaarheidsintervallen',
      ],
    },
    {
      id: 'rl-2',
      title: 'Week 2 — Twee gemiddelden vergelijken (t-toetsen)',
      authorOrSource: 'Andy Field, Ch. 9',
      chapterId: 'ch-2',
      priority: 'mandatory',
      estimatedMinutes: 55,
      focusPoints: [
        'Onafhankelijke vs. gepaarde $t$-toets herkennen',
        'Levene\'s test interpreteren ("Equal variances not assumed")',
        'Cohen\'s $d$ berekenen en rapporteren in APA-stijl',
      ],
    },
    {
      id: 'rl-3',
      title: 'Week 3 — One-Way ANOVA & Post-hoc vergelijkingen',
      authorOrSource: 'Andy Field, Ch. 11',
      chapterId: 'ch-3',
      priority: 'mandatory',
      estimatedMinutes: 65,
      focusPoints: [
        'Waarom meerdere $t$-toetsen de Type I-fout opblazen',
        'Variantie ontleden in $SS_M$ en $SS_R$ en $F$-ratio berekenen',
        'Bonferroni, Tukey HSD en Games-Howell correct kiezen',
      ],
    },
    {
      id: 'rl-4',
      title: 'Week 4 — Correlatie & Enkelvoudige Regressie',
      authorOrSource: 'Andy Field, Ch. 7 & 8 + Werkcollege',
      chapterId: 'ch-4',
      priority: 'mandatory',
      estimatedMinutes: 55,
      focusPoints: [
        'Pearson\'s $r$, determinatiecoëfficiënt $R^2$ en uitbijters',
        'Regressielijn $\\hat{Y} = b_0 + b_1 X$ opstellen en interpreteren',
        'Correlatie is géén causaliteit (derde variabele / richting)',
      ],
    },
    {
      id: 'rl-5',
      title: 'Week 5 — Meervoudige Regressie & Interactie-effecten',
      authorOrSource: 'Andy Field, Ch. 8 + Werkcollege',
      chapterId: 'ch-5',
      priority: 'mandatory',
      estimatedMinutes: 70,
      focusPoints: [
        'Verschil tussen $b$ (ongestandaardiseerd) en $\\beta$ (gestandaardiseerd)',
        'Assumpties: VIF (multicollineariteit), Durbin-Watson, homoscedasticiteit',
        'Moderatie/interactie centreren en interpreteren',
      ],
    },
    {
      id: 'rl-6',
      title: 'Week 6 — Chi-kwadraat & Non-parametrische Toetsen',
      authorOrSource: 'Andy Field, Ch. 6 & 19',
      chapterId: 'ch-6',
      priority: 'recommended',
      estimatedMinutes: 50,
      focusPoints: [
        'Geobserveerde vs. verwachte frequenties in kruistabellen',
        'Cramér\'s $V$ en de assumptie $E \\ge 5$',
        'Juiste non-parametrische tegenhanger kiezen bij schending',
      ],
    },
  ],
  chapters: [
    {
      id: 'ch-1',
      number: 1,
      visuals: [
        { id: 'bayes-compromise', caption: 'Visualisatie van onzekerheid en kansverdelingen in het toetsingsproces.', linkedLab: 'power' },
      ],
      title: 'Hypothesetoetsen, Power & Effectgrootte',
      subtitle: 'De fundamentele afweging tussen signaal, ruis en foutkansen',
      estimatedMinutes: 45,
      sourceRefs: ['Syllabus Statistiek 2', 'Andy Field Ch. 2 & 3'],
      summary:
        'Bij hypothesetoetsen (NHST) toetsen we of een waargenomen patroon in onze steekproef onwaarschijnlijk genoeg is onder de nulhypothese ($H_0$). Cruciaal in psychologie is dat een **lage $p$-waarde** niet automatisch betekent dat een effect groot of klinisch belangrijk is — daarom combineren we $p$ altijd met een **effectgrootte** en **power**.',
      intuition:
        'Stel je een rookmelder in je studentenkamer voor. Een **Type I-fout ($\\alpha$)** is vals alarm: de melder gaat af terwijl je alleen toast laat aanbranden. Een **Type II-fout ($\\beta$)** is veel gevaarlijker: er is echt brand ($H_1$ is waar), maar de melder blijft stil. **Statistische power ($1-\\beta$)** is de kans dat de melder wél afgaat wanneer er echt brand is.',
      keyTakeaways: [
        'De $p$-waarde is $P(\\text{deze data of extremer} \\mid H_0 \\text{ is waar})$ — **niet** de kans dat $H_0$ waar is.',
        'Grotere steekproef $n$, groter effect $d$ of hogere $\\alpha$ verhogen allemaal de power ($1-\\beta$).',
        'Een 95% betrouwbaarheidsinterval dat de nulwaarde ($0$) niet bevat, komt exact overeen met $p < .05$ (tweezijdig).',
      ],
      sections: [
        {
          heading: '1.1 De vier uitkomsten van een hypothesetoets',
          body: 'In de werkelijkheid is $H_0$ waar of onwaar. Op basis van onze steekproef verwerpen we $H_0$ of behouden we $H_0$.\n\n- **Type I-fout ($\\alpha$)**: we verwerpen $H_0$ terwijl $H_0$ eigenlijk waar is. Standaard zetten we $\\alpha = .05$.\n- **Type II-fout ($\\beta$)**: we verwerpen $H_0$ niet, terwijl er in de populatie wél een effect bestaat.\n- **Power ($1 - \\beta$)**: in psychologisch onderzoek streven we meestal naar minimaal $80\\%$ power ($\\beta = .20$).',
          calloutTitle: 'Gouden vuistregel voor het tentamen',
          calloutBody: 'Met een gigantische steekproef ($n = 10.000$) wordt zelfs een triviaal effect van $r = .03$ statistisch significant ($p < .01$). Rapporteer daarom **altijd** zowel $p$, het 95%-BI als de effectgrootte!',
        },
        {
          heading: '1.2 Power en Effectgrootte',
          body: 'Cohen\'s $d$ drukt het verschil tussen twee gemiddelden uit in aantallen standaarddeviaties: **0.2** is klein, **0.5** is middelgroot en **0.8** is groot. Hoe groter de overlap tussen de verdeling onder $H_0$ en $H_1$, hoe lager je power. Open straks het **Power Lab** om dit live te zien bewegen!',
        },
      ],
      formulas: [
        {
          name: 'Statistische Power',
          latex: '\\text{Power} = 1 - \\beta = P(\\text{verwerp } H_0 \\mid H_1 \\text{ is waar})',
          explanation: 'De kans dat je een daadwerkelijk bestaand effect detecteert in je steekproef.',
          whenToUse: 'Vooraf bij het bepalen van je steekproefgrootte (a priori poweranalyse) of achteraf om een nulresultaat te duiden.',
        },
        {
          name: 'Standaardfout van het gemiddelde (SE)',
          latex: 'SE = \\frac{s}{\\sqrt{n}}',
          explanation: 'Hoeveel het steekproefgemiddelde gemiddeld schommelt rond het populatiegemiddelde; krimpt naarmate $n$ groeit.',
          whenToUse: 'Basis van betrouwbaarheidsintervallen en $z$-/$t$-toetsen.',
        },
      ],
      psychologyExample: {
        title: 'Slaapinterventie bij eerstejaars studenten',
        scenario: 'Een onderzoeker test of een mindfulness-app de slaapkwaliteit verbetert bij slechts $n = 12$ studenten per groep en vindt $p = .14$.',
        interpretation: 'Dit bewijst **niet** dat de app niet werkt! Met slechts $n = 12$ per groep is de power voor een middelgroot effect ($d = 0.5$) rond de $22\\%$. De kans op een Type II-fout is dus bijna $78\\%$.',
        spssOrOutputTip: 'In een poweranalyse met $d = 0.50$, $\\alpha = .05$ (tweezijdig) en power $= .80$ heb je ongeveer $n = 64$ deelnemers **per groep** nodig.',
      },
      commonPitfalls: [
        'De $p$-waarde interpreteren als "de kans dat de nulhypothese waar is" — dat is fout!',
        'Verwarren van statistische significantie ($p < .05$) met maatschappelijke/klinische relevantie.',
        'Eenzijdig toetsen nadat je de data al hebt gezien (p-hacking).',
      ],
      selfChecks: [
        {
          question: 'Als een onderzoeker $\\alpha$ verlaagt van $.05$ naar $.01$ (met gelijke $n$), wat gebeurt er dan met $\\beta$ en de power?',
          answer: 'De kritieke grens schuift verder naar rechts: het wordt moeilijker om $H_0$ te verwerpen. Daardoor **stijgt $\\beta$** (grotere kans op Type II-fout) en **daalt de power ($1-\\beta$)**.',
        },
      ],
    },
    {
      id: 'ch-2',
      number: 2,
      title: 'Twee Gemiddelden Vergelijken: t-toetsen',
      subtitle: 'Onafhankelijke groepen, gepaarde metingen en Levene\'s test',
      estimatedMinutes: 55,
      sourceRefs: ['Andy Field Ch. 9'],
      summary:
        'De $t$-toets vergelijkt twee gemiddelden door het waargenomen verschil te delen door de standaardfout van dat verschil. Welke variant je kiest hangt volledig af van je onderzoeksdesign: **twee aparte groepen** (independent-samples) of **dezelfde mensen twee keer / gematchte paren** (paired-samples).',
      intuition:
        'Een $t$-toets vraagt letterlijk: *"Hoeveel keer zo groot is het verschil tussen de groepen vergeleken met de ruis die we puur door toeval verwachten?"* Bij een **gepaarde $t$-toets** filter je alle blijvende verschillen tussen mensen (zoals basisniveau stress) weg — daarom heeft een gepaarde meting bijna altijd meer power!',
      keyTakeaways: [
        'Kies **independent $t$-test** bij between-subjects design; **paired $t$-test** bij within-subjects design.',
        'Check bij de onafhankelijke $t$-toets **altijd eerst Levene\'s test**: is $p < .05$, lees dan de **tweede rij** (*Equal variances not assumed*, Welch\'s correction).',
        'Cohen\'s $d = 0.2$ (klein), $0.5$ (middel), $0.8$ (groot).',
      ],
      sections: [
        {
          heading: '2.1 Onafhankelijke vs. Gepaarde t-toets',
          body: 'Bij de **independent-samples $t$-test** vergelijk je bijvoorbeeld een therapiegroep ($n_1$) met een wachtlijstgroep ($n_2$). Het aantal vrijheidsgraden (bij gelijke varianties) is $df = n_1 + n_2 - 2$.\n\nBij de **paired-samples $t$-test** bereken je eerst voor elke proefpersoon één verschilscore $D_i = X_{\\text{na},i} - X_{\\text{voor},i}$. Vervolgens toets je of het gemiddelde verschil $\\bar{D}$ significant afwijkt van $0$, met $df = n - 1$.',
        },
        {
          heading: '2.2 Assumpties in SPSS controleren',
          body: '1. **Meetniveau**: afhankelijke variabele op interval- of rationiveau.\n2. **Normaliteit**: check Shapiro-Wilk of skewness/kurtosis binnen elke groep (of op de *verschilscores* bij een gepaarde toets!).\n3. **Homogeniteit van varianties** (alleen onafhankelijke $t$-toets): toets met **Levene\'s test**.',
        },
      ],
      formulas: [
        {
          name: 'Onafhankelijke t-toets',
          latex: 't = \\frac{\\bar{X}_1 - \\bar{X}_2}{\\sqrt{\\frac{s_p^2}{n_1} + \\frac{s_p^2}{n_2}}}, \\quad df = n_1 + n_2 - 2',
          explanation: 'Verschil tussen groepsgemiddelden gedeeld door de gepoolde standaardfout van het verschil.',
          whenToUse: 'Twee onafhankelijke groepen vergelijken op één continue afhankelijke variabele.',
        },
        {
          name: 'Gepaarde t-toets',
          latex: 't = \\frac{\\bar{D}}{s_D / \\sqrt{n}}, \\quad df = n - 1',
          explanation: '$\\bar{D}$ is het gemiddelde van de verschilscores en $s_D$ is de standaarddeviatie van de verschilscores.',
          whenToUse: 'Voor- en nameting bij dezelfde proefpersonen of gematchte paren.',
        },
        {
          name: 'Cohen\'s d (onafhankelijk)',
          latex: 'd = \\frac{\\bar{X}_1 - \\bar{X}_2}{s_p}',
          explanation: 'Gestandaardiseerd verschil in aantallen gepoolde standaarddeviaties.',
          whenToUse: 'Als effectgrootte naast een $t$-toets.',
        },
      ],
      psychologyExample: {
        title: 'CGT vs. Wachtlijst op angstscore (GAD-7)',
        scenario: 'Na 8 weken scoort de CGT-groep ($n = 30$) gemiddeld $M = 6.2$ ($SD = 2.8$) en de wachtlijstgroep ($n = 30$) gemiddeld $M = 9.4$ ($SD = 3.1$). Levene\'s test geeft $F = 0.42, p = .52$.',
        interpretation: 'Omdat Levene\'s test **niet** significant is ($p = .52 > .05$), nemen we gelijke varianties aan en lezen we de bovenste rij in SPSS. Het verschil van $3.2$ punten is groot en significant.',
        spssOrOutputTip: 'APA 7: "Deelnemers in de CGT-groep ($M = 6.20, SD = 2.80$) rapporteerden significant minder angst dan de wachtlijstgroep ($M = 9.40, SD = 3.10$), $t(58) = -4.20, p < .001, d = -1.08$."',
      },
      commonPitfalls: [
        'Bij een gepaarde $t$-toets de normaliteit checken op voor- en nameting apart in plaats van op de **verschilscores** $D$.',
        'Paniekeren als Levene\'s test significant is ($p < .05$) — in SPSS staat de gecorrigeerde Welch-$t$ gewoon op de tweede rij klaar!',
        'Vergeten dat bij een tweezijdige toets $p = .08$ niet significant is bij $\\alpha = .05$, zelfs als je richting klopte.',
      ],
      selfChecks: [
        {
          question: 'Levene\'s test geeft $p = .018$ bij een onafhankelijke $t$-toets. Welke rij uit de SPSS-tabel rapporteer je?',
          answer: 'De **tweede rij** (*Equal variances not assumed*, Welch\'s $t$-toets), met de aangepaste (vaak niet-gehele) vrijheidsgraden $df$.',
        },
      ],
    },
    {
      id: 'ch-3',
      number: 3,
      visuals: [
        { id: 'anova-signal-noise', caption: 'Signaal vs. ruis: hoge F (kleine overlap) vs. lage F (veel overlap) met residu-boxplotcheck.', linkedLab: 'anova' },
      ],
      title: 'One-Way ANOVA & Post-hoc Toetsen',
      subtitle: 'Drie of meer gemiddelden vergelijken zonder α-inflatie',
      estimatedMinutes: 65,
      sourceRefs: ['Andy Field Ch. 11'],
      summary:
        'Wil je drie of meer groepen vergelijken (bijv. placebo, medicatie A, medicatie B), dan mag je **geen** reeks losse $t$-toetsen uitvoeren. Bij 3 groepen (3 toetsen) stijgt de kans op minstens één valse positieve al naar $1 - 0.95^3 = 14.3\\%$! One-Way ANOVA lost dit op met één omnibus $F$-toets.',
      intuition:
        'ANOVA vergelijkt twee bronnen van spreiding: **hoe ver liggen de groepsgemiddelden uit elkaar?** ($MS_M$, signaal) versus **hoe sterk spreiden mensen binnen dezelfde groep?** ($MS_R$, ruis). Als $F \\approx 1$, verschillen de groepen niet meer dan je door toeval verwacht. Test dit zelf in het **ANOVA Lab**!',
      keyTakeaways: [
        'De **familywise error rate** bij $k$ onafhankelijke toetsen is $1 - (1 - \\alpha)^k$.',
        '$F$-toets is **omnibus**: een significante $p$-waarde zegt alleen dát minstens twee groepen verschillen, nog niet *welke*.',
        'Gebruik **Tukey HSD** bij gelijke varianties & steekproefgroottes, **Bonferroni** bij een klein aantal vergelijkingen, en **Games-Howell** als Levene\'s test significant is.',
      ],
      sections: [
        {
          heading: '3.1 De ANOVA-tabel ontleden',
          body: 'Totale variatie ($SS_T$) wordt opgesplitst in verklaarde variantie tussen groepen ($SS_M$ of $SS_{\\text{between}}$) en onverklaarde variantie binnen groepen ($SS_R$ of $SS_{\\text{within}}$):\n\n$$SS_T = SS_M + SS_R$$\n\nDe vrijheidsgraden zijn $df_M = k - 1$ en $df_R = N - k$. Door elke kwadratensom te delen door zijn $df$ krijg je de *Mean Squares* ($MS_M$ en $MS_R$), en hun verhouding is de $F$-ratio.',
        },
        {
          heading: '3.2 Effectgrootte: Eta-kwadraat',
          body: 'In ANOVA rapporteren we vaak $\\eta^2 = SS_M / SS_T$ (welk percentage van de totale variantie wordt verklaard door groepslidmaatschap?) of de iets minder vertekende $\\omega^2$. Vuistregels voor $\\eta^2$: **.01** klein, **.06** middelgroot, **.14** groot.',
        },
      ],
      formulas: [
        {
          name: 'F-ratio (One-Way ANOVA)',
          latex: 'F = \\frac{MS_M}{MS_R} = \\frac{SS_M / (k - 1)}{SS_R / (N - k)}',
          explanation: 'Systematische variantie tussen groepen gedeeld door onsystematische variantie binnen groepen.',
          whenToUse: 'Omnibus toets om $k \\ge 3$ onafhankelijke groepsgemiddelden tegelijk te vergelijken.',
        },
        {
          name: 'Eta-kwadraat (effectgrootte)',
          latex: '\\eta^2 = \\frac{SS_{\\text{between}}}{SS_{\\text{total}}}',
          explanation: 'Aandeel verklaarde variantie door de groepsfactor (tussen $0$ en $1$).',
          whenToUse: 'Als standaard effectgrootte naast een One-Way ANOVA.',
        },
      ],
      psychologyExample: {
        title: 'Drie studiestrategieën en tentamenscores',
        scenario: 'Studenten worden random verdeeld over *Herlezen* ($n=20$), *Samenvatten* ($n=20$) en *Active Recall* ($n=20$). ANOVA geeft $F(2, 57) = 8.45, p = .001, \\eta^2 = .23$.',
        interpretation: 'Er is een groot, significant effect van studiestrategie ($23\\%$ van de variantie in cijfers wordt verklaard). Post-hoc Tukey HSD toont vervolgens dat *Active Recall* significant hoger scoort dan *Herlezen* en *Samenvatten*.',
        spssOrOutputTip: 'APA 7: "Er was een significant effect van studiestrategie op tentamencijfer, $F(2, 57) = 8.45, p < .001, \\eta^2 = .23$."',
      },
      commonPitfalls: [
        'Post-hoc toetsen interpreteren terwijl de omnibus $F$-toets **niet** significant was.',
        'Gebruik van LSD (zonder correctie) in plaats van Tukey/Bonferroni/Games-Howell.',
        'Vergeten dat $\\eta^2$ geen richting aangeeft — check altijd de groepsgemiddelden.',
      ],
      selfChecks: [
        {
          question: 'Je hebt 4 groepen ($k = 4$) met elk 15 proefpersonen ($N = 60$). Wat zijn $df_M$ en $df_R$?',
          answer: '$df_M = k - 1 = 3$ en $df_R = N - k = 56$. Je rapporteert dus $F(3, 56)$.',
        },
      ],
    },
    {
      id: 'ch-4',
      number: 4,
      visuals: [
        { id: 'residual-patterns', caption: 'Drie patronen in een residuplot: goede fit (a), kromming (b) en trechtervorm (c).', linkedLab: 'regression' },
      ],
      title: 'Correlatie & Enkelvoudige Regressie',
      subtitle: 'Samenhang kwantificeren en voorspellingen modelleren',
      estimatedMinutes: 55,
      sourceRefs: ['Andy Field Ch. 7 & 8', 'Werkcollege Regressie'],
      summary:
        'Pearson\'s correlatie $r$ meet de richting en sterkte van een **lineair** verband tussen twee continue variabelen. Enkelvoudige regressie gaat één stap verder: we trekken de *best passende lijn* (Kleinste Kwadraten / OLS) om $Y$ te voorspellen uit $X$.',
      intuition:
        'Stel je voor dat elke stip in de scatterplot met een denkbeeldig elastiekje verticaal vastzit aan een rechte lijn. De OLS-regressielijn zoekt die ene kanteling en hoogte waarbij de **som van de gekwadrateerde elastiekjes (residuen)** zo klein mogelijk is. Probeer zelf punten toe te voegen of een uitbijter aan te zetten in het **Regressie Lab**!',
      keyTakeaways: [
        '$r$ loopt van $-1$ tot $+1$; vuistregels: $.10$ klein, $.30$ middel, $.50$ groot.',
        '$R^2 = r^2$ geeft het percentage verklaarde variantie in $Y$ door $X$.',
        'Een enkele extreme **uitbijter** kan zowel $r$ als de regressiehelling $b_1$ dramatisch vertekenen.',
      ],
      sections: [
        {
          heading: '4.1 De regressievergelijking interpreteren',
          body: 'In $\\hat{Y} = b_0 + b_1 X$ is:\n\n- **$b_0$ (intercept)**: de voorspelde waarde van $Y$ wanneer $X = 0$ (let op: niet altijd inhoudelijk zinvol als $X = 0$ niet voorkomt!).\n- **$b_1$ (helling / slope)**: hoeveel $Y$ gemiddeld verandert als $X$ met **1 eenheid** stijgt.',
        },
      ],
      formulas: [
        {
          name: 'Enkelvoudige OLS-regressielijn',
          latex: '\\hat{Y} = b_0 + b_1 X, \\quad b_1 = r \\cdot \\frac{s_Y}{s_X}',
          explanation: 'Voorspelde uitkomst $\\hat{Y}$ op basis van intercept $b_0$ en richtingscoëfficiënt $b_1$.',
          whenToUse: 'Wanneer je één continue uitkomst wilt voorspellen uit één predictor.',
        },
        {
          name: 'Determinatiecoëfficiënt',
          latex: 'R^2 = r^2 = \\frac{SS_M}{SS_T}',
          explanation: 'Proportie variantie in de afhankelijke variabele die door het model wordt verklaard.',
          whenToUse: 'Om de modelkwaliteit (goodness-of-fit) te beoordelen.',
        },
      ],
      psychologyExample: {
        title: 'Studie-uren en Statistiekcijfer',
        scenario: 'Bij $n = 80$ studenten vinden we $\\hat{Y} = 3.80 + 0.19 X$ met $R^2 = .36, p < .001$, waarbij $X$ het aantal studie-uren per week is.',
        interpretation: 'Elke extra studie-uur per week voorspelt gemiddeld $0.19$ punt hoger op het tentamen. Studie-uren verklaren $36\\%$ van de variatie in cijfers ($r = .60$).',
        spssOrOutputTip: 'Let op: als een student $X = 20$ uur studeert, is de voorspelling $\\hat{Y} = 3.80 + 0.19(20) = 7.60$.',
      },
      commonPitfalls: [
        'Uit een sterke correlatie concluderen dat $X$ de oorzaak is van $Y$ (derde-variabele-probleem).',
        'Extrapoleren ver buiten het bereik van je gemeten $X$-waarden.',
        'Niet eerst een scatterplot bekijken (kromlijnige verbanden geven soms $r \\approx 0$!).',
      ],
      selfChecks: [
        {
          question: 'Als Pearson\'s correlatie $r = -.50$ is, hoeveel procent variantie wordt dan verklaard?',
          answer: '$R^2 = (-0.50)^2 = 0.25$, dus **$25\\%$** verklaarde variantie. ($R^2$ is altijd positief!)',
        },
      ],
    },
    {
      id: 'ch-5',
      number: 5,
      title: 'Meervoudige Regressie & Interactie-effecten',
      subtitle: 'Controleren voor predictoren, VIF en moderatie',
      estimatedMinutes: 70,
      sourceRefs: ['Andy Field Ch. 8', 'Werkcollege Regressie'],
      summary:
        'Psychologisch gedrag heeft zelden één oorzaak. Met meervoudige regressie voorspel je $Y$ uit meerdere predictoren tegelijk ($X_1, X_2, \\dots$). Zo kun je het **unieke effect** van elke predictor schatten terwijl je de andere constant houdt.',
      intuition:
        'Stel je voor dat stress en slaaptekort allebei de concentratie verlagen, maar ook sterk met elkaar samenhangen. Meervoudige regressie vraagt: *"Als we twee studenten vergelijken met **exact evenveel slaap**, hoeveel verschilt hun concentratie dan nog door stress?"* Als predictoren bijna identiek zijn, raakt het model in de war (**multicollineariteit**).',
      keyTakeaways: [
        'Gebruik **$b$** voor voorspellingen in originele eenheden en **$\\beta$** (gestandaardiseerd) om de relatieve sterkte van predictoren op verschillende schalen te vergelijken.',
        'Check **VIF** (Variance Inflation Factor): VIF $> 10$ (of strenger $> 5$) duidt op problematische multicollineariteit.',
        '**Centreer** predictoren (trek het gemiddelde af) voordat je een interactieterm $X \\times M$ maakt — dan blijven hoofdeffecten interpreteerbaar!',
      ],
      sections: [
        {
          heading: '5.1 Adjusted R² vs. R²',
          body: 'Elke extra predictor die je toevoegt (zelfs totale onzin!) verhoogt $R^2$ een klein beetje. **Adjusted $R^2$** corrigeert daarvoor en geeft een eerlijkere schatting van hoe goed je model generaliseert naar een nieuwe steekproef.',
        },
        {
          heading: '5.2 Moderatie (interactie)',
          body: 'Er is een interactie-effect als het effect van $X$ op $Y$ **afhangt van het niveau van moderator $M$**:\n\n$$\\hat{Y} = b_0 + b_1 X + b_2 M + b_3 (X \\cdot M)$$\n\nIs $b_3$ significant, dan zijn de regressielijnen niet evenwijdig (bijv. studie-uren werken sterker voor studenten met weinig faalangst dan voor studenten met veel faalangst).',
        },
      ],
      formulas: [
        {
          name: 'Meervoudig regressiemodel',
          latex: '\\hat{Y} = b_0 + b_1 X_1 + b_2 X_2 + \\dots + b_k X_k',
          explanation: 'Elke $b_j$ geeft het effect van $X_j$ bij constant houden van alle andere predictoren.',
          whenToUse: 'Wanneer meerdere predictoren samen één continue uitkomst voorspellen.',
        },
        {
          name: 'Variance Inflation Factor (VIF)',
          latex: 'VIF_j = \\frac{1}{1 - R_j^2}',
          explanation: 'Meet in hoeverre predictor $X_j$ zelf voorspeld kan worden door de overige predictoren.',
          whenToUse: 'Diagnose van multicollineariteit in SPSS (*Collinearity Diagnostics*).',
        },
      ],
      psychologyExample: {
        title: 'Slaap, Stress en Tentamenscore',
        scenario: 'Een model met $X_1$ = slaap (uren) en $X_2$ = stress (schaal 1-10) geeft $F(2, 117) = 19.4, p < .001, R^2_{adj} = .24$, met $\\beta_{\\text{slaap}} = .36$ ($p < .001$) en $\\beta_{\\text{stress}} = -.28$ ($p = .002$).',
        interpretation: 'Beide predictoren leveren een significante **unieke bijdrage**. Slaap heeft het sterkste gestandaardiseerde effect ($|.36| > |.28|$), ook na controle voor stress.',
        spssOrOutputTip: 'Check altijd Durbin-Watson (ideaal rond $2.0$, acceptabel tussen $1$ en $3$) voor onafhankelijke residuen.',
      },
      commonPitfalls: [
        'Ongestandaardiseerde $b$-waarden rechtstreeks vergelijken terwijl de schalen totaal verschillen (bijv. leeftijd in jaren vs. inkomen in euro\'s).',
        'Bij een significante interactie de hoofdeffecten zonder centrering interpreteren (dan betekent $b_1$ het effect als $M = 0$).',
        'Gewone $R^2$ gebruiken om modellen met een verschillend aantal predictoren te vergelijken.',
      ],
      selfChecks: [
        {
          question: 'Een SPSS-tabel toont een VIF van $12.4$ en Tolerance $= .08$. Wat is het probleem?',
          answer: 'Er is **ernstige multicollineariteit** (VIF $> 10$, Tolerance $< .10$): die predictor hangt zo sterk samen met andere predictoren dat de schattingen $b$ onbetrouwbaar en instabiel worden.',
        },
      ],
    },
    {
      id: 'ch-6',
      number: 6,
      title: 'Chi-kwadraat & Non-parametrische Toetsen',
      subtitle: 'Categorische data en robuuste alternatieven bij schending van assumpties',
      estimatedMinutes: 50,
      sourceRefs: ['Andy Field Ch. 6 & 19'],
      summary:
        'Niet alle psychologische data zijn normaal verdeeld of continu. Voor **twee categorische variabelen** gebruik je de **Chi-kwadraattoets voor onafhankelijkheid**. Wanneer continue data sterk scheef zijn of extreme uitbijters bevatten, stap je over op een **non-parametrische toets** gebaseerd op rangnummers.',
      intuition:
        'Bij Chi-kwadraat vergelijk je de **werkelijke aantallen** ($O$, Observed) in elke cel met wat je puur door toeval zou verwachten ($E$, Expected) als de twee variabelen niets met elkaar te maken hadden. Grote afwijkingen $(O - E)^2$ blazen $\\chi^2$ op.',
      keyTakeaways: [
        'Controleer bij $\\chi^2$ altijd de assumptie: **minimaal 80% van de cellen heeft $E \\ge 5$** (anders Fisher\'s exact test bij $2 \\times 2$).',
        'Gebruik **Cramér\'s $V$** (of Odds Ratio bij $2 \\times 2$) als effectgrootte.',
        'Ken de koppelingen: independent $t \\leftrightarrow$ Mann-Whitney $U$; paired $t \\leftrightarrow$ Wilcoxon signed-rank; One-Way ANOVA $\\leftrightarrow$ Kruskal-Wallis.',
      ],
      sections: [
        {
          heading: '6.1 Spiekbriefje: Parametrisch vs. Non-parametrisch',
          body: '- **2 onafhankelijke groepen**: Independent $t$-test $\\rightarrow$ **Mann-Whitney $U$**\n- **2 gepaarde metingen**: Paired $t$-test $\\rightarrow$ **Wilcoxon signed-rank**\n- **3+ onafhankelijke groepen**: One-Way ANOVA $\\rightarrow$ **Kruskal-Wallis $H$**\n- **2 categorische variabelen**: **Chi-kwadraat ($\\chi^2$)** (of Fisher\'s Exact bij kleine celgroottes)',
        },
      ],
      formulas: [
        {
          name: 'Chi-kwadraat toetsingsgrootheid',
          latex: '\\chi^2 = \\sum \\frac{(O - E)^2}{E}, \\quad df = (r - 1)(c - 1)',
          explanation: 'Som van gekwadrateerde gestandaardiseerde afwijkingen tussen geobserveerde ($O$) en verwachte ($E$) frequenties.',
          whenToUse: 'Om te toetsen of twee categorische variabelen onafhankelijk zijn.',
        },
        {
          name: 'Verwachte celfrequentie',
          latex: 'E_{ij} = \\frac{\\text{Rijtotaal}_i \\times \\text{Kolomtotaal}_j}{N}',
          explanation: 'Het verwachte aantal in cel $(i,j)$ onder $H_0$ (geen verband).',
          whenToUse: 'Vooraf bij het checken van de assumptie $E \\ge 5$ en het handmatig uitrekenen van $\\chi^2$.',
        },
      ],
      psychologyExample: {
        title: 'Therapievorm en terugval na 1 jaar',
        scenario: 'In een $2 \\times 2$ kruistabel ($N = 120$) vergelijken we *CGT* vs. *Medicatie* op *Wel/Geen terugval*. We vinden $\\chi^2(1) = 5.60, p = .018$, Cramér\'s $V = .22$.',
        interpretation: 'Er is een significant, klein-tot-middelgroot verband tussen therapievorm en terugvalkans.',
        spssOrOutputTip: 'Check bij $2 \\times 2$-tabellen altijd de *Adjusted Residuals*: waarden groter dan $|1.96|$ tonen welke cellen significant afwijken van toeval.',
      },
      commonPitfalls: [
        'De Chi-kwadraattoets uitvoeren op **percentages** in plaats van op ruwe frequenties (aantallen)!',
        'Vergeten te checken of dezelfde proefpersoon in meerdere cellen staat (schending van onafhankelijkheid).',
      ],
      selfChecks: [
        {
          question: 'Een $3 \\times 4$ kruistabel wordt getoetst met Chi-kwadraat. Hoeveel vrijheidsgraden heeft de toets?',
          answer: '$df = (r - 1)(c - 1) = (3 - 1)(4 - 1) = 2 \\times 3 = 6$.',
        },
      ],
    },
  ],
  drills: [
    {
      id: 'dr-1',
      chapterId: 'ch-2',
      title: 'Handmatig een onafhankelijke t-waarde narekenen',
      difficulty: 'Foundational',
      prompt: 'Een onderzoeker vergelijkt reactietijden (ms) tussen een *Slaaptekort*-groep ($n_1 = 25, M_1 = 460, s_1 = 40$) en een *Uitgerust*-groep ($n_2 = 25, M_2 = 430, s_2 = 40$). Toets tweezijdig met $\\alpha = .05$ (kritieke waarde $t_{crit} \\approx 2.01$).',
      givenData: 'n1 = 25, M1 = 460, s1 = 40 | n2 = 25, M2 = 430, s2 = 40 | gelijke varianties aangenomen',
      hints: [
        'Omdat $s_1 = s_2 = 40$ en $n_1 = n_2 = 25$, is de gepoolde variantie $s_p^2 = 40^2 = 1600$.',
        'Bereken eerst $SE_{\\text{diff}} = \\sqrt{\\frac{1600}{25} + \\frac{1600}{25}}$, deel daarna $(M_1 - M_2)$ door $SE_{\\text{diff}}$.',
      ],
      solutionSteps: [
        '1. **Hypothesen**: $H_0: \\mu_1 = \\mu_2$ vs. $H_1: \\mu_1 \\neq \\mu_2$.',
        '2. **Vrijheidsgraden**: $df = 25 + 25 - 2 = 48$.',
        '3. **Standaardfout van het verschil**: $SE = \\sqrt{64 + 64} = \\sqrt{128} \\approx 11.31$ ms.',
        '4. **Toetsingsgrootheid**: $t = \\frac{460 - 430}{11.31} \\approx 2.65$.',
        '5. **Effectgrootte**: Cohen\'s $d = \\frac{30}{40} = 0.75$ (middel-tot-groot effect).',
        '6. **Conclusie**: $|2.65| > 2.01$, dus we verwerpen $H_0$ ($p < .05$). Slaaptekort leidt tot significant tragere reactietijden.',
      ],
      apaReport: 'Deelnemers met slaaptekort ($M = 460.0, SD = 40.0$) reageerden significant trager dan uitgeruste deelnemers ($M = 430.0, SD = 40.0$), $t(48) = 2.65, p = .011, d = 0.75$.',
    },
    {
      id: 'dr-2',
      chapterId: 'ch-3',
      title: 'ANOVA-tabel invullen en F-ratio berekenen',
      difficulty: 'Exam Level',
      prompt: 'In een One-Way ANOVA met **3 groepen** en totaal **$N = 45$** deelnemers vind je $SS_{\\text{between}} = 120$ en $SS_{\\text{within}} = 420$. Bereken $df_M$, $df_R$, $MS_M$, $MS_R$, de $F$-ratio en $\\eta^2$.',
      givenData: 'k = 3, N = 45, SS_between = 120, SS_within = 420',
      hints: [
        'Gebruik $df_M = k - 1$ en $df_R = N - k$.',
        'Onthoud: $MS = SS / df$, $F = MS_M / MS_R$, en $SS_T = SS_M + SS_R$.',
      ],
      solutionSteps: [
        '1. **Vrijheidsgraden**: $df_M = 3 - 1 = 2$ en $df_R = 45 - 3 = 42$.',
        '2. **Mean Squares**: $MS_M = 120 / 2 = 60.00$ en $MS_R = 420 / 42 = 10.00$.',
        '3. **F-ratio**: $F = 60.00 / 10.00 = 6.00$.',
        '4. **Totale SS**: $SS_T = 120 + 420 = 540$.',
        '5. **Effectgrootte**: $\\eta^2 = 120 / 540 \\approx .22$ (groot effect, $22\\%$ verklaarde variantie).',
        '6. **Beslissing**: Bij $F(2, 42)$ is $F_{crit} \\approx 3.22$ ($\\alpha = .05$). Omdat $6.00 > 3.22$ verwerpen we $H_0$ en voeren we post-hoc toetsen uit.',
      ],
      apaReport: 'Er was een significant hoofdeffect van conditie, $F(2, 42) = 6.00, p = .005, \\eta^2 = .22$.',
    },
    {
      id: 'dr-3',
      chapterId: 'ch-4',
      title: 'Regressielijn opstellen uit samenvattende statistieken',
      difficulty: 'Exam Level',
      prompt: 'Een studie vindt tussen *Schermtijd vóór bed* ($X$, uren: $M_X = 2.0, s_X = 0.8$) en *Slaapscore* ($Y$, 0–100: $M_Y = 72, s_Y = 12$) een correlatie van $r = -.40$. Stel de regressielijn op en voorspel de slaapscore bij $X = 3.5$ uur.',
      hints: [
        'Bereken eerst de helling $b_1 = r \\cdot (s_Y / s_X)$.',
        'De regressielijn gaat **altijd** door het punt $(M_X, M_Y)$, dus $b_0 = M_Y - b_1 M_X$.',
      ],
      solutionSteps: [
        '1. **Helling ($b_1$)**: $b_1 = -0.40 \\cdot (12 / 0.8) = -0.40 \\cdot 15 = -6.0$.',
        '2. **Intercept ($b_0$)**: $b_0 = 72 - (-6.0 \\cdot 2.0) = 72 + 12 = 84.0$.',
        '3. **Vergelijking**: $\\hat{Y} = 84.0 - 6.0 X$.',
        '4. **Voorspelling bij $X = 3.5$**: $\\hat{Y} = 84.0 - 6.0(3.5) = 84.0 - 21.0 = 63.0$.',
        '5. **Verklaarde variantie**: $R^2 = (-0.40)^2 = .16$ ($16\\%$).',
      ],
      apaReport: 'Elke extra uur schermtijd hing samen met een gemiddelde daling van $6.0$ punten in slaapscore ($R^2 = .16$).',
    },
    {
      id: 'dr-4',
      chapterId: 'ch-5',
      title: 'Interactiemodel met gecentreerde predictoren interpreteren',
      difficulty: 'Challenge',
      prompt: 'Voor stressklachten ($Y$) wordt dit gecentreerde model geschat:\n$$\\hat{Y} = 20 + 1.5 X_{\\text{werk}} - 2.0 M_{\\text{steun}} - 0.8 (X_{\\text{werk}} \\cdot M_{\\text{steun}})$$\nWat is de helling van *werkdruk* ($X$) voor iemand met **lage steun** ($M = -2$) vs. **hoge steun** ($M = +2$)?',
      hints: [
        'Groepeer de termen met $X_{\\text{werk}}$: $(1.5 - 0.8 M) \\cdot X_{\\text{werk}}$.',
        'Vul achtereenvolgens $M = -2$ en $M = +2$ in.',
      ],
      solutionSteps: [
        '1. **Simple slope formule**: $b_{\\text{werk}|M} = 1.5 - 0.8 M$.',
        '2. **Bij lage steun ($M = -2$)**: $b = 1.5 - 0.8(-2) = 1.5 + 1.6 = +3.1$ (werkdruk verhoogt stressklachten sterk!).',
        '3. **Bij hoge steun ($M = +2$)**: $b = 1.5 - 0.8(2) = 1.5 - 1.6 = -0.1$ (effect van werkdruk verdwijnt vrijwel volledig).',
        '4. **Interpretatie**: Sociale steun fungeert als een **buffer** tegen werkdruk.',
      ],
    },
    {
      id: 'dr-5',
      chapterId: 'ch-6',
      title: 'Verwachte frequenties & Chi-kwadraat checken',
      difficulty: 'Foundational',
      prompt: 'In een $2 \\times 2$-tabel ($N = 100$) heeft rij 1 totaal $40$ en kolom 1 totaal $25$. Er zijn $15$ geobserveerde deelnemers in cel $(1,1)$. Bereken de verwachte frequentie $E_{11}$ en de bijdrage van alleen die cel aan $\\chi^2$.',
      hints: [
        '$E_{ij} = (\\text{Rijtotaal} \\times \\text{Kolomtotaal}) / N$.',
        'De celbijdrage is $(O - E)^2 / E$.',
      ],
      solutionSteps: [
        '1. **Verwachte waarde**: $E_{11} = (40 \\times 25) / 100 = 10$.',
        '2. **Assumptie**: $E_{11} = 10 \\ge 5$ (voldoet aan de voorwaarde).',
        '3. **Celbijdrage**: $(15 - 10)^2 / 10 = 25 / 10 = 2.50$.',
      ],
    },
  ],
  quiz: [
    {
      id: 'q-1',
      chapterId: 'ch-1',
      question: 'Wat is de juiste interpretatie van een $p$-waarde van $.03$?',
      options: [
        'Er is 3% kans dat de nulhypothese waar is.',
        'Er is 97% kans dat de alternatieve hypothese klopt.',
        'Als $H_0$ in de populatie waar is, is de kans 3% om dit resultaat of een extremer resultaat te vinden.',
        'Het gevonden effect is groot en praktisch relevant.',
      ],
      correctIndex: 2,
      explanation: 'Een $p$-waarde is een voorwaardelijke kans onder aanname dat $H_0$ waar is: $P(\\text{data of extremer} \\mid H_0)$.',
    },
    {
      id: 'q-2',
      chapterId: 'ch-1',
      question: 'Welke verandering verhoogt de statistische power ($1 - \\beta$) NIET?',
      options: [
        'De steekproefgrootte $n$ verdubbelen',
        '$\\alpha$ verlagen van $.05$ naar $.01$',
        'Een sterker daadwerkelijk effect (hogere Cohen\'s $d$)',
        'Meetfout / ruis verkleinen zodat $SD$ daalt',
      ],
      correctIndex: 1,
      explanation: 'Het verlagen van $\\alpha$ maakt het strenger om $H_0$ te verwerpen, waardoor $\\beta$ stijgt en de power juist **daalt**.',
    },
    {
      id: 'q-3',
      chapterId: 'ch-2',
      question: 'Je vergelijkt stress vóór en na een examenvoorbereiding bij dezelfde 40 studenten. Welke assumptie van normaliteit moet je controleren?',
      options: [
        'Normaliteit van de verschilscores ($X_{\\text{na}} - X_{\\text{voor}}$)',
        'Levene\'s test voor homogeniteit van varianties',
        'Normaliteit van de geslachtsvariabele',
        'Multicollineariteit (VIF)',
      ],
      correctIndex: 0,
      explanation: 'Bij een gepaarde $t$-toets gaat het om de steekproevenverdeling van de **verschilscores** $D_i$.',
    },
    {
      id: 'q-4',
      chapterId: 'ch-3',
      question: 'Waarom voeren we bij 4 groepen een One-Way ANOVA uit in plaats van 6 losse $t$-toetsen?',
      options: [
        'Omdat ANOVA geen normaliteit vereist',
        'Om inflatie van de familywise Type I-fout ($\\alpha$) te voorkomen',
        'Omdat ANOVA direct zegt welke twee groepen verschillen',
        'Omdat een $t$-toets alleen voor gepaarde metingen werkt',
      ],
      correctIndex: 1,
      explanation: 'Bij 6 losse toetsen met $\\alpha = .05$ stijgt de kans op minstens één Type I-fout naar $1 - 0.95^6 \\approx 26.5\\%$.',
    },
    {
      id: 'q-5',
      chapterId: 'ch-3',
      question: 'Je One-Way ANOVA is significant ($p = .003$), maar Levene\'s test is óók significant ($p = .008$). Welke post-hoc toets kies je?',
      options: ['LSD', 'Tukey HSD', 'Games-Howell', 'Pearson\'s $r$'],
      correctIndex: 2,
      explanation: 'Games-Howell is robuust wanneer de assumptie van gelijke varianties (homogeniteit) geschonden is.',
    },
    {
      id: 'q-6',
      chapterId: 'ch-4',
      question: 'Als de regressielijn $\\hat{Y} = 5.0 + 0.4 X$ is, wat betekent $b_1 = 0.4$?',
      options: [
        'De correlatie tussen $X$ en $Y$ is exact $0.40$.',
        'Wanneer $X$ met 1 eenheid toeneemt, stijgt de voorspelde $Y$ gemiddeld met $0.4$.',
        '40% van de variantie in $Y$ wordt verklaard door $X$.',
        'Als $X = 0$, dan is $Y = 0.4$.',
      ],
      correctIndex: 1,
      explanation: 'De ongestandaardiseerde helling $b_1$ geeft de verwachte verandering in $Y$ per 1 eenheid toename in $X$.',
    },
    {
      id: 'q-7',
      chapterId: 'ch-5',
      question: 'In een meervoudig regressiemodel heeft predictor A $b = 0.02$ ($\\beta = .45$) en predictor B $b = 1.80$ ($\\beta = .15$). Welke predictor heeft het sterkste unieke effect?',
      options: [
        'Predictor B, want $b = 1.80$ is groter.',
        'Predictor A, want $|\\beta| = .45$ is groter dan $|\\beta| = .15$.',
        'Ze zijn niet te vergelijken zonder ANOVA.',
        'Geen van beide zonder eerst $R^2$ te kwadrateren.',
      ],
      correctIndex: 1,
      explanation: 'Gestandaardiseerde regressiecoëfficiënten ($\\beta$) staan op dezelfde SD-schaal en gebruik je om de sterkte van predictoren te vergelijken.',
    },
    {
      id: 'q-8',
      chapterId: 'ch-6',
      question: 'Welke non-parametrische toets is de tegenhanger van de One-Way independent ANOVA?',
      options: ['Mann-Whitney $U$', 'Wilcoxon signed-rank', 'Kruskal-Wallis $H$', 'Chi-kwadraat goodness-of-fit'],
      correctIndex: 2,
      explanation: 'Kruskal-Wallis $H$ vergelijkt de rangscores van 3 of meer onafhankelijke groepen.',
    },
  ],
  flashcards: [
    { id: 'fc-1', chapterId: 'ch-1', tag: 'Concept', front: 'Wat is een Type I-fout ($\\alpha$)?', back: '$H_0$ ten onrechte verwerpen (vals alarm: een effect concluderen dat in werkelijkheid niet bestaat).' },
    { id: 'fc-2', chapterId: 'ch-1', tag: 'Concept', front: 'Wat is statistische power ($1 - \\beta$)?', back: 'De kans dat je $H_0$ terecht verwerpt als $H_1$ waar is (meestal streven we naar $\\ge .80$).' },
    { id: 'fc-3', chapterId: 'ch-1', tag: 'Vuistregel', front: 'Cohen\'s $d$ vuistregels', back: 'Klein: $0.20$ · Middelgroot: $0.50$ · Groot: $0.80$' },
    { id: 'fc-4', chapterId: 'ch-2', tag: 'Assumptie', front: 'Wat doe je als Levene\'s test $p < .05$ geeft bij een onafhankelijke $t$-toets?', back: 'Lees de tweede SPSS-rij (*Equal variances not assumed*, Welch\'s $t$-toets) met aangepaste $df$.' },
    { id: 'fc-5', chapterId: 'ch-2', tag: 'Formule', front: 'Vrijheidsgraden: independent vs. paired $t$-test', back: 'Independent: $df = n_1 + n_2 - 2$\nPaired: $df = n - 1$' },
    { id: 'fc-6', chapterId: 'ch-3', tag: 'Formule', front: 'Familywise error rate bij $k$ onafhankelijke toetsen', back: '$$1 - (1 - \\alpha)^k$$' },
    { id: 'fc-7', chapterId: 'ch-3', tag: 'Formule', front: '$F$-ratio en vrijheidsgraden bij One-Way ANOVA', back: '$F = MS_M / MS_R$, met $df_M = k - 1$ en $df_R = N - k$.' },
    { id: 'fc-8', chapterId: 'ch-3', tag: 'Keuze', front: 'Welke post-hoc toets bij ongelijke varianties?', back: '**Games-Howell** (bij gelijke varianties meestal Tukey HSD).' },
    { id: 'fc-9', chapterId: 'ch-4', tag: 'Formule', front: 'Relatie tussen helling $b_1$ en correlatie $r$', back: '$$b_1 = r \\cdot \\frac{s_Y}{s_X}$$' },
    { id: 'fc-10', chapterId: 'ch-5', tag: 'Assumptie', front: 'Wanneer duidt VIF op ernstige multicollineariteit?', back: 'Bij **VIF $> 10$** (of Tolerance $= 1/\\text{VIF} < .10$). Strengere grens in sommige vakken: VIF $> 5$.' },
    { id: 'fc-11', chapterId: 'ch-5', tag: 'Concept', front: 'Waarom centreer je predictoren bij moderatie?', back: 'Zodat de hoofdeffecten ($b_1$ en $b_2$) interpreteerbaar blijven bij het *gemiddelde* van de andere predictor in plaats van bij $0$, en om onnodige multicollineariteit te verminderen.' },
    { id: 'fc-12', chapterId: 'ch-5', tag: 'Assumptie', front: 'Wat test de Durbin-Watson statistiek?', back: 'Onafhankelijkheid van residuen (geen autocorrelatie). Ideaal rond **$2.0$** (acceptabel grofweg tussen $1$ en $3$).' },
    { id: 'fc-13', chapterId: 'ch-6', tag: 'Formule', front: 'Verwachte frequentie in een kruistabel', back: '$$E_{ij} = \\frac{\\text{Rijtotaal}_i \\times \\text{Kolomtotaal}_j}{N}$$' },
    { id: 'fc-14', chapterId: 'ch-6', tag: 'Keuze', front: 'Non-parametrische tegenhanger van paired $t$-test?', back: '**Wilcoxon signed-rank test** (voor independent $t$: Mann-Whitney $U$).' },
  ],
  glossary: [
    { term: 'Type I-fout', symbol: '\\alpha', definition: 'Vals alarm: $H_0$ verwerpen terwijl er in de populatie geen effect is.', chapterId: 'ch-1' },
    { term: 'Type II-fout', symbol: '\\beta', definition: 'Een echt effect missen: $H_0$ behouden terwijl $H_1$ waar is.', chapterId: 'ch-1' },
    { term: 'Statistische power', symbol: '1 - \\beta', definition: 'De kans dat een toets een echt bestaand effect ook daadwerkelijk vindt.', chapterId: 'ch-1' },
    { term: 'Cohen\'s d', symbol: 'd', definition: 'Gestandaardiseerd verschil tussen twee gemiddelden in aantallen standaarddeviaties.', chapterId: 'ch-2' },
    { term: 'Levene\'s test', symbol: 'F', definition: 'Toetst de assumptie van homogeniteit van varianties tussen groepen.', chapterId: 'ch-2' },
    { term: 'Vrijheidsgraden', symbol: 'df', definition: 'Het aantal waarden dat vrij mag variëren bij de berekening van een statistiek.', chapterId: 'ch-2' },
    { term: 'Familywise error rate', symbol: '\\alpha_{FW}', definition: 'De totale kans op minstens één Type I-fout over een reeks toetsen samen.', chapterId: 'ch-3' },
    { term: 'Omnibus-toets', symbol: 'F', definition: 'Eén overkoepelende toets die eerst kijkt of er ergens tussen de groepen verschil is.', chapterId: 'ch-3' },
    { term: 'Eta-kwadraat', symbol: '\\eta^2', definition: 'Proportie verklaarde variantie in ANOVA ($SS_M / SS_T$).', chapterId: 'ch-3' },
    { term: 'Determinatiecoëfficiënt', symbol: 'R^2', definition: 'Percentage variantie in $Y$ dat door het regressiemodel wordt verklaard.', chapterId: 'ch-4' },
    { term: 'Residu', symbol: 'e_i', definition: 'Voorspelfout: geobserveerde waarde min voorspelde waarde ($Y_i - \\hat{Y}_i$).', chapterId: 'ch-4' },
    { term: 'Adjusted R²', symbol: 'R^2_{adj}', definition: 'Voor het aantal predictoren gecorrigeerde proportie verklaarde variantie.', chapterId: 'ch-5' },
    { term: 'Multicollineariteit', symbol: 'VIF', definition: 'Situatie waarin predictoren te sterk met elkaar correleren.', chapterId: 'ch-5' },
    { term: 'Moderatie / Interactie', symbol: 'X \\times M', definition: 'Het effect van predictor $X$ op $Y$ verandert afhankelijk van de waarde van $M$.', chapterId: 'ch-5' },
    { term: 'Durbin-Watson', symbol: 'DW', definition: 'Checkt onafhankelijkheid van fouttermen/residuen (ideaal rond 2).', chapterId: 'ch-5' },
    { term: 'Cramér\'s V', symbol: 'V', definition: 'Effectgrootte voor het verband tussen twee categorische variabelen bij Chi-kwadraat.', chapterId: 'ch-6' },
  ],
  conceptMap: {
    nodes: [
      { id: 'n-1', label: 'Hypothesetoets', chapterId: 'ch-1', summary: 'Toetsen of data onwaarschijnlijk zijn onder H0 (p-waarde & α).', tier: 0 },
      { id: 'n-2', label: 'Power & Effect', chapterId: 'ch-1', summary: 'Kans om een echt effect te vinden (1-β) samen met Cohen’s d.', tier: 1 },
      { id: 'n-3', label: 't-toetsen', chapterId: 'ch-2', summary: 'Vergelijk 2 gemiddelden (onafhankelijk of gepaard).', tier: 1 },
      { id: 'n-4', label: 'Chi-kwadraat', chapterId: 'ch-6', summary: 'Verband tussen 2 categorische variabelen (O vs. E).', tier: 1 },
      { id: 'n-5', label: 'One-Way ANOVA', chapterId: 'ch-3', summary: 'Vergelijk 3+ gemiddelden via F = MS_M / MS_R.', tier: 2 },
      { id: 'n-6', label: 'Correlatie & OLS', chapterId: 'ch-4', summary: 'Lineaire samenhang (r, R²) en voorspellijn Ŷ = b0 + b1X.', tier: 2 },
      { id: 'n-7', label: 'Meerv. Regressie', chapterId: 'ch-5', summary: 'Meerdere predictoren, VIF, Adjusted R² en interacties.', tier: 3 },
      { id: 'n-8', label: 'Non-parametrisch', chapterId: 'ch-6', summary: 'Mann-Whitney, Wilcoxon & Kruskal-Wallis bij schendingen.', tier: 3 },
    ],
    edges: [
      { from: 'n-1', to: 'n-2', label: 'α vs β' },
      { from: 'n-1', to: 'n-3', label: '2 gemiddelden' },
      { from: 'n-1', to: 'n-4', label: 'categorisch' },
      { from: 'n-3', to: 'n-5', label: '3+ groepen' },
      { from: 'n-2', to: 'n-5', label: 'η²' },
      { from: 'n-5', to: 'n-6', label: 'GLM-familie' },
      { from: 'n-6', to: 'n-7', label: 'meer predictoren' },
      { from: 'n-3', to: 'n-8', label: 'assumptie geschonden' },
      { from: 'n-5', to: 'n-8', label: 'Kruskal-Wallis' },
    ],
  },
};
