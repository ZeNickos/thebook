import { persPsyQuizPart1 } from './quizPart1.mjs';
import { persPsyQuizPart2 } from './quizPart2.mjs';
import { persPsyQuizPart3 } from './quizPart3.mjs';
import { persPsyQuizPart4 } from './quizPart4.mjs';

// Personality Psychology (PSBA1-12) — Reading List, 12 Worked SA Drills,
// 45 3-Option MCQs (~75% book / ~25% lecture), 55 SM-2 Flashcards & 12-Node Concept Map.
// Mapped 1-op-1 to pers-1..pers-20 (Larsen & Buss 2025, H1–H20).

export const persPsyReadingList = [
  {
    "id": "pprl-sum",
    "title": "Volledige Samenvatting — Personality Psychology (H1–H20)",
    "authorOrSource": "courses_clean/personality-psychology/samenvatting/personality.md (72.083w)",
    "chapterId": "pers-1",
    "priority": "mandatory",
    "estimatedMinutes": 90,
    "focusPoints": [
      "Dekt alle 20 hoofdstukken van Larsen & Buss (2025, 4th ed.) — ook H14–H20!",
      "Let op: enkele formules (h², X=T+E, B=f(P×S)) zijn in The Book netjes hersteld in KaTeX."
    ]
  },
  {
    "id": "pprl-c1",
    "title": "College 1 — Introductie, Karakter, Temperament & Biologische Modellen",
    "authorOrSource": "Dick Barelds · 72 slides (1.764w)",
    "chapterId": "pers-1",
    "priority": "mandatory",
    "estimatedMinutes": 35,
    "focusPoints": [
      "Tentamenregels (~40 3-optie MC + ~10 SA, 75/25, cesuur 34/50, 18 jan & 5 apr)",
      "Empedocles/Hippocrates/Galenus, Theophrastus & Zuckerman 19-item NL-normen"
    ]
  },
  {
    "id": "pprl-c2",
    "title": "College 2 — Lexicale Benadering, Big Five vs. FFM & Cross-cultureel",
    "authorOrSource": "Dick Barelds · 69 slides (1.763w)",
    "chapterId": "pers-3",
    "priority": "mandatory",
    "estimatedMinutes": 35,
    "focusPoints": [
      "5 problemen Big Five · De Raad & Barelds (2008) Big Eight · ACE (2010)",
      "Etic vs. Emic · Hindi gunas · Swahili 6 factoren"
    ]
  },
  {
    "id": "pprl-c3",
    "title": "College 3 — Assessment, NIP, AST, COTAN & Type-tests",
    "authorOrSource": "Dick Barelds · 62 slides (1.666w)",
    "chapterId": "pers-2",
    "priority": "mandatory",
    "estimatedMinutes": 40,
    "focusPoints": [
      "NIP 4 basisprincipes, AST-regel, 7 COTAN-criteria, Smf = SD × √(1 − r_xx)",
      "MBTI/Insights/Enneagram/DTP (NVM 5 schalen) & Barnum-effect"
    ]
  },
  {
    "id": "pprl-c4",
    "title": "College 4 — Persoonlijkheid & Relaties (Gastcollege)",
    "authorOrSource": "Dr. Pieternel Dijkstra · 82 slides (2.559w)",
    "chapterId": "pers-15",
    "priority": "mandatory",
    "estimatedMinutes": 45,
    "focusPoints": [
      "Dijkstra & Barelds (2008): 86% complementair vs. impliciet gelijksoortig",
      "Barelds & Dijkstra (2006, 2007) · VSA · PEEP · Bowen ZD (fusie/cut-off) · IBCT"
    ]
  },
  {
    "id": "pprl-c5",
    "title": "College 5 — Zelf, Cognitie & Intelligentie",
    "authorOrSource": "Dr. Bertus Jeronimus · 42 slides (2.578w)",
    "chapterId": "pers-12",
    "priority": "mandatory",
    "estimatedMinutes": 45,
    "focusPoints": [
      "Rorschach/pareidolie · Stanek & Ones (2023) · Flynn & Dickens–Flynn",
      "Zdanowski et al. (2021) ergodiciteit (d = 1.00!)"
    ]
  },
  {
    "id": "pprl-c6",
    "title": "College 6 — Zelf en Identiteit (PSBE1-05 C8)",
    "authorOrSource": "Dr. Bertus Jeronimus · 23 slides (1.981w)",
    "chapterId": "pers-14",
    "priority": "mandatory",
    "estimatedMinutes": 35,
    "focusPoints": [
      "Actor/Agent/Author × Freud · Gallup spiegeltest · Buss (1986) verlegenheid",
      "Metzinger’s Ego-tunnel · Kühnen (2024) sociale klasse"
    ]
  },
  {
    "id": "pprl-c7",
    "title": "College 7 — Adjustment Domain: Stress, Gezondheid & PD’s",
    "authorOrSource": "Dick Barelds · 77 slides (2.395w)",
    "chapterId": "pers-18",
    "priority": "mandatory",
    "estimatedMinutes": 45,
    "focusPoints": [
      "Stress bucket · 5 modellen · LIVES 2023 · 2025/2026 FFM–gezondheidsupdates",
      "DSM-5-TR Clusters A/B/C · ASPD leeftijden · BPD 256 combinaties"
    ]
  },
  {
    "id": "pprl-d1",
    "title": "Larsen & Buss (2025) — Domein I: H1–H5 (OCR H2–H5 beschikbaar)",
    "authorOrSource": "Handboek · 4e internationale editie",
    "chapterId": "pers-3",
    "priority": "mandatory",
    "estimatedMinutes": 120,
    "focusPoints": [
      "H2–H5 volledig ge-OCR’d uit jouw PDF-scans; H1 volledig uit Personality.docx."
    ]
  },
  {
    "id": "pprl-d2",
    "title": "Larsen & Buss (2025) — Domein II: H6–H8 (OCR H6 beschikbaar)",
    "authorOrSource": "Handboek · Genetica, Fysiologie & Evolutie",
    "chapterId": "pers-6",
    "priority": "mandatory",
    "estimatedMinutes": 90,
    "focusPoints": [
      "H6 volledig ge-OCR’d; H7 & H8 volledig uit Personality.docx + College 1."
    ]
  },
  {
    "id": "pprl-d3",
    "title": "Larsen & Buss (2025) — Domein III: H9–H10 (Zelfstudie boek!)",
    "authorOrSource": "Handboek · Psychoanalyse, Motieven & Humanisme",
    "chapterId": "pers-9",
    "priority": "mandatory",
    "estimatedMinutes": 75,
    "focusPoints": [
      "Weinig directe colleges → lees deze extra rustig door in The Book!"
    ]
  },
  {
    "id": "pprl-d4",
    "title": "Larsen & Buss (2025) — Domein IV: H11–H14",
    "authorOrSource": "Handboek · Cognitie, Intelligentie, Emotie & het Zelf",
    "chapterId": "pers-11",
    "priority": "mandatory",
    "estimatedMinutes": 95,
    "focusPoints": [
      "Koppelt direct aan Colleges 5 & 6 (Dr. Jeronimus)."
    ]
  },
  {
    "id": "pprl-d5",
    "title": "Larsen & Buss (2025) — Domein V: H15–H17",
    "authorOrSource": "Handboek · Sociaal, Sekse/Gender & Cultuur",
    "chapterId": "pers-16",
    "priority": "mandatory",
    "estimatedMinutes": 80,
    "focusPoints": [
      "Let extra goed op Tabel 16.2 (+d/−d) en WEIRD (96%/12%)."
    ]
  },
  {
    "id": "pprl-d6",
    "title": "Larsen & Buss (2025) — Domein VI: H18–H20",
    "authorOrSource": "Handboek · Stress, Gezondheid, PD’s & Synthese",
    "chapterId": "pers-18",
    "priority": "mandatory",
    "estimatedMinutes": 90,
    "focusPoints": [
      "H20 wordt vaak gebruikt voor open integratievragen op het tentamen!"
    ]
  }
];

