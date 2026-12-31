// Warm, patient, from-zero explanations ("lieve docent") for Chapters: ch-0, ch-25, ch-27, ch-1, ch-2
export const chaptersPart1 = [
  // CHAPTER 0 — Opfrisser Statistiek 1 (College 0)
  {
    id: 'ch-0',
    number: 1,
    title: '0. Opfrisser Statistiek 1 (College 0)',
    subtitle: 'CLT, universeel toets-/BHI-sjabloon, pooled t-test & toetskeuze-roadmap Stats2',
    estimatedMinutes: 40,
    sourceRefs: ['College 0 - Overzicht Stats1 (29 slides)', 'M&M H1–9 (voorkennis)'],
    summary:
      'Welkom! Haal eerst even rustig adem — Statistiek 2 lijkt soms een enorme berg nieuwe formules, maar eigenlijk bouwen we heel geduldig verder op een paar basisideeën uit Statistiek 1. In dit eerste hoofdstuk lopen we die rustig vanaf nul door: het verschil tussen de **populatie** (alle mensen over wie we iets willen weten) en onze **steekproef** (de kleinere groep die we echt hebben gemeten), de **Centrale Limietstelling**, en hoe één simpel sjabloon *elke* hypothesetoets en *elk* betrouwbaarheidsinterval in dit hele vak stuurt. Als je dit hoofdstuk snapt, sta je meteen veel steviger in de rest van de cursus.',
    intuition:
      'Veel studenten raken overweldigd omdat elke statistische toets een andere naam en een andere formule lijkt te hebben. Laten we dat geheim meteen verklappen: dat is maar schijn! *Elke* toets in Statistiek 1 én Statistiek 2 is eigenlijk dezelfde simpele vraag:\n\n**“Hoe ver ligt wat ik in mijn steekproef heb gevonden weg van wat ik zou verwachten als er niets aan de hand was — gemeten in stapjes van normale toevalsruis?”**\n\nIn formuletaal schrijf je dat als **(geschat effect − nulwaarde) / standaardfout**. En een betrouwbaarheidsinterval is precies dezelfde bouwsteen, alleen andersom: je start bij jouw schatting en zet daar een marge van toevalsruis links en rechts naast (**schatting ± kritieke waarde × standaardfout**). Alleen het *soort* verdeling ($z$, $t$ of $F$) en het recept voor die standaardfout ($SE$) veranderen per onderzoeksvraag.',
    sections: [
      {
        heading: '0.1 Van Statistiek 1A en 1B naar Statistiek 2 — wat verandert er precies?',
        body: 'In **Statistiek 1A** leerde je hoe je data netjes beschrijft (gemiddelde, standaarddeviatie, grafieken) en hoe steekproevengemiddelden zich gedragen als je steeds opnieuw mensen zou trekken (**steekproevenverdeling** en de **Centrale Limietstelling**).\n\nIn **Statistiek 1B** ging je echte vragen toetsen met hooguit één of twee groepen of variabelen: klopt een gemiddelde met een normgetal ($z$- of $t$-toets voor 1 groep)? Verschillen twee groepen van elkaar (de *pooled* $t$-toets voor 2 gemiddelden)? Of verschillen twee of meer proporties (met de $\\chi^2$-toets)?\n\nIn **Statistiek 2** zetten we de stap naar de echte psychologische praktijk, waar gedrag *bijna nooit* door één ding wordt veroorzaakt. Je onderzoekt nu **meer dan twee variabelen tegelijk** en leert omgaan met **confounding** (verstorende derde variabelen). Denk bijvoorbeeld aan het collegevoorbeeld van *Lepp et al. (2014)*: hangt veel smartphonegebruik samen met meer angst, lagere cijfers en minder levenstevredenheid — of speelt daar nog iets anders mee? Of aan alcohol en sterfte, waarbij je eerst eerlijk wilt corrigeren voor leeftijd. Dat soort rijke vragen beantwoorden we in dit vak met **regressie**, **correlatie-inferentie**, **ANOVA** en **Bayesiaanse statistiek**.',
        calloutTitle: 'Even geruststelling voor je begint',
        calloutBody: 'Voel je totaal niet schuldig als je sommige stukjes uit Stats1 een beetje vergeten bent — dat is heel normaal na een vakantie of ander blok. Neem hier gewoon even de tijd om de kernbegrippen op te frissen; daarna vallen alle nieuwe hoofdstukken veel makkelijker op hun plek.',
      },
      {
        heading: '0.2 De Centrale Limietstelling (CLT) — waarom we met klokcurven mogen rekenen',
        body: 'In het echte leven zijn psychologische scores lang niet altijd netjes klokvormig. Denk aan inkomen, reactietijden of het aantal alcoholconsumpties per week: de meeste mensen scoren laag of gemiddeld, en een klein groepje schiet heel ver naar rechts uit (een *scheve verdeling*).\n\nGelukkig helpt de **Centrale Limietstelling** (*Central Limit Theorem*, CLT) ons enorm. Stel je voor dat je niet één persoon meet, maar steeds een groep van $n$ mensen neemt en daar het gemiddelde $\\bar{Y}$ van uitrekent. Doe je dat duizenden keren, dan vormen al die groepsgemiddelden samen wél een mooie, symmetrische **normale klokcurve** — *ongeacht hoe gek of scheef de oorspronkelijke populatie ook was*, zolang je steekproefgrootte $n$ maar groot genoeg is.\n\nIn symbolen schrijven we dat als $\\bar{Y} \\approx N(\\mu, \\sigma / \\sqrt{n})$:\n- **$\\bar{Y}$** is het steekproefgemiddelde (dat elke keer een beetje schommelt).\n- **$\\mu$** (spreek uit: *mu*) is het echte, onbekende gemiddelde in de hele populatie; daar zitten alle steekproefgemiddelden netjes omheen.\n- **$\\sigma / \\sqrt{n}$** (spreek uit: *sigma gedeeld door wortel n*) is de **standaardfout**: hoeveel zo’n gemiddelde gemiddeld wiebelt. Omdat we delen door $\\sqrt{n}$, wordt die wiebelmarge steeds kleiner zodra je meer proefpersonen onderzoekt.',
      },
      {
        heading: '0.3 Het universele recept voor elke toets en elk betrouwbaarheidsinterval',
        body: 'Elke keer als je een **hypothesetoets** uitvoert, volg je hetzelfde **universele toetssjabloon** uit College 0 en stel je twee concurrerende verhalen op:\n- **$H_0$ (nulhypothese)**: het saaie verhaal — *“er is geen effect, geen verschil, geen verband”* (bijvoorbeeld $\\mu_1 = \\mu_2$ of $\\beta_1 = 0$).\n- **$H_a$ (alternatieve hypothese)**: jouw verwachting — *“er is wél een verschil”* (`≠`, tweezijdig) of specifiek groter/kleiner (`>` of `<`, eenzijdig).\n\nDaarna reken je één toetsingsgrootheid uit: je neemt wat je in je data ziet (**estimate**), trekt daar de nulwaarde van af, en deelt dat door de **standaardfout ($SE$)**. De **$p$-waarde** vertelt je vervolgens: *“als $H_0$ echt waar zou zijn, hoe groot is dan de kans dat ik door puur toeval een minstens zo extreem getal vind?”* Is die kans heel klein (meestal onder $\\alpha = 0.05$), dan geloven we $H_0$ niet meer en verwerpen we hem.\n\nBij een **betrouwbaarheidsinterval (BHI)** geef je geen ja/nee-antwoord, maar een eerlijk bereik van plausibele waarden: **schatting ± foutmarge** (*margin of error* = kritieke waarde × $SE$). Er zijn precies **drie knoppen** waarmee je die foutmarge smaller (preciezer) kunt maken:\n1. **Een lager betrouwbaarheidsniveau $C$ kiezen** (bijvoorbeeld 90% in plaats van 95%): je durft iets meer risico te nemen, dus de kritieke waarde ($z^*$ of $t^*$) wordt kleiner.\n2. **Een grotere steekproef $n$ verzamelen**: meer informatie betekent minder onzekerheid, dus de $SE$ krimpt (via $1/\\sqrt{n}$).\n3. **Een kleinere spreiding $SD$ hebben**: als mensen minder uit elkaar liggen (of je meetnauwkeuriger meet), zit er minder ruis in je data.',
        calloutTitle: 'Belangrijke taaltip voor het tentamen!',
        calloutBody: 'Hoe leg je een 95%-betrouwbaarheidsinterval zoals $(4.3;\\; 8.9)$ **correct** uit? In de klassieke (frequentistische) statistiek is het echte populatiegemiddelde $\\mu$ één vast, onbekend getal — het springt niet heen en weer! Zeg dus **nooit**: *“de kans dat $\\mu$ in $(4.3;\\; 8.9)$ ligt is 95%.”* Zeg wél: **“Als we dit onderzoek heel vaak opnieuw zouden doen, zou ongeveer 95% van al die berekende intervallen de echte waarde $\\mu$ bevatten.”** *(Grappig detail: pas in Hoofdstuk 14 bij Bayesiaanse statistiek kom je het **credible interval** tegen, waarbij je wél over kans op $\\theta$ mag praten!)*',
      },
      {
        heading: '0.4 Welke toets gebruik je wanneer in Statistiek 2?',
        body: 'Het fijne aan College 0 is dat je direct een heldere kaart krijgt van het hele vak. Bewaar dit overzicht als kompas terwijl je de volgende hoofdstukken leest:\n\n- **Regressie (H10.1, H10.2, H11.1, H11.2)**: je wilt een **getal** voorspellen ($y$) uit één of meer andere variabelen ($x$). Om te checken of het **hele model** samen beter voorspelt dan zomaar het gemiddelde, gebruik je een **$F$-toets**. Om **één specifieke helling of intercept** ($b_j$) te toetsen, gebruik je een **$t$-toets**.\n- **Correlatie (H10.2 & College 3)**: je wilt weten hoe sterk twee variabelen samenhangen ($\\rho$). Voor de standaardvraag $H_0: \\rho = 0$ gebruik je een **$t$-toets**. Wil je toetsen tegen een **andere** waarde dan nul (zoals $H_0: \\rho = 0.30$ of $0.50$), dan móét je met de hand **Fisher’s $Z$-transformatie** gebruiken (een **$z$-toets**).\n- **ANOVA (H12.1, H12.2, H13.1, H13.2)**: je vergelijkt gemiddelden van **drie of meer groepen**. Voor de vraag *“verschilt er überhaupt ergens iets tussen al die groepen?”* gebruik je een **$F$-toets**. Voor het precies vergelijken van **specifieke groepen of contrasten** gebruik je een **$t$-toets** (eventueel met Bonferroni-correctie).',
      },
    ],
    formulas: [
      {
        name: 'One-sample z-toets en t-toets (1 gemiddelde)',
        latex: 'z = \\frac{\\bar{y} - \\mu_0}{\\sigma / \\sqrt{n}}, \\qquad t = \\frac{\\bar{y} - \\mu_0}{s / \\sqrt{n}} \\quad (df = n - 1)',
        explanation: 'Laten we de bouwstenen even rustig aanwijzen: in de **teller** ($\\bar{y} - \\mu_0$) kijk je hoeveel jouw steekproefgemiddelde afwijkt van de nulwaarde $\\mu_0$. In de **noemer** staat de standaardfout ($SE$): hoeveel zo’n gemiddelde normaal gesproken wiebelt. Gebruik **$z$** alleen als de echte populatiespreiding $\\sigma$ (heel zeldzaam!) bekend is; in de echte praktijk ken je alleen je steekproef-SD $s$ en gebruik je daarom altijd **$t$** met vrijheidsgraden $df = n - 1$ (één vrijheidsgraad gaat op aan het schatten van $\\bar{y}$).',
        whenToUse: 'Wanneer je één steekproefgemiddelde vergelijkt met een bekend getal of normscore ($\\mu_0$).',
      },
      {
        name: 'Pooled two-sample t-test (2 onafhankelijke groepen)',
        latex: 't = \\frac{\\bar{y}_1 - \\bar{y}_2}{s_p \\sqrt{\\frac{1}{n_1} + \\frac{1}{n_2}}}, \\quad df = n_1 + n_2 - 2, \\quad s_p = \\sqrt{\\frac{(n_1-1)s_1^2 + (n_2-1)s_2^2}{n_1 + n_2 - 2}}',
        explanation: 'In de **teller** staat het simpele verschil tussen de twee groepsgemiddelden ($\\bar{y}_1 - \\bar{y}_2$). In de **noemer** combineren we eerst de spreiding van beide groepen tot één gewogen gemiddelde spreiding: de **gepoolde standaarddeviatie $s_p$** (die we straks bij One-Way ANOVA weer volop terugzien!). De grotere groep telt dankzij $(n_i - 1)$ net iets zwaarder mee. En $df = n_1 + n_2 - 2$ omdat we twee groepsgemiddelden schatten.',
        whenToUse: 'Wanneer je 2 onafhankelijke groepen vergelijkt en aanneemt dat ze ongeveer dezelfde spreiding hebben ($\\sigma_1 = \\sigma_2$). Bij precies 2 groepen geeft One-Way ANOVA exact hetzelfde antwoord: $F = t^2$!',
      },
    ],
    keyTakeaways: [
      '**Één simpel sjabloon stuurt het hele vak.** Zodra je doorhebt dat elke toets `(schatting − nulwaarde) / SE` is en elk betrouwbaarheidsinterval `schatting ± (kritieke waarde × SE)`, hoef je niet tientallen losse trucjes te stampen. Je hoeft alleen per onderwerp nog te kijken welke verdeling ($z, t, F$) en welke $SE$ erbij horen.',
      '**De Centrale Limietstelling beschermt ons bij niet-normale data.** Zelfs als individuele scores in de populatie flink scheef verdeeld zijn, gaan steekproefgemiddelden $\\bar{Y}$ bij voldoende grote $n$ vanzelf een mooie normale klokcurve vormen ($\\bar{Y} \\approx N(\\mu, \\sigma/\\sqrt{n})$).',
      '**Drie knoppen maken een betrouwbaarheidsinterval smaller.** Wil je een kleinere *margin of error*? Dan moet óf je zekerheidsniveau $C$ omlaag (minder streng), óf je steekproef $n$ omhoog (meer informatie), óf je spreiding $SD$ omlaag (minder ruis).',
      '**Frequentistische BHI-taal is een klassieke tentamenvraag.** De echte populatieparameter $\\mu$ is een vast getal, geen dobbelsteen. Daarom zeg je niet dat $\\mu$ met 95% kans in één specifiek interval ligt, maar dat 95% van de intervallen *op de lange duur* $\\mu$ bevat.',
    ],
    lectureHighlights: [
      {
        lectureRef: 'College 0',
        title: 'Stats1-basis & toetskeuze in Stats2',
        intro: 'In College 0 laat de docent heel bewust zien hoe Statistiek 2 aansluit op alles wat je in het eerste jaar al eens hebt gezien. Zie dit blok als jouw warme startpunt: het geeft je rust én overzicht over welke gereedschappen we dit blok gebruiken.',
        points: [
          '**Actieve voorkennis uit M&M H1–9 is nodig:** in de colleges gaan we er niet steeds opnieuw bij stilstaan hoe een $p$-waarde of $t$-toets werkt. Stats1A gaf beschrijvende statistiek en CLT; Stats1B behandelde 1 of 2 gemiddelden en proporties; Stats2 voegt daar **confounding** en **meer dan 2 variabelen tegelijk** aan toe.',
          '**Toetskeuze-roadmap Stats2:** bij **Regressie** toets je losse parameters met $t$ en de hele model-fit met $F$. Bij **Correlatie** gebruik je $t$ voor $H_0:\\rho=0$, en handmatig Fisher’s $Z$ ($z$-toets) voor $\\rho_0 \\neq 0$. Bij **ANOVA** toets je de totale model-fit met $F$ en specifieke contrasten of paren met $t$.',
          '**College-casus pooled two-sample $t$-test (Sesamstraat `POSTLET`):** de docent rekent dit rustig voor met letterscores van jongens ($n_1=115, \\bar{y}_1=26.39$) en meisjes ($n_2=125, \\bar{y}_2=26.98$) en $s_p=13.30$. Je vindt $df=115+125-2=238$ en $t=-0.34$: het kleine verschil ($-0.59$ punt) is nog niet eens een halve standaardfout, dus we verwerpen $H_0$ zeker niet.',
        ],
        examTip: 'Oefen nog één keer hardop de 2 correcte manieren om een 95%-BHI uit te leggen, én de 3 factoren die de *margin of error* verkleinen ($C\\downarrow, n\\uparrow, SD\\downarrow$) — dit zijn klassieke opwarmvragen op het tentamen.',
      },
    ],
    psychologyExample: {
      title: 'Sesamstraat POSTLET — Jongens vs. Meisjes (College 0)',
      scenario: 'Onderzoekers wilden weten of jongens en meisjes gemiddeld anders scoren op een letterherkenningstest (`POSTLET`) na het kijken naar Sesamstraat. We hebben $n_1 = 115$ jongens (gemiddeld $\\bar{y}_1 = 26.39$) en $n_2 = 125$ meisjes (gemiddeld $\\bar{y}_2 = 26.98$), met een gezamenlijke (gepoolde) standaarddeviatie van $s_p = 13.30$.',
      interpretation: 'Laten we rustig rekenen in twee stapjes. Eerst kijken we hoe erg het verschil tussen twee zulke groepen door toeval mag wiebelen: $SE = 13.30\\sqrt{1/115 + 1/125} = 1.719$ punten. Ons echte verschil is $26.39 - 26.98 = -0.59$ punten. Delen we dat door de wiebelmarge, dan krijgen we $t = -0.59 / 1.719 = \\mathbf{-0.34}$ bij $df = 238$. Een verschil van nog geen 0.34 standaardfout is heel normaal toeval — we hebben dus geen enkel bewijs dat jongens en meisjes verschillen.',
    },
    commonPitfalls: [
      '**Zeggen dat “de kans dat $\\mu$ in $(4.3;\\; 8.9)$ ligt 95% is”.** Dit klinkt zo logisch dat bijna iedereen er een keer intrapt! Probeer te onthouden: in de frequentistische statistiek is $\\mu$ al vastgezet in de echte wereld. Alleen het interval schommelt per nieuwe steekproef, dus de 95% slaat op de *methode* op de lange duur.',
      '**De vrijheidsgraden van de pooled $t$-test vergeten.** Bij twee groepen schat je *twee* gemiddelden ($\\bar{y}_1$ en $\\bar{y}_2$), dus verlies je 2 vrijheidsgraden: $df = n_1 + n_2 - 2$ (niet $-1$).',
      '**De $t$-toets voor correlatie gebruiken bij $H_0: \\rho = 0.30$ of $0.50$.** Dat mag niet! Die $t$-toets werkt alleen als de nulwaarde exact $0$ is; zodra $\\rho_0 \\neq 0$, stap je over op Fisher’s $Z$.',
    ],
    selfChecks: [
      {
        question: 'Welke toets (en bijbehorende verdeling) gebruik je in Stats2 voor: (a) de model-fit van een regressie, (b) de hypothese $H_0: \\rho = 0.40$, en (c) een contrast tussen groepen in ANOVA?',
        answer: 'Goed geoefend als je deze drie rustig uit elkaar houdt:\n- **(a) Model-fit regressie:** de **$F$-toets** (rechtsscheve $F$-verdeling).\n- **(b) $H_0: \\rho = 0.40$:** omdat $0.40 \\neq 0$ gebruik je **Fisher’s $Z$-toets** (normale **$z$-verdeling**, met de hand!).\n- **(c) Contrast in ANOVA:** de **$t$-toets** met $df = DFE$ (de vrijheidsgraden van de foutterm).',
      },
    ],
  },

  // CHAPTER 2.5 — Cautions about Correlation and Regression
  {
    id: 'ch-25',
    number: 2,
    title: '2.5 Valkuilen bij Correlatie & Regressie',
    subtitle: 'Extrapolatie, residuen, outliers vs. influential, lurking variables & restricted range',
    estimatedMinutes: 55,
    sourceRefs: ['Chapter 2.5.pdf (22 pagina’s, OCR)'],
    summary:
      'Voordat je enthousiast conclusies trekt uit een hoge correlatie $r$, een prachtige $r^2$ of een rechte regressielijn, wil ik je eerst beschermen tegen zes klassieke valkuilen. Statistieksoftware tekent namelijk *altijd* zonder blikken of blozen een rechte lijn voor je — ook als dat eigenlijk totaal niet mag! In dit hoofdstuk leer je rustig controleren op **extrapolatie**, gekke patronen in **residuplots**, het belangrijke verschil tussen **outliers** en **invloedrijke observaties** (*influential*), verborgen **lurking variables**, correlaties op **gemiddelden** (*averaged data*), en een te smal databereik (**restricted range**).',
    intuition:
      'Stel je een regressielijn voor als een lange houten wipwap die probeert zo dicht mogelijk bij alle punten tegelijk te liggen. Een **gewone correlatie ($r$)** en de **kleinste-kwadratenlijn (OLS)** zijn **niet resistent**: ze laten zich heel makkelijk meesleuren door één extreem datapunt.\n\nZit zo’n extreem punt aan de verre linker- of rechterkant van de $x$-as (zoals Subject 18 in de diabetesstudie), dan werkt het als een zware persoon helemaal op het uiteinde van de wipwap: het **trekt de hele lijn naar zichzelf toe**. Het grappige — en listige! — gevolg is dat de lijn daardoor heel dicht bij dat punt komt te liggen, zodat zijn verticale fout (het **residu**) juist heel *klein* lijkt. Kijk dus altijd met eigen ogen naar de puntenwolk én stel jezelf de vraag: *“wat gebeurt er met mijn lijn als ik dit ene punt even weglaat?”* (*leaving one out*).',
    sections: [
      {
        heading: '1. Extrapolatie — te ver voorbij je eigen kaart voorspellen (Target Stores)',
        body: 'Stel je voor dat je een kaarsrechte weg ziet tussen kilometerpaal 1 en kilometerpaal 4. Betekent dat automatisch dat die weg bij kilometerpaal 19 nog steeds rechtdoor loopt? Natuurlijk niet — er kan allang een bocht zijn gekomen.\n\nPrecies dát is **extrapolatie**: een regressielijn gebruiken om een voorspelling te doen **ver buiten het bereik van de $x$-waarden die je echt hebt gemeten**. In het boek (*Example 2.31: Target Stores*) past een rechte lijn $\\hat{y} = -88{,}136 + 44.5x$ over de jaren 1990–1993 bijna ongelooflijk goed ($r^2 = 0.9992$, bijna 100%!). Toch voorspelt diezelfde lijn voor het jaar **2008** slechts `1220` Target-winkels, terwijl er in werkelijkheid **`1682`** winkels waren. Zelfs een schitterende $r^2$ zegt dus niets over gebieden waar je geen data hebt.',
      },
      {
        heading: '2. Residuen & de vier signalen in een residuplot (Fig. 2.26)',
        body: 'Een **residu** (geschreven als $e_i$) is simpelweg hoeveel je voorspelling ernaast zit: **werkelijke score min voorspelde score**, dus $e_i = y_i - \\hat{y}_i$. Ligt een stip *boven* de regressielijn, dan is het residu positief; ligt hij *eronder*, dan is het negatief. Omdat een kleinste-kwadratenlijn precies door het midden van de wolk loopt, heffen alle plusjes en minnetjes elkaar op: de som (en het gemiddelde) van alle residuen is altijd exact **$0$**.\n\nEen **residuplot** zet die foutjes ($e_i$) op de verticale as tegen $x$ op de horizontale as. Eigenlijk draai je de regressielijn gewoon horizontaal plat, zodat je als met een vergrootglas kunt zien of er iets mis is. Let altijd op deze **vier signalen**:\n1. **Geen patroon (willekeurige wolk rond 0, *Fig. 2.26a*)**: heerlijk! Een rechte lijn past goed.\n2. **Kromming / boogje (*Fig. 2.26b*)**: het echte verband is krom (niet-lineair), dus een rechte lijn schiet systematisch mis.\n3. **Toenemende of afnemende spreiding / trechtervorm (*Fig. 2.26c*)**: bij lage $x$ zitten de stippen dicht bij de lijn, maar bij hoge $x$ waaiert alles uit. De voorspellingen worden dus minder betrouwbaar naarmate $x$ groeit.\n4. **Uitschieters**: losse stippen ver boven of onder de rest (in $y$), of helemaal alleen aan de linker- of rechterrand (in $x$).\n\nKijk daarna ook even naar een **normale kwantielplot (Q-Q-plot) van de residuen**. In *Example 2.34 (Education spending)* zorgden 4 echte staten (CA, TX, FL, NY) voor een kromming in de plot. Belangrijke les: omdat die getallen gewoon **kloppen** (het zijn geen typfouten!), gooi je ze **nooit zomaar weg** — je laat ze eerlijk zien en benoemt ze in je verslag.',
      },
      {
        heading: '3. Outliers vs. Influential Observations (Diabetes — Examples 2.35 & 2.36)',
        body: 'Deze twee termen worden vaak door elkaar gehaald, dus laten we ze heel rustig naast elkaar zetten:\n- Een **outlier (uitschieter)** is een punt dat duidelijk buiten het algemene patroon van de rest valt. Zit dat punt ver boven of onder de lijn (in de **$y$-richting**), dan heeft het een **groot residu**.\n- Een **influential observation (invloedrijke observatie)** is een punt waarvan het **weglaten** de helling, het intercept of de correlatie $r$ *sterk verandert*. Meestal is zo’n punt juist extreem in de **$x$-richting**.\n\nIn de diabetesstudie ($n = 18$, waarin bloedsuiker FPG wordt voorspeld uit HbA1c) zie je allebei:\n- **Subject 15** is een outlier in **$y$**: het ligt ver boven de lijn en verzwakt het nette rechte patroon. Laat je Subject 15 weg, dan *stijgt* $r$ juist.\n- **Subject 18** is een outlier in **$x$**: het ligt helemaal rechts, dicht bij de verlengde lijn, met een *klein* residu. Toch trekt het de lijn mee en verlengt het patroon — laat je Subject 18 weg, dan *daalt* $r$.\n\nOmdat zowel $r$ als de regressielijn **niet resistent** zijn, is er één gouden test om invloed zeker te weten: ***leaving one out*** (de regressie gewoon één keer mèt en één keer zónder het verdachte punt uitrekenen, en vergelijken).',
        calloutTitle: 'Klassiek verschil met Hoofdstuk 1!',
        calloutBody: 'Bij een gewoon gemiddelde uit Statistiek 1 is een heel extreem getal vrijwel altijd invloedrijk. In **regressie** is dat subtieler: **niet elke outlier is invloedrijk**, en juist een **invloedrijke $x$-outlier** kan zich heel goed verstoppen achter een *klein* residu. Kijk daarom nooit alleen naar de residuen — kijk altijd ook naar de scatterplot (en later naar *Cook’s distance*)!',
      },
      {
        heading: '4. Lurking variables, gemiddelden & het restricted-range problem',
        body: 'Tenslotte zijn er nog drie slimme instinkers die je op tentamens vaak tegenkomt:\n- **Lurking variable (verborgen derde variabele)**: een variabele die je níet als $x$ of $y$ in je model hebt gestopt, maar die tóch het verband veroorzaakt of verstoort. Denk aan *leeftijd* bij hartpijn en behandeling (*Ex. 2.37*), of het **seizoen** (*Ex. 2.38*): in de winter is de gasrekening hoog en de elektriciteitsrekening laag (of andersom in de zomer), waardoor er een negatieve correlatie ontstaat tussen die twee rekeningen. Gas “veroorzaakt” natuurlijk geen lage stroomrekening — dat is een *nonsense correlation*!\n- **Correlaties op gemiddelden (*averaged data*)**: stel je zet per leeftijdsmaand de *gemiddelde* lengte van kinderen in een grafiek. Dan krijg je bijna $r = 1$, want individuele verschillen (lange kinderen, korte kinderen) worden weggemiddeld! Kijk je naar *losse individuele kinderen*, dan is de puntenwolk veel dikker en is $r$ flink lager. Haal die twee dus nooit door elkaar: een hoge correlatie op groepsgemiddelden mag je niet zomaar op één individu plakken.\n- **Restricted-range problem (beperkt bereik)**: kijk je naar leeftijd vs. leesvaardigheid bij alleen kinderen uit **groep 5 (grade 3)**, dan zie je bijna geen verband, simpelweg omdat alle kinderen bijna even oud zijn! Kijk je over **groepen 3 t/m 8 (grades 1–8)**, dan verschijnt er opeens een sterk verband. Een te smal stukje op de $x$-as verstopt dus een echt verband.',
      },
    ],
    formulas: [
      {
        name: 'Residu & de kleinste-kwadraten zelfcontrole',
        latex: 'e_i = y_i - \\hat{y}_i, \\qquad \\bar{e} = 0 \\;\\;\\left(\\sum e_i = 0\\right)',
        explanation: 'Elk residu **$e_i$** is het verschil tussen wat we echt zagen (**$y_i$**) en wat onze lijn voorspelde (**$\\hat{y}_i$**). Is **$e_i$ positief**, dan zit de echte stip *boven* onze lijn (we voorspelden te laag). Is **$e_i$ negatief**, dan zit de echte stip *onder* onze lijn (we voorspelden te hoog). Tel je alle residuen bij elkaar op, dan moet daar altijd **$0$** uitkomen (op afronding na) — een fijne ingebouwde check op rekenfouten!',
        whenToUse: 'Wanneer je wilt uitrekenen hoeveel een persoon of staat afwijkt van de regressielijn, of wanneer je je handmatige berekening wilt controleren.',
      },
    ],
    keyTakeaways: [
      '**Extrapolatie is altijd riskant, ook bij een torenhoge $r^2$.** Een rechte lijn garandeert alleen iets binnen het stukje $x$-waarden dat je echt hebt onderzocht. Voorspel je vijftien jaar verder (zoals Target Stores), dan kan een $r^2$ van $0.9992$ er toch honderden winkels naast zitten.',
      '**Residuen tellen altijd netjes op tot $0$.** Omdat $e_i = y_i - \\hat{y}_i$ het verschil is tussen werkelijkheid en de gemiddelde lijn, compenseren de stippen boven en onder de lijn elkaar exact.',
      '**Onderscheid een $y$-outlier van een $x$-outlier.** Een punt dat verticaal uitspringt ($y$) zie je meteen aan een groot residu. Een punt aan de rand van de $x$-as kan de lijn naar zich toe trekken: het is dan sterk *influential*, maar heeft soms juist een heel klein residu!',
      '**Correlaties op gemiddelden vallen meestal hoger uit dan op individuen.** Door groepsgemiddelden (*averaged data*) te gebruiken, verdwijnt alle persoonlijke spreiding binnen groepen en lijkt het verband kunstmatig strakker.',
      '**Een smal $x$-bereik (*restricted range*) kan een echt verband onzichtbaar maken.** Vind je bijna geen correlatie binnen één smalle groep (bijvoorbeeld één leerjaar), vraag je dan altijd af of het bereik van $x$ misschien te klein was.',
    ],
    lectureHighlights: [
      {
        lectureRef: 'College 4',
        title: 'Detectieregels voor outliers & influential observations',
        intro: 'In het boek kijken we vooral met het blote oog naar de scatterplot. In College 4 geeft de docent je daar twee fijne, duidelijke vuistregels met getallen bij die je in JASP kunt aanvinken — zo hoef je nooit te gokken of een punt écht zorgwekkend extreem is.',
        points: [
          '**Vuistregel voor $y$-outliers (`|std. residual| > 3`):** software rekent alle residuen om naar een soort $z$-score (gestandaardiseerde residuen). Ligt een punt verder dan **3 standaarddeviaties boven ($> 3$) of onder ($< -3$) de lijn**, dan noemen we het een serieuze outlier in de $y$-richting.',
          '**Vuistregel voor invloedrijke observaties (`Cook’s distance > 1`):** *Cook’s distance* meet in één getal hoeveel de hele regressielijn zou verschuiven als je dat ene punt weglaat. Is **`Cook’s distance > 1`**, dan is het punt sterk invloedrijk (je hoeft deze maat op het tentamen gelukkig *niet* met de hand uit te rekenen!).',
          '**Check altijd support en extrapolatie eerst:** voordat je überhaupt getallen gaat interpreteren, kijk je of de puntenwolk over het hele relevante bereik genoeg datapunten (*support*) heeft en of je niet buiten de gemeten data aan het voorspellen bent.',
        ],
        examTip: 'Op het tentamen moet je precies weten wat **`Cook’s distance > 1`** (invloedrijk!) en **`standardized residual |z_e| > 3`** (verticale outlier!) betekenen — je hoeft Cook’s distance nooit zelf uit te rekenen.',
      },
    ],
    practicalNotes: [
      {
        practicalRef: 'Practicum 4 (4.1)',
        title: 'Outliers & Cook’s distance in JASP (hate_crimes.csv)',
        intro: 'In Practicum 4 oefen je deze twee vuistregels direct op een echte dataset over haatmisdrijven en inkomensongelijkheid (`gini_index`) in de VS. Je ziet meteen hoe één bijzondere plek — Washington D.C. — een regressie behoorlijk kan vervormen.',
        jaspSteps: 'Ga naar `Regression > Linear Regression` → zet `hate_crimes_per_100k_splc` bij Dependent en `gini_index` bij Covariates → open `Statistics` → vink onder Residuals **`Casewise diagnostics`**, **`Standardized Residuals > 3`** én **`Cook’s distance > 1`** aan. Zo laat JASP je automatisch alleen de extreme gevallen zien!',
        points: [
          '**Er springt precies één observatie uit:** observatie 9, het **District of Columbia** (Washington D.C.), blijkt als enige beide grenzen te overschrijden.',
          '**Wat de cijfers voor D.C. betekenen:** het gestandaardiseerde residu is **$\\mathbf{4.571}$** (ruim boven $3$ → duidelijke $y$-outlier!) en `Cook’s distance` is **$\\mathbf{4.86}$** (bijna vijf keer boven $1$ → zeer invloedrijk!). D.C. beïnvloedt de geschatte regressielijn dus sterk.',
          '**Pas op voor een typfout in het officiële antwoordenblad!** Daar staat dat $|z| > 3$ bij een normale verdeling in `0.03%` van de gevallen voorkomt. Dat is een factor 10 te klein: volgens de 68-95-99.7-regel ligt $99.7\\%$ binnen $\\pm 3$ SD, dus valt **$0.3\\%$** ($100\\% - 99.7\\%$, exact $0.27\\%$) erbuiten.',
          '**Kleine naamtypfout in de reader:** de opdracht noemt de variabele `hate_crimes_per_100k_spcl`, maar in de echte CSV-file heet hij `hate_crimes_per_100k_splc` (afkorting van *Southern Poverty Law Center*).',
        ],
      },
    ],
    psychologyExample: {
      title: 'Onderwijsuitgaven per staat (Californië & Texas — Example 2.32)',
      scenario: 'Voor 50 Amerikaanse staten is een lijn geschat die de totale onderwijsuitgaven ($y$, in miljoenen) voorspelt uit de bevolkingsgrootte ($x$, in miljoenen): $\\hat{y} = 1.38017 + 2.82654x$. **Californië** heeft $x = 39.8$ en geeft echt $103.70$ uit. **Texas** heeft $x = 28.7$ en geeft echt $95.30$ uit.',
      interpretation: 'Laten we voor beide staten rustig het residu uitrekenen ($e = y - \\hat{y}$):\n- **Californië**: onze lijn voorspelt $\\hat{y} = 1.38017 + 2.82654(39.8) = 113.88$. Residu: $103.70 - 113.88 = \\mathbf{-10.18}$ (onder de lijn: geeft iets minder uit dan verwacht).\n- **Texas**: onze lijn voorspelt $\\hat{y} = 1.38017 + 2.82654(28.7) = 82.50$. Residu: $95.30 - 82.50 = \\mathbf{+12.80}$ (boven de lijn: geeft juist meer uit dan verwacht).\n\nKijken we puur naar de grootte van de afwijking (zonder op het min- of plusteken te letten), dan is $|12.80| > |-10.18|$ — **Texas** wijkt dus sterker af van de lijn dan Californië!',
    },
    commonPitfalls: [
      '**Alleen naar grote residuen kijken om invloedrijke punten te zoeken.** Daarmee mis je de gemene $x$-outliers (zoals Subject 18), die de lijn zo ver naar zich toe trekken dat hun residu klein lijkt.',
      '**Vertrouwen op een hoge $r^2$ bij extrapolatie.** Een $r^2$ van $0.9992$ geldt alleen voor de jaren of waarden die in je dataset zitten, niet automatisch ver daarbuiten.',
      '**Een correlatie op groepsgemiddelden vertalen naar één persoon.** Het verband tussen gemiddelde scores van groepen is meestal veel sterker dan het echte verband tussen losse individuen.',
    ],
    selfChecks: [
      {
        question: 'Waarom kan een datapunt met een heel **klein residu** tóch ontzettend invloedrijk zijn voor een regressielijn?',
        answer: 'Stel je de wipwap weer voor: als een punt ver aan de rand van de **$x$-as** ligt (een $x$-outlier), oefent het een enorme hefboomkracht uit en **trekt het de kleinste-kwadratenlijn naar zichzelf toe**. Daardoor ligt de lijn heel dicht bij dat punt en lijkt het residu kunstmatig klein — terwijl de lijn zonder dat punt heel anders zou lopen!',
      },
      {
        question: 'Je vindt een heel zwakke correlatie ($r = 0.08$) tussen leeftijd en leesvaardigheid in een onderzoek met alleen 9-jarigen. Welke valkuil speelt hier?',
        answer: 'Dat is het **restricted-range problem**: doordat alle kinderen ongeveer dezelfde leeftijd hebben (heel smal $x$-bereik), kun je het echte verband over een bredere leeftijdsgroep niet goed zien.',
      },
    ],
  },

  // CHAPTER 2.7 — The Question of Causation
  {
    id: 'ch-27',
    number: 3,
    title: '2.7 De Vraag naar Causaliteit',
    subtitle: 'Causation, common response, confounding & de 5 criteria zonder experiment',
    estimatedMinutes: 45,
    sourceRefs: ['Chapter 2.7.pdf (9 pagina’s, OCR)'],
    summary:
      'Een van de allerbelangrijkste lessen van heel de psychologie is eenvoudig maar streng: **een verband tussen twee dingen bewijst nog niet dat het ene het andere veroorzaakt**. Zelfs als $x$ en $y$ een torenhoge correlatie hebben, kunnen er drie heel verschillende verhalen achter schuilgaan: **directe causaliteit**, **common response** of **confounding**. In dit hoofdstuk oefen je om die drie rustig uit elkaar te houden én leer je de **5 criteria** waarmee onderzoekers tóch een sterk causaal argument opbouwen wanneer een experiment niet mogelijk is.',
    intuition:
      'Stel je twee variabele pijltjes voor:\n- Bij **common response** (gemeenschappelijke reactie) staat een derde, verborgen variabele $z$ bovenin en duwt hij tegelijkertijd aan zowel $x$ als $y$ ($x \\leftarrow z \\rightarrow y$). Denk aan ijsverkoop ($x$) en verdrinkingen ($y$) — allebei stijgen ze omdat het **zomer/warm weer ($z$)** is!\n- Bij **confounding** (verstrengeling) werken $x$ en $z$ allebei op $y$, maar zijn ze zo door elkaar verweven dat je in jouw dataset niet meer kunt zien welk stukje door $x$ komt en welk stukje door $z$. Denk aan moeders en dochters met vergelijkbare BMI: is dat **genen** ($x$), **opvoeding/eetgewoonten** ($z$), of allebei? Je kunt ze niet zomaar lospeuteren.',
    sections: [
      {
        heading: '1. De drie mogelijke verklaringen voor een associatie (Example 2.50)',
        body: 'Zodra je ziet dat twee variabelen $x$ en $y$ samenhangen, leg je altijd rustig deze drie opties naast elkaar (*Fig. 2.34*):\n\n1. **Directe causaliteit ($x \\rightarrow y$)**: verandering in $x$ veroorzaakt *echt* een verandering in $y$. Bijvoorbeeld: wanneer ratten in een experiment grote doses saccharine in hun voer krijgen, ontwikkelen ze vaker blaastumoren.\n2. **Common response ($x \\leftarrow z \\rightarrow y$)**: een niet-gemeten *lurking variable* $z$ stuurt zowel $x$ als $y$ aan. Denk aan SAT-scores en eerstejaars GPA: allebei worden ze grotendeels aangedreven door aanleg, motivatie en studievaardigheden. Of aan de geldstroom naar beleggingsfondsen en het beursrendement.\n3. **Confounding (verstrengeling)**: de effecten van $x$ en een andere variabele $z$ op $y$ zijn onlosmakelijk met elkaar verweven. Denk aan kerkbezoek en langer leven (mensen die regelmatig naar de kerk gaan hebben vaak ook een gezondere leefstijl en een sterker sociaal netwerk), of opleiding en inkomen, of BMI van moeder en dochter.',
      },
      {
        heading: '2. Wanneer een experiment onmogelijk is — “geen bewijs” ≠ “geen risico” (Example 2.51)',
        body: 'De enige manier om *écht* overtuigend te bewijzen dat $x$ een oorzaak is van $y$, is een **goed opgezet gerandomiseerd experiment** — want door te loten verdeel je alle mogelijke verstorende variabelen eerlijk over de groepen.\n\nAlleen: in de psychologie en geneeskunde kan en mag dat vaak niet. Je kunt kinderen uiteraard niet per loting onder hoogspanningsmasten laten wonen om te kijken of ze leukemie krijgen. Daarom vergeleken onderzoekers in een 5-jarige observationele studie **638 kinderen met leukemie** met **620 kinderen zonder leukemie**, en ze vonden *geen statistisch bewijs* voor een verhoogd risico.\n\nLet hier heel scherp op een subtiele, maar superbelangrijke denkstap: **“geen bewijs gevonden” betekent níet “bewezen dat het risico nul is”.** Het betekent alleen dat deze studie geen effect vond dat duidelijk boven de gewone toevalsgrens uitkwam.',
      },
      {
        heading: '3. De 5 criteria om zonder experiment sterk bewijs op te bouwen (Example 2.52: Roken)',
        body: 'Hoe weten we dan wél zo zeker dat roken longkanker veroorzaakt, terwijl we nooit mensen willekeurig hebben verplicht om te roken? Omdat het bewijs voldoet aan alle **vijf criteria** van sterke causale argumentatie zonder experiment:\n\n1. **Sterke associatie**: het verband is niet een klein rimpeltje, maar opvallend groot (rokers krijgen vele malen vaker longkanker).\n2. **Consistentie**: het verband duikt steeds opnieuw op in veel verschillende landen, leeftijdsgroepen, onderzoeken en onderzoeksdesigns.\n3. **Dosis-responsrelatie (*higher doses → stronger responses*)**: meer sigaretten en meer jaren roken hangen samen met een nóg hoger risico — en stoppen verlaagt het risico weer.\n4. **Juiste tijdsvolgorde**: de vermoedelijke oorzaak (roken) gaat in de tijd duidelijk vooraf aan het gevolg (longkanker).\n5. **Inhoudelijke plausibiliteit**: er is een geloofwaardig biologisch of psychologisch mechanisme dat uitlegt *hoe* $x$ tot $y$ leidt (teer en kankerverwekkende stoffen beschadigen longweefsel).',
      },
    ],
    formulas: [],
    keyTakeaways: [
      '**Een verband kan altijd drie verhalen hebben.** Spring bij een correlatie nooit direct naar *“$x$ veroorzaakt $y$”*, maar denk altijd ook aan **common response** ($x \\leftarrow z \\rightarrow y$) en **confounding** (verstrengelde effecten op $y$).',
      '**Een zorgvuldig experiment is de sterkste test voor causaliteit.** Door proefpersonen willekeurig toe te wijzen aan condities, schakel je verstorende variabelen vooraf zoveel mogelijk uit.',
      '**“Geen bewijs” is niet hetzelfde als “het effect bestaat niet”.** Als een studie geen significant verband vindt (zoals bij hoogspanningsmasten en leukemie), zegt dat alleen dat het bewijs in déze studie niet sterk genoeg was om toeval uit te sluiten.',
      '**Zonder experiment bouw je stap voor stap bewijs op met de 5 criteria.** Sterk, consistent, dosis-respons, juiste tijdsvolgorde en een plausibel mechanisme — zoals bij het beroemde onderzoek naar roken en longkanker.',
    ],
    lectureHighlights: [
      {
        lectureRef: 'College 4',
        title: 'Taalgebruik & causaliteitscriteria',
        intro: 'Op het tentamen word je niet alleen getest op begrippenkennis, maar ook op heel *zorgvuldig lezen*. De docent benadrukt in College 4 dat één foutief causaal woordje in een meerkeuze-optie een verder prima zin helemaal onjuist kan maken.',
        points: [
          '**De gouden eenrichtingsregel:** **associatie impliceert GEEN causaliteit**, maar **causaliteit impliceert WÉL associatie**. (Als $x$ echt $y$ veroorzaakt, moeten ze in de data ook samenhangen — tenzij een andere kracht het effect precies opheft.)',
          '**Ook een gerandomiseerd experiment garandeert geen *direct* verband:** randomisatie maakt causaliteit veel aannemelijker, maar zelfs dan kan er nog steeds een tussenstap zitten (een *chain relationship*: $x \\rightarrow m \\rightarrow y$).',
          '**Zorgvuldig taalgebruik (casus zelfvertrouwen & sportprestaties, $r = 0.30$):** bij een observationele studie vermijd je woorden als *“veroorzaakt”*, *“heeft invloed op”* of *“we raden aan om zelfvertrouwen te verbeteren voor betere sportprestaties”*. Je zegt alleen: *“er is een verband”*, *“je kunt scores enigszins voorspellen”* en *“causaliteit is hiermee niet vast te stellen”*.',
        ],
        examTip: 'Scan meerkeuze-opties over observationeel onderzoek als een speurhond op verborgen causale woorden zoals **invloed**, **effect**, **zorgt voor** of **verbeteren** — die maken een antwoordoptie vrijwel altijd fout!',
      },
    ],
    psychologyExample: {
      title: 'BMI van moeder & dochter (Example 2.50 — Confounding)',
      scenario: 'Stel je vindt een duidelijke positieve correlatie tussen de BMI van moeders en hun dochters. Mag je $r^2$ dan gebruiken om te zeggen “zoveel procent van BMI is erfelijk bepaald”?',
      interpretation: '**Nee, helaas niet!** Erfelijkheid ($x$) is in het echte leven bijna altijd **verstrengeld (*confounded*)** met omgeving en leefstijl ($z$): moeders en dochters delen vaak ook eetgewoonten, sportgedrag en schermtijd. Met alleen $r$ of $r^2$ uit een observationele studie kun je de bijdrage van genen en opvoeding dus niet netjes van elkaar scheiden.',
    },
    commonPitfalls: [
      '**$r^2$ uit een correlationele studie uitleggen als “het percentage dat *oorzakelijk* door $x$ komt”.** $r^2$ meet alleen hoe goed $x$ helpt *voorspellen* — dat zegt niets over oorzaak en gevolg.',
      '**“Geen bewijs voor een effect” verwarren met “bewezen dat er geen effect/risico is”.** Onthoud de hoogspanningsmasten en leukemie: afwezigheid van bewijs is geen bewijs van afwezigheid.',
      '**Vergeten dat ook *common response* en *confounding* een heel sterk verband kunnen opleveren.** Een sterke correlatie of piepkleine $p$-waarde maakt een verband niet automatisch causaal.',
    ],
    selfChecks: [
      {
        question: 'Een studie ontdekt dat studenten die vaker naar een concert gaan ook hogere tentamencijfers halen. Beide hangen waarschijnlijk samen met sociaaleconomische status (SES). Is dit *direct causation*, *common response* of *confounding*?',
        answer: 'Dat is **common response** ($x \\leftarrow z \\rightarrow y$): de achterliggende variabele $z$ (SES / thuisomgeving) zorgt er waarschijnlijk voor dat studenten *zowel* vaker naar concerten gaan *als* betere omstandigheden hebben voor hoge cijfers.',
      },
      {
        question: 'Noem minstens 4 van de 5 criteria om zonder experiment toch een sterk causaal argument op te bouwen.',
        answer: 'Neem ze nog één keer rustig door: (1) **sterke** associatie, (2) **consistent** over verschillende studies en groepen, (3) **dosis-responsrelatie** (meer oorzaak → meer gevolg), (4) juiste **tijdsvolgorde** (oorzaak eerst!), en (5) een **plausibel mechanisme**.',
      },
    ],
  },

  // CHAPTER 1 — 10.1
  {
    id: 'ch-1',
    number: 4,
    title: '10.1 Enkelvoudige Lineaire Regressie',
    subtitle: 'DATA = FIT + RESIDU, 4 modelvoorwaarden, hypothesetoets & de twee intervallen',
    estimatedMinutes: 65,
    sourceRefs: ['Samenvatting 10.1 (pp. 2–10)'],
    summary:
      'Dit is het grote startschot voor Statistiek 2: **enkelvoudige lineaire regressie** (*simple linear regression*, SLR). Daarmee probeer je één getal (**respons $y$**, bijvoorbeeld BMI of agorafobie) zo goed mogelijk te voorspellen uit één ander getal (**predictor $x$**, bijvoorbeeld dagelijkse stappen of psychische klachten). Omdat mensen geen machines zijn en nooit precies op een rechte lijn liggen, splitsen we elke waarneming eerlijk op in twee delen: **DATA = FIT + RESIDU** ($y_i = \\beta_0 + \\beta_1 x_i + \\epsilon_i$). Daarna leren we welke vier voorwaarden eerst moeten kloppen, hoe we toetsen of de lijn echt zin heeft, en het verschil tussen het voorspellen van een *groep* versus *één persoon*.',
    intuition:
      'Beeld je even in dat je alle mensen in de wereld met precies `8.000` stappen per dag in één grote zaal zet en hun BMI meet. Ze hebben niet allemaal hetzelfde BMI — je ziet een mooie **klokvormige wolk** rond een gemiddelde waarde. Doe je dat voor `4.000`, `6.000`, `8.000` en `10.000` stappen, dan krijg je naast elkaar allemaal zulke klokcurven!\n\nDe **FIT** ($\\beta_0 + \\beta_1 x$) is de rechte lijn die al die **gemiddelden** netjes met elkaar verbindt. Het **RESIDU** ($\\epsilon_i$) erkent heel eerlijk dat echte mensen altijd wat boven of onder dat groepsgemiddelde schommelen. Daarom snap je nu ook meteen het verschil tussen de twee intervallen:\n- Een **betrouwbaarheidsinterval (CI, voor $\\mu_y$)** voorspelt het *gemiddelde van een hele zaal*: hoge en lage mensen heffen elkaar op, dus het interval is heerlijk **smal**.\n- Een **voorspellingsinterval (PI, voor $\\hat{y}$)** voorspelt *één specifieke, unieke persoon*: alle menselijke eigenwijsheid blijft meedoen, dus dit interval is **altijd veel breder**!',
    sections: [
      {
        heading: '1.1 Het statistische model & kleinste kwadraten — elk symbool uitgelegd',
        body: 'Het model voor de **hele populatie** schrijven we als:\n\n$$y_i = \\beta_0 + \\beta_1 x_i + \\epsilon_i$$\n\nLaten we elk symbool rustig vertalen naar gewone mensentaal:\n- **$y_i$**: de echte uitkomst van persoon $i$ (bijvoorbeeld zijn of haar echte BMI).\n- **$x_i$**: de score van persoon $i$ op de voorspeller (bijvoorbeeld duizenden stappen per dag).\n- **$\\beta_0$** (spreek uit: *bèta nul*): het **intercept** — de gemiddelde $y$-waarde precies bij $x = 0$.\n- **$\\beta_1$** (*bèta één*): de **helling (slope)** — hoeveel $y$ *gemiddeld* stijgt of daalt als $x$ precies **1 eenheid** omhoog gaat.\n- **$\\epsilon_i$** (*epsilon*): de toevallige individuele afwijking (het residu), waarover we aannemen dat die normaal verdeeld is rond 0 met dezelfde spreiding $\\sigma$ bij elke $x$: $\\epsilon_i \\sim N(0, \\sigma)$.\n\nOmdat we de echte populatiegetallen ($\\beta_0, \\beta_1, \\sigma$) niet kennen, schatten we ze uit onze steekproef met de **kleinste-kwadratenlijn** $\\hat{y} = b_0 + b_1 x$ — waarbij $b_0$ en $b_1$ de kleinste-kwadraten **schatters (*estimators*)** zijn van $\\beta_0$ en $\\beta_1$. Kijk ook even naar de formule $b_1 = r\\frac{s_y}{s_x}$: de breuk $\\frac{s_y}{s_x}$ werkt als een **omrekenfactor** van $x$-eenheden naar $y$-eenheden, en de correlatie $r$ bepaalt hoe steil (of vlak) de lijn staat. Is $r = 0$, dan wordt $b_1 = 0$: een compleet vlakke lijn.',
      },
      {
        heading: '1.2 De vier modelvoorwaarden (en hoe je ze rustig controleert)',
        body: 'Voordat je een $t$-toets of betrouwbaarheidsinterval mag vertrouwen, loop je even deze **vier voorwaarden** na:\n\n1. **Aselecte steekproef (SRS)**: je deelnemers zijn op een eerlijke, willekeurige manier getrokken (en onafhankelijk van elkaar gemeten).\n2. **Lineariteit**: het echte verband moet een *rechte lijn* zijn. Dat check je in de **residuplot** (residuen $e_i$ op de verticale as, $x$ op de horizontale as). Een vloeiende hulplijn (*smoother*) hoort ongeveer vlak langs 0 te blijven, zonder duidelijke boog.\n3. **Constante standaardafwijking ($\\sigma$, homoscedasticiteit)**: in diezelfde residuplot mag geen **toeter- of trechtervorm** zitten. Als de punten eerst heel smal bij elkaar liggen en daarna breed uitwaaieren (zoals bij leeftijd vs. inkomen), klopt één enkele modelstandaardfout $s$ niet voor iedereen.\n4. **Normaliteit van de residuen**: de **normale kwantielplot (Q-Q-plot) van de residuen** moet grofweg een rechte diagonaal vormen.',
        calloutTitle: 'Cruciale tentamenvalkuil!',
        calloutBody: 'Veel studenten checken per ongeluk of $x$ of $y$ zelf een mooie klokcurve heeft. **Dat hoeft dus NIET!** De aanname van normaliteit gaat **uitsluitend over de residuen** ($e_i = y_i - \\hat{y}_i$) — de foutjes die overblijven nadat de lijn zijn werk heeft gedaan.',
      },
      {
        heading: '1.3 Transformaties bij scheve data',
        body: 'Zie je in de residuplot een vervelende trechtervorm of extreme uitschieters (bijvoorbeeld bij ondernemersinkomens of reactietijden, waar de meeste mensen gemiddeld scoren en enkelen extreem hoog)? Gooi de moed niet in de schoenen! Vaak helpt een **wiskundige transformatie**, zoals het nemen van de **natuurlijke logaritme (`LogInc`)** van de uitkomstvariabele $y$.\n\nEen logaritme werkt als een zachte zoom-lens: kleine getallen blijven rustig uit elkaar liggen, maar enorme uitschieters worden flink naar binnen getrokken. Daardoor worden lineariteit, constante spreiding en normaliteit vaak in één klap een stuk netter. Vergeet daarna één ding niet: **check de residuen ná de transformatie altijd opnieuw** om te zien of het echt geholpen heeft.',
      },
      {
        heading: '1.4 Handige tentamenregels uit de oefenvragen (schaal, intercept & r ≈ 0)',
        body: 'Deze vijf korte inzichten komen heel vaak terug als slimme meerkeuzevraag:\n- **Meeteenheden schalen**: verander je voorbereidingstijd van **uren naar dagen** (1 dag = 24 uur), dan stijgt de variabele met 1 eenheid als iemand *24 uur* extra studeert. Daarom wordt de helling **$\\beta_1$ precies een factor 24 groter**!\n- **Teken van het intercept**: zelfs als zowel $x$ als $y$ alleen positief kunnen zijn (zoals een cijfer tussen 1 en 10 en studie-uren $> 0$), hoeft het intercept **$\\beta_0$ helemaal niet positief te zijn**. Als een rechte lijn ver doorloopt naar $x = 0$, kan hij best onder de 0 uitkomen.\n- **Wat gebeurt er bij $r \\approx 0$?** Als $\\text{cor}(x, y) = 0.01$, vertelt $x$ ons bijna niets over $y$. De beste voorspelling $\\hat{y}$ is dan gewoon vlakbij het **gemiddelde $\\bar{y}$** (niet bij `0.01` of `0`!).\n- **Correlatie tussen echte $y$ en voorspelde $\\hat{y}$**: die heet **$R$** en is altijd gelijk aan $\\sqrt{R^2} = \\sqrt{SS_{\\text{Reg}}/SS_{\\text{Tot}}}$. Omdat het een gewone wortel is, is $R$ altijd $\\ge 0$.\n- **Lees-instinker over constante SD**: de aanname luidt constante spreiding van de residuen voor elke vaste waarde van de **explanatory variable ($x$)** — *niet* van de response variable ($y$)!',
      },
      {
        heading: '1.5 Rustige verdieping (10.1): onafhankelijkheid, CLT, CI vs. PI & softwarelabels',
        body: 'Nog een paar mooie details uit het boek die je net dat extra punt kunnen opleveren:\n- **Onafhankelijkheid & volgnummer**: plot residuen ook eens tegen het **volgnummer** (*case number*) om te zien of metingen door de tijd heen met elkaar samenhangen (bijvoorbeeld als deelnemers later op de dag vermoeider worden).\n- **Errors-in-variables**: het standaardmodel neemt aan dat **$x$ zonder meetfout** gemeten is. Meet je $x$ heel slordig (bijvoorbeeld iemands gemiddelde beweging over maar één regenachtige week), dan verstoort dat de resultaten.\n- **CLT-robuustheid & waarom $n - 2$?** Dankzij de Centrale Limietstelling blijven de $t$-toets en betrouwbaarheidsintervallen voor **$b_0$ en $b_1$** bij grote $n$ prima betrouwbaar, zelfs als de residuen niet helemaal normaal zijn. Voor *voorspellingsintervallen* (PI) geldt die bescherming **niet**! En we delen door **$n - 2$** (in plaats van $n$) om $s^2$ zuiver (*unbiased*) te maken, omdat we eerst 2 getallen ($b_0$ en $b_1$) uit de data hebben geschat.\n- **Viermaal grotere $n$**: ga je van $n = 100$ naar $n = 400$, dan **halveert** de foutmarge van het **95%-CI** voor het gemiddelde (via $1/\\sqrt{n}$). Het **95%-PI** voor één individu krimpt daarentegen nauwelijks, omdat de individuele spreiding $\\sigma$ blijft!\n- **Algemene toets & niet-lineaire curves**: je kunt de helling ook tegen een ander getal dan 0 toetsen met $t = (b_1 - \\beta_1^*)/SE_{b_1}$ ($df = n - 2$). Voor het intercept geldt hetzelfde (al interpreteer je $\\beta_0$ alleen als $x = 0$ echt mogelijk is). Werkt een transformatie niet (zoals bij botdichtheid & leeftijd, Ex. 10.13), dan gebruik je een kromme FIT (*niet-lineaire regressie*).\n- **Herken labels in andere pakketten**: naast JASP zie je in het boek soms **Excel** (`Multiple R` $=|r|$, `Standard Error` $=s$, `Significance F`), **JMP** (`Root Mean Square Error` $=s$, `C. Total`, `t Ratio`, `Prob > |t|`) en **R** (`Residual standard error`, `t value`, `Pr(>|t|)`).',
      },
    ],
    formulas: [
      {
        name: 'Kleinste-kwadratenregressielijn',
        latex: '\\hat{y} = b_0 + b_1 x, \\quad b_1 = r\\frac{s_y}{s_x}, \\quad b_0 = \\bar{y} - b_1 \\bar{x}',
        explanation: 'Laten we deze rustig lezen: **$\\hat{y}$** (uitgesproken als *y-dakje*) is onze voorspelde waarde. **$b_1$** is de helling — de verandering in $\\hat{y}$ voor elke 1 stap omhoog in $x$. Je ziet dat $b_1$ bestaat uit de sterkte van het verband ($r$) maal een omrekenfactor ($s_y / s_x$). **$b_0$** is het startpunt bij $x = 0$, en omdat we $b_0 = \\bar{y} - b_1\\bar{x}$ kiezen, loopt de lijn altijd exact door het midden van de wolk: $(\\bar{x}, \\bar{y})$.',
        whenToUse: 'Om de rechte lijn van een enkelvoudige regressie op te stellen of een voorspelling voor een bepaalde $x$-waarde te berekenen.',
      },
      {
        name: 'Residu & Modelstandaardfout ($s$)',
        latex: 'e_i = y_i - \\hat{y}_i, \\qquad s = \\sqrt{\\frac{\\sum (y_i - \\hat{y}_i)^2}{n - 2}}',
        explanation: 'Het residu **$e_i$** is steeds “echte waarde min voorspelling”. Voor **$s$** kwadrateren we al die foutjes (zodat plus en min elkaar niet opheffen), tellen ze op, delen ze door **$n - 2$** (twee vrijheidsgraden kwijt aan $b_0$ en $b_1$), en trekken weer de wortel zodat $s$ in dezelfde eenheid staat als $y$ (bijvoorbeeld BMI-punten). $s$ is dus onze schatting van de typische grootte van een fout.',
        whenToUse: 'Wanneer je wilt weten hoeveel echte waarnemingen gemiddeld rond de regressielijn schommelen (schatting van $\\sigma$).',
      },
      {
        name: 't-toets & BI voor de helling ($\\beta_1$)',
        latex: 't = \\frac{b_1}{SE_{b_1}}, \\qquad b_1 \\pm t^* SE_{b_1} \\quad (df = n - 2)',
        explanation: 'In de breuk kijk je hoeveel standaardfouten (**$SE_{b_1}$**, de wiebelmarge van onze helling) onze gevonden helling **$b_1$** afligt van een vlakke lijn (**$0$**). Hoe groter $|t|$, hoe sterker het bewijs dat er echt een lineair verband is. In het betrouwbaarheidsinterval pakken we $t^*$ uit de $t$-tabel bij $df = n - 2$ en bouwen een eerlijke marge links en rechts om $b_1$.',
        whenToUse: 'Om $H_0: \\beta_1 = 0$ te toetsen en te schatten tussen welke twee grenzen de echte populatiehelling $\\beta_1$ ligt.',
      },
    ],
    keyTakeaways: [
      '**We toetsen $H_0: \\beta_1 = 0$ omdat nul een vlakke lijn betekent.** Als de echte helling in de populatie gelijk is aan $0$, verandert de voorspelling voor $y$ totaal niet wanneer $x$ stijgt — $x$ heeft dan geen lineaire voorspellende waarde.',
      '**Normaliteit check je altijd op de residuen, nooit op losse $x$ of $y$.** Gebruik een Q-Q-plot (normale kwantielplot) van de foutjes $e_i$. Zelfs scheve predictoren of uitkomstvariabelen kunnen prima nette, normale residuen opleveren!',
      '**De regressielijn gaat altijd exact door het zwaartepunt $(\\bar{x}, \\bar{y})$.** Dat is een heerlijke snelle check bij het lezen van een grafiek of bij het narekenen van $b_0$.',
      '**Een voorspellingsinterval ($\\hat{y}$) is altijd veel breder dan een betrouwbaarheidsinterval ($\\mu_y$).** Een groepsgemiddelde voorspellen is makkelijk omdat uitschieters elkaar uitmiddelen; één enkele persoon voorspellen is altijd veel onzekerder.',
    ],
    lectureHighlights: [
      {
        lectureRef: 'College 1 & 2',
        title: 'OLS (BLUE), JASP-menu & tentamenregels',
        intro: 'In de eerste twee colleges laat de docent je stap voor stap zien hoe de kleinste-kwadratenmethode werkt en welke software-knoppen en tentamenregels je dit blok nodig hebt. Fijn om nu alvast helder te hebben, zodat je straks zonder stress naar het tentamen gaat.',
        points: [
          '**Wat betekent BLUE?** De kleinste-kwadratenschatters (OLS) zijn wiskundig optimaal: **B**est **L**inear **U**nbiased **E**stimators. Vrij vertaald: onder alle eerlijke (zuivere) lineaire schatters hebben ze de kleinste wiebelmarge (variantie).',
          '**Software in Stats2 = JASP** (waar Stats1 SPSS gebruikte). Onthoud dit simpele pad: `Regression → Linear regression`, sleep de uitkomst $y$ naar *Dependent variable* en de voorspeller $x$ naar **`Covariates`**.',
          '**College-dataset World Happiness 2017 ($n = 155$ landen):** het gelukscijfer (`HAPPY`) wordt voorspeld uit levensverwachting (`LIFE`): $\\widehat{\\text{HAPPY}} = 3.30 + 3.73 \\times \\text{LIFE}$ ($r = 0.782$, $\\bar{y}=5.354, s_y=1.131, \\bar{x}=0.551, s_x=0.237$). Het 95%-BI voor $\\beta_1$ is $(3.256; 4.206)$: voor elk extra punt op `LIFE` voorspellen we *gemiddeld* tussen de `3.3` en `4.2` extra gelukspunten.',
          '**Schrik niet van kleine afrondingsverschillen!** Wanneer je uit JASP-output iets narekent (zoals $3.6979$ vs. $3.7102$, of $t = 3.731/0.240 = 15.547$ vs. JASP’s exacte `15.517`), ontstaat er vaak een minuscuul verschil door afgeronde tussengetallen. Leer rustig onderscheid maken tussen onschuldige afronding en een echte rekenfout.',
        ],
        examTip: 'Zo ziet het echte tentamen eruit: digitaal en gesloten boek in de AJHal, **28 meerkeuzevragen (4 opties)**, met een digitale **formulekaart + tabellen (`Table D`)** en **alleen de digitale rekenmachine** (een eigen rekenmachine meenemen mag helaas niet!).',
      },
    ],
    practicalNotes: [
      {
        practicalRef: 'Practicum 2 (2.1–2.2)',
        title: 'Eerste JASP-sessie: van_apeldoorn.sav (agorafobie ~ psychische distress)',
        intro: 'In je allereerste echte practicum (Week 2) open je JASP met een klinisch-psychologische dataset: `van_apeldoorn.sav`. Daarin onderzoek je of mensen met meer algemene psychische distress (`scl`, uit de SCL-90 vragenlijst) ook sterker last hebben van pleinvrees / agorafobie (`agv`).',
        jaspSteps: 'Om eerst te checken hoeveel mensen *allebei* de vragenlijsten hebben ingevuld (let op missings!): ga naar `Regression > Correlation`, selecteer `AGV` en `SCL`, en vink `Sample size` aan ($n = 153$). Voor de regressie zelf: ga naar `Regression > Linear Regression`, zet `agv` bij Dependent en `scl` bij Covariates, en vink onder `Statistics` zowel **`Confidence intervals`** als **`Descriptives`** aan.',
        points: [
          '**Wat komt eruit?** Op basis van $n = 153$ complete paren vind je $r = 0.438$ (een matig positief verband), $r^2 = 0.192$ ($19.2\\%$ verklaarde variantie), en de lijn $\\widehat{agv} = -0.745 + 0.071 \\times scl$. De modelstandaardfout is $s = \\sqrt{MSE} = \\sqrt{72.051} = 8.488$ (afgerond $8.49$).',
          '**De twee 95%-betrouwbaarheidsintervallen rustig gelezen:** voor het intercept $\\beta_0$ krijg je $(-5.468;\\; 3.977)$, maar dat interpreteren we niet omdat een score van $scl = 0$ in het echt onrealistisch is. Voor de helling $\\beta_1$ krijg je **$(0.048;\\; 0.095)$** (met $SE(b_1) = 0.012$): elke extra punt op `scl` hangt samen met gemiddeld `0.05` tot `0.10` extra punten op `agv`.',
          '**Kun je zeggen of $s = 8.488$ “groot” of “klein” is?** Nee, niet zomaar! Op een schaal van 0 tot 1000 is `8.5` piepklein, maar op een schaal van 0 tot 20 is het enorm. Je moet dus altijd eerst de **meetschaal** van `agv` kennen.',
          '**Kleine termtip in de reader:** in opgave 8 staat *psychoneurotism*; daarmee wordt gewoon de `scl`-variabele (*psychological distress* uit de SCL-90) bedoeld.',
        ],
      },
    ],
    psychologyExample: {
      title: 'BMI & Fysieke Activiteit (PA in duizendtallen stappen)',
      scenario: 'Stel we onderzoeken $n = 100$ mensen en voorspellen hun BMI uit het aantal duizendtallen stappen dat ze per dag lopen ($PA$). De software geeft: $\\widehat{BMI} = 29.578 - 0.655 \\cdot PA$, $s = 3.655$ en $SE_{b_1} = 0.158336$. Eén studente loopt 8.000 stappen ($PA = 8$) en heeft in werkelijkheid een BMI van $25.655$.',
      interpretation: 'We lopen hem samen rustig na:\n- **Voorspelling**: $29.578 - 0.655(8) = 24.338$.\n- **Residu (werkelijkheid min voorspelling)**: $25.655 - 24.338 = +1.317$ (zij zit dus 1.32 BMI-punten *boven* het verwachte gemiddelde).\n- **Toets of de helling echt niet 0 is**: $t = -0.654686 / 0.158336 = -4.13$ ($p < 0.0001$, heel overtuigend bewijs dat meer stappen samenhangt met een lager BMI).\n- **95%-BI voor $\\beta_1$** (met de voorzichtige $df = 80 \\Rightarrow t^* = 1.990$): $(-0.969;\\; -0.341)$.',
      spssOrOutputTip: 'Kijk bij $PA = 9.0$ (9.000 stappen) hoe enorm het verschil tussen de twee intervallen is! De puntvoorspelling is voor allebei $23.7$. Het 95%-BI voor het **gemiddelde van alle lopers met 9.000 stappen** is heerlijk smal: **23.0 tot 24.4**. Maar het 95%-**voorspellingsinterval voor één unieke persoon** loopt helemaal van **16.4 tot 31.0**!',
    },
    commonPitfalls: [
      '**De normaliteit checken op ruwe $x$ of $y$ in plaats van op de residuen.** Kijk altijd in de Q-Q-plot van de *residuen* $e_i$ — dat zijn de enige getallen waar de normaliteitsaanname over gaat.',
      '**Een betrouwbaarheidsinterval (CI) gebruiken als de vraag over één toekomstige persoon gaat.** Zodra je “één cliënt”, “één student” of “één nieuwe waarneming” leest, heb je het veel bredere **voorspellingsinterval (PI)** nodig.',
      '**Het residu omdraaien.** Onthoud het ezelsbruggetje *O − P* (**O**bserved minus **P**redicted): $e_i = y_i - \\hat{y}_i$.',
    ],
    selfChecks: [
      {
        question: 'Waarom blijft het voorspellingsinterval (PI) voor één enkele persoon zelfs bij een gigantische steekproef van $n = 1.000.000$ nog steeds heel breed?',
        answer: 'Wat goed als je dit aanvoelt! Met één miljoen mensen ken je de *gemiddelde lijn* bijna tot op de millimeter nauwkeurig (dus het CI wordt piepklein). Maar echte mensen blijven allemaal verschillend: die natuurlijke, individuele spreiding rond het groepsgemiddelde ($\\sigma$) verdwijnt **nooit** — dus de $+1$ onder de wortel bij het voorspellingsinterval blijft altijd staan.',
      },
    ],
  },

  // CHAPTER 2 — 10.2
  {
    id: 'ch-2',
    number: 5,
    title: '10.2 ANOVA voor Regressie & Correlatie-inferentie',
    subtitle: 'Kwadratensommen (SST, SSM, SSE), F-toets, handmatig rekenen & H₀: ρ = 0',
    estimatedMinutes: 70,
    sourceRefs: ['Samenvatting 10.2 (pp. 11–18)'],
    summary:
      'In sectie 10.2 vallen drie puzzelstukjes heel mooi in elkaar. Ten eerste koppelen we regressie aan **variantieanalyse (ANOVA)** via de optelsom `SST = SSM + SSE`, zodat je precies kunt zien hoeveel procent van de variatie jouw model verklaart. Ten tweede leren we hoe je een complete enkelvoudige regressie **met de hand** narekent (en hoe je jezelf controleert met $\\sum e_i = 0$). En ten derde ontdekken we een prachtige eenheid: **$F_{\\text{ANOVA}} = t_{\\text{helling}}^2 = t_{\\text{correlatie}}^2$** — plus wat je doet als je een correlatie wilt toetsen tegen een waarde die *niet* 0 is (**Fisher’s $Z$**).',
    intuition:
      'Stel je voor dat je helemaal geen predictor $x$ hebt: je beste gok voor iedereen is dan het simpele gemiddelde $\\bar{y}$. De totale “berg variatie” die je dan nog mist heet **SST** (*Total*). Nu teken je jouw regressielijn erdoorheen. Elk punt schuift een stukje dichter naar de lijn toe! De berg variatie die jouw lijn weet te **verklaren** heet **SSM** (*Model*). De rest die nog overblijft (de ruis) heet **SSE** (*Error*).\n\nHet magische is: als je alle afwijkingen kwadrateert en optelt, vallen de kruisproducten netjes tegen elkaar weg en geldt altijd precies **`SST = SSM + SSE`**. Daarmee wordt **$r^2 = SSM / SST$** heel tastbaar: letterlijk het *stukje van de berg variatie* dat jouw model heeft opgeruimd!',
    sections: [
      {
        heading: '2.1 De ANOVA-tabel voor enkelvoudige regressie — rij voor rij uitgepakt',
        body: 'Een ANOVA-tabel ziet er op het eerste gezicht misschien intimiderend uit, maar hij is eigenlijk heel logisch opgebouwd. Er zijn maar drie rijen:\n\n- **Model (Regression)**: hoeveel variatie jouw lijn *verklaart*. Vrijheidsgraden: $DFM = 1$ (want we hebben 1 predictor $x$). Kwadratensom: $SSM = \\sum (\\hat{y}_i - \\bar{y})^2$. Gemiddeld kwadraat: $MSM = SSM / 1$.\n- **Error (Residual)**: hoeveel ruis er *overblijft*. Vrijheidsgraden: $DFE = n - 2$ (twee kwijt aan $b_0$ en $b_1$). Kwadratensom: $SSE = \\sum (y_i - \\hat{y}_i)^2$. Gemiddeld kwadraat: $MSE = SSE / (n - 2)$ — en dat is exact gelijk aan **$s^2$**!\n- **Total**: alle variatie in $y$ bij elkaar. Vrijheidsgraden: $DFT = n - 1$. Kwadratensom: $SST = \\sum (y_i - \\bar{y})^2$. Gemiddeld kwadraat: $MST = SST / (n - 1) = s_y^2$.\n\nCheck even twee uitersten om gevoel te krijgen: bij een **perfecte rechte lijn** (nul ruis) is $SSE = 0$ en dus $SST = SSM$ ($r^2 = 1$). Bij **totaal geen lineair verband** ($b_1 = 0$) is $SSM = 0$ en dus $SST = SSE$ ($r^2 = 0$).\n\nDe **$F$-toets** deelt het verklaarde deel per vrijheidsgraad door de ruis per vrijheidsgraad: $F = MSM / MSE$. De $F$-verdeling $F(1, n-2)$ is **rechtsscheef** (begint bij 0, nooit negatief!) en de volgorde van vrijheidsgraden mag je **nooit** omdraaien. Omdat $F$ altijd rechtszijdig toetst, geeft een gewone $t$-toets bij enkelvoudige regressie vaak net iets meer flexibiliteit (je kunt daarmee ook eenzijdig toetsen én direct een betrouwbaarheidsinterval voor $\\beta_1$ bouwen).',
      },
      {
        heading: '2.2 Betrouwbaarheidsinterval (μ̂) vs. Voorspellingsinterval (ŷ) — de formules naast elkaar',
        body: 'Kijk eens rustig naar deze twee formules — het zal je opluchten dat ze bijna identiek zijn:\n\n$$SE_{\\hat{\\mu}} = s\\sqrt{\\frac{1}{n} + \\frac{(x^* - \\bar{x})^2}{\\sum(x_i - \\bar{x})^2}} \\quad \\text{vs.} \\quad SE_{\\hat{y}} = s\\sqrt{\\mathbf{1 +} \\frac{1}{n} + \\frac{(x^* - \\bar{x})^2}{\\sum(x_i - \\bar{x})^2}}$$\n\nZie je dat ene dikgedrukte getalletje **`1 +`** onder de wortel? Dát is het hele verschil! Die `1` (vermenigvuldigd met $s$) staat voor de eigen, onvoorspelbare schommeling van **één individu** rond zijn groepsgemiddelde. De andere twee termen ($\\frac{1}{n}$ en $\\frac{(x^* - \\bar{x})^2}{\\sum(x_i - \\bar{x})^2}$) gaan over hoe zeker we zijn over de *positie van de lijn*.\n\nMerk ook op: hoe verder jouw nieuwe waarde $x^*$ afligt van het gemiddelde $\\bar{x}$, hoe groter $(x^* - \\bar{x})^2$ wordt — dus **beide intervallen worden breder aan de randen** van je dataset (denk aan een zandlopervorm, smalst in het midden bij $\\bar{x}$)!',
      },
      {
        heading: '2.3 Inferentie voor populatiecorrelatie (ρ) & waarom Fisher’s Z nodig is',
        body: 'Eerst nog even de exacte identiteit: elke afwijking splits je op als $(y_i - \\bar{y}) = (\\hat{y}_i - \\bar{y}) + (y_i - \\hat{y}_i)$, en de piek van de rechtsscheve $F$-curve ligt meestal vlak bij `1`. Kritieke waarden haal je uit Tabel E (of Excel `=F.DIST.RT(F, df1, df2)` / R `pf`). Klopt je handmatige controle $\\sum e_i = 0$ niet? Kijk dan rustig eerst bij de **residuen** en bij je berekening van **$b_0$**.\n\n**Definitie *jointly Normal***: twee variabelen $x$ en $y$ zijn *gezamenlijk normaal* als (1) $x$ zelf normaal verdeeld is, én (2) de verdeling van $y$ voor elke vaste waarde van $x$ ook normaal is. Alleen dàn betekent een correlatie van $\\rho = 0$ dat $x$ en $y$ ook echt volledig onafhankelijk zijn. En let op: in tegenstelling tot regressie maakt het bij correlatie niets uit wie $x$ en wie $y$ is — de rol is volledig symmetrisch.\n\n**Waarom is de spreiding in $x$ zo fijn voor precisie?** Kijk naar $\\sigma_{b_1} = \\sigma / \\sqrt{\\sum(x_i - \\bar{x})^2}$: hoe breder je $x$-waarden uitgespreid liggen, hoe steviger je de helling kunt vastpinnen (kleinere $SE_{b_1}$!).\n\n**En dan Fisher’s $Z$-transformatie — waarom bestaat die eigenlijk?** Stel dat de echte correlatie in de populatie hoog is, bijvoorbeeld $\\rho = 0.75$. Een steekproefcorrelatie $r$ kan niet boven $+1.00$ uitkomen (daar zit een harde muur!), maar naar beneden toe heeft hij alle ruimte. Daardoor wordt de steekproevenverdeling van $r$ **scheef** zodra $\\rho \\neq 0$, en is een 95%-betrouwbaarheidsinterval voor $\\rho$ dus **NIET symmetrisch rond $r$**!\n\nDe slimme oplossing van Ronald Fisher: reken $r$ eerst om naar **$r_Z = \\frac{1}{2}\\ln\\frac{1+r}{1-r}$**. Op die nieuwe schaal is er geen muur bij $\\pm 1$ meer, dus is de verdeling weer prachtig **normaal en symmetrisch** met simpele standaardfout $SE_{r_Z} = 1/\\sqrt{n-3}$! Je bouwt daar rustig een symmetrisch interval (of doet een $z$-toets tegen $\\rho_0 \\neq 0$), en draait het resultaat via **$\\tanh(r_Z)$** weer terug naar de gewone $r$-schaal. Tip: speel hier eens twee minuutjes mee in het **Bayes & Fisher Z Lab** — zien is meteen snappen!',
      },
    ],
    formulas: [
      {
        name: 'ANOVA F-toets & Determinatiecoëfficiënt ($r^2$)',
        latex: 'F = \\frac{MSM}{MSE} = t^2, \\qquad r^2 = \\frac{SSM}{SST} = 1 - \\frac{SSE}{SST}',
        explanation: 'De **$F$-toets** vergelijkt het verklaarde stuk per vrijheidsgraad ($MSM$) met de ruis per vrijheidsgraad ($MSE$). Bij enkelvoudige regressie is dat exact gelijk aan het kwadraat van de $t$-statistiek ($F = t^2$). En **$r^2$** geeft heel intuïtief het percentage van alle variatie ($SST$) dat jouw lijn ($SSM$) heeft weten te verklaren.',
        whenToUse: 'Wanneer je uit een ANOVA-tabel wilt aflezen of het model significant is en hoeveel procent variantie het verklaart.',
      },
      {
        name: 'Fisher’s Z-transformatie, inverse & toets voor $\\rho_0 \\neq 0$',
        latex: 'r_Z = \\frac{1}{2}\\ln\\left(\\frac{1 + r}{1 - r}\\right), \\quad r = \\tanh(r_Z), \\quad Z = \\frac{r_Z - \\rho_Z}{1/\\sqrt{n - 3}} \\sim N(0,1)',
        explanation: 'Met **`ln`** (de natuurlijke logaritme!) zet je een begrensde correlatie $r$ om naar de onbegrensde, normale schaal $r_Z$. Voor het terugrekenen gebruik je **`tanh(r_Z)`** (of op de rekenmachine $\\frac{e^{2r_Z}-1}{e^{2r_Z}+1}$). Voorbeeld BI: bij $n = 50, r = 0.358$ krijg je op de $Z$-schaal $(0.089; 0.661)$, en na terugrekenen **$(0.088; 0.579)$**. Voorbeeld toets $H_0: \\rho = 0.3$: vergeet niet óók $0.3$ te transformeren naar $\\rho_Z = 0.310$, dan vind je $Z = 0.446$.',
        whenToUse: 'Altijd voor een betrouwbaarheidsinterval van $\\rho$, én altijd met de hand als je wilt toetsen tegen een **andere** waarde dan nul ($H_0: \\rho = \\rho_0$ met $\\rho_0 \\neq 0$).',
      },
      {
        name: 'Standaardfouten voor helling & intercept (handmatig)',
        latex: 'SE_{b_1} = \\frac{s}{\\sqrt{\\sum(x_i - \\bar{x})^2}}, \\quad \\sum(x_i - \\bar{x})^2 = (n - 1)s_x^2, \\quad SE_{b_0} = s\\sqrt{\\frac{1}{n} + \\frac{\\bar{x}^2}{\\sum(x_i - \\bar{x})^2}}',
        explanation: 'Hierin is **$s = \\sqrt{MSE}$** (de modelstandaardfout of RMSE), en **$s_x$** de gewone standaarddeviatie van de predictor $x$! Haal die twee alsjeblieft niet door elkaar. De slimme sluiproute $\\sum(x_i - \\bar{x})^2 = (n-1)s_x^2$ bespaart je enorm veel handmatig rekenwerk. Tip: houd tussendoor minstens **5 decimalen** aan zodat afrondingsfouten niet opstapelen.',
        whenToUse: 'Wanneer je zonder software uit samenvattende getallen ($n, s, \\bar{x}, s_x$) de standaardfout van de helling of het intercept moet berekenen.',
      },
      {
        name: 't-toets voor populatiecorrelatie ($H_0: \\rho = 0$)',
        latex: 't = \\frac{r\\sqrt{n - 2}}{\\sqrt{1 - r^2}} \\quad (df = n - 2)',
        explanation: 'Deze compacte formule heeft alleen de correlatie $r$ en de steekproefgrootte $n$ nodig. Het mooie is: er komt **exact hetzelfde $t$-getal** uit als wanneer je $t = b_1 / SE_{b_1}$ in regressie uitrekent!',
        whenToUse: 'Uitsluitend voor het toetsen van $H_0: \\rho = 0$ (nooit voor $\\rho_0 \\neq 0$!).',
      },
    ],
    keyTakeaways: [
      '**`SST = SSM + SSE` en `DFT = DFM + DFE`.** Zowel de kwadratensommen als de vrijheidsgraden tellen in enkelvoudige regressie netjes op ($DFM = 1$, $DFE = n - 2$, $DFT = n - 1$). Let op: Mean Squares ($MSM$ en $MSE$) mag je *nooit* bij elkaar optellen!',
      '**Significant betekent niet automatisch een grote $r^2$.** Bij een grote steekproef kan zelfs een piepklein effect ($r^2 = 10\\%$ of $14\\%$) een minuscule $p$-waarde geven. Kijk dus altijd naar allebei: *is het betrouwbaar?* ($p$) en *hoe sterk is het?* ($r^2$).',
      '**$\\sum e_i = 0$ is jouw eigen gratis foutendetector.** Klopt die som niet bij handmatig rekenen, dan weet je direct dat er een rekenfoutje zit in een residu of in $b_0$.',
      '**De heilige driehoek van enkelvoudige regressie.** Voor tweezijdige toetsen geldt exact: $t_{\\text{helling}} = t_{\\text{correlatie}}$ en $t^2 = F$.',
    ],
    lectureHighlights: [
      {
        lectureRef: 'College 2 & 3',
        title: 'JASP-output, s vs. sₓ & Fisher’s Z-toets (ρ₀ ≠ 0)',
        intro: 'College 2 en 3 laten je precies zien waar elk getal uit onze formules terugkomt in JASP, én wijzen op twee plekken waar studenten op het tentamen vaak per ongeluk struikelen: het verschil tussen `s` en `sₓ`, en de handmatige Fisher’s $Z$-toets.',
        points: [
          '**In JASP heet de residu-standaardfout `RMSE` ($= s = \\sqrt{MSE}$).** Kijk bijvoorbeeld naar *World Happiness 2017*: $MSE = 0.500 \\Rightarrow s = \\sqrt{0.500} = 0.707$, $R^2 = 120.498/197.071 = 0.611$, en $F(1,153) = 240.768 = 15.517^2$!',
          '**Algemene $df$-regel én `log` = `ln`:** onthoud voor het hele blok dat $df_{\\text{error}} = n - \\text{aantal geschatte coëfficiënten}$ (bij SLR dus $n - 2$). En heel belangrijk: overal waar in slides of op de formulekaart **`log`** staat, bedoelt de docent de **natuurlijke logaritme `ln`** (niet log met grondtal 10!).',
          '**Pas op voor het verschil tussen $s$ (RMSE) en $s_x$!** In $SE_{b_1} = s / \\sqrt{(n-1)s_x^2}$ staat de model-fout **$s$** in de *teller* (`0.707` bij WH), en de SD van predictor $x$ (**$s_x$**) in de *noemer* (`√8.65`), zodat $SE_{b_1} = 0.240$.',
          '**Fisher’s $Z$-toets voor $H_0: \\rho = \\rho_0$ ($\\rho_0 \\neq 0$):** transformeer **zowel $r$ als $\\rho_0$** én de hypotheses naar de $Z$-schaal, en reken $Z = \\frac{r_Z - \\rho_Z}{1/\\sqrt{n-3}}$ uit. Voorbeeld uit het college: $n=50, r=0.358, H_0:\\rho=0.3 \\Rightarrow Z = (0.375 - 0.310)/(1/\\sqrt{47}) = 0.446, P = 0.328$.',
          '**JASP-pad voor Fisher’s $Z$:** via `Regression → Correlation → Additional options` krijg je wel netjes het **BHI** voor $\\rho$, maar **toetsen tegen $\\rho_0 \\neq 0$ kan JASP niet direct — dat moet altijd met de hand!**',
        ],
        examTip: 'De $t$-toets voor correlatie werkt **uitsluitend** bij $H_0: \\rho = 0$. Zowel de handmatige **Fisher’s $Z$-toets** (C. Albers pdf) als de **BI/PI-formules** (M&M pp. 549–550) zijn expliciet tentamenstof!',
      },
    ],
    practicalNotes: [
      {
        practicalRef: 'Practicum 2 (2.2 Q7) & Practicum 3 (3.1–3.2)',
        title: 'van_apeldoorn.sav: ANOVA-check, voorspellen bij scl = 130 & handmatige Fisher Z',
        intro: 'In het tweede deel van Practicum 2 en in heel Practicum 3 ga je weer aan de slag met `van_apeldoorn.sav` — maar nu duik je dieper onder de motorkap om te controleren of je eigen handmatige berekeningen kloppen met wat JASP op het scherm zet.',
        jaspSteps: 'Vink bij `Linear Regression → Statistics` ook **`Descriptives`** aan, zodat je $\\bar{x} = 192.942$ en $s_x = 58.024$ meteen kunt aflezen voor je handmatige berekeningen. Onthoud: voor een toets tegen $\\rho_0 \\neq 0$ pak je gewoon je kladpapier en rekenmachine, want JASP heeft daar geen kant-en-klaar knopje voor!',
        points: [
          '**ANOVA-check (2.2 Q7):** bij $n = 153$ en $p = 1$ krijg je $df_{\\text{reg}} = 1$ en $df_{\\text{res}} = 151$. $MSM = 2587.086$ en $MSE = 72.051$, wat $F = 35.906$ geeft — controleer maar: $t^2 = 5.992^2 = 35.904$ (afgerond precies gelijk!).',
          '**Handmatige $SE_{b_1}$ (3.1):** eerst $\\sum(x_i - \\bar{x})^2 = (153-1) \\times 58.024^2 = 511\\,751.3$. De wortel daaruit is $715.4$, dus $SE_{b_1} = 8.49 / 715.4 = 0.012$ — exact wat JASP ook rapporteert!',
          '**Voorspellen bij een nieuwe cliënt ($scl = 130$, 3.1):** de *puntvoorspelling* is voor zowel een gemiddelde groep ($\\hat{\\mu}_y$) als één persoon ($\\hat{y}$) hetzelfde ($8.485$). Maar kijk naar de onzekerheid: **$SE_{\\hat{\\mu}} = 1.01$** versus **$SE_{\\hat{y}} = \\mathbf{8.55}$** — ruim **8× zo breed** voor één individu!',
          '**Fisher’s $Z$ BI’s & eenzijdige toets (3.2):** met $r = 0.438$ is $r_Z = 0.470$ en $SE_{r_Z} = 1/\\sqrt{150} = 0.0816$. Zo vind je voor 95% **$(0.30;\\; 0.56)$**, voor 90% smaller **$(0.32;\\; 0.54)$**, en voor 99% breder **$(0.25;\\; 0.59)$**. Voor de eenzijdige toets $H_0: \\rho = 0.3$ vs. $H_a: \\rho > 0.3$ reken je $Z = (0.470 - 0.310)/0.0816 \\approx 1.96$ ($p \\approx 0.025 < 0.05$) → we verwerpen $H_0$.',
        ],
      },
    ],
    psychologyExample: {
      title: 'Navelstrengdiameter ($x$) & Zwangerschapsduur ($y$) ($n = 6$)',
      scenario: 'Een klein maar heel leerzaam handmatig voorbeeld uit de samenvatting: voor $n = 6$ metingen geldt $\\bar{x} = 12.5$, $s_x = 8.36062$, $\\bar{y} = 26.66667$, $s_y = 8.75595$ en $r = 0.87699$. Via de sluiproute krijgen we direct $\\sum(x_i - \\bar{x})^2 = (6 - 1) \\times 8.36062^2 = 349.5$.',
      interpretation: 'We rekenen stap voor stap door: $b_1 = 0.87699 \\times (8.75595 / 8.36062) = 0.91846$, en $b_0 = 26.66667 - 0.91846(12.5) = 15.18592$. De zes residuen tellen netjes op tot $0$! Met $s^2 = 22.12732$ ($s = 4.70397$) krijgen we $SE_{b_1} = 4.70397 / \\sqrt{349.5} = 0.25162$, zodat $t = 0.91846 / 0.25162 = 3.65$ ($df = 4, P = 0.022$). Met $t^* = 2.776$ wordt het 95%-BI voor de helling $(0.220;\\; 1.617)$.',
      spssOrOutputTip: 'Ter vergelijking met de BMI-casus: daar is $F = 17.10 = (-4.13)^2$ met piepkleine $P < 0.0005$, maar $r^2 = 228.4 / 1537.5$ is toch maar **$14.85\\%$**. En bij de navelstrengstudie ($x^* = 10$ mm) is het 95%-BI voor het *gemiddelde* $(18.8;\\; 30.0)$ weken, terwijl het voorspellingsinterval voor één baby ruim **22 weken breed** is!',
    },
    commonPitfalls: [
      '**Het intercept $b_0$ toch betekenisvol uitleggen als $x = 0$ onzin is.** Een navelstrengdiameter van `0 mm` bestaat niet in de echte wereld — dan is $b_0 = 15.19$ puur een wiskundig ankerpunt voor de lijn.',
      '**Denken dat een hele kleine $p$-waarde automatisch een hoge $r^2$ betekent.** Onthoud de BMI-casus: $p < 0.0005$, maar toch maar $14.85\\%$ verklaarde variantie!',
      '**De vrijheidsgraden van $F(1, n-2)$ omdraaien of te vroeg afronden.** Zet de teller-df (model) altijd eerst en houd tussendoor rustig 5 decimalen aan.',
    ],
    selfChecks: [
      {
        question: 'In een enkelvoudige regressie vind je $t = -4.13$ voor de helling. Wat zijn dan meteen de waarden van de ANOVA $F$-statistiek en de $t$-statistiek voor correlatie $r$?',
        answer: 'Je hoeft niets moeilijk te herberekenen! **$F = t^2 = (-4.13)^2 \\approx 17.06$** (met onafgeronde decimalen $17.10$), en **$t_{\\text{correlatie}} = -4.13$** — exact gelijk aan die van de helling!',
      },
    ],
  },
];
