// Warm, patient, from-zero explanations ("lieve docent") for Chapters: ch-8, ch-9, ch-10, ch-11
export const chaptersPart3 = [
  // CHAPTER 8 — 12.2
  {
    id: 'ch-8',
    number: 11,
    title: '12.2 Contrasten, Bonferroni & ANOVA Power',
    subtitle: 'Geplande vergelijkingen ψ, terugtransformeren, multipele paren & niet-centrale F',
    estimatedMinutes: 70,
    sourceRefs: ['Samenvatting 12.2 (pp. 43–48)'],
    summary:
      'Stel: je One-Way ANOVA is klaar en nu wil je precies weten **wélke** groepen van elkaar verschillen! Daar zijn twee nette manieren voor, en het verschil ertussen is superbelangrijk:\n- Heb je **vóóraf** (op basis van theorie, *vóór* het zien van je data) een specifieke vraag bedacht? Dan maak je een **gepland contrast ($\\psi$)**. Volgens de belangrijke regel uit het boek (12.2) mag je dat toetsen **óók als de omnibus $F$-toets niet significant was** — en het heeft zelfs *hogere power*!\n- Wil je **achteraf alle tweetallen** met elkaar vergelijken? Dan gebruik je **Bonferroni** (meestal pas *nadat* de omnibus $F$-toets significant was, en altijd tweezijdig) zodat je geen lawine aan valse alarmen krijgt.',
    intuition:
      'Zie een **contrast** als een ouderwetse **balansweegschaal**: aan de ene kant leg je een groep (of het gemiddelde van meerdere groepen) met positieve gewichtjes, aan de andere kant de groep waarmee je vergelijkt met negatieve gewichtjes. Omdat de weegschaal eerlijk moet zijn, tellen alle gewichtjes ($a_i$) samen altijd netjes op tot **$0$** ($\\sum a_i = 0$).\n\nEn een heerlijk geruststellend weetje: de *grootte* van de gewichtjes verandert de $t$-toets niet! Of je $(0.5, 0.5, -1)$ kiest of $(-1, -1, 2)$, de factor 2 valt in $t = c / SE_c$ helemaal tegen zichzelf weg. Waarom hebben we dan **Bonferroni** nodig? Stel je hebt $I = 20$ groepen (dat zijn $190$ paren!) en doet 190 losse toetsen bij $\\alpha = 0.05$ terwijl er eigenlijk niets aan de hand is: dan verwacht je door puur toeval **$0.05 \\times 190 = 9.5$ (9 à 10) valse positieven**! Bonferroni voorkomt dat door onze strengheid eerlijk over alle paren te verdelen.',
    sections: [
      {
        heading: '8.1 Letterweergave & Karl Popper’s logische valkuil',
        body: 'In wetenschappelijke artikelen (zoals de Facebook-studie) zie je vaak kleine hoofdletters naast groepsgemiddelden staan. Groepen die *niet* significant van elkaar verschillen, delen dezelfde letter:\n- Groep 4 (`2.615ᴬ`), Groep 2 (`2.585ᴬ`), Groep 1 (`2.518ᴬ`), Groep 3 (`2.405ᴬ,ᴮ`), Groep 5 (`1.600ᴮ`).\n\nKijk eens naar dat grappige paradoxje: Groep 1 verschilt niet van Groep 3 (allebei `A`), en Groep 3 verschilt niet van Groep 5 (allebei `B`), maar **Groep 1 verschilt wél van Groep 5**! Hoe kan dat? Omdat statistiek nooit *gelijkheid bewijst*! “Niet significant verschillen” betekent alleen: *“onze steekproef had net te weinig bewijs om deze twee groepen zeker uit elkaar te houden”* — het betekent niet dat hun echte gemiddelden exact gelijk zijn.',
      },
      {
        heading: '8.2 Power van de One-Way ANOVA',
        body: 'De **power** van een toets is de kans dat je een echt bestaand verschil tussen groepen ook werkelijk oppikt (en $H_0$ terecht verwerpt). Die power hangt in One-Way ANOVA af van precies **vier dingen**: (1) je strengheid $\\alpha$, (2) de ruis in de populatie $\\sigma$, (3) de steekproefgroottes $n_i$, en (4) hoe ver de verwachte groepsgemiddelden echt uit elkaar liggen (de specifieke $H_a$). Omdat ANOVA daarvoor de **niet-centrale $F$-verdeling** gebruikt, heb je software nodig om power uit te rekenen.\n\nIn het leesvaardigheidsvoorbeeld ($I = 3$, $n = 10$ per groep, $\\alpha = 0.05$, $\\sigma = 7$, verwachte gemiddelden `40, 48, 42`): **JMP** berekent **61%** power (op basis van alle drie exacte gemiddelden), terwijl **Minitab** (worst-case met alleen het grootste verschil `8`) **57%** geeft. Wil je van 61% naar een mooie **90% power** klimmen? Dan moet je je totale steekproef bijna verdubbelen ($N = 30 \\rightarrow N = 57$)!',
      },
    ],
    formulas: [
      {
        name: 'Contrast ($\\psi$) & Standaardfout ($SE_c$)',
        latex: 'c = \\sum a_i \\bar{x}_i \\; (\\sum a_i = 0), \\qquad SE_c = s_p \\sqrt{\\sum \\frac{a_i^2}{n_i}}, \\qquad t = \\frac{c}{SE_c} \\; (df = DFE)',
        explanation: 'Je maakt eerst de contrastschatting **$c$** door elk groepsgemiddelde met zijn gewicht **$a_i$** te vermenigvuldigen en op te tellen (check altijd eerst: $\\sum a_i = 0$!). Voor de standaardfout **$SE_c$** pak je de gepoolde SD **$s_p = \\sqrt{MSE}$** en vermenigvuldig je die met de wortel van de **gekwadrateerde gewichtjes** gedeeld door de groepsgroottes (**$a_i^2 / n_i$**). Delen geeft je $t$-statistiek met $df = DFE$. *(Tip: als je alle $a_i$ vermenigvuldigt met 2, veranderen $|t|$ en de tweezijdige $p$ niet — alleen het betrouwbaarheidsinterval schaalt mee!)*',
        whenToUse: 'Wanneer je vooraf één specifieke theoretische vergelijking wilt toetsen tussen (combinaties van) groepsgemiddelden.',
      },
      {
        name: 'Aantal paren & Paarsgewijze Bonferroni-toets',
        latex: 'm = \\frac{I(I-1)}{2}, \\qquad t_{ij} = \\frac{\\bar{x}_i - \\bar{x}_j}{s_p\\sqrt{\\frac{1}{n_i} + \\frac{1}{n_j}}}, \\qquad \\alpha_{\\text{per}} = \\frac{\\alpha}{m}',
        explanation: 'Bij $I$ groepen zijn er **$m = \\frac{I(I-1)}{2}$** unieke tweetallen (in de collegeslides heet dat getal **$k$**). In plaats van elke toets op $\\alpha = 0.05$ te beoordelen, deelt Bonferroni de foutmarge eerlijk door $m$: elke losse toets moet nu strenger zijn (**$\\alpha / m$**). In SPSS/JASP vermenigvuldigt de computer juist de ruwe $p$-waarde met $m$ (afgekapt op `1.000`). En let op: we gebruiken de gepoolde **$s_p$** over *álle* $I$ groepen, wat meer power geeft dan losse tweegroep-$t$-toetsen.',
        whenToUse: 'Wanneer je alle paren groepsgemiddelden met elkaar wilt vergelijken (meestal ná een significante omnibus $F$-toets).',
      },
    ],
    keyTakeaways: [
      '**Vooraf geplande contrasten mogen altijd — ook zonder significante omnibus $F$ — en hebben hogere power.** Omdat je je vraag precies richt op één theoretisch verschil, hoef je niet eerst te wachten tot $F$ significant wordt. Het 95%-BI is $c \\pm t^* SE_c$ met $t^*$ uit $t(DFE)$.',
      '**Na een worteltransformatie ($\\sqrt{\\text{tijd}}$) moet je de BI-grenzen terugkwadrateren.** Doe je dat niet, dan interpreteer je het interval in “wortelminuten” in plaats van gewone minuten — dat levert altijd verwarring op!',
      '**De gepoolde $s_p$ over álle $I$ groepen geeft meer power.** Je gebruikt meer informatie (grotere $DFE$), waardoor je echte verschillen sneller kunt opsporen dan met losse 2-groep-$t$-toetsen.',
      '**Simultane Bonferroni-BI’s werken als een duidelijke ja/nee-check.** Bij $(\\bar{x}_i - \\bar{x}_j) \\pm t^{**} s_p \\sqrt{1/n_i + 1/n_j}$ verschillen twee groepen significant **dan en slechts dan als $0$ buiten dit interval ligt!**',
    ],
    lectureHighlights: [
      {
        lectureRef: 'College 9',
        title: 'Kans-kapitalisatie, contrast-schaling & error bars',
        intro: 'In College 9 wijst de docent je heel rustig op drie fijne nuances rond vergelijken van groepen — inclusief de foutieve manier waarop veel mensen naar *error bars* in grafieken kijken!',
        points: [
          '**Trap niet in error bars in means plots!** Als je twee grafiekbalkjes met foutbalken (*error bars*) naast elkaar ziet, zijn dat **géén verschiltoets**! Software baseert die foutbalken op gepoolde $s_p$ ($df = n - I$) of eigen $s_i$ ($df = n_i - 1$), en ze laten dus alleen de onzekerheid van **één groep** zien — niet van het *verschil* tussen twee groepen.',
          '**Notatie & exacte kans-kapitalisatie:** de slides gebruiken **$k = \\frac{1}{2}I(I-1)$** (het boek gebruikt $m$). De exacte kans op minstens één Type I-fout bij $k$ ongecorrigeerde toetsen is **$1 - (1 - \\alpha)^k$**. Check maar bij $I = 4$ groepen: $k = 6$ paren $\\Rightarrow 1 - 0.95^6 = \\mathbf{0.265}$ (26.5% kans op vals alarm in plaats van 5%!).',
          '**Contrastcoëfficiënten schalen — let op het BI!** Vermenigvuldig je $(1, -1, 0)$ met 2 naar $(2, -2, 0)$? Dan blijven je **$t$-statistiek en $p$-waarde identiek**, maar jouw **betrouwbaarheidsinterval voor $\\psi$ wordt wél twee keer zo breed**!',
          '**Bonferroni-BI met de hand is echte tentamenstof:** gebruik $t^{**} = t_{(\\alpha/k)/2}$ bij $df = DFE$ (dankzij de Bonferroni-ongelijkheid $P(\\ge 1 \\text{ Type I}) \\le k \\cdot \\frac{\\alpha}{k} = \\alpha$). En let op de collegetiming: *post hoc* vergelijkingen doe je pas **nadat** de omnibus $F$-toets significant is.',
          '**Wood et al. (2012, multitasking tijdens college, $I=7, N=145$):** $F(6,138)=2.55, p=0.0227, s_p=0.12$. Het contrast *off-task vs. Paper-and-Pencil* geeft $c=-0.05, SE_c=0.0295, t=-1.69$ (eenzijdig $p=0.047$). Het Bonferroni-BI voor $\\mu_7 - \\mu_3$ ($k=21, t^{**}=3.09$) is **$(-0.04;\\; 0.20)$**.',
        ],
        examTip: 'Zo pak je een Bonferroni-vraag kalm aan: reken eerst het aantal paren **$k = \\frac{I(I-1)}{2}$** uit (bij $I = 7$ dus $k = 21$), deel $\\alpha$ door $k$ en dan door $2$ voor tweezijdig (**$(\\alpha/k)/2$**), en zoek **$t^{**}$** op in de $t$-tabel bij $df = DFE$!',
      },
    ],
    practicalNotes: [
      {
        practicalRef: 'Practicum 9',
        title: '5 ingebouwde contrasten & handmatige contrast-BI’s (Allen et al., 1991)',
        intro: 'In Practicum 9 werk je met een superleuke, beroemde psychologiestudie (`Allen et al., 1991`): verlaagt het hebben van een **vriendin** of je **hond** naast je de hartslag tijdens een stressvolle taak? Je leert ook hoe JASP ingebouwde contrasten aanbiedt zodat je geen typfouten maakt.',
        jaspSteps: 'Ga naar `ANOVA → ANOVA`, open **`Contrasts`**, selecteer `CONDIT`, kies **`Helmert`** in de dropdown en vink **`Confidence intervals`** aan. Voor de Bonferroni post-hoc test: open `Post Hoc Tests`, sleep `CONDIT` erin en kies onder `Correction` **`Bonferroni`**.',
        points: [
          '**`Allen et al. (1991)` ($N = 45, n_i = 15, df_E = 42, MSE = 84.793 \\Rightarrow s_p = 9.208$):** bij `Control`, `Friend` en `Pet` levert `Helmert` twee contrasten op: $\\psi_1(1, -0.5, -0.5)$ met $c_1 = 0.12$ en 95%-BI $(-5.76;\\; 6.00)$, en $\\psi_2(0, 1, -1)$ met $c_2 = 17.84$ en 95%-BI $(11.04;\\; 24.64)$! Grappig: `Friend` verhoogt de hartslag met ~9 bpm (je wilt presteren voor je vriendin!), terwijl `Pet` hem met ~9 bpm verlaagt — samen heffen ze elkaar in $c_1$ dus bijna exact op!',
          '**De 5 ingebouwde contrasttypen in JASP:** *Deviation* (elk niveau vs. grand mean), *Simple* (elk niveau vs. één vaste referentie, bv. control), *Difference / Reverse Helmert* (vs. gemiddelde van *vorige* niveaus), *Helmert* (vs. gemiddelde van *volgende* niveaus), en *Repeated* (elk niveau vs. het *eerstvolgende*).',
          '**Pas op voor een gemene PDF-typfout (Practicum 9.2.4)!** In de reader staat $SE_c = s_p\\sqrt{\\sum a_i / n_i}$ — daar zijn ze het **kwadraat** op $a_i$ vergeten! Zonder kwadraat zou je noemer zelfs $0$ worden! Gebruik altijd **$SE_c = s_p\\sqrt{\\sum a_i^{\\mathbf{2}} / n_i}$**.',
        ],
      },
    ],
    psychologyExample: {
      title: 'Facebook-studie ($I = 5, n = 21, N = 105$, $\\sqrt{\\text{tijd}}$)',
      scenario: 'Na een worteltransformatie van de gespendeerde tijd op Facebook krijgen we vijf groepsgemiddelden: Pos Vrouw `2.518`, Pos Man `2.585`, Neg Vrouw `2.405`, Neg Man `2.615` en Neutraal `1.600`. De ANOVA geeft $F(4, 100) = 4.55, P = 0.002$ en $s_p = \\sqrt{0.8295} = 0.911$.',
      interpretation: 'Kijk hoe netjes de drie analyses naast elkaar liggen:\n- **Contrast A (negatief vs. positief):** $c_1 = -0.0415, SE = 0.1988, t = -0.21, p = 0.8341$ (niet significant).\n- **Contrast B (negatief vs. neutraal):** $c_2 = 0.91, SE = 0.2435, t = 3.74, p = 0.0003$. Met $t^* = 1.984$ is het 95%-BI $(0.43;\\; 1.39)$ in $\\sqrt{\\text{min}}$ — en **gekwadrateerd** geeft dat **$(0.18;\\; 1.93)$ minuten**!\n- **Bonferroni ($m = 10$ paren, $t^{**} = 2.871$):** alleen paren met de neutrale Groep 5 halen $|t| \\ge 2.871$ (bijv. $t_{25} = 3.50$; maar $t_{12} = -0.24$ en $t_{23} = 0.64$ niet).',
    },
    commonPitfalls: [
      '**Vergeten te checken of $\\sum a_i = 0$ bij een contrast.** Als de gewichtjes niet op 0 uitkomen, vergelijk je helemaal geen eerlijke balans.',
      '**Een interval in $\\sqrt{\\text{minuten}}$ niet terugkwadrateren.** Kwadrateer altijd zowel de ondergrens als de bovengrens om weer echte minuten te krijgen.',
      '**Bij een eenzijdig contrast zomaar $p_{\\text{tweezijdig}} / 2$ doen.** Check altijd eerst of jouw $c$ wel de *voorspelde* kant op wijst!',
    ],
    selfChecks: [
      {
        question: 'Wat gebeurt er met $t$ en de tweezijdige $p$-waarde als je de contrastcoëfficiënten $(0.5, 0.5, -1)$ vervangt door $(-1, -1, 2)$?',
        answer: 'Je hoeft niet opnieuw te rekenen! De teller **$c$** wordt precies $-2\\times$ zo groot, en de noemer **$SE_c$** wordt precies $2\\times$ zo groot. Die factor 2 valt in de deling volledig tegen elkaar weg: $t$ klapt alleen van teken om ($-t$), en de tweezijdige $p$-waarde blijft **exact hetzelfde**! *(Alleen het BI voor $\\psi$ verandert mee!)*',
      },
    ],
  },

  // CHAPTER 9 — 13.1
  {
    id: 'ch-9',
    number: 12,
    title: '13.1 Two-Way ANOVA: Model & Interactieplots',
    subtitle: '3 voordelen, gepoolde s_p, marginale gemiddelden & de 3 vormen van interactie',
    estimatedMinutes: 60,
    sourceRefs: ['Samenvatting 13.1 (pp. 49–53)'],
    summary:
      'In de echte psychologie werkt bijna niets helemaal los van elkaar: het effect van een therapie kan bijvoorbeeld afhangen van iemands leeftijd, of het effect van cafeïne van iemands slaaptekort. Daarom onderzoekt **Two-Way ANOVA** **twee categorische factoren tegelijk** (Factor A met $I$ niveaus, Factor B met $J$ niveaus → samen $I \\times J$ cellen). Je wint daar maar liefst drie dingen mee: je bent **efficiënter**, je hebt **minder ruis (hogere power)** én je ontdekt **interacties** die een losse One-Way ANOVA nooit kan zien!',
    intuition:
      'Het allerfijnste hulpmiddel bij Two-Way ANOVA is een simpele **interactieplot**. Je zet de ene factor op de horizontale $x$-as en tekent voor elk niveau van de tweede factor een gekleurde lijn. Daarna kijk je heel rustig:\n- Lopen de lijnen **parallel** (ongeveer evenwijdig)? Heerlijk eenvoudig! Dan is er **geen interactie**: het effect van Factor A is in elke groep van B hetzelfde.\n- Lopen de lijnen **niet parallel** (waaieren ze uit elkaar, of **kruisen** ze zelfs als een **X**)? Dan is er **wél interactie**: het effect van Factor A *hangt af* van Factor B! Leg een interactie op het tentamen altijd rustig in gewone woorden uit aan de hand van de lijnen.',
    sections: [
      {
        heading: '9.1 De drie smaken van interactie & twee versies van elke plot',
        body: 'Elke Two-Way ANOVA heeft **twee mogelijke interactieplots** (je mag kiezen welke factor je op de $x$-as zet — beide grafieken vertellen precies hetzelfde verhaal!). In experimenten houd je elke cel even groot ($n_{ij}$ gelijk: een *gebalanceerd design*); in observationeel onderzoek (zoals Starbucks) verschillen celgroottes vaak.\n\nIn de ANOVA-tabel splitsen we de variatie tussen de $IJ$ cellen (`SSG`) netjes in drie stukken: **$SSG = SSA + SSB + SSAB$** (dus $SSAB = SSG - SSA - SSB$), en bij de vrijheidsgraden geldt **$DFAB = (IJ - 1) - (I - 1) - (J - 1) = (I - 1)(J - 1)$**.\n\nOnthoud deze **drie klassieke vormen van interactie**:\n1. **Verschil in omvang** (*NHANES frisdrank 2010 vs. 2016*): beide lijnen hebben precies dezelfde vorm (piek bij adolescenten), maar de kloof tussen 2010 en 2016 is bij adolescenten ruim **4× groter** (`78.6` kcal) dan bij preadolescenten (`17.3` kcal) en volwassenen (`26.6` kcal).\n2. **Divergerende profielen** (*Lunchen in groepen*): op het werk schiet de lunchduur omhoog naarmate de groep groter wordt (`12.6 → 44.0` min), maar in een fastfoodrestaurant vlakt het na 2 personen af (`10.7 → 18.2 → 21.9` min).\n3. **Kruisende interactie** (*Muziek-synchronisatie*): Fransen houden beter maat op Franse muziek (`950 vs. 750`), terwijl Tunesiërs beter maat houden op Tunesische muziek (`1090 vs. 760`). De lijnen kruisen als een grote **X** — de hoofdeffecten middelen elkaar dan bijna weg!',
      },
    ],
    formulas: [
      {
        name: 'Two-Way ANOVA model & vrijheidsgraden',
        latex: 'x_{ijk} = \\mu_{ij} + \\epsilon_{ijk}, \\quad DFE = N - IJ, \\quad DFA = I-1, \\quad DFB = J-1, \\quad DFAB = (I-1)(J-1)',
        explanation: 'De letters staan voor: **$i$** = niveau van Factor A, **$j$** = niveau van Factor B, en **$k$** = de $k$-de persoon binnen die specifieke cel. **$IJ$** is het totale aantal cellen (bijv. in een $2 \\times 3$-design heb je $6$ cellen). Controleer jezelf altijd even: $DFA + DFB + DFAB$ moet exact gelijk zijn aan **$IJ - 1$**, en tel je daar $DFE = N - IJ$ bij op, dan krijg je $N - 1$!',
        whenToUse: 'Bij elke $I \\times J$ Two-Way ANOVA om de structuur en alle vrijheidsgraden van het model te checken.',
      },
      {
        name: 'Gepoolde variantie over alle cellen ($s_p^2$)',
        latex: 's_p^2 = \\frac{\\sum (n_{ij} - 1) s_{ij}^2}{\\sum (n_{ij} - 1)} = \\frac{SSE}{N - IJ}',
        explanation: 'Net als bij One-Way ANOVA bundelen we de spreiding van *alle* cellen tot één gedeelde schatting van de ruis $\\sigma^2$. Ongelijke celgroottes ($n_{ij}$) zijn hierbij gelukkig **geen probleem**, want elke cel weegt netjes met $(n_{ij} - 1)$. Check weer even de vuistregel: $s_{\\max} < 2 s_{\\min}$!',
        whenToUse: 'Wanneer je de gezamenlijke standaarddeviatie $\\sigma$ wilt schatten in een Two-Way ANOVA.',
      },
    ],
    keyTakeaways: [
      '**Drie grote voordelen boven twee losse One-Way ANOVA’s:** (1) **Efficiëntie** (je hebt maar de helft zoveel proefpersonen en tijd nodig), (2) **Lagere ruis / hogere power** (de variatie van Factor B verhuist van `RESIDUAL` naar `FIT`!), en (3) **Interacties ontdekken** (zoals Calcium × Vitamine D).',
      '**Elke cel heeft een eigen gemiddelde $\\mu_{ij}$.** Met $IJ$ cellen en $1$ gedeelde spreiding $\\sigma$ heeft het model $IJ + 1$ parameters en blijft er $DFE = N - IJ$ over.',
      '**De opsplitsing is heel symmetrisch.** $SSG = SSA + SSB + SSAB$ en $DFAB = (I - 1)(J - 1)$ — de vrijheidsgraden van de interactie zijn letterlijk het product van die van Factor A en Factor B.',
      '**Pas op voor hoofdeffecten bij een kruisende interactie.** Als twee lijnen als een X kruisen (zoals de Franse en Tunesische muziek), verbergen losse hoofdeffecten het echte verhaal.',
    ],
    lectureHighlights: [
      {
        lectureRef: 'College 10 (deel 1)',
        title: 'Ongewogen marginal means & SS Type III',
        intro: 'Bij Two-Way ANOVA met *ongelijke* groepsgroottes (een ongebalanceerd design) gebeurt er iets waar je even alert op moet zijn. De docent legt in College 10 heel helder uit hoe JASP en SPSS dat oplossen — zodat jij nooit verrast wordt!',
        points: [
          '**Marginale gemiddelden zijn *unweighted means* (ongewogen gemiddelden)!** Stel Groep 1 ($n = 50$) heeft gemiddelde `10` en Groep 2 ($n = 100$) heeft gemiddelde `20`. Het *gewogen* gemiddelde van iedereen samen zou `16.7` zijn, maar het **marginal mean** is simpelweg **$(10 + 20) / 2 = \\mathbf{15.0}$**! Alleen bij gelijke celgroottes zijn ze gelijk.',
          '**Wat doet software bij een ongebalanceerd design?** Dan telt $SST$ niet meer op één unieke manier op. De standaardinstelling (*default*) in zowel **JASP als SPSS** is daarom **`SS Type III`**. Streef bij je eigen onderzoek dus altijd naar een *balanced design*.',
          '**Pas op voor het dubbele woord “Factor”:** in ANOVA betekent *factor* een **categorische predictor** (zoals conditie of geslacht). In factoranalyse (later in je studie) betekent het juist een **continue latente dimensie** (zoals Extraversie).',
        ],
        examTip: 'Vraagt het tentamen om een *marginal mean*? Reken dat dan altijd uit als het **gewone (ongewogen) gemiddelde** van de celgemiddelden in die rij of kolom — tenzij de vraag letterlijk om een gewogen gemiddelde vraagt.',
      },
    ],
    practicalNotes: [
      {
        practicalRef: 'Practicum 10 (10.1–10.2)',
        title: 'Twee-weg data verkennen & SD-vuistregel (Eysenck, 1974)',
        intro: 'In het eerste deel van Practicum 10 ga je rustig op verkenning in de klassieke geheugenstudie van **Eysenck (1974)**: onthouden jongeren en ouderen woorden beter als ze ze dieper verwerken (van oppervlakkig *Counting* tot diep *Imagery* en *Intentional*)?',
        jaspSteps: 'Controleer helemaal bovenaan in JASP eerst dat zowel `age` als `process` het icoon **Nominal** hebben! Ga daarna naar `ANOVA → ANOVA → Descriptives Plots`: zet `process` op de `Horizontal axis`, `age` bij `Separate lines`, en vink `Display Error bars` aan.',
        points: [
          '**`Eysenck 1974.jasp` ($2 \\times 5$ design, $n = 10$ per cel, $N = 100$):** let meteen goed op de spreiding! De SD’s lopen op van **`1.434`** (`Younger–Counting`) tot **`4.502`** (`Older–Imagery`) — een ratio van **`3.14`**, wat duidelijk boven de vuistregel `2` uitkomt!',
          '**Kijktip:** één overzichtelijke **means plot** laat een interactiepatroon tien keer sneller en duidelijker zien dan een rij losse boxplots.',
        ],
      },
    ],
    psychologyExample: {
      title: 'Starbucks 2×2 ($N = 100$) & NHANES frisdrank',
      scenario: 'Een observationele Starbucks-studie bekijkt het aantal extra aankopen/calorieën per klanttype (*Light* vs. *Heavy*) en dranktype (*Regular* vs. *Added*): Light/Regular ($n=27, \\bar{x}=4.56, s=1.75$), Light/Added ($n=19, \\bar{x}=5.74, s=1.19$), Heavy/Regular ($n=23, \\bar{x}=5.00, s=1.79$), Heavy/Added ($n=31, \\bar{x}=5.19, s=1.91$).',
      interpretation: 'Eerst checken we de SD-vuistregel: $1.91 < 2 \\times 1.19 = 2.38$ (helemaal prima!). De vrijheidsgraden zijn $DFE = 100 - 4 = 96$, en met $SSE = 285.048$ krijgen we $s_p^2 = 2.969 \\Rightarrow s_p \\approx 1.72$. Door *klantstatus* als tweede factor mee te nemen daalt de onverklaarde ruis en stijgt de power. Tip: open het **Two-Way ANOVA Lab** om beide versies van de interactieplot live te zien!',
    },
    commonPitfalls: [
      '**Naïef een hoofdeffect interpreteren terwijl de lijnen als een X kruisen.** Zeggen “Tunesiërs houden beter maat” klopt niet als ze op Franse muziek juist minder goed scoren!',
      '**Alleen opschrijven “de interactie is significant”.** Beschrijf altijd in gewoon Nederlands *hoe* de lijnen lopen (wie gaat harder omhoog, waar kruisen ze?).',
    ],
    selfChecks: [
      {
        question: 'In een $3 \\times 4$ Two-Way ANOVA met in totaal $N = 60$ studenten: wat zijn $DFA$, $DFB$, $DFAB$ en $DFE$?',
        answer: 'Lekker systematisch uitrekenen:\n- **$DFA = 3 - 1 = 2$**\n- **$DFB = 4 - 1 = 3$**\n- **$DFAB = 2 \\times 3 = 6$** (check samen: $2 + 3 + 6 = 11 = 12 - 1$!)\n- **$DFE = 60 - (3 \\times 4) = 60 - 12 = 48$** (check totaal: $11 + 48 = 59 = N - 1$!).',
      },
    ],
  },

  // CHAPTER 10 — 13.2
  {
    id: 'ch-10',
    number: 13,
    title: '13.2 Two-Way ANOVA: Inferentie & Praktische Significantie',
    subtitle: 'Gebalanceerd design, 3 F-toetsen, marginale effecten & s_p-check',
    estimatedMinutes: 60,
    sourceRefs: ['Samenvatting 13.2 (pp. 54–57)'],
    summary:
      'Nu we de Two-Way ANOVA-grafieken goed kunnen lezen, zetten we de stap naar het **echte toetsen**! In een **gebalanceerd design** (elke cel precies even groot, dus gelijke $n_{ij}$) splitsen zowel de vrijheidsgraden als de kwadratensommen kaarsrecht op: **`SST = SSA + SSB + SSAB + SSE`**. Daarmee krijg je in één analyse maar liefst **drie aparte $F$-toetsen**: voor hoofdeffect A, hoofdeffect B én de interactie AB. En net zo belangrijk: we checken naast de $p$-waarde ook altijd de **praktische significantie via $s_p$**.',
    intuition:
      'Bij een hele grote steekproef — zoals de **$N = 800$** proefpersonen in de hartslagstudie — is de statistische power enorm. Daardoor wordt zelfs een piepkleine interactie-afwijking van **$\\pm 3$ slagen per minuut** al heel netjes significant ($p = 0.0066$)! Is dat in een ziekenhuis of sportpraktijk nou een wereldverschil?\n\nDeel die `3` maar eens rustig door de typische spreiding binnen elke cel ($s_p = 15.56$ bpm): dan krijg je **$0.19$ SD**. Zo zie je in één seconde het verschil tussen *statistisch significant* (waarschijnlijk geen puur toeval) en *praktisch belangrijk* (groot genoeg om in het echt iets uit te maken)!',
    sections: [
      {
        heading: '10.1 Het 6-stappenplan voor de hartslagstudie (2 × 2, N = 800)',
        body: 'Loop dit schema één keer rustig mee — dan kun je voortaan elke Two-Way ANOVA-tabel met vertrouwen invullen en uitleggen:\n\n1. **DF checken**: $I = 2$ (Sex), $J = 2$ (Group), $n = 200$ per cel $\\Rightarrow DFA = 1, DFB = 1, DFAB = 1, DFE = 796, DFT = 799$ (check: $1 + 1 + 1 + 796 = 799$!).\n2. **SS & MS berekenen**: $SS_{\\text{Sex}} = 45030$, $SS_{\\text{Group}} = 168432.08$, $SS_{\\text{Int}} = 1794$, $SSE = 192729.83$, $SST = 407985.92$. De gedeelde ruis is $MSE = 192729.83 / 796 = 242.1229$ ($s_p = \\sqrt{242.1229} = 15.56$).\n3. **Drie $F$-toetsen uitvoeren** (allemaal $F(1, 796)$): $F_{\\text{Sex}} = 185.98$, $F_{\\text{Group}} = 695.65$, en **$F_{\\text{Int}} = 7.41$** ($p = 0.0066$).\n4. **$R^2$ uitrekenen**: totale model-SS $= 45030 + 168432.08 + 1794 = 215256.09$. Delen door $407985.92$ geeft $R^2 = 0.5276$ (**52.8%** verklaarde variantie!).\n5. **Assumpties checken**: $s_{\\max} / s_{\\min} = 17.100 / 12.499 = 1.37 < 2$ (prima!) plus een rechte normale kwantielplot.\n6. **Effectgroottes & praktische significantie**: het hoofdeffect Group is $139 - 109.98 = 29.02$ bpm; Sex is $131.9925 - 116.9875 = 15.01$ bpm. Binnen Control is het sekseverschil $18$ bpm; binnen Runners $12$ bpm → de afwijking van het gemiddelde verschil ($15$) is **$\\pm 3$ bpm**, en $3 / 15.56 \\approx \\mathbf{0.19\\text{ SD}}$!',
      },
      {
        heading: '10.2 Let op de drukfout in de originele cursus-PDF!',
        body: 'Wat scherp dat jouw samenvatting deze opspoorde: op pagina 12 van de originele cursus-PDF staat bij het hoofdeffect *Sex* per ongeluk een **plusteken** in plaats van een **minteken** tussen de twee marginale gemiddelden. Het is uiteraard gewoon een **verschil** ($131.9925 - 116.9875 = 15.005 \\approx 15.01$ bpm).',
      },
    ],
    formulas: [
      {
        name: 'De drie F-toetsen (gebalanceerd design)',
        latex: 'F_A = \\frac{MSA}{MSE}, \\quad F_B = \\frac{MSB}{MSE}, \\quad F_{AB} = \\frac{MSAB}{MSE}, \\quad R^2 = \\frac{SS_{\\text{Model}}}{SS_{\\text{Total}}}',
        explanation: 'Elk effect krijgt zijn eigen $F$-toets, en het fijne is dat ze allemaal dezelfde noemer (**$MSE = s_p^2$**) gebruiken: de ruis *binnen* de cellen. Onthoud de vaste volgorde: kijk **altijd eerst naar $F_{AB}$** (de interactie), omdat die bepaalt hoe je de hoofdeffecten $F_A$ en $F_B$ eerlijk mag uitleggen!',
        whenToUse: 'Wanneer je een volledige Two-Way ANOVA-tabel wilt invullen, toetsen en interpreteren.',
      },
      {
        name: 'Praktische significantie van een interactie-afwijking',
        latex: '\\frac{\\text{interactie-afwijking}}{s_p}, \\qquad s_p = \\sqrt{MSE}',
        explanation: 'Door het ruwe verschil (bijvoorbeeld `3` hartslagen) te delen door de typische spreiding binnen elke groep (**$s_p$**), krijg je een maat in **standaarddeviaties** — helemaal vergelijkbaar met een effectgrootte! Zo prik je feilloos door een “kunstmatig significante” $p$-waarde bij een gigantische steekproef heen.',
        whenToUse: 'Om bij een grote steekproef ($N$) nuchter te checken of een statistisch significant effect ook inhoudelijk groot genoeg is.',
      },
    ],
    keyTakeaways: [
      '**Toets de interactie ($F_{AB}$) ALTIJD EERST!** Een sterke interactie verandert de betekenis van de hoofdeffecten. Bovendien kun je elke interactie op twee even goede manieren verwoorden (bijv. *Control–Runner verschil `32` vs. `26`* óf *Female–Male verschil `18` vs. `12`*).',
      '**Bij een ongebalanceerd design tellen de `DF`’s nog altijd netjes op.** Ongelijke celgroottes zorgen ervoor dat de kwadratensommen ($SS$) niet meer zuiver optellen tot $SST$, maar $DFA + DFB + DFAB + DFE = DFT$ blijft áltijd exact kloppen!',
      '**Combineer significantie altijd met $s_p$-schaal.** Deel het effect of de interactie-afwijking door $s_p = \\sqrt{MSE}$ om te zien hoeveel SD’s het echt voorstelt.',
      '**Herken de softwarelabels.** In **JMP** is `Whole Model` gewoon de One-Way ANOVA over alle $IJ$ cellen (negeer die; gebruik de 3 `Effect Tests`!), en `Tabulate All` SD (`22.597`) is níet $s_p$ (`15.56`). **Excel** gebruikt *Sample, Columns, Interaction, Error Within*; **Minitab** gebruikt *Adj SS / Adj MS*.',
    ],
    lectureHighlights: [
      {
        lectureRef: 'College 10 (deel 2)',
        title: 'JASP Two-Way ANOVA & Smart Shopping Carts',
        intro: 'In het tweede deel van College 10 laat de docent je zien hoe je een echte Two-Way ANOVA in JASP opzet aan de hand van een grappige consumentenpsychologie-studie (*slimme winkelwagentjes* die live laten zien wat je boodschappen kosten!).',
        points: [
          '**De JASP-route stap voor stap:** ga naar `ANOVA >> Classical ANOVA`, sleep je twee `Fixed Factors` (`FEEDBACK`, `BUDGET`) en je `Dependent Variable` (`AMOUNT`) erin. Vink meteen aan: `Descriptive statistics`, `Q-Q plot of residuals`, `Descriptive plots` (factor 1 op x-as, factor 2 bij separate lines, + error bars), en `Marginal means`.',
          '**Smart Shopping Carts (van Ittersum et al., 2013, $2 \\times 2, N = 194$):** Budget/Feedback `33.137`, Budget/No-Feedback `30.315`, No-Budget/Feedback `35.117`, No-Budget/No-Feedback `40.005`. De **interactie** is heel duidelijk significant ($F(1,190) = 16.177, p < 0.001$): zonder feedback geven mensen mét budget juist *minder* uit (`-2.82`), terwijl mensen *zonder* budget juist flink *meer* uitgeven (`+4.89`)! Hoofdeffect BUDGET: $F(1,190) = 37.057, p < 0.001$ (`31.726` vs. `37.561`).',
          '**Fijn om te weten wat níet in Stats2 zit:** formele contrasten en post-hoc toetsen ná een Two-Way ANOVA én de effectmaten **$\\eta^2, \\eta_p^2, \\omega^2$** komen pas in **Statistiek 3**!',
          '**Kleine formulekaart-hint:** $b_1 = r_{xy}\\frac{s_y}{s_x}$ staat wél op de formulekaart, maar het handige speciale geval $b_1^* = r_{xy}$ (bij enkelvoudige regressie) staat er *niet* apart op.',
        ],
        examTip: 'Zodra de interactie significant is, vertellen de *marginal means* nooit het hele verhaal — beschrijf altijd netjes **beide profielen apart** (bijv. het effect van *geen feedback* binnen Budget vs. binnen No-Budget).',
      },
    ],
    practicalNotes: [
      {
        practicalRef: 'Practicum 10 (10.3–10.5)',
        title: 'Two-Way ANOVA-tabel & gepoolde vs. aparte groeps-BI’s (Eysenck, 1974)',
        intro: 'In het tweede deel van Practicum 10 maak je de complete `Eysenck 1974`-analyse af, en leer je een mooie nuance over welke standaardfout je gebruikt als de groepsspreidingen behoorlijk verschillen.',
        jaspSteps: 'In `ANOVA → ANOVA → Descriptives Plots` zet je `Display error bars` op **`Standard error`** (zo zie je netjes de onzekerheid rond elk celgemiddelde).',
        points: [
          '**Nuance bij de SD-vuistregel:** in Eysenck zijn de cellen klein ($n = 10$). Dan schommelen steekproef-SD’s door toeval veel sterker! Omdat alle drie de $F$-toetsen een piepkleine $p < .001$ opleveren, blijft verwerpen van $H_0$ meestal toch heel verdedigbaar.',
          '**Masson & Loftus (2003) — gepoolde vs. aparte BI’s:** bij gelijke varianties gebruik je in een figuur één gepoolde $s_p = \\sqrt{MSE}$. Maar bij een **ernstige schending** van homoscedasticiteit (zoals in Eysenck, waar de SD-ratio `3.14` is!) zijn **aparte groeps-BI’s** (met eigen $s_i$) veel eerlijker.',
          '**Wat de interactie in Eysenck vertelt:** bij *Younger* blijft het aantal onthouden woorden stijgen tot `19.30` (`Intentional`), terwijl *Older* piekt bij `Imagery` (`13.40`) en daarna zelfs iets terugzakt (`12.00`).',
        ],
      },
    ],
    psychologyExample: {
      title: 'Hartslagstudie — speel ermee in het Two-Way ANOVA Lab!',
      scenario: 'De vier celgemiddelden ($n = 200$ per cel, $s_p = 15.56$): Female Control `148.0`, Female Runners `116.0`, Male Control `130.0`, Male Runners `104.0`.',
      interpretation: 'Ga even naar het tabblad **Interactieve Labs → Two-Way ANOVA & Interactie** en kies de preset *Hartslag (§13.2)*. Dan zie je alle exacte $F$-waarden, $R^2$ en `0.19 SD` live! Probeer nu eens de schuifregelaar voor $n$ omlaag te slepen van `200` naar `30` — je ziet de interactie voor je ogen uit de significantie verdwijnen!',
    },
    commonPitfalls: [
      '**In JMP naar de *Whole Model* $F$-toets kijken.** Gebruik altijd de **3 losse *Effect Tests*** (Factor A, Factor B, Interactie AB).',
      '**Bij grote $N$ een $p = 0.0066$ meteen “een groot, belangrijk effect” noemen.** Check eerst hoeveel SD’s het is ($3 / 15.56 = 0.19$ SD → statistisch echt, maar praktisch vrij klein!).',
    ],
    selfChecks: [
      {
        question: 'In een $2 \\times 2$ tabel met $N = 800$ heb je $SS_{\\text{Sex}} = 45030$, $DF = 1$ en $MSE = 242.1229$. Wat is $F_{\\text{Sex}}$?',
        answer: 'Twee korte stapjes: eerst $MS_{\\text{Sex}} = 45030 / 1 = 45030$, en daarna delen door de ruis: $F_{\\text{Sex}} = 45030 / 242.1229 = \\mathbf{185.98}$.',
      },
      {
        question: 'Een Two-Way ANOVA rapporteert $F(5, 32)$ voor dosering, $F(2, 32)$ voor muizengroep en $F(10, 32)$ voor interactie. Hoeveel doseringsniveaus en muizengroepen zijn er?',
        answer: 'Altijd even `$+ 1$` doen! Dosering: $I = 5 + 1 = \\mathbf{6}$ niveaus. Muizengroep: $J = 2 + 1 = \\mathbf{3}$ groepen. Snelle controle voor de interactie: $5 \\times 2 = 10$ — klopt precies!',
      },
    ],
  },

  // CHAPTER 11 — Bayesiaanse Statistiek & Good/Bad Statistics (College 11)
  {
    id: 'ch-11',
    number: 14,
    title: '14. Bayesiaanse Statistiek & Good/Bad Statistics (QRP’s)',
    subtitle: 'Regel van Bayes, Beta-Binomial, Cromwell’s rule, John et al. (2012) & replicatiecrisis',
    estimatedMinutes: 75,
    sourceRefs: ['College 11 (47 slides)', 'Van de Schoot et al. (2014) + errata', 'Simmons et al. (2011)', 'John et al. (2012)'],
    summary:
      'Welkom bij het laatste — en eigenlijk heel vernieuwende! — hoofdstuk van Statistiek 2. Tot nu toe deden we *frequentistische* statistiek (kijken wat er op de lange duur gebeurt als je een experiment eindeloos herhaalt). In College 11 maak je kennis met **Bayesiaanse statistiek** (zo’n 79% van het college), waarin we onze *voorkennis* (**prior**) heel natuurlijk combineren met *nieuwe data* (**likelihood**) tot een *bijgestelde overtuiging* (**posterior**). En als waardige afsluiter bespreken we **Good & Bad Statistics / twijfelachtige onderzoekspraktijken (QRP’s)** (ca. 16% van het college), zodat je voortaan precies ziet hoe eerlijke, betrouwbare psychologische wetenschap eruitziet.',
    intuition:
      'Eigenlijk denk jij in het dagelijks leven allang Bayesiaans! Stel dat je denkt dat een nieuwe koffiebar waarschijnlijk best goed is (**prior**). Na je eerste lauwe cappuccino (**data / likelihood**) stel je dat beeld een beetje naar beneden bij (**posterior**). Na twintig geweldige espresso’s weegt je eigen ervaring veel zwaarder dan je eerste indruk!\n\nWiskundig is de **posterior** daarom altijd een **gewogen compromis** tussen je prior en je data — dus de mediaan van de posterior ligt **altijd** netjes tussen de mediaan van de prior en die van de likelihood in. En één gouden levensles (**Cromwell’s rule**): zeg in je prior nooit met 100% koppigheid “onmogelijk” (`0`) of “zeker weten” (`1`), want dan kan *geen enkele* hoeveelheid nieuw bewijs je ooit nog van gedachten laten veranderen!',
    sections: [
      {
        heading: '11.1 Regel van Bayes — een voorwaardelijke kans netjes omdraaien',
        body: 'In het echte leven verwarren mensen bijna altijd $P(A \\mid B)$ met $P(B \\mid A)$ (bijvoorbeeld: *“de kans dat een zieke positief test”* is héél iets anders dan *“de kans dat iemand met een positieve test echt ziek is”*!). De **Regel van Bayes** draait die pijl heel eerlijk om:\n\n$$P(A \\mid B) = \\frac{P(B \\mid A) \\cdot P(A)}{P(B)}$$\n\nKijk eens hoe vriendelijk die breuk wordt met het voorbeeld **Regen & File**: stel $P(\\text{Regen}) = 0.30$ (op 30% van de dagen regent het), $P(\\text{File}) = 0.25$ (op 25% van de dagen is er file), en $P(\\text{File} \\mid \\text{Regen}) = 0.50$ (als het regent, is er in de helft van de gevallen file). Vandaag sta je in de file — hoe groot is dan de kans dat het regent?\n\n$$P(\\text{Regen} \\mid \\text{File}) = \\frac{0.50 \\times 0.30}{0.25} = \\frac{0.15}{0.25} = \\mathbf{0.60 = 60\\%}$$',
      },
      {
        heading: '11.2 Beta-Binomial updating — gewoon optellen!',
        body: 'Dit is misschien wel het vriendelijkste rekentrucje van het hele vak! Wanneer je een kans onderzoekt met maar twee uitkomsten (zoals *Kop/Munt* of *succes/mislukking*), kies je als prior een **Beta-verdeling**: $\\text{Beta}(\\alpha_0, \\beta_0)$. Je mag $\\alpha_0$ en $\\beta_0$ stiekem lezen als *denkbeeldige eerdere successen en mislukkingen*! (Bij $\\text{Beta}(1, 1)$ is de prior volkomen plat/neutraal.)\n\nDoe je daarna $n$ nieuwe experimenten met **$k$ successen** en **$m = n - k$ mislukkingen**, dan tel je die er gewoon rechtstreeks bij op:\n\n$$\\text{Posterior} = \\text{Beta}(\\alpha_0 + k,\\; \\beta_0 + m)$$\n\nLaten we een klassieke tentamenvraag samen doen: je prior is **$\\text{Beta}(9, 7)$** en na de data is je posterior **$\\text{Beta}(27, 17)$**. Hoeveel experimenten zijn er dan uitgevoerd?\n- Aantal successen: $k = 27 - 9 = \\mathbf{18}$\n- Aantal mislukkingen: $m = 17 - 7 = \\mathbf{10}$\n- Totaal aantal experimenten: **$n = 18 + 10 = \\mathbf{28}$!**\n\nTip: schuif zelf even met de prior- en dataschuiven in **Interactieve Labs → Bayes & Fisher Z** om de posterior-curve live te zien bewegen!',
      },
      {
        heading: '11.3 Good & Bad Statistics: QRP’s, Replicatiecrisis & Trust but Verify',
        body: 'Soms gaat onderzoek niet mis door een rekenfoutje, maar door **twijfelachtige onderzoekspraktijken** (*Questionable Research Practices*, QRP’s) — vaak niet eens uit kwade wil, maar omdat onderzoekers héél graag een mooi, significant resultaat ($p < 0.05$) willen publiceren. Dit zijn de bekendste QRP’s (met de schokkende anonieme percentages uit *John, Loewenstein & Prelec, 2012*):\n\n- **Optional stopping (`56%`)**: data in kleine batches verzamelen, steeds even naar de $p$-waarde spieken en stoppen zodra $p < 0.05$ is. Door al dat tussentijdse spieken (*data peeking*) blaas je de kans op een **Type I-fout** (vals alarm) flink op!\n- **HARKing (`27%`)**: *Hypothesizing After the Results are Known* — geen hypothese vooraf hebben, eerst kijken wat er toevallig significant is, en dan achteraf doen alsof dat altijd al jouw voorspelling was (*“Grumpy old men”*).\n- **Overige QRP’s**: niet alle afhankelijke variabelen rapporteren (**`64%` — de allerhoogste!**), selectief alleen gelukte studies melden (**`46%`**), outliers schrappen enkel omdat $p$ daardoor lager wordt (**`38%`**), niet alle condities melden (**`28%`**), $p$ stiekem naar beneden afronden (**`22%`**), en pure fraude/data vervalsen (**`1%`**).\n- **Wat is géén QRP?** Twee heel sterk correlerende variabelen **netjes samenvoegen vanwege multicollineariteit** — dat is gewoon gezond, verantwoord statistisch vakmanschap!\n\nDe **Circle of Science** (*Munafò et al., 2017*) en vijf mooie oplossingen (**“Trust but verify”**) helpen de psychologie weer gezonder maken: (1) betere methodologische training, (2) **Open Science** (data & code delen), (3) **Pre-registratie** (je plan vooraf vastleggen), (4) **Replicatie-onderzoek**, en (5) **Meta-analyses**.',
        calloutTitle: '🎓 College 11 — Twee-munten kansboom & Cromwell’s rule',
        calloutBody: 'Stel in een zak zitten twee munten: munt $C_1$ is eerlijk ($P(\\text{Kop}) = 0.5$) en munt $C_2$ is verzwaard ($P(\\text{Kop}) = 0.9$). Je pakt blind een munt ($50\%$ kans elk) en gooit **Kop**. De totale kans op Kop is $(0.5)(0.5) + (0.5)(0.9) = 0.25 + 0.45 = 0.70$. Dus de kans dat je eigenlijk de eerlijke munt vast had is $P(C_1 \\mid \\text{Kop}) = 0.25 / 0.70 = \\mathbf{0.36}$ (de data hebben je geloof van `0.50` naar `0.36` bijgesteld!). Onthoud daarbij **Cromwell’s rule**: zet een prior nooit op exact `0` of `1`, want dan kan geen enkele worp je oordeel meer veranderen.',
      },
    ],
    formulas: [
      {
        name: 'Regel van Bayes',
        latex: 'P(A \\mid B) = \\frac{P(B \\mid A)\\,P(A)}{P(B)}',
        explanation: 'Deze formule keert de voorwaardelijke kans netjes om. **$P(A)$** is je **prior** (hoe gewoon is $A$ vooraf?), **$P(B \\mid A)$** is de **likelihood** (hoe goed past jouw observatie $B$ bij $A$?), en **$P(B)$** (de *marginal likelihood*) deelt alles zodat de kansen weer eerlijk optellen tot $1$.',
        whenToUse: 'Wanneer je de omgekeerde kans wilt weten: je ziet een observatie $B$ (file, positieve test, Kop) en zoekt de kans op de oorzaak $A$ (regen, ziekte, munt).',
      },
      {
        name: 'Beta-Binomial Update',
        latex: '\\text{Beta}(\\alpha_0, \\beta_0) + (k, m) \\longrightarrow \\text{Beta}(\\alpha_0 + k,\\, \\beta_0 + m), \\qquad n = k + m',
        explanation: 'Bij binaire experimenten (succes of mislukking) tel je de waargenomen successen **$k$** gewoon op bij $\\alpha_0$, en de mislukkingen **$m$** bij $\\beta_0$. Het totale aantal uitgevoerde experimenten **$n$** vind je dus door *beide* verschillen op te tellen: $(\\alpha_{\\text{post}} - \\alpha_0) + (\\beta_{\\text{post}} - \\beta_0)$.',
        whenToUse: 'Bij elke Bayesiaanse vraag over proporties/munten waarbij je een Beta-prior bijwerkt met nieuwe tellingen.',
      },
    ],
    keyTakeaways: [
      '**De mediaan van de posterior ligt altijd tussen prior en likelihood in.** Omdat de posterior een gewogen compromis is tussen jouw voorkennis en je nieuwe data, kan hij nooit voorbij allebei schieten.',
      '**Beta-Binomial updating is puur optellen.** Vergeet bij de vraag “hoeveel experimenten?” niet om *zowel* de extra successen $k$ als de extra mislukkingen $m$ op te tellen ($n = k + m$).',
      '**Likelihood is géén kansverdeling — en vermijd prior 0 of 1.** Voor een vaste $\\theta$ (rij in een tabel) tellen de binomiale kansen netjes op tot 1; voor vaste data (kolom) **niet**! En dankzij **Cromwell’s rule** zet je een prior nooit op exact 0 of 1.',
      '**Optional stopping blaast de Type I-fout op.** Telkens stoppen zodra $p < 0.05$ voelt slim, maar zorgt ervoor dat je veel te vaak een vals effect “ontdekt”.',
      '**HARKing is de schietschijf achteraf om de pijlen tekenen.** Schrijf je hypothesen altijd eerlijk *vóórdat* je naar de data kijkt (bijv. via pre-registratie).',
    ],
    lectureHighlights: [
      {
        lectureRef: 'College 11',
        title: 'Bayesiaanse basis, Cromwell & Good/Bad Statistics',
        intro: 'College 11 geeft je een helder en verrassend nuchter overzicht van twee grote thema’s: hoe Bayesiaans denken verschilt van wat je tot nu toe leerde (*Van de Schoot et al., 2014*), en hoe we de psychologie betrouwbaar houden in het licht van de replicatiecrisis.',
        points: [
          '**Frequentistisch vs. Bayesiaans (Van de Schoot et al., 2014, Tabel 1):** bij frequentistisch is kans een *langetermijnfrequentie* (parameters zijn vast, zonder kansverdeling). Bij Bayesiaans is kans een *subjectieve relatieve waarschijnlijkheid* (en parameters krijgen wél een kansverdeling!). Vergelijk daarom goed **Confidence interval** (over herhaalde steekproeven) vs. **Credibility interval** (direct kans over $\\theta$).',
          '**JASP-route:** ga naar `FREQUENCIES >> Bayesian Binomial Test`, zet `Test value` op $\\theta = 0.5$ en vink de plot *Prior and Posterior* aan. (Fijne opluchting: de **Bayes Factor** blijft in Stats2 nog buiten beschouwing!)',
          '**De 3 soorten priors & de vorm van Beta($a, b$):** een prior kan *objective* (neutraal/uniform, $a = b = 1$), *subjective* (eigen expertkennis) of *empirical* (eerder onderzoek) zijn. Hoe groter $a + b$, hoe sterker en gepiekter je overtuiging vooraf. En **marginal likelihood** $p(\\text{data})$ zorgt ervoor dat de posterior weer netjes optelt tot 1.',
          '**John, Loewenstein & Prelec (2012) — exacte QRP-prevalenties:** niet alle DV’s melden (**`64%`**), $n$ aanpassen / stopping (**`56%`**), selectief studies melden (**`46%`**), outliers schrappen voor lagere $p$ (**`38%`**), niet alle condities (**`28%`**), HARKing (**`27%`**), $p$ naar beneden afronden (**`22%`**), en data vervalsen (**`1%`**).',
          '**Replicatiecrisis & 5 oplossingen (“Trust but verify”):** beroemde studies die moeilijk of niet repliceerden zijn o.a. *Ego-Depletion, Power Posing, Mozart Effect, Marshmallow Test* en *Stanford Prison Experiment*. De 5 oplossingen: methodologische training, **Open Science**, **Pre-registratie**, **Replicatie** en **Meta-analyses**.',
        ],
        examTip: 'Nog één keer alles over jouw tentamen op een rij: **28 meerkeuzevragen (4 opties)**, digitale tabellen en formulekaart, en **alleen de digitale rekenmachine**! **Belangrijke errata bij Van de Schoot (2014):** schrap op p. 849 de zin *‘, assuming that the alternative hypothesis about that parameter is true’*!',
      },
    ],
    practicalNotes: [
      {
        practicalRef: 'Practicum 11',
        title: 'Mammogram (Bayes), sequentieel updaten & credible vs. confidence interval',
        intro: 'In het allerlaatste practicum ervaar je aan den lijve waarom Bayesiaans denken zo verhelderend is — zowel met een medisch screeningvoorbeeld (*Mammogram*) dat bijna ieders intuïtie op de proef stelt, als met een munt-experiment in JASP (`coin.csv` en `coin2.csv`).',
        jaspSteps: 'Ga naar `Frequencies → Bayesian Binomial Test`, zet `Test value` op $\\theta = 0.5$, en vink **`Prior and Posterior`** aan. Test Cromwell’s rule eens zelf door bij `Alt. Hypothesis` voor `> Test value` of `< Test value` te kiezen: de andere helft wordt dan volledig afgesneden! *(Negeer de Bayes Factors in Stats2.)*',
        points: [
          '**`coin.csv` ($N = 22, x = 15$) vs. `coin2.csv` ($N = 220, x = 150$):** met JASP’s neutrale default prior $\\text{Beta}(1, 1)$ krijg je bij `coin.csv` **$\\text{Beta}(16, 8)$** (mediaan **`0.67`**, 95%-CrI **`0.471–0.836`**). Bij `coin2.csv` ($10\\times$ zoveel worpen!) krijg je **$\\text{Beta}(151, 71)$**: de mediaan blijft mooi rond **`0.67`**, maar het interval wordt veel **smaller en preciezer**!',
          '**Lindley’s regel (1970):** *“Today’s posterior is tomorrow’s prior.”* Of je nu elke muntworp één voor één verwerkt of alle 22 worpen tegelijk invoert, je komt wiskundig op exact dezelfde posterior uit!',
          '**Credible vs. Confidence interval — het allerbelangrijkste verschil:** bij een 95% **credible interval** mag je eindelijk wél zeggen: *“er is **95% kans** dat $\\theta$ tussen `0.471` en `0.836` ligt.”* Bij een 95% **confidence interval** moet je zeggen: *“bij vaak herhalen dekt 95% van de berekende intervallen de vaste $\\theta$.”*',
          '**Het verrassende mammogram-resultaat (11.1):** als borstkanker zeldzaam is ($0.8\\%$ prevalentie), geeft zelfs een heel goede test ($90\\%$ sensitiviteit, $7\\%$ valse positieven) bij een positieve uitslag toch nog maar liefst **$90.6\\%$ kans op een vals positief**!',
        ],
      },
    ],
    psychologyExample: {
      title: 'Regen & File + Prior P(Y > 10) = 0.25',
      scenario: 'Stel jouw eerlijke prior-inschatting vooraf is $P(Y > 10) = 0.25$. Vervolgens trek je een steekproef van $n = 25$ waarnemingen — en die liggen allemaal onder de 10. Wat gebeurt er nu met je posterior-kans op $Y > 10$?',
      interpretation: 'Die 25 lage metingen zijn stevig tegenbewijs, dus jouw overtuiging dat $Y > 10$ **daalt fors onder de $0.25$**. Maar omdat je prior in het begin niet exact $0$ was, wordt de a posteriori kans ook **niet magisch exact $0$** — zij ligt netjes ergens **tussen $0$ en $0.25$**!',
    },
    commonPitfalls: [
      '**Bij $\\text{Beta}(9, 7) \\rightarrow \\text{Beta}(27, 17)$ alleen $27 - 9 = 18$ antwoorden.** Let op: `18` is alleen het aantal *successen* $k$. Voor het totaal aantal experimenten tel je ook de mislukkingen ($17 - 7 = 10$) mee → **$n = 28$**!',
      '**Denken dat twee sterk correlerende variabelen samenvoegen een QRP is.** Helemaal niet — dat is juist een nette, eerlijke manier om multicollineariteit aan te pakken.',
      '**Antwoorden dat de posterior kans exact 0 wordt na 25 metingen $< 10$.** Zo werkt Bayesiaans updaten niet: een positieve prior blijft altijd een klein stukje ruimte openhouden (tussen $0$ en $0.25$).',
    ],
    selfChecks: [
      {
        question: 'Een onderzoeker heeft als prior $\\text{Beta}(5, 5)$ en vindt na het verzamelen van nieuwe data als posterior $\\text{Beta}(17, 13)$. Hoeveel successen, mislukkingen en experimenten zijn er geweest?',
        answer: 'Lekker simpel aftrekken en optellen:\n- **Successen ($k$):** $17 - 5 = \\mathbf{12}$\n- **Mislukkingen ($m$):** $13 - 5 = \\mathbf{8}$\n- **Totaal aantal experimenten ($n$):** $12 + 8 = \\mathbf{20}$!',
      },
    ],
  },
];