export const persPsyDrills = [
  {
    "id": "ppdr-1",
    "chapterId": "pers-1",
    "title": "SA 1 — Kluckhohn & Murray + Trek vs. Mechanisme",
    "difficulty": "Foundational",
    "prompt": "Een student merkt op: *\"Alle mensen willen erbij horen, maar Anna is extra angstig in grote groepen en kiest daarom altijd een tafeltje achterin.\"* Analyseer deze zin op (a) de relevante niveaus van **Kluckhohn & Murray** en (b) het verschil tussen een **trek** en een **psychologisch mechanisme** (`inputs → decision rules → outputs`).",
    "hints": [
      "Koppel \"alle mensen\" aan niveau 1 en \"Anna is extra angstig\" aan niveau 2.",
      "Werk bij het mechanisme de drie stapjes expliciet uit."
    ],
    "solutionSteps": [
      "1. **Kluckhohn & Murray:** *\"Alle mensen willen erbij horen\"* = **niveau 1 (human nature)**. *\"Anna is extra angstig in grote groepen\"* = **niveau 2 (individual differences)**.",
      "2. **Trek:** \"extra angstig / sociaal geremd\" = een relatief duurzame dispositionele eigenschap waarmee we Anna vergelijken met anderen.",
      "3. **Mechanisme:** **Input** = een grote groep zien/betreden → **Decision rule** = *\"als het druk is, voelt het onveilig en kies ik een rustige plek\"* → **Output** = een tafeltje achterin opzoeken."
    ]
  },
  {
    "id": "ppdr-2",
    "chapterId": "pers-2",
    "title": "SA 2 — COTAN, AST & Standaardmeetfout (College 3)",
    "difficulty": "Exam Level",
    "prompt": "Een psycholoog wil een populaire type-test gebruiken voor loopbaanadvies, terwijl **criteriumvaliditeit** door COTAN als *onvoldoende (`o`)* is beoordeeld. (a) Mag dit volgens de **AST**? Licht toe. (b) Bereken de **standaardmeetfout (`Smf`)** voor een schaal met `SD = 15` en `r_xx = 0,75`.",
    "hints": [
      "Let op de exacte AST-uitzonderingsregel (\"afdoende argumenteren\").",
      "Vergeet het wortelteken niet: `Smf = SD × √(1 − r_xx)`."
    ],
    "solutionSteps": [
      "1. **AST-regel:** Nee, niet zomaar! Een test mag pas zonder meer voor advies worden gebruikt als alle **7 COTAN-criteria** minimaal *voldoende* zijn. Is er ≥1 `o` (zoals *criteriumvaliditeit*, het vaakst onvoldoende!), dan mag de psycholoog hem *alleen* gebruiken als hij/zij **afdoende kan argumenteren** waarom.",
      "2. **Type-test bezwaar:** Type-tests (zoals MBTI, Insights, Enneagram) kappen normale verdelingen kunstmatig in twee hokjes, hebben zwakke test-hertestbetrouwbaarheid en voeden het **Barnum-effect**.",
      "3. **Berekening Smf:** $\\text{Smf} = 15 \\times \\sqrt{1 - 0{,}75} = 15 \\times \\sqrt{0{,}25} = 15 \\times 0{,}5 = \\mathbf{7{,}5}$."
    ]
  },
  {
    "id": "ppdr-3",
    "chapterId": "pers-3",
    "title": "SA 3 — Big Five vs. FFM, Big Eight & ACE (College 2)",
    "difficulty": "Exam Level",
    "prompt": "Leg kort drie kritiekpunten op de **Big Five** uit en noem daarbij telkens het juiste onderzoek of model: (a) waarom **Openness** niet zuiver lexicaal is, (b) wat **De Raad & Barelds (2008)** toevoegden, en (c) wat **De Raad et al. (2010)** cross-cultureel vonden.",
    "hints": [
      "Zet **Big Five (lexicaal)** naast **FFM (vragenlijst: NEO-PI → NEO-PI-R)**.",
      "Haal Big Eight niet door elkaar met HEXACO of Big Seven."
    ],
    "solutionSteps": [
      "1. **Openness / 5e factor:** De **Big Five** is *lexicaal* (5e factor = Intellect/Autonomie/Cultuur; in Hongaars zelfs *eerlijk/humaan* en in Italiaans *rebellieus*). **Openness-to-experience** komt uit het **FFM** (vragenlijstonderzoek, Costa & McCrae — NEO-PI had eerst alleen N, E, O; A & C kwamen later in NEO-PI-R).",
      "2. **De Raad & Barelds (2008) — Big Eight:** Door ook *werkwoorden* en *zelfstandig naamwoorden* mee te nemen (2.331 NL-termen) vonden ze 3 extra factoren: **Virtue, Competence en Hedonism**.",
      "3. **De Raad et al. (2010) — ACE:** Van 14 vergeleken talen repliceerden alleen **ACE** (*Agreeableness, Conscientiousness, Extraversion*) echt cross-cultureel."
    ]
  },
  {
    "id": "ppdr-4",
    "chapterId": "pers-6",
    "title": "SA 4 — Erfelijkheid (h²) & Misverstanden (H6)",
    "difficulty": "Foundational",
    "prompt": "In een tweelingstudie wordt voor Extraversie $r_{MZ} = 0{,}52$ en $r_{DZ} = 0{,}28$ gevonden. (a) Bereken $h^2$ met Falconers formule. (b) Een student zegt: *\"Dus 48% van mijn eigen extraversie komt door mijn genen en daar kan ik niets aan veranderen.\"* Noem twee fouten in deze uitspraak.",
    "hints": [
      "Formule: `h² = 2 × (r_MZ − r_DZ)`.",
      "Denk aan de 4 misverstanden over erfelijkheid (individu vs. groep, veranderbaarheid)."
    ],
    "solutionSteps": [
      "1. **Berekening:** $h^2 = 2 \\times (0{,}52 - 0{,}28) = 2 \\times 0{,}24 = \\mathbf{0{,}48}$ (48%).",
      "2. **Fout 1 (individu vs. groep):** $h^2$ geldt nooit voor één individu, alleen voor de *variantie in een groep/populatie* binnen een bepaalde omgeving.",
      "3. **Fout 2 (niet vast / wel veranderbaar):** Een hoge $h^2$ betekent *niet* dat je niets kunt veranderen of dat de omgeving er niet toe doet (denk ook aan `G×E` en actieve `rGE`!)."
    ]
  },
  {
    "id": "ppdr-5",
    "chapterId": "pers-7",
    "title": "SA 5 — Eysenck vs. Gray vs. Zuckerman (H7 & C1)",
    "difficulty": "Exam Level",
    "prompt": "Een 19-jarige student is extreem impulsief, zoekt steeds gevaarlijke stunts op en trekt zich niets aan van waarschuwingen. Verklaar zijn gedrag vanuit **(a) Eysenck**, **(b) Gray (RST)** en **(c) Zuckerman (latere biochemische theorie)**.",
    "hints": [
      "Noem bij Eysenck het woord *arousability*, bij Gray *BAS/BIS* en leren van straf, en bij Zuckerman *laag MAO*!"
    ],
    "solutionSteps": [
      "1. **Eysenck:** Lage *arousability* in het **ARAS** → bij normale prikkels onderprikkeld, dus zoekt hij intense stimulatie om bij zijn optimale niveau te komen. (Eysenck plaatst sensatiezucht ook onder **P** / *Psychoticism*, gekoppeld aan testosteron.)",
      "2. **Gray (RST):** Overgevoelig **BAS** (*gaspedaal*, beloning/impulsiviteit) en zwak **BIS** (*rem*, strafgevoeligheid) → waarschuwingen/straf werken slecht; beloning werkt wél!",
      "3. **Zuckerman (laat):** **Laag MAO** (*monoamine-oxidase*) in de synaps → minder afbraak van neurotransmitters → *te weinig biochemische rem* op gedrag en emoties."
    ]
  },
  {
    "id": "ppdr-6",
    "chapterId": "pers-10",
    "title": "SA 6 — Impliciete vs. Expliciete Motieven (H10)",
    "difficulty": "Foundational",
    "prompt": "Leg uit waarom **McClelland** onderscheid maakte tussen *impliciete* en *expliciete* motieven, hoe beide worden gemeten, en welk type gedrag elk het beste voorspelt. Noem ook de **Big Three**.",
    "hints": [
      "Denk aan `TAT` vs. `vragenlijst` en hun onderlinge correlatie (~0!)."
    ],
    "solutionSteps": [
      "1. **Big Three:** **nAch** (*Need for Achievement*), **nPow** (*Need for Power*), **nInt** (*Need for Intimacy*).",
      "2. **Impliciete motieven:** gemeten met projectieve verhalen (**TAT**). Correleren **bijna nul** met expliciete metingen; voorspellen **spontaan langetermijngedrag** (zonder druk van buitenaf).",
      "3. **Expliciete motieven/doelen:** gemeten met **zelfrapportage-vragenlijsten**. Voorspellen **bewuste, directe keuzes** op de korte termijn (bijv. een taak kiezen als iemand erom vraagt)."
    ]
  },
  {
    "id": "ppdr-7",
    "chapterId": "pers-11",
    "title": "SA 7 — Mischel CAPS & Attributiestijl (H11)",
    "difficulty": "Exam Level",
    "prompt": "Eva haalt een 4,5 voor haar tentamen en reageert: *\"Ik ben dom, ik zal dit nooit snappen en mijn hele studie mislukt.\"* In een sportclub blijft ze juist heel ontspannen en moedig. Leg uit met (a) **Seligmans attributiestijl (ASQ)** en (b) **Mischel’s CAPS**.",
    "hints": [
      "Gebruik de 3 assen (*intern/extern, stabiel/instabiel, globaal/specifiek*) bij een *negatieve* gebeurtenis.",
      "Noem het kernwoord `if… then…` bij CAPS."
    ],
    "solutionSteps": [
      "1. **Attributiestijl (ASQ):** Dit is een **pessimistische stijl bij een negatieve gebeurtenis**: *intern* (\"ik ben dom\"), *stabiel* (\"nooit snappen\") en *globaal* (\"hele studie mislukt\") — risicofactor voor *learned helplessness* en depressie!",
      "2. **CAPS (Mischel):** Eva is niet \"inconsequent\"; ze heeft een stabiel **`if… then…`-profiel** (*ALS een academische toets dreigt, DAN twijfel ik aan mezelf; ALS het om sport gaat, DAN blijf ik ontspannen*) aangestuurd door *encodings, expectancies, affects, goals* en *competencies*."
    ]
  },
  {
    "id": "ppdr-8",
    "chapterId": "pers-12",
    "title": "SA 8 — Big Five × IQ & Ergodiciteit (College 5)",
    "difficulty": "Exam Level",
    "prompt": "Een decaan neemt één keer een korte IQ-test af bij 10 ouderen en concludeert dat sommige ouderen \"permanent achteruit zijn gegaan\". Noem (a) het methodologische bezwaar van **Zdanowski et al. (2021)** en (b) het verschil tussen **maximum performance** en **typical behavior**.",
    "hints": [
      "Noem de exacte binnen-persoons effectgrootte `d = 1.00` en het begrip *ergodiciteit*."
    ],
    "solutionSteps": [
      "1. **Zdanowski et al. (2021) — Ergodiciteit:** Bij dagelijkse metingen (36–93 dagen) vertoonden ouderen **within-person schommelingen van `d = 1.00` (1 volle SD)** — vaak > de helft van de verschillen *tussen* mensen! Een eenmalige test kan dus niet betrouwbaar als \"permanent\" oordeel gelden.",
      "2. **Maximum vs. typical:** IQ-tests meten **maximum performance** (laat het allerbeste zien wat je nu kunt — gevoelig voor slaap, angst, motivatie!); persoonlijkheidsvragenlijsten meten **typical behavior** (hoe je meestal doet)."
    ]
  },
  {
    "id": "ppdr-9",
    "chapterId": "pers-14",
    "title": "SA 9 — Higgins, Baumeister & Buss (1986) (H14 & C6)",
    "difficulty": "Foundational",
    "prompt": "Onderscheid kort drie veelgevraagde paren uit het Zelf-hoofdstuk: (a) **Ideal self** vs. **Ought self** discrepantie (Higgins), (b) **identity deficit** vs. **identity conflict** (Baumeister), en (c) **fearful** vs. **self-conscious shyness** (Buss, 1986).",
    "hints": [
      "Zet bij elk paar het exacte kernverschil (emotie, oorzaak, of leeftijd/ToM)."
    ],
    "solutionSteps": [
      "1. **Higgins:** *Actual ↔ Ideal* → **verdriet, teleurstelling, schuld** (depressief spoor). *Actual ↔ Ought* → **spanning, onrust, angst** (angstspoor).",
      "2. **Baumeister:** *Identity deficit* = gebrek aan stevig fundament (leegte, kwetsbaar voor sektes). *Identity conflict* = twee sterke botsende ankers (*approach–approach*, schuldgevoel).",
      "3. **Buss (1986):** *Fearful* = **1e jaar**, biologisch, *klassieke* conditionering. *Self-conscious* = **vanaf 5 jaar**, piekt in adolescentie, *operante* conditionering (**zwakkere ToM = méér verlegenheid!**)."
    ]
  },
  {
    "id": "ppdr-10",
    "chapterId": "pers-15",
    "title": "SA 10 — Dijkstra & Barelds + Bowen ZD (College 4)",
    "difficulty": "Exam Level",
    "prompt": "Bram zegt dat hij op Tinder zoekt naar \"iemand die mij totaal aanvult\". Eenmaal in een relatie geeft zijn partner altijd maar toe om ruzies te vermijden. Verklaar beide delen met (a) **Dijkstra & Barelds (2008)** + **Bohns & Higgins (2011)** en (b) **Bowen’s Zelfdifferentiatie**.",
    "hints": [
      "Noem het percentage **86%** en kies tussen *fusie* vs. *emotional cut-off*."
    ],
    "solutionSteps": [
      "1. **Partnervoorkeur:** In **Dijkstra & Barelds (2008)** koos **86%** direct voor *complementair*, maar op impliciete/dating-app metingen kiezen mensen juist **gelijksoortigheid**! Mensen hebben weinig inzicht in hun voorkeuren. Volgens **Bohns & Higgins (2011)** willen we *gelijksoortige doelen/uitkomsten*, maar *complementaire strategieën*.",
      "2. **Bowen’s ZD:** Altijd maar toegeven om ongemak te vermijden is **fusie** (*experiential avoidance*; collegevoorbeeld: 20% soms / 5% vaak pijn bij PIV-seks!). Gezonde ZD + **IBCT** (3e generatie CGT) helpt om ongemak te verdragen en eerlijk te communiceren (*Agree to disagree*)."
    ]
  },
  {
    "id": "ppdr-11",
    "chapterId": "pers-17",
    "title": "SA 11 — WEIRD, Evoked vs. Transmitted & Etic/Emic (H17 & H20)",
    "difficulty": "Exam Level",
    "prompt": "Een Amerikaanse onderzoeker vindt een vragenlijstfactor bij studenten in Ohio en concludeert dat deze \"universeel menselijk\" is. Geef **drie** sterke wetenschappelijke tegenargumenten uit **H17, H20 en College 2**.",
    "hints": [
      "Gebruik **WEIRD (96%/12%)**, **measurement invariance**, **etic vs. emic / ACE**, en **evoked vs. transmitted**."
    ],
    "solutionSteps": [
      "1. **WEIRD-bias:** **96%** van de deelnemers in psychologische topbladen komt uit slechts **12%** van de wereldbevolking (*Western, Educated, Industrialized, Rich, Democratic*) — een veel te smalle steekproef!",
      "2. **Etic vs. Emic & ACE:** Een westerse vragenlijst opleggen is **etic**; inheemse (*emic*) studies in **14 talen** (**De Raad et al., 2010**) vonden dat alleen **ACE** echt universeel repliceert (de 5e factor verschilt sterk per taal!).",
      "3. **Measurement invariance & ecologie:** Je moet eerst *measurement invariance* (en *reference-group effect*) toetsen, én rekening houden met **evoked culture** (lokale ecologie) vs. **transmitted culture** (aangeleerde waarden)."
    ]
  },
  {
    "id": "ppdr-12",
    "chapterId": "pers-18",
    "title": "SA 12 — Gezondheidsmodellen & BPD/DSM-5-TR (H18–H19 & C7)",
    "difficulty": "Exam Level",
    "prompt": "Leg kort uit: (a) het verschil tussen het **transactional model** en het **illness behavior model**, (b) waarom **Borderline (BPD)** de zwakte van het categorische DSM-model laat zien, en (c) het verschil tussen **OCPD** en **OCD**.",
    "hints": [
      "Gebruik de trefwoorden `appraisal`, `normale lichaamssignalen`, `256 combinaties`, en `egosyntoon/egodystoon`."
    ],
    "solutionSteps": [
      "1. **Modellen:** In het **transactional model** beïnvloedt persoonlijkheid *appraisal* (stress als **primair JA & secundair NEE**), coping én gebeurtenissen. In het **illness behavior model** gaat het om hoeveel aandacht en ziekte-uitleg je geeft aan *normale lichamelijke sensaties* (en symptoomrapportage).",
      "2. **BPD (categorisch probleem):** Voor BPD heb je ≥5 van 9 criteria nodig → exact **256 mogelijke combinaties** (*Johansen et al., 2004*)! Twee mensen krijgen dus hetzelfde hokje terwijl ze compleet verschillende symptoomprofielen hebben (plus: geen ernstmaat, hoge comorbiditeit).",
      "3. **OCPD vs. OCD:** **OCPD** is **egosyntoon** (voelt als eigen karakterstijl, geen echte dwangrituelen); **OCD** is **egodystoon** (ongewenste dwanggedachten/-handelingen waar de persoon onder lijdt)."
    ]
  }
];

export const persPsyQuiz = [
  ...persPsyQuizPart1,
  ...persPsyQuizPart2,
  ...persPsyQuizPart3,
  ...persPsyQuizPart4,
];

export const persPsyFlashcards = [
  {
    "id": "ppfc-1",
    "chapterId": "pers-1",
    "tag": "H1 · Basis",
    "front": "Formele definitie persoonlijkheid",
    "back": "Geheel van psychologische **trekken en mechanismen** *binnen* het individu, georganiseerd en relatief duurzaam, in wisselwerking met intrapsychische, fysieke en sociale omgeving."
  },
  {
    "id": "ppfc-2",
    "chapterId": "pers-1",
    "tag": "H1 · Basis",
    "front": "Psychologisch mechanisme (3 stappen)",
    "back": "**Inputs** (opmerken) → **Decision rules** (als… dan…) → **Outputs** (gedrag)."
  },
  {
    "id": "ppfc-3",
    "chapterId": "pers-1",
    "tag": "H1 · Basis",
    "front": "Kluckhohn & Murray (3 niveaus)",
    "back": "1. *Human nature* (alle mensen) · 2. *Individual/group differences* (sommige anderen) · 3. *Uniqueness* (geen enkele ander)."
  },
  {
    "id": "ppfc-4",
    "chapterId": "pers-1",
    "tag": "H1 · Methodiek",
    "front": "Nomothetisch vs. idiografisch",
    "back": "**Nomothetisch**: grote groepen / cijfers. **Idiografisch**: één uniek individu diepgaand (casestudie)."
  },
  {
    "id": "ppfc-5",
    "chapterId": "pers-1",
    "tag": "C1 · Tentamen",
    "front": "Tentamenformat PSBA1-12",
    "back": "~**40 3-optie MC + ~10 SA**, **75% boek / 25% college**, geen deeltentamen, **34/50** om te slagen (*18 jan & 5 apr*)."
  },
  {
    "id": "ppfc-6",
    "chapterId": "pers-1",
    "tag": "C1 · Historie",
    "front": "Galenus’ 4 temperamenten",
    "back": "Bloed = **sanguïnisch** · slijm = **flegmatisch** · gele gal = **cholerisch** · zwarte gal = **melancholisch**."
  },
  {
    "id": "ppfc-7",
    "chapterId": "pers-1",
    "tag": "H1 · Voorbeeld",
    "front": "Meehl’s *broken-leg case*",
    "back": "Eén unieke, tijdelijke omstandigheid kan een anders sterke statistische voorspelling omgooien."
  },
  {
    "id": "ppfc-8",
    "chapterId": "pers-2",
    "tag": "H2 · Data",
    "front": "S / O / T / L-data",
    "back": "**S**elf-report · **O**bserver-report · **T**est/labtaak · **L**ife-outcome data."
  },
  {
    "id": "ppfc-9",
    "chapterId": "pers-4",
    "tag": "H4 · Formules",
    "front": "CTT & Funder’s triade",
    "back": "**CTT:** $X = T + E$ · **Funder:** $B = f(P \\times S)$."
  },
  {
    "id": "ppfc-10",
    "chapterId": "pers-4",
    "tag": "C3 · Formule",
    "front": "Standaardmeetfout (Smf)",
    "back": "$\\text{Smf} = SD \\times \\sqrt{1 - r_{xx}}$. Voorbeeld: SD=10, $r_{xx}=.84$ → **Smf = 4**!"
  },
  {
    "id": "ppfc-11",
    "chapterId": "pers-2",
    "tag": "C3 · NIP",
    "front": "4 basisprincipes NIP-beroepscode",
    "back": "**Verantwoordelijkheid, Integriteit, Respect, Deskundigheid.**"
  },
  {
    "id": "ppfc-12",
    "chapterId": "pers-2",
    "tag": "C3 · COTAN",
    "front": "AST-regel & vaakst onvoldoende criterium",
    "back": "Bij ≥1 `o` of onbeoordeeld: **afdoende argumenteren**. Vaakst onvoldoende: **criteriumvaliditeit**!"
  },
  {
    "id": "ppfc-13",
    "chapterId": "pers-2",
    "tag": "C3 · Bias",
    "front": "Self-enhancement vs. faking good/bad",
    "back": "*Self-enhancement* = **onbewust**; *faking good* = bewust (selectie); *faking bad* = bewust (klinisch)."
  },
  {
    "id": "ppfc-14",
    "chapterId": "pers-4",
    "tag": "C3 · Type-tests",
    "front": "5 schalen van de NVM (DTP)",
    "back": "**NEG** (Negativisme), **SOM** (Somatisering), **VERL** (Verlegenheid), **PSY** (Psychopathologie), **EX** (Extraversie)."
  },
  {
    "id": "ppfc-15",
    "chapterId": "pers-2",
    "tag": "C3 · Bias",
    "front": "Barnum- / Forer-effect",
    "back": "Vage, flatterende beschrijvingen lijken verrassend persoonlijk (voedt astrologie & slechte type-tests)."
  },
  {
    "id": "ppfc-16",
    "chapterId": "pers-3",
    "tag": "H3 · Lexicaal",
    "front": "Allport & Odbert (1936)",
    "back": "Webster’s **400.000** → **17.953** → **4.504** trekwoorden (NL: 200k → 8.700 → **551**)."
  },
  {
    "id": "ppfc-17",
    "chapterId": "pers-3",
    "tag": "C2 · Big Five",
    "front": "Big Five vs. FFM",
    "back": "**Big Five** = lexicaal model (*Intellect/Autonomie/Cultuur*). **FFM** = vragenlijst (*NEO-PI-R: Openness*; eerst alleen N, E, O!)."
  },
  {
    "id": "ppfc-18",
    "chapterId": "pers-3",
    "tag": "C2 · Groningen",
    "front": "De Raad & Barelds (2008) — Big Eight",
    "back": "2.331 NL-termen incl. werkwoorden & znw → Big Five + **Virtue, Competence, Hedonism**."
  },
  {
    "id": "ppfc-19",
    "chapterId": "pers-3",
    "tag": "C2 · Cultuur",
    "front": "De Raad et al. (2010) — ACE",
    "back": "14 talen vergeleken → alleen **A**greeableness, **C**onscientiousness, **E**xtraversion echt repliceerbaar!"
  },
  {
    "id": "ppfc-20",
    "chapterId": "pers-3",
    "tag": "H3 · HEXACO",
    "front": "HEXACO verschil met Big Five",
    "back": "Voegt **Honesty-Humility** toe; boosheid verhuist van Neuroticisme naar *lage* Agreeableness."
  },
  {
    "id": "ppfc-21",
    "chapterId": "pers-5",
    "tag": "H5 · Groei",
    "front": "Maturity principle",
    "back": "Gemiddelde stijging/daling met leeftijd: **↓ Neuroticisme, ↑ Agreeableness, ↑ Conscientiousness**."
  },
  {
    "id": "ppfc-22",
    "chapterId": "pers-5",
    "tag": "H5 · Groei",
    "front": "Rangorde- vs. mean-level stabiliteit",
    "back": "*Rangorde* = blijf jij op plek X in je groep? *Mean-level* = verandert het gemiddelde van de hele groep?"
  },
  {
    "id": "ppfc-23",
    "chapterId": "pers-6",
    "tag": "H6 · Genetica",
    "front": "Falconer-formule (h²)",
    "back": "$h^2 = 2(r_{MZ} - r_{DZ})$. Big Five ≈ **30–50%**; gedeelde omgeving ≈ **0%**."
  },
  {
    "id": "ppfc-24",
    "chapterId": "pers-6",
    "tag": "H6 · Genetica",
    "front": "3 soorten rGE",
    "back": "**Passief** (ouders), **Reactief/evocatief** (uitgelokte reactie), **Actief** (*niche-picking*)."
  },
  {
    "id": "ppfc-25",
    "chapterId": "pers-7",
    "tag": "H7 · Eysenck",
    "front": "ARAS: rustniveau vs. arousability",
    "back": "Herziening 1985: **géén** verschil in rust; wél in **arousability** bij matige stimulatie (*Geen 1984: 72 vs. 55 dB*)."
  },
  {
    "id": "ppfc-26",
    "chapterId": "pers-7",
    "tag": "H7 · Gray",
    "front": "BAS vs. BIS (RST)",
    "back": "**BAS** = gaspedaal, beloning, impulsiviteit (≈ E). **BIS** = rem, straf/onzekerheid, angst (≈ N)."
  },
  {
    "id": "ppfc-27",
    "chapterId": "pers-7",
    "tag": "H7 · Zuckerman",
    "front": "Sensatiezucht & MAO-richting",
    "back": "Hoge sensatiezucht = **LAAG MAO** (te weinig biochemische rem)! NL-norm: 17–19 zeer hoog."
  },
  {
    "id": "ppfc-28",
    "chapterId": "pers-7",
    "tag": "H7 · Cloninger",
    "front": "Cloninger’s 3 neurotransmitters",
    "back": "*Novelty seeking* = laag **dopamine** · *Harm avoidance* = **serotonine** · *Reward dependence* = laag **norepinefrine**."
  },
  {
    "id": "ppfc-29",
    "chapterId": "pers-7",
    "tag": "H7 · EEG",
    "front": "Frontale hersenasymmetrie & alfagolf",
    "back": "**Alfa = omgekeerde indicator!** Minder alfa links = méér linker activatie (positief/BAS). Trainbaar via mindfulness!"
  },
  {
    "id": "ppfc-30",
    "chapterId": "pers-8",
    "tag": "H8 · Evolutie",
    "front": "3 evolutionaire producten",
    "back": "**Adaptations** (geselecteerd), **by-products** (meeliftend) en **noise** (toeval)."
  },
  {
    "id": "ppfc-31",
    "chapterId": "pers-9",
    "tag": "H9 · Freud",
    "front": "Id, Ego, Superego (+ C6 brug)",
    "back": "**Id** = lust (*Actor*) · **Ego** = realiteit (*Agent*) · **Superego** = moraal (*Author*)."
  },
  {
    "id": "ppfc-32",
    "chapterId": "pers-9",
    "tag": "H9 · Freud",
    "front": "Projectie vs. displacement",
    "back": "*Projectie* = eigen gevoel aan een ander toeschrijven. *Displacement* = afreageren op een veiliger doelwit."
  },
  {
    "id": "ppfc-33",
    "chapterId": "pers-9",
    "tag": "H9 · Marcia",
    "front": "4 identiteitsstatussen (Marcia)",
    "back": "Diffusion (−/−), Foreclosure (−/+), Moratorium (+/−), Achievement (+/+)."
  },
  {
    "id": "ppfc-34",
    "chapterId": "pers-10",
    "tag": "H10 · Motieven",
    "front": "Alpha press vs. beta press",
    "back": "*Alpha* = objectieve situatie. *Beta* = subjectieve beleving (Murray)."
  },
  {
    "id": "ppfc-35",
    "chapterId": "pers-10",
    "tag": "H10 · Motieven",
    "front": "Impliciet (TAT) vs. expliciet (vragenlijst)",
    "back": "Correlatie ≈ **0**! Impliciet = spontaan langetermijngedrag; expliciet = bewuste keuzes."
  },
  {
    "id": "ppfc-36",
    "chapterId": "pers-10",
    "tag": "H10 · Humanisme",
    "front": "Carl Rogers’ 3 kerncondities",
    "back": "**Echtheid/congruentie**, **UPR** (*unconditional positive regard*) en **empathie**."
  },
  {
    "id": "ppfc-37",
    "chapterId": "pers-11",
    "tag": "H11 · Cognitie",
    "front": "Rotter’s formule",
    "back": "$BP = f(E, RV)$ — gedragspotentieel = functie van verwachting (*E*) en bekrachtigingswaarde (*RV*)."
  },
  {
    "id": "ppfc-38",
    "chapterId": "pers-11",
    "tag": "H11 · ASQ",
    "front": "Pessimistische attributiestijl (negatief event)",
    "back": "**Intern, stabiel, globaal** (optimist = *extern, instabiel, specifiek*). Bij positief event omgekeerd!"
  },
  {
    "id": "ppfc-39",
    "chapterId": "pers-11",
    "tag": "H11 · Mischel",
    "front": "CAPS `if… then…`",
    "back": "Stabiele persoonlijkheid uit zich in unieke **situatie × reactie-profielen** (*cognitive-affective units*)."
  },
  {
    "id": "ppfc-40",
    "chapterId": "pers-11",
    "tag": "C5 · Rorschach",
    "front": "Echte doel Rorschach-test",
    "back": "Ontworpen voor **denkstoornissen (schizofrenie)**, lage psychometrische autoriteit voor persoonlijkheid!"
  },
  {
    "id": "ppfc-41",
    "chapterId": "pers-12",
    "tag": "H12 · IQ",
    "front": "Gf vs. Gc (Cattell/CHC)",
    "back": "**Gf** (fluïde): nieuwe problemen oplossen. **Gc** (gekristalliseerd): opgebouwde kennis/taal."
  },
  {
    "id": "ppfc-42",
    "chapterId": "pers-12",
    "tag": "C5 · IQ",
    "front": "Big Five × IQ (Stanek & Ones, 2023)",
    "back": "**Openness** `r = 0,30–0,32` (verbaal > non-verbaal); **Neuroticism** `r = −0,10 tot −0,15`; **C** compenseert!"
  },
  {
    "id": "ppfc-43",
    "chapterId": "pers-12",
    "tag": "C5 · IQ",
    "front": "Zdanowski et al. (2021) — Ergodiciteit",
    "back": "Dagelijkse *within-person* schommeling van **`d = 1,00` (1 SD)**! Pas op met één losse meting."
  },
  {
    "id": "ppfc-44",
    "chapterId": "pers-13",
    "tag": "H13 · Welzijn",
    "front": "Anglim et al. (2020) variantie welzijn",
    "back": "Demografie = **10–15%** · Big Five-domeinen = **45%** · Facetten = **63%**."
  },
  {
    "id": "ppfc-45",
    "chapterId": "pers-14",
    "tag": "H14 · Zelf",
    "front": "3 pijlers van het Zelf",
    "back": "**Zelfconcept** (beschrijvend, TST), **zelfwaardering** (evaluatief) en **sociale identiteit** (publiek)."
  },
  {
    "id": "ppfc-46",
    "chapterId": "pers-14",
    "tag": "H14 · Higgins",
    "front": "Ideal self vs. Ought self discrepantie",
    "back": "*Ideal* → **verdriet/teleurstelling** (depressie). *Ought* → **angst/spanning** (angst)."
  },
  {
    "id": "ppfc-47",
    "chapterId": "pers-14",
    "tag": "C6 · Buss 1986",
    "front": "Fearful vs. self-conscious shyness",
    "back": "*Fearful* = 1e jr, klassiek. *Self-conscious* = 5e jr, operant; **zwakkere ToM = méér verlegenheid!**"
  },
  {
    "id": "ppfc-48",
    "chapterId": "pers-15",
    "tag": "C4 · Dijkstra",
    "front": "Dijkstra & Barelds (2008) datingresultaat",
    "back": "**86%** zegt *complementair*, maar impliciet/op apps wint **gelijksoortigheid**!"
  },
  {
    "id": "ppfc-49",
    "chapterId": "pers-15",
    "tag": "C4 · Bowen",
    "front": "Fusie vs. Emotional cut-off (ZD)",
    "back": "*Fusie* = jezelf wegcijferen (20%/5% PIV-pijn!). *Cut-off* = aanval/verdedigen/terugtrekken. Hulp: **IBCT** (3e gen. CGT)."
  },
  {
    "id": "ppfc-50",
    "chapterId": "pers-16",
    "tag": "H16 · Gender",
    "front": "Social role paradox (Schmitt 2008)",
    "back": "Sekseverschillen in de Big Five zijn juist *groter* in gendergelijke landen (55 culturen)."
  },
  {
    "id": "ppfc-51",
    "chapterId": "pers-17",
    "tag": "H17 · Cultuur",
    "front": "WEIRD-getallen",
    "back": "**96%** van de proefpersonen in topbladen uit slechts **12%** van de wereldbevolking."
  },
  {
    "id": "ppfc-52",
    "chapterId": "pers-17",
    "tag": "H17 · Cultuur",
    "front": "Evoked vs. transmitted culture",
    "back": "*Evoked* = geactiveerd door lokale ecologie. *Transmitted* = doorgegeven via opvoeding/waarden."
  },
  {
    "id": "ppfc-53",
    "chapterId": "pers-18",
    "tag": "C7 · Stress",
    "front": "Transactionele stress-regel (Lazarus)",
    "back": "Stress ontstaat bij **primary appraisal = JA** (bedreiging) **ÉN secondary appraisal = NEE** (niet aankunnen)."
  },
  {
    "id": "ppfc-54",
    "chapterId": "pers-19",
    "tag": "C7 · DSM-5-TR",
    "front": "ASPD-leeftijden & BPD-combinaties",
    "back": "ASPD: A **sinds 15**, B **vóór 15**. BPD: ≥5/9 = **256** combinaties (*Johansen et al., 2004*)."
  },
  {
    "id": "ppfc-55",
    "chapterId": "pers-19",
    "tag": "H19 · Diagnostiek",
    "front": "Schizoïde vs. ontwijkend · OCPD vs. OCD",
    "back": "*Schizoïde* = geen behoefte aan contact; *ontwijkend* = vreest afwijzing. *OCPD* = egosyntoon; *OCD* = egodystoon."
  }
];

export const persPsyConceptMap = {
  "nodes": [
    {
      "id": "pcm-intro",
      "label": "6 Domeinen & 3 Niveaus",
      "chapterId": "pers-1",
      "tier": 0,
      "summary": "Kluckhohn & Murray, trekken vs. mechanismen, Galenus & tentamenregels (34/50)."
    },
    {
      "id": "pcm-assess",
      "label": "Meten & COTAN/NIP",
      "chapterId": "pers-2",
      "tier": 0,
      "summary": "S/O/T/L-data, Smf, Barnum-effect, 7 COTAN-criteria & type-testkritiek."
    },
    {
      "id": "pcm-traits",
      "label": "Big Five / HEXACO / ACE",
      "chapterId": "pers-3",
      "tier": 0,
      "summary": "Lexicaal vs. FFM, Big Eight (2008), ACE (2010) & maturity principle."
    },
    {
      "id": "pcm-bio",
      "label": "Genetica & Fysiologie",
      "chapterId": "pers-7",
      "tier": 1,
      "summary": "h² = 2(r_MZ−r_DZ), rGE, Eysenck ARAS, Gray BIS/BAS, MAO− & EEG-alfa."
    },
    {
      "id": "pcm-psy",
      "label": "Freud, Erikson & Marcia",
      "chapterId": "pers-9",
      "tier": 1,
      "summary": "Id/Ego/Superego, afweer, 8 levensfasen & 4 identiteitsstatussen."
    },
    {
      "id": "pcm-mot",
      "label": "Motieven & Humanisme",
      "chapterId": "pers-10",
      "tier": 1,
      "summary": "Big Three (TAT vs. vragenlijst), SDT, Maslow, Flow & Rogers (UPR)."
    },
    {
      "id": "pcm-cog",
      "label": "Cognitie & CAPS",
      "chapterId": "pers-11",
      "tier": 2,
      "summary": "Kelly, Rotter (LoC), ASQ attributiestijl, Bandura, Dweck & if…then…"
    },
    {
      "id": "pcm-iq",
      "label": "IQ, Emotie & Ergodiciteit",
      "chapterId": "pers-12",
      "tier": 2,
      "summary": "CHC (Gf/Gc), O×IQ=.30, Flynn, Zdanowski d=1.00 & Anglim welzijn."
    },
    {
      "id": "pcm-self",
      "label": "Het Zelf & Identiteit",
      "chapterId": "pers-14",
      "tier": 2,
      "summary": "3 pijlers, Baumeisters 6 mythen, Higgins, Buss (1986) & Metzinger."
    },
    {
      "id": "pcm-rel",
      "label": "Relaties (Dijkstra C4)",
      "chapterId": "pers-15",
      "tier": 3,
      "summary": "Selectie/evocatie/manipulatie, 86% vs. impliciet, VSA, PEEP & Bowen ZD."
    },
    {
      "id": "pcm-cult",
      "label": "Gender & Cultuur",
      "chapterId": "pers-17",
      "tier": 3,
      "summary": "Hyde/Eagly, Schmitt paradox, WEIRD (96%/12%), evoked vs. transmitted."
    },
    {
      "id": "pcm-adj",
      "label": "Stress, Gezondheid & PD’s",
      "chapterId": "pers-19",
      "tier": 3,
      "summary": "Stress bucket, 5 modellen, FFM×gezondheid (2026) & DSM-5-TR Clusters."
    }
  ],
  "edges": [
    {
      "from": "pcm-intro",
      "to": "pcm-assess",
      "label": "vraagt om"
    },
    {
      "from": "pcm-intro",
      "to": "pcm-traits",
      "label": "ordent"
    },
    {
      "from": "pcm-assess",
      "to": "pcm-traits",
      "label": "meet"
    },
    {
      "from": "pcm-traits",
      "to": "pcm-bio",
      "label": "30–50% h²"
    },
    {
      "from": "pcm-intro",
      "to": "pcm-psy",
      "label": "binnenwereld"
    },
    {
      "from": "pcm-psy",
      "to": "pcm-mot",
      "label": "drijft"
    },
    {
      "from": "pcm-bio",
      "to": "pcm-cog",
      "label": "voedt"
    },
    {
      "from": "pcm-cog",
      "to": "pcm-iq",
      "label": "maximum vs. typical"
    },
    {
      "from": "pcm-mot",
      "to": "pcm-self",
      "label": "groei & doelen"
    },
    {
      "from": "pcm-psy",
      "to": "pcm-self",
      "label": "Actor/Agent/Author"
    },
    {
      "from": "pcm-cog",
      "to": "pcm-self",
      "label": "zelfschema’s"
    },
    {
      "from": "pcm-self",
      "to": "pcm-rel",
      "label": "Bowen ZD"
    },
    {
      "from": "pcm-traits",
      "to": "pcm-rel",
      "label": "N− & E−"
    },
    {
      "from": "pcm-traits",
      "to": "pcm-cult",
      "label": "ACE / Etic–Emic"
    },
    {
      "from": "pcm-bio",
      "to": "pcm-cult",
      "label": "evoked culture"
    },
    {
      "from": "pcm-rel",
      "to": "pcm-adj",
      "label": "VSA & stress"
    },
    {
      "from": "pcm-bio",
      "to": "pcm-adj",
      "label": "kwetsbaarheid"
    }
  ]
};
