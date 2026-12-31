// Warm, patient, from-zero explanations ("lieve docent") for Chapters: ch-3, ch-4, ch-5, ch-6, ch-7
export const chaptersPart2 = [
  // CHAPTER 3 — Agresti Chapter 10
  {
    id: 'ch-3',
    number: 6,
    title: 'Agresti H10: Multivariate Relaties & Causaliteit',
    subtitle: '3 causaliteitscriteria, partiële tabellen, alle 7 typen relaties & Simpson’s paradox',
    estimatedMinutes: 65,
    sourceRefs: ['Samenvatting Agresti Ch. 10 (pp. 19–25)'],
    summary:
      'In Agresti Hoofdstuk 10 zetten we een superleuke en belangrijke stap: we kijken niet meer alleen naar twee variabelen ($x_1$ en $y$), maar vragen ons af wat er gebeurt als we een **derde variabele ($x_2$)** eerlijk meenemen in het verhaal. Dat noemen we **statistisch controleren**. Je leert eerst de drie harde voorwaarden voor causaliteit, en daarna rustig alle **7 klassieke patronen** die tevoorschijn kunnen komen zodra je jouw data opsplitst in **partiële tabellen**.',
    intuition:
      'Hoe controleer je voor een derde variabele als je geen laboratorium hebt? In een scheikundelab houd je de temperatuur gewoon fysiek constant in een afgesloten ruimte. Psychologen kunnen mensen niet terugsturen om ze een andere leeftijd of een andere opvoeding te geven — dus doen wij dat **achteraf met statistiek**!\n\nMet **partiële tabellen** kijken we bijvoorbeeld eerst alleen binnen de groep met *weinig* kerkbezoek, dan alleen binnen *gemiddeld*, en dan binnen *hoog*. Binnen elke deeltabel is die derde variabele steeds ongeveer gelijk. Zo ontmasker je schijnverbanden (kinderen met langere benen zijn beter in wiskunde — niet door hun benen, maar door hun **leeftijd**!), ketenrelaties, suppressors en Simpson’s paradox. Denk ook aan het lampje *“riemen vast”* in een vliegtuig: het gaat altijd *vóór* turbulentie aan, maar veroorzaakt de turbulentie natuurlijk niet!',
    sections: [
      {
        heading: '3.1 Causaliteit, anekdotes & verstorende variabelen',
        body: 'Om echt te mogen zeggen dat **$x_1$ de oorzaak is van $y$**, heb je volgens Agresti altijd **drie noodzakelijke voorwaarden** nodig:\n1. **Associatie**: $x_1$ en $y$ moeten echt met elkaar samenhangen (zonder verband geen oorzaak).\n2. **Juiste tijdsvolgorde**: de vermoedelijke oorzaak ($x_1$) moet in de tijd *eerst* gebeuren, en pas daarna het gevolg ($y$).\n3. **Uitsluiten van alternatieve verklaringen**: geen andere variabele ($x_2$) mag stiekem het echte werk doen.\n\nPas ook op voor losse anekdotes (*“Mijn oom Jan is 85 en rookt al 60 jaar!”*): die ontkrachten een **probabilistisch** (gemiddeld) verband niet. En lach eens om schijnassociaties door gezamenlijke tijdtrends: tussen 2000 en 2009 liepen het aantal scheidingen in Maine en de margarineconsumptie met $r = 0.993$ gelijk op! Een niet-gemeten derde variabele die roet in het eten gooit heet een **lurking variable**; als je een echte confounder vergeet mee te nemen in je model, krijg je **omitted variable bias** (vertekende schattingen).',
      },
      {
        heading: '3.2 De 7 typen multivariate relaties — rustig op een rij',
        body: 'Neem even de tijd om deze zeven familieleden rustig uit elkaar te houden; op het tentamen zijn ze erg populair:\n\n1. **Schijnverband (*Spurious*)**: $x_1 \\leftarrow x_2 \\rightarrow y$. De derde variabele $x_2$ veroorzaakt allebei. Zodra je voor $x_2$ controleert, **verdwijnt het verband** tussen $x_1$ en $y$ (zoals lengte en wiskunde gecontroleerd voor leerjaar, of scouting en delinquentie gecontroleerd voor kerkbezoek).\n2. **Ketenrelatie (*Chain / Mediator*)**: $x_1 \\rightarrow x_2 \\rightarrow y$. Hier werkt $x_1$ wél echt door op $y$, maar *via* tussenstap $x_2$ (bijv. opleiding $\\rightarrow$ inkomen $\\rightarrow$ levensduur). Zodra je voor $x_2$ controleert, **verdwijnt het verband** ook!\n3. **Meerdere onafhankelijke oorzaken**: $x_1 \\perp x_2$ (ze hangen onderling niet samen). Controleren voor $x_2$ verandert het verband tussen $x_1$ en $y$ helemaal niet.\n4. **Direct & indirect effect**: de oorzaken hangen onderling wel samen; het verband verzwakt meestal na controle, maar verdwijnt niet helemaal.\n5. **Suppressorvariabele (onderdrukker)**: heel verrassend! Zonder controle lijkt het verband bijna nul ($r \\approx 0$), maar zodra je controleert voor $x_2$, **verschijnt het verband opeens** (of wordt veel sterker)! Denk aan leeftijd: oudere mensen hebben gemiddeld meer inkomen (+), maar vaak minder formele opleiding (−), waardoor leeftijd het positieve effect van opleiding op inkomen verbergt.\n6. **Statistische interactie (*Moderatie*)**: het effect van $x_1$ op $y$ *verschilt* in sterkte of zelfs in richting per groep van $x_2$ (bijv. extra jaar opleiding levert voor mannen `5` op en voor vrouwen `3`). En onthoud: interactie is altijd wederzijds.\n7. **Simpson’s paradox**: de meest dramatische vorm van confounding! De richting van het verband **keert in elke partiële tabel volledig om** ten opzichte van het totaal (bijv. toelatingscijfers aan universiteitsfaculteiten).',
        calloutTitle: 'Even goed onthouden!',
        calloutBody: 'Kijk je alleen naar de getallen? Dan gedragen een **schijnverband** ($x_1 \\leftarrow x_2 \\rightarrow y$) en een **ketenrelatie** ($x_1 \\rightarrow x_2 \\rightarrow y$) zich **100% identiek**: in allebei verdwijnt het verband na controle voor $x_2$. Alleen jouw inhoudelijke kennis en de **tijdsvolgorde** kunnen jou vertellen welke van de twee het is!',
      },
      {
        heading: '3.3 Statistische controle in de praktijk & interactie toetsen',
        body: 'Je kunt controleren voor *alle* soorten variabelen — het principe blijft altijd hetzelfde:\n1. **Twee kwantitatieve variabelen**: maak een scatterplot en kleur de stippen op basis van de controlevariabele (*Lake Wobegon*: lengte & wiskunde $r = 0.81$ overall, maar binnen groep 2, 5 en 8 los bijna $0$!).\n2. **Kwantitatieve $y$ + categorische $x$**: vergelijk groepsgemiddelden per niveau van de controlevariabele (salaris van mannelijke vs. vrouwelijke docenten, gecontroleerd voor academische rang).\n3. **Twee categorische variabelen**: splits de kruistabel op in **partiële tabellen** (*Florida Death Penalty / Simpson’s paradox*: ras van verdachte vs. doodstraf, gecontroleerd voor ras van het slachtoffer).\n\nLet nog op drie praktische valkuilen uit Agresti:\n- **Formele definitie confounding**: twee verklarende variabelen hebben *allebei* effect op $y$ én hangen *onderling* samen.\n- **Pearson $X^2$-valkuil**: zie je in een partiële tabel een kleinere $X^2$ dan in de grote tabel? Dat bewijst **niet** dat het verband zwakker is geworden! $X^2$ krimpt namelijk automatisch als de steekproefgrootte **$n$** kleiner wordt — en opsplitsen maakt elke deeltabel natuurlijk kleiner (grotere $SE$, bredere BI’s). Kies voor een controlevariabele daarom liever **3 à 4 zinvolle categorieën**, maar voorkom bijna lege tabellen.\n- **Suppressor-tip**: controleer soms tóch voor een zinvolle $x_2$, zelfs als het bivariate verband $r \\approx 0$ is!\n\nWil je toetsen of er een echte **interactie** is tussen twee onafhankelijke groepen (bijvoorbeeld mannen vs. vrouwen)? Gebruik dan het verschil-interval:\n\n$$(\\text{Estimate}_2 - \\text{Estimate}_1) \\pm z\\sqrt{se_1^2 + se_2^2}$$\n\nLigt **$0$ buiten het interval**, dan verschillen de twee groepen echt significant van elkaar.',
      },
    ],
    formulas: [
      {
        name: 'Betrouwbaarheidsinterval voor interactie (2 onafh. groepen)',
        latex: '(\\text{Estimate}_2 - \\text{Estimate}_1) \\pm z\\sqrt{se_1^2 + se_2^2}',
        explanation: 'In de haakjes links staat simpelweg het **verschil** tussen de helling (of associatiemaat) in groep 2 en die in groep 1. Onder de wortel tellen we de **varianties ($se^2$)** van beide onafhankelijke schattingen op — precies zoals je in Stats1 leerde bij het verschil tussen twee gemiddelden! Daarna vermenigvuldig je met $z$ (bij 95% is dat $1.96$). Ligt **$0$ binnen het interval**, dan is er geen overtuigend bewijs voor een verschil (geen interactie).',
        whenToUse: 'Wanneer je voor twee onafhankelijke subgroepen (bij grote $n$) wilt toetsen of een verband echt anders is in groep 1 dan in groep 2.',
      },
    ],
    keyTakeaways: [
      '**Drie harde eisen voor causaliteit.** Zonder (1) associatie, (2) juiste tijdsvolgorde en (3) uitsluiting van alternatieve verklaringen mag je niet spreken van een causaal verband.',
      '**Schijnverband en ketenrelatie lijken in de cijfers als twee druppels water.** In allebei verdwijnt het verband zodra je controleert voor $x_2$. Alleen logica en tijdsvolgorde vertellen je of $x_2$ de gemeenschappelijke oorzaak is of een tussenstap.',
      '**Observationeel onderzoek bewijst nooit 100% causaliteit.** Hoe slim je ook controleert voor allerlei variabelen, er kan altijd nog een ongemeten *lurking variable* overblijven; alleen een gerandomiseerd experiment blijft de gouden standaard.',
      '**Geen interactie betekent niet dat predictoren niets met elkaar te maken hebben.** Het zegt alleen dat het *effect* van $x_1$ op $y$ voor elk niveau van $x_2$ ongeveer even groot is.',
    ],
    lectureHighlights: [
      {
        lectureRef: 'College 4',
        title: 'Actuele casussen, statistische controle & categoriseren',
        intro: 'In College 4 brengt de docent al die abstracte schema’s tot leven met beroemde, echte voorbeelden uit de wetenschap en het nieuws. Zo merk je hoe belangrijk het is om niet op het eerste oppervlakkige getal af te gaan!',
        points: [
          '**NWO-subsidiestudie (Van der Lee & Ellemers vs. Albers, PNAS 2015):** in de eerste analyse leek er een significant genderverschil bij het krijgen van onderzoeksbeurzen ($\\chi^2, p = 0.045$). Maar toen Casper Albers **statistisch controleerde voor wetenschapsveld** (vrouwen vroegen vaker beurzen aan in competitievere vakgebieden met lagere slaagkansen), verdween dat verschil!',
          '**COVID-sterfte in de VS (sept. 2022, Simpson’s paradox):** krantenkoppen schrokken van het feit dat `61%` van de `12.593` overleden mensen gevaccineerd was (slechts `39%` ongevaccineerd). Dat kwam omdat ouderen en kwetsbaren bijna allemaal gevaccineerd waren! Zodra je eerlijk controleert op leeftijd en risico’s, bleek de sterftekans **18.6× kleiner** na vaccinatie.',
          '**Drie-lijnensamenvatting om alles in één seconde te herkennen:** **spurious / chain** $\\rightarrow$ verband *verdwijnt* na controle; **suppressor** $\\rightarrow$ verband *verschijnt* pas na controle; **interactie / moderatie** $\\rightarrow$ sterkte of richting *verschilt* per niveau van de derde variabele.',
          '**Wees voorzichtig met categoriseren:** bij de suppressor-tabel (*Education vs. Income* opgesplitst in jong/oud) waarschuwt de docent: **hak een continue variabele meestal níet in grove hokjes**, want dan gooi je waardevolle informatie weg.',
          '**Vergeet oorzaak nummer 6 niet:** naast direct, spurious, chain, moderator en suppressor kan $r_{AB} \\neq 0$ natuurlijk ook gewoon puur **toeval (een Type I-fout)** zijn — of zelfs QRP’s/fraude (College 11!).',
        ],
        examTip: 'Onthoud dit kernzinnetje: als je alleen ziet dat $r_{A,B} \\neq 0$, weet je nog **niets** zeker over welk van de 6 typen (direct, spurious, chain, moderator, suppressor, toeval) hier aan het werk is.',
      },
    ],
    practicalNotes: [
      {
        practicalRef: 'Practicum 4 (4.2)',
        title: 'Partiële tabellen: gewelddadige videogames & delinquentie (N = 800)',
        intro: 'In het tweede deel van Practicum 4 stap je even weg uit JASP om met eigen ogen en pen een klassiek psychologisch voorbeeld uit te rekenen: worden jongeren echt gewelddadiger van gewelddadige videogames, of speelt hun vriendengroep mee?',
        points: [
          '**De eerste blik (bivariate tabel 4.1, $N = 800$):** kijk je naar iedereen samen, dan lijkt het schrikken! Van de gamers pleegt $60/400 = \\mathbf{15\\%}$ geweld, tegenover $36/400 = \\mathbf{9\\%}$ van de niet-gamers.',
          '**De tweede blik (opsplitsen op gewelddadige vrienden, Tabel 4.2):** zodra we eerlijk kijken binnen groepen met *evenveel* gewelddadige vrienden, **verdwijnt het hele verschil als sneeuw voor de zon**: Low **`4%` vs. `4%`**, Moderate **`12%` vs. `12%`**, en High **`20%` vs. `20%`**!',
          '**Wat leer je hiervan?** Gewelddadige vrienden vormen hier een perfecte alternatieve verklaring (*confounding / common response*). Op basis van deze data is er dus geen bewijs voor een causaal effect van videogames op geweld.',
        ],
      },
    ],
    psychologyExample: {
      title: 'Algemeen geluk & huwelijksgeluk (mannen vs. vrouwen)',
      scenario: 'Stel onderzoekers meten het verband tussen algemeen geluk en huwelijksgeluk apart voor mannen ($0.674$, met $se = 0.0614$) en voor vrouwen ($0.689$, met $se = 0.0599$). Is dat verband voor vrouwen echt sterker dan voor mannen (interactie)?',
      interpretation: 'We rekenen het verschil rustig uit: $0.689 - 0.674 = 0.015$. Nu de foutmarge: $1.96 \\times \\sqrt{0.0614^2 + 0.0599^2} = 1.96 \\times 0.0858 = 0.168$. Het 95%-BI loopt dus van **$-0.153$ tot $+0.183$**. Omdat **$0$ ruim binnen dit interval valt**, hebben we geen enkel bewijs voor interactie met geslacht.',
      spssOrOutputTip: 'Vergelijk dat eens met de klassieke casus scouting & delinquentie: bivariaat leek het 9% vs. 15%, maar binnen laag, midden en hoog kerkbezoek waren de percentages exact gelijk (`20/20%`, `12/12%`, `4/4%`).',
    },
    commonPitfalls: [
      '**Schijnverband en ketenrelatie proberen te onderscheiden met alleen statistiek.** Dat kan wiskundig niet — je hebt altijd inhoudelijke kennis over tijdsvolgorde nodig.',
      '**Denken dat “geen interactie” betekent dat de variabelen onafhankelijk zijn.** Ook zonder interactie kunnen twee variabelen prima sterk samenhangen met $y$ en met elkaar.',
      '**Een controlevariabele te grof indelen (bijv. alleen “jong” vs. “oud”).** Dan houd je binnen de categorieën nog steeds enorme variatie over, waardoor je *onvoldoende* controleert!',
    ],
    selfChecks: [
      {
        question: 'Een biviaat verband tussen $x_1$ en $y$ is bijna 0. Maar zodra je $x_2$ toevoegt als controlevariabele, springt het verband tussen $x_1$ en $y$ opeens naar sterk positief. Hoe heet $x_2$?',
        answer: 'Dat is een **suppressorvariabele** (letterlijk: een *onderdrukker*). Zonder $x_2$ werd het echte verband verstopt en onderdrukt.',
      },
    ],
  },

  // CHAPTER 4 — 11.1
  {
    id: 'ch-4',
    number: 7,
    title: '11.1 Meervoudige Lineaire Regressie: Theorie',
    subtitle: 'Ceteris paribus, vrijheidsgraden n − p − 1, voorwaardelijke t-toets & globale F-toets',
    estimatedMinutes: 55,
    sourceRefs: ['Samenvatting 11.1 (pp. 26–30)'],
    summary:
      'Nu maken we onze regressielijn klaar voor de echte wereld! Bij **meervoudige lineaire regressie** (*multiple linear regression*, MLR) voorspel je één getal (**$y$**) niet langer uit slechts één predictor, maar uit **$p$ predictoren tegelijk** (zoals leeftijd, inkomen én opleiding, of zelfs 0/1 **dummy-variabelen** voor geslacht). Het sleutelwoord van het hele hoofdstuk is ***ceteris paribus***: elke helling $b_j$ en elke $t$-toets vertelt je het effect van die ene variabele, *terwijl alle andere predictoren in het model constant worden gehouden*.',
    intuition:
      'Stel je voor dat je een taart aan vrijheidsgraden hebt ter grootte van **$n$** (één voor elke proefpersoon in je onderzoek). Voor elke onbekende waarde die ons model moet schatten, snijden we één stukje van die taart af! We schatten **$p$ hellingen** ($b_1, \\dots, b_p$) én **$1$ intercept** ($b_0$) — samen dus $p + 1$ stukjes.\n\nWat er overblijft voor de foutterm (*error*) is dus precies **$DFE = n - p - 1$**! Check maar even of het klopt met enkelvoudige regressie ($p = 1$): dan staat er $n - 1 - 1 = n - 2$. Zie je hoe netjes dat altijd blijft kloppen?',
    sections: [
      {
        heading: '4.1 Het populatiemodel & alle parameters rustig bekeken',
        body: 'Het model voor meervoudige regressie is gewoon de grotere broer van wat je in 10.1 al leerde:\n\n$$y_i = \\beta_0 + \\beta_1 x_{i1} + \\beta_2 x_{i2} + \\dots + \\beta_p x_{ip} + \\epsilon_i$$\n\nGeometrisch tekenen we geen rechte lijn meer in 2D, maar een **plat vlak** (bij $p = 2$) of hypervlak (bij $p > 2$) door de puntenwolk. Tel even hoeveel onbekende populatieparameters dit model heeft: het intercept **$\\beta_0$**, alle **$p$ hellingen** ($\\beta_1, \\dots, \\beta_p$), én de gemeenschappelijke residustandaardafwijking **$\\sigma$** — samen dus altijd **$p + 2$** onbekende parameters!\n\nWees hier extra waakzaam voor **extrapolatie**: zelfs als een waarde van $x_1$ op zichzelf heel gewoon is, en een waarde van $x_2$ ook, kan de *combinatie* ervan zeldzaam zijn (zoals een kind van 8 jaar met een mastersdiploma). En interpreteer $\\beta_0$ weer alleen als alle predictoren tegelijk gelijk aan $0$ mogen zijn.',
      },
      {
        heading: '4.2 Kleinste kwadraten & de 4 klassieke tentamendenkfouten',
        body: 'De computer kiest $b_0, \\dots, b_p$ weer via **OLS (*Ordinary Least Squares* / kleinste-kwadratenmethode)**: hij minimaliseert de som van alle gekwadrateerde foutjes $\\sum (y_i - b_0 - b_1 x_{i1} - \\dots - b_p x_{ip})^2$. Elke combinatie $(x_1, \\dots, x_p)$ vormt een eigen subpopulatie — ook combinaties die niet letterlijk in jouw steekproef staan! Voor een individuele helling gebruik je de algemene $t$-toets $t = (b_j - \\beta_j^*) / SE_{b_j}$ met $df = n - p - 1$.\n\nHier zijn de **vier denkfouten** waar bijna iedereen minstens één keer op let:\n1. **“Een significante $F$-toets betekent dat álle predictoren significant zijn.”** Fout! Het betekent alleen dat *minstens één* helling niet gelijk aan 0 is.\n2. **“Ik kijk gewoon naar alle losse $t$-toetsen om te zien of het hele model werkt.”** Fout! Meerdere losse $t$-toetsen doen blaast de kans op een **Type I-fout** (vals alarm) op. Kijk altijd eerst naar de globale $F$-toets!\n3. **Sterke overlap (multicollineariteit) verkeerd begrijpen.** Als twee predictoren heel veel op elkaar lijken (bijv. twee bijna identieke intelligentietests), kan het gebeuren dat de **globale $F$-toets sterk significant** is, terwijl **beide losse $t$-toetsen niet-significant** zijn! Geen van beide voegt uniek iets toe bovenop de ander, maar *samen* zijn ze ontzettend nuttig.\n4. **Vrijheidsgraden niet zelf narekenen.** Controleer altijd in de tabel: $DFM = p$, $DFE = n - p - 1$, $DFT = n - 1$. Dat kost je 3 seconden en vangt meteen fouten in je modelkeuze of data-invoer.\n\n**Extra tentamencheck — multivariate extrapolatie & intercept $b_0$:** Pas altijd op voor **multivariate extrapolatie**! Zelfs wanneer elke predictor *afzonderlijk* netjes binnen het steekproefbereik valt (bijvoorbeeld *leeftijd* tussen 8 en 65 jaar én *opleiding* tussen 6 en 20 jaar), kan een specifieke *combinatie* toch ver buiten de wolk van echte datapunten liggen — denk aan een **8-jarig kind met 18 jaar opleiding**! Voor zulke onmogelijke of niet-geobserveerde combinaties mag je het regressievlak niet gebruiken. Hetzelfde geldt voor het **intercept $b_0$**: dat heeft alleen een **zinvolle inhoudelijke interpretatie** wanneer het nulpunt ($x_1 = x_2 = \\dots = x_p = 0$) realistisch binnen het bereik van jouw echte data valt.',
      },
    ],
    formulas: [
      {
        name: 'Regressiestandaardfout (Meervoudig)',
        latex: 's = \\sqrt{MSE} = \\sqrt{\\frac{\\sum e_i^2}{n - p - 1}}',
        explanation: 'In de teller tel je alle gekwadrateerde foutjes op; in de noemer deel je door het aantal overgebleven vrijheidsgraden (**$n - p - 1$**). Daarna trek je de wortel zodat **$s$** weer in dezelfde eenheid staat als $y$ — de typische grootte van een voorspelfout rond ons regressievlak.',
        whenToUse: 'Om de algemene modelspreiding ($\\sigma$) te schatten uit de ANOVA-tabel van een meervoudige regressie.',
      },
      {
        name: 'Globale ANOVA F-toets & $R^2$',
        latex: 'F = \\frac{MSM}{MSE} \\sim F(p,\\, n - p - 1), \\qquad R^2 = \\frac{SSM}{SST}',
        explanation: 'Deze ene toets bekijkt **alle hellingen tegelijk**: $H_0: \\beta_1 = \\beta_2 = \\dots = \\beta_p = 0$. Let op: het intercept **$\\beta_0$ hoort daar níet bij**! **$R^2$** is nog steeds het percentage variatie in $y$ dat alle $p$ predictoren samen weten te verklaren.',
        whenToUse: 'Altijd als eerste globale toets om te zien of het volledige model samen beter voorspelt dan zomaar het gemiddelde $\\bar{y}$.',
      },
      {
        name: 'Voorwaardelijke t-toets & BI (per predictor)',
        latex: 't = \\frac{b_j}{SE_{b_j}}, \\qquad b_j \\pm t^* SE_{b_j} \\quad (df = n - p - 1)',
        explanation: 'Elke **$t$-toets** is *voorwaardelijk*: hij vraagt of predictor $x_j$ nog **extra** unieke voorspellende waarde toevoegt *bovenop alle andere predictoren die al in het model zitten*. In het interval pak je $t^*$ bij $df = n - p - 1$.',
        whenToUse: 'Wanneer je één specifieke predictor $x_j$ wilt beoordelen binnen een meervoudig model.',
      },
      {
        name: 'Wherry’s Adjusted $R^2$ (formulekaart!)',
        latex: 'R^2_{\\text{adj}} = R^2 - \\frac{p}{n - p - 1}(1 - R^2)',
        explanation: 'Gewone $R^2$ stijgt *altijd* een beetje zodra je er een extra variabele bijgooit — zelfs als die puur uit ruis bestaat! Wherry’s formule trekt daarom een eerlijke **straf** af: $\\frac{p}{n-p-1}$ maal het nog onverklaarde stuk ($1 - R^2$). Bij grote $n$ en kleine $p$ is die straf piepklein; bij veel predictoren op een kleine steekproef wordt het gat flink groter! *(De alternatieve vorm $1 - (1-R^2)\\frac{n-1}{n-p-1}$ geeft exact hetzelfde getal.)*',
        whenToUse: 'Om eerlijk modellen met een verschillend aantal predictoren te vergelijken — staat niet in Moore & McCabe, maar is wél expliciet tentamenstof!',
      },
    ],
    keyTakeaways: [
      '**Elke $\\beta_j$ is een partiële helling (*ceteris paribus*).** Lees $b_j$ altijd als: “als $x_j$ met 1 eenheid stijgt, verandert de verwachte $y$ met $b_j$, *mits alle andere predictoren in het model constant blijven*.”',
      '**Het intercept $\\beta_0$ doet niet mee aan de globale $F$-toets.** De nulhypothese van $F$ zegt alleen dat alle $p$ hellingen gelijk aan 0 zijn ($H_0: \\beta_1 = \\dots = \\beta_p = 0$).',
      '**Significante $F$ betekent “minstens één”, niet “allemaal”.** Een sterke globale $F$-toets vertelt je dat het model *als team* werkt; de losse $t$-toetsen laten pas zien welke spelers afzonderlijk onmisbaar zijn.',
      '**Reken de drie vrijheidsgraden altijd even na.** $DFM = p$, $DFE = n - p - 1$ en $DFT = n - 1$ geven je direct grip op elke ANOVA-tabel op het tentamen.',
    ],
    lectureHighlights: [
      {
        lectureRef: 'College 5',
        title: 'DBQ-casus, JASP & Wherry’s Adjusted R² (formulekaart!)',
        intro: 'In College 5 maakt de docent meervoudige regressie heel concreet met een bekende psychologische vragenlijst over risicovol rijgedrag. Ook voegt de docent één formule toe die **niet** in Moore & McCabe staat — dus die markeren we hier extra duidelijk voor je!',
        points: [
          '**Driver Behavior Questionnaire (DBQ, Lazuras et al., 2022, $n = 301$):** onderzoekers voorspelden verkeersovertredingen (`violations`) uit rijfouten (`errors`) en onoplettendheid (`lapses`): $\\widehat{\\text{violations}} = 0.76 + 0.65\\,\\text{errors} + 0.02\\,\\text{lapses}$ ($R=0.528, R^2=0.279, s=\\sqrt{0.219}=0.468, F(2,298)=57.7, p<0.001$). `errors` is heel sterk significant ($t = 0.647/0.083 = 7.795$), maar `lapses` voegt *bovenop* `errors` niets extra’s meer toe.',
          '**Onderscheid $r_{yx}$ van multiple $R = r_{y,\\hat{y}}$:** bij één predictor kan $r_{yx}$ tussen $-1$ en $+1$ liggen. In meervoudige regressie is **$R$** de correlatie tussen de *echte* $y$ en de *voorspelde* $\\hat{y}$ — die ligt daarom altijd tussen **$0$ en $1$** (nooit negatief!).',
          '**Wherry’s Adjusted $R^2$ (tentamenformule!):** $R^2_{\\text{adj}} = R^2 - \\frac{p}{n-p-1}(1 - R^2)$. Voorbeeld uit de slides: $n = 202, p = 2, R^2 = 0.705 \\Rightarrow R^2_{\\text{adj}} = 0.702$.',
          '**JASP-pad:** ga naar `Regression → Linear regression` en sleep eenvoudig *meerdere* predictoren tegelijk naar het vak **`Covariates`**. Goed nieuws: formules om $b_j$ zelf met de hand uit te rekenen komen pas in **Stats3**, en $SE_{b_j}$ mag je altijd uit de output aflezen!',
        ],
        examTip: '**Wherry’s $R^2_{\\text{adj}}$-formule staat NIET in het tekstboek**, maar staat wél op je digitale formulekaart en wordt expliciet op het tentamen gevraagd — oefen er dus even één keer rustig mee!',
      },
    ],
    practicalNotes: [
      {
        practicalRef: 'Practicum 5 (5.1 & 5.2)',
        title: 'Meervoudige regressie & Filter in JASP (Holzer 1977 & schuppert.sav)',
        intro: 'In Practicum 5 ga je voor het eerst *echte* meervoudige regressie in JASP draaien — én leer je meteen een handige vaardigheid: hoe je alleen een specifieke subgroep (hier moeders met Borderline Persoonlijkheidsstoornis, `group = 2`) selecteert met het **JASP Filter**.',
        jaspSteps: 'Voor 5.2 (Filter): check *eerst* helemaal bovenaan dat het icoontje naast `group` op **Nominaal** staat (drie gekleurde bolletjes)! Klik daarna links op het **Filter-symbool**, sleep `group` in het filtervak, kies `=` en typ `2`, en klik op **Apply filter**. Controleer direct of je **$n = 96$** en gemiddelde stress **$\\bar{y} = 87.2665$** krijgt — zo weet je zeker dat je filter goed staat!',
        points: [
          '**5.1 `Holzer 1977.sav` ($n = 40, p = 2$):** psychische klachten (`mental`) worden voorspeld uit stressvolle levensgebeurtenissen (`life`) en sociaaleconomische status (`ses`): $\\widehat{mental} = 28.230 + 0.103\\,life - 0.097\\,ses$ ($R^2 = 0.34$, $s = 4.56$). Persoon 1 laten ze zien als afrondingsles: handmatig krijg je $\\widehat{mental} = 24.82$ ($e_1 = -7.82$), terwijl JASP met onafgeronde schatters **$24.79$** ($e_1 = -7.79$) geeft.',
          '**5.2 `schuppert.sav` (BPD-groep `group = 2`, $n = 96$):** moederlijke opvoedingsstress wordt voorspeld uit drie opvoedschalen: $\\widehat{stress} = 65.191 - 0.371\\,EW_{child} + 1.004\\,REJ_{child} + 0.608\\,OP_{child}$ ($R^2 = 0.190, s = 22.83$). Alleen **Rejection (`REJchild`)** is significant ($p = .021$, 95%-BI $(0.154;\\; 1.854)$): meer ervaren afwijzing hangt samen met meer opvoedingsstress.',
        ],
      },
    ],
    psychologyExample: {
      title: 'Gezamenlijke F vs. losse t-toets (de overlap-puzzel)',
      scenario: 'Stel: een onderzoeker meet $n = 80$ deelnemers op $p = 4$ sterk met elkaar samenhangende predictoren. De globale $F(4, 75)$-toets geeft $p < 0.001$ (heel sterk significant!), maar álle vier losse $t$-toetsen geven $p > .08$ (allemaal niet-significant!). Is de computer stuk?',
      interpretation: 'Zeker niet! Dit is juist het klassieke bewijs voor **multicollineariteit**. De vier predictoren vertellen voor een groot deel *hetzelfde verhaal*. Daarom lijkt geen enkele onmisbaar zodra de andere drie er al inzitten (hoge $p$ bij de losse $t$-toetsen), maar als **team** verklaren ze wel degelijk heel veel variantie in $y$ (significante $F$-toets)!',
    },
    commonPitfalls: [
      '**Het intercept $\\beta_0$ per ongeluk in $H_0$ van de $F$-toets stoppen.** De $F$-toets vraagt alleen of *alle hellingen* gelijk aan 0 zijn.',
      '**Een niet-significante losse $t$-toets lezen als “$x_1$ heeft los niets met $y$ te maken”.** Een hoge $p$-waarde in meervoudige regressie betekent alleen dat $x_1$ weinig *extra* nieuws toevoegt **bovenop** de andere predictoren in het model.',
    ],
    selfChecks: [
      {
        question: 'Een meervoudig model heeft $n = 120$ proefpersonen en $p = 5$ predictoren. Wat zijn $DFM$, $DFE$ en $DFT$, en hoeveel onbekende parameters heeft het model?',
        answer: 'Heel rustig stap voor stap:\n- **$DFM = p = 5$** (voor de 5 hellingen).\n- **$DFE = n - p - 1 = 120 - 5 - 1 = 114$** (5 hellingen + 1 intercept eraf).\n- **$DFT = n - 1 = 119$** (check: $5 + 114 = 119$, klopt!).\n- **Aantal onbekende parameters:** $p + 2 = 7$ (het intercept $\\beta_0$, de 5 hellingen $\\beta_1\\dots\\beta_5$, én de foutstandaardafwijking $\\sigma$).',
      },
    ],
  },

  // CHAPTER 5 — Agresti 11.6 & 11.7
  {
    id: 'ch-5',
    number: 8,
    title: 'Agresti 11.6 & 11.7: Partiële Correlatie & Beta’s',
    subtitle: 'Eerste-orde r, PRE-interpretatie van r², semi-partieel (sr) & beta-gewichten b*',
    estimatedMinutes: 65,
    sourceRefs: ['Samenvatting Agresti 11.6 & 11.7 (pp. 31–34)'],
    summary:
      'Stel je voor: je wilt meten hoe sterk één predictor ($x_1$) samenhangt met $y$ nadat je eerlijk hebt gecontroleerd voor een andere predictor ($x_2$). En je wilt appels en peren eerlijk vergelijken — bijvoorbeeld het effect van *inkomen in euro’s* naast *opleiding in jaren*. Precies daarvoor leer je hier drie fijne maten: **partiële correlatie ($pr$)**, **semi-partiële correlatie ($sr$, uit College 6!)** en **gestandaardiseerde regressiecoëfficiënten ($b^*$)**.',
    intuition:
      'Denk bij de **gekwadrateerde partiële correlatie ($pr^2$ / PRE)** aan een **taart** op een balk van 0 tot 1:\n- $x_1$ heeft eerst al een flink stuk van de taart opgegeten: dat stuk heet $r_{yx_1}^2$.\n- Wat er **nog overblijft** (de onverklaarde variantie) is $1 - r_{yx_1}^2$.\n- Nu komt $x_2$ binnen en pakt een extra uniek hapje ter grootte van $R^2 - r_{yx_1}^2$.\n\nKijk nu naar het *prachtige* verschil tussen **semi-partieel ($sr^2$)** en **partieel ($pr^2$)**:\n- **$sr_2^2$** kijkt naar het hapje van $x_2$ als deel van de **hele taart** (de totale variantie van $Y$).\n- **$pr_2^2$** kijkt naar datzelfde hapje als deel van alleen het **overgebleven stuk taart** ($1 - r_{yx_1}^2$). Daarom is $|pr|$ altijd groter dan of gelijk aan $|sr|$!',
    sections: [
      {
        heading: '5.1 Eerste- en hogere-orde partiële correlatie (§11.6)',
        body: 'In de notatie $r_{yx_1 \\cdot x_2}$ staat alles waarvoor je **controleert** altijd netjes **rechts van de punt**. Je “poetst” de invloed van $x_2$ als het ware weg uit zowel $y$ als $x_1$, en berekent daarna een gewone correlatie tussen de twee overgebleven stukjes.\n\nEn heb je *meer* dan één controlevariabele (bijv. $x_3$ gecontroleerd voor zowel $x_1$ als $x_2$)? Dan werkt precies dezelfde PRE-gedachte:\n\n$$r_{yx_3 \\cdot x_1, x_2}^2 = \\frac{R_{y|x_1,x_2,x_3}^2 - R_{y|x_1,x_2}^2}{1 - R_{y|x_1,x_2}^2}$$\n\nTrek je de wortel uit $r^2$, kijk dan altijd naar het **teken (plus of min) van $b_3$** in het regressiemodel — de partiële correlatie heeft altijd precies hetzelfde teken als de bijbehorende regressiehelling!',
      },
      {
        heading: '5.2 Gestandaardiseerde regressiecoëfficiënten (b*) & wanneer F = t²',
        body: 'Waarom kun je gewone $b$-coëfficiënten niet zomaar met elkaar vergelijken? Omdat een predictor in *duizenden euro’s* automatisch een piepklein getal als $b$ krijgt, terwijl een predictor op een schaal van *1 tot 5* een groot getal krijgt. **Gestandaardiseerde coëfficiënten ($b_j^*$)** (ook wel *Beta weights*) lossen dat op door elke variabele om te rekenen naar $z$-scores (gemiddelde 0, SD 1).\n\nZo lees je **$b_j^*$**: *“voor elke **1 standaarddeviatie** stijging in $x_j$ verandert onze voorspelling $\\hat{y}$ met **$b_j^*$ standaarddeviaties**, mits alle andere predictoren gelijk blijven.”* In de gestandaardiseerde vergelijking $\\hat{z}_y = b_1^* z_{x_1} + b_2^* z_{x_2}$ valt het **intercept helemaal weg (= 0)**, want iemand die op alle predictoren precies gemiddeld scoort ($z = 0$) krijgt ook precies het gemiddelde $\\bar{y}$ voorspeld ($z_y = 0$).\n\nNog drie fijne weetjes om rustig mee te nemen:\n- **Wanneer geldt $F = t^2$?** **ALLEEN** wanneer de nulhypothese $H_0$ precies **1 parameter** tegelijk toetst! Toets je meerdere parameters tegelijk, dan gebruik je altijd een $F$-toets.\n- **Partial regression plot**: $r_{yx_1 \\cdot x_2}$ is letterlijk gelijk aan de gewone correlatie van de stippen in zo’n gezuiverde plot.\n- **Bij enkelvoudige regressie ($p = 1$)** geldt altijd exact: **$b_1^* = r$**!',
      },
    ],
    formulas: [
      {
        name: 'Eerste-orde partiële correlatie ($pr_1$ — kolom `Partial`)',
        latex: 'pr_1 = r_{yx_1 \\cdot x_2} = \\frac{r_{yx_1} - r_{yx_2} r_{x_1 x_2}}{\\sqrt{(1 - r_{yx_2}^2)(1 - r_{x_1 x_2}^2)}}',
        explanation: 'Deze maat controleert **zowel $y$ als $x_1$** voor de invloed van $x_2$. In de **teller** haal je de indirecte invloed via $x_2$ van het gewone verband $r_{yx_1}$ af. In de **noemer** schaal je zowel door wat er in $y$ overblijft ($1 - r_{yx_2}^2$) als wat er in $x_1$ overblijft ($1 - r_{x_1x_2}^2$). In het Ballentine Venn-diagram is dat $pr_1^2 = \\frac{a}{a+e}$.',
        whenToUse: 'Wanneer je uit een correlatiematrix (bij $p = 2$) het zuivere verband tussen $y$ en $x_1$ wilt uitrekenen, gecontroleerd voor $x_2$.',
      },
      {
        name: 'Semi-partiële correlatie ($sr_1$ — kolom `Part`, College 6!)',
        latex: 'sr_1 = r_{y(x_1 \\cdot x_2)} = \\frac{r_{yx_1} - r_{yx_2} r_{x_1 x_2}}{\\sqrt{1 - r_{x_1 x_2}^2}}, \\qquad sr_1^2 = R^2 - r_{yx_2}^2 = a',
        explanation: 'Kijk hoe de teller **exact gelijk** is aan die van $pr_1$! Alleen in de **noemer** valt $(1 - r_{yx_2}^2)$ weg, omdat $sr_1$ **alleen predictor $x_1$** voor $x_2$ controleert en $Y$ helemaal heel laat! Daardoor meet $sr_1^2$ het unieke deel van de **totale** $Y$-variantie, en is altijd $|sr_1| \\le |pr_1|$.',
        whenToUse: 'Niet in Agresti, maar **wél expliciete tentamenstof** uit College 6! Gebruik wanneer je wilt weten hoeveel *totale* variantie $x_1$ uniek toevoegt.',
      },
      {
        name: 'Gekwadrateerde partiële correlatie (PRE-vorm)',
        latex: 'r_{yx_2 \\cdot x_1}^2 = \\frac{R^2 - r_{yx_1}^2}{1 - r_{yx_1}^2}',
        explanation: 'Een heerlijke sluiproute als je $R^2$ en het losse kwadraat $r_{yx_1}^2$ al kent: in de **teller** staat het extra stukje variantie dat $x_2$ toevoegt; in de **noemer** staat de rest die $x_1$ nog had laten liggen.',
        whenToUse: 'Snelle berekening vanuit $R^2$ en een bivariaat verband $r$, zonder de grote wortelformule nodig te hebben.',
      },
      {
        name: 'Gestandaardiseerde coëfficiënt & z-vergelijking',
        latex: 'b_j^* = b_j \\left(\\frac{s_{x_j}}{s_y}\\right), \\qquad \\hat{z}_y = b_1^* z_{x_1} + b_2^* z_{x_2} + \\dots + b_p^* z_{x_p}',
        explanation: 'Vermenigvuldig de gewone helling **$b_j$** met de verhouding **$s_{x_j} / s_y$** (SD van $x_j$ boven, SD van $y$ onder!). Zo verdwijnen alle meeteenheden en mag je predictoren eerlijk met elkaar vergelijken.',
        whenToUse: 'Om te bepalen welke predictor in een meervoudig model het sterkste partiële effect heeft (op een gelijke SD-schaal).',
      },
    ],
    keyTakeaways: [
      '**Partiële correlatie ($pr$) blijft altijd tussen $-1$ en $+1$ en heeft hetzelfde teken als $b_j$.** Als $b_1$ negatief is in de meervoudige regressie, dan moeten $pr_1$ én $sr_1$ dus ook negatief zijn.',
      '**Een gestandaardiseerde beta ($b_j^*$) mag wél groter zijn dan $1$!** Bij sterke multicollineariteit kan $|b_j^*| > 1$ voorkomen — schrik daar dus niet van (in tegenstelling tot $r$, $pr$ of $sr$, die altijd binnen $[-1, 1]$ blijven).',
      '**De rangorde van $|b_j^*|$ volgt exact de rangorde van $|t|$.** De $t$-toets voor $H_0: \\beta_j^* = 0$ is precies gelijk aan die voor $H_0: \\beta_j = 0$: de grootste $|b^*|$ heeft in hetzelfde model dus ook de grootste $|t|$.',
      '**In de $z$-score vergelijking valt het intercept altijd weg ($= 0$).** Omdat gemiddelde scores ($z = 0$) altijd het gemiddelde voorspellen.',
    ],
    lectureHighlights: [
      {
        lectureRef: 'College 6',
        title: 'Semi-partiële correlatie (sr), Ballentine Venn & VIF',
        intro: 'Even heel scherp opletten hier, want College 6 voegt **superbelangrijke tentamenstof** toe die *niet* in Agresti staat: de **semi-partiële correlatie ($sr$)**, **Ballentine Venn-diagrammen** en de vuistregel **`VIF < 4`**. Hieronder staat het helemaal rustig voor je uitgepakt!',
        points: [
          '**Expliciete tentamenstof buiten Agresti!** Zowel de **Ballentine Venn-diagrammen** (kijk ook even naar het schema hierboven!) als de **semi-partiële correlatie ($sr_i$)** worden gewoon op het tentamen getoetst.',
          '**Alle 4 correlaties rustig naast elkaar:** (1) $r_{yx}$ (*zero-order*): gewoon verband tussen $y$ en $x$. (2) $R = r_{y\\hat{y}}$ (*multivariaat*): verband tussen echte $y$ en voorspelling. (3) $pr_1 = r_{yx_1\\cdot x_2}$ (**beide** $y$ én $x_1$ gezuiverd van $x_2$). (4) $sr_1 = r_{y(x_1\\cdot x_2)}$ (**alleen** predictor $x_1$ gezuiverd van $x_2$). Handmatig rekenen hoef je in Stats2 maximaal tot **$p = 2$**.',
          '**De Ballentine-gebieden ($a, b, c, e$):** $a$ is het unieke stukje van $x_1$, $c$ is het unieke stukje van $x_2$, $b$ is de overlap tussen $x_1$ en $x_2$ (die $y$ verklaart), en $e$ is de overgebleven ruis. Daarom geldt $sr_1^2 = a = R^2 - r_{yx_2}^2$ en $pr_1^2 = \\frac{a}{a+e} = \\frac{R^2 - r_{yx_2}^2}{1 - r_{yx_2}^2}$.',
          '**Welke kolom in JASP/SPSS?** Vink *Part and partial correlations* aan: de kolom **`Partial`** is $pr$, en de kolom **`Part`** is $sr$! (Ezelsbruggetje: `Part` is het *kortere* woord → alleen $x_1$ gezuiverd → en het *kleinere* getal $|sr| \\le |pr|$.)',
          '**Multicollineariteit & `VIF < 4`:** sterke samenhang tussen predictoren tast de modelassumpties **niet** aan! Wel blaast het de standaardfouten ($SE$) op (bredere BI’s) en geldt dan dat $R^2 \\neq r_{y1}^2 + r_{y2}^2$ (die optelsom klopt alleen als $r_{x_1x_2} = 0$). Vuistregel uit de output: **`VIF_j < 4`** is prima.',
          '**Sesamstraat-voorbeeld ($n=240$, $y=\\text{POSTBODY}$):** met $r_{y,\\text{PREBODY}}=0.645$, $r_{y,\\text{PRENUMB}}=0.514$ en hoge overlap $r_{12}=0.696$ vind je $pr_{\\text{PRENUMB}}=0.119$, $sr_{\\text{PRENUMB}}=0.091$ en $R^2=0.425$.',
        ],
        examTip: 'Op de formulekaart staan zowel $pr_1$ als $sr_1$ voor $p=2$! Check bij elke tentamenvraag eerst heel kalm: vragen ze naar **`Part` ($sr$)** (noemer = *hele* $Y$) of naar **`Partial` ($pr$)** (noemer = *onverklaarde* $Y$)?',
      },
    ],
    practicalNotes: [
      {
        practicalRef: 'Practicum 6 (6.1 & 6.2)',
        title: 'Handmatig sr/pr/Wherry R²_adj (Holzer) & JASP bij p > 2 (hate_crime.csv)',
        intro: 'In Practicum 6 oefen je precies de twee kanten van College 6: eerst helemaal netjes met de hand voor $p = 2$ (`Holzer 1977.sav`), en daarna zie je dat je bij $p = 3$ (`hate_crime.csv`) gewoon rustig op de JASP-output mag vertrouwen.',
        jaspSteps: 'Ga naar `Regression > Linear Regression > Statistics > Regression Coefficients` en vink **`Part and partial correlations`** aan. In de tabel lees je direct **`Part`** ($= sr$) en **`Partial`** ($= pr$) af!',
        points: [
          '**6.1 `Holzer 1977.sav` ($p = 2$):** met $r_{y,\\text{life}}=0.372$, $r_{y,\\text{ses}}=-0.399$ en kleine overlap $r_{12}=0.123$ vind je $sr_{\\text{life}}=0.424$, $sr_{\\text{ses}}=-0.448$; $pr_{\\text{life}}=0.463$, $pr_{\\text{ses}}=-0.483$; en **Wherry’s $R^2_{\\text{adj}} = 0.339 - \\frac{2}{37}(0.661) = \\mathbf{0.303}$**. Omdat $r_{12}$ zo klein is, liggen $r$, $sr$ en $pr$ hier heel dicht bij elkaar!',
          '**Verbale interpretatie + typfoutwaarschuwing!** $sr_{\\text{life}}$ is de correlatie tussen `MENTAL` en *`LIFE` los van `SES`*; $pr_{\\text{life}}$ is de correlatie tussen *`MENTAL` los van `SES`* en *`LIFE` los van `SES`*. *(Let op: in de studentreader staat per ongeluk “life and ses”, en in het antwoordenblad staat `se_life` in plaats van `sr_life`!)*',
          '**6.2 `hate_crime.csv` ($p = 3$):** met drie predictoren wordt het met de hand te ingewikkeld — dat is **geen tentamenstof**! Je leest $sr$ en $pr$ dan gewoon uit JASP af en interpreteert ze netjes in woorden.',
        ],
      },
    ],
    psychologyExample: {
      title: 'Florida (Simpson’s paradox) & Mentale klachten (LIFE & SES)',
      scenario: '**Florida:** tussen criminaliteit ($y$) en opleiding ($x_1$) lijkt een sterk *positief* verband ($r_{yx_1} = 0.468$). Maar beide hangen sterk samen met verstedelijking ($x_2$): $r_{yx_2} = 0.678$ en $r_{x_1x_2} = 0.791$.\n**Mentale klachten (`Holzer`):** $x_1$ = LIFE ($r = 0.372, s = 22.6$), $x_2$ = SES ($r = -0.399, s = 25.3$), $r_{x_1x_2} = 0.123$, $R^2 = 0.339$, $s_y = 5.5$, $\\hat{y} = 28.23 + 0.103 x_1 - 0.097 x_2$.',
      interpretation: '**Florida:** we vullen de partiële correlatieformule rustig in: $r_{yx_1 \\cdot x_2} = \\frac{0.468 - 0.678(0.791)}{\\sqrt{0.5403 \\times 0.3743}} = \\mathbf{-0.152}$. Kijk wat er gebeurt: zodra we corrigeren voor verstedelijking, klapt het verband helemaal om van positief naar negatief!\n**LIFE & SES:** $r_{yx_1 \\cdot x_2} = 0.463 \\Rightarrow 0.463^2 = 0.21$ (21% van de nog onverklaarde variantie!). Voor de beta-gewichten: $b_1^* = 0.103(22.6/5.5) = 0.43$ en $b_2^* = -0.097(25.3/5.5) = -0.45$ (SPSS geeft `.428` en `-.451`, met $|t| = 3.177$ en $3.351$). Voor iemand met $z_{x_1} = 2$ en $z_{x_2} = -2$ voorspellen we $\\hat{z}_y = 0.43(2) - 0.45(-2) = +1.76 \\approx 1.8$ SD (top ~4%!).',
    },
    commonPitfalls: [
      '**Denken dat $|b_j^*|$ nooit boven de $1$ mag uitkomen.** Dat geldt alleen voor correlaties ($r, pr, sr$); bij sterke multicollineariteit mag $|b_j^*|$ wél groter zijn dan $1$.',
      '**De breuk $\\frac{s_{x_j}}{s_y}$ op zijn kop zetten bij het omrekenen van $b_j$ naar $b_j^*$.** Onthoud: je wilt de oude $x$-eenheden kwijt en $y$-SD’s overhouden, dus $s_{x_j}$ staat boven en $s_y$ onder!',
    ],
    selfChecks: [
      {
        question: 'Als in de software-output predictor A $|b^*| = 0.451$ heeft en predictor B $|b^*| = 0.428$, welke predictor heeft dan ook de grootste absolute $|t|$-waarde?',
        answer: '**Predictor A!** In een en hetzelfde regressiemodel loopt de rangorde van de groottes van $|b_j^*|$ altijd exact gelijk op met de rangorde van de $|t|$-waarden.',
      },
    ],
  },

  // CHAPTER 6 — 11.2
  {
    id: 'ch-6',
    number: 9,
    title: '11.2 Meervoudige Regressie in de Praktijk (GPA-casus)',
    subtitle: 'Z-scores, plafond-effect, multicollineariteit, modelselectie & Partiële F-toets',
    estimatedMinutes: 65,
    sourceRefs: ['Samenvatting 11.2 (pp. 35–38)'],
    summary:
      'Nu brengen we alles wat we over regressie hebben geleerd samen in één echt praktijkonderzoek! In hoofdstuk 11.2 volgen we $n = 150$ bètastudenten om hun universitaire **GPA** te voorspellen uit middelbareschoolcijfers (`HSM`, `HSS`, `HSE`) en `SAT`-scores. Je leert hoe je rustig door de voorbereidende analyses gaat, een **plafond-effect** herkent, eerlijk verschillende modellen met elkaar vergelijkt én een hele *groep* variabelen tegelijk toetst met de **Partiële $F$-toets**.',
    intuition:
      'Stel je de **Partiële $F$-toets** voor als een eerlijke *“voegt dit hele pakket iets toe?”*-test. Je hebt eerst een kleiner (*beperkt*) model met bijvoorbeeld alleen middelbareschoolcijfers. Daarna voeg je in één klap een hele groep extra variabelen toe (alle 3 de `SAT`-scores) om het grotere (*volledige*) model te maken.\n\nDaarna kijk je naar de overgebleven ruis (`RSS` of `SSE`): zakt die ruis genoeg om het aantal extra variabelen ($\\Delta df$) te rechtvaardigen? Dan is die **hele groep samen** wél degelijk nuttig — zelfs als elke losse `SAT`-score door onderlinge overlap een zwakke $t$-toets had!',
    sections: [
      {
        heading: '6.1 Voorbereidende analyse, residuplots & GPA Model 1',
        body: 'In het echte onderzoek zijn je deelnemers bijna nooit een perfecte loting uit de hele wereldpopulatie. Daarom gebruiken we voor de $n = 150$ bètastudenten een **proces-argument**: we zien ze als een representatieve steekproef van een doorlopend *proces* (alle toekomstige bètastudenten).\n\nVoordat je conclusies trekt, loop je deze rustige checks door:\n- **Extreme waarden opsporen met $z$-scores**: $z = (x - \\bar{x})/s$ (bijv. HSM min 2.00 $\\rightarrow z = -4.51$; GPA min 0.03 $\\rightarrow z = -3.43$). Onthoud weer: doe **geen** Q-Q-plot op de ruwe $x$ of $y$ vooraf!\n- **Grote-$n$ correlatievalkuil**: bij $n = 150$ is zelfs een heel klein verband ($|r| \\ge 0.16$) al significant. Omgekeerd kan een predictor met een *niet*-significante losse correlatie in meervoudige regressie soms toch nuttig blijken!\n- **Residuplots**: plot de residuen tegen **$\\hat{y}$ én tegen ELKE predictor $x_j$ apart**.\n- **Model 1 (`HSM + HSS + HSE`, $n=150, p=3$)**: $DFM = 3, DFE = 146, DFT = 149$; $SSM = 22.700, SSE = 76.975, SST = 99.675$; $MSM = 7.56663, MSE = 0.52723 \\Rightarrow F = 14.35, p < 0.0001, s = 0.7261, R^2 = 22.77\\%$.\n- **Vergelijking met alleen SAT (*Ex. 11.10*)**: $F(3,146) = 6.28, p = 0.0005$, maar $R^2 = 11.43\\%$ — ongeveer de helft van alleen `HSM + HSS` (`22.35%`)!\n- **Wat collineariteit doet met voorspellingen**: haal je `HSE` weg, dan springen de losse $b$-coëfficiënten flink op en neer, maar de uiteindelijke **voorspelling $\\widehat{\\text{GPA}}$** voor een student blijft bijna gelijk (`2.67` vs. `2.76`). In **Minitab** zie je ook `VIF` (bv. `1.81`), `R-sq(pred)` en **Mallows’ $C_p$**.',
      },
      {
        heading: '6.2 Contextafhankelijkheid, Adjusted R² & Modelselectie (2ᵖ − 1)',
        body: 'Kijk wat er gebeurt in Model 1 door de sterke overlap tussen schoolcijfers ($r_{HSM,HSS} = 0.67$): `HSM` is net significant ($t = 2.25, p = 0.0262$), maar `HSS` ($p = 0.0536$) en `HSE` ($p = 0.3728$) halen de grens niet. Haal je nu die ene overbodige, overlappende variabele **`HSE`** weg, dan schiet **`HSS`** opeens naar $t = 2.99$ ($p = 0.003$!), terwijl $R^2$ nauwelijks daalt ($0.2277 \\to 0.2235$) en $s$ gelijk blijft ($0.726$).\n\nLeer deze **4 eigenschappen van Adjusted $R^2$** uit je hoofd (ze zijn dol op deze meerkeuzevraag!):\n- $R^2_{\\text{adj}}$ is **altijd kleiner** dan gewone $R^2$ (hij straft extra predictoren af).\n- Hij schat de proportie verklaarde variantie in de **populatie**.\n- Als $n/p$ groot is (veel mensen, weinig predictoren), liggen $R^2_{\\text{adj}}$ en $R^2$ heel dicht bij elkaar.\n- **NIET waar**: dat $R^2_{\\text{adj}}$ altijd groter wordt als $p$ groter wordt — onnuttige predictoren laten $R^2_{\\text{adj}}$ juist *dalen*!\n\nEn nog een snelle check uit de oefenvragen: **welke 2 aannames check je met een scatterplot van residuen tegen $\\hat{y}$?** **Lineariteit** en **homogeniteit van varianties** — dus *géén* normaliteit (daar heb je altijd een Q-Q-plot voor nodig!). Met $p = 6$ predictoren zijn er in totaal $2^6 - 1 = 63$ mogelijke deelmodellen; het model met de kleinste $s$ heeft wiskundig ook altijd de hoogste Adjusted $R^2$.',
      },
    ],
    formulas: [
      {
        name: 'Aantal unieke scatterplots & mogelijke deelmodellen',
        latex: '\\text{Plots} = \\frac{p(p+1)}{2}, \\qquad \\text{Deelmodellen} = 2^p - 1',
        explanation: 'Als je $p$ predictoren hebt plus 1 uitkomstvariabele $y$, krijg je in totaal $p + 1$ variabelen. De eerste formule telt hoeveel unieke tweetallen (*scatterplots*) je daarmee moet bekijken — bij $p = 6$ zijn dat er $\\frac{6 \\times 7}{2} = 21$. De tweede formule telt hoeveel verschillende combinaties van predictoren je kunt maken (de $-1$ sluit het lege model uit): bij $p = 6$ zijn dat $63$ modellen!',
        whenToUse: 'Voorafgaand aan je data-exploratie en om te overzien hoe groot het modelselectie-probleem is.',
      },
      {
        name: 'Partiële F-toets (een groep variabelen tegelijk toetsen)',
        latex: 'F = \\frac{(RSS_{\\text{beperkt}} - RSS_{\\text{volledig}}) / \\Delta df}{RSS_{\\text{volledig}} / df_{\\text{volledig}}} \\sim F(\\Delta df,\\, df_{\\text{volledig}})',
        explanation: 'In de **teller** kijk je hoeveel de onverklaarde ruis (`RSS`, hetzelfde als `SSE`) daalt als je de extra groep variabelen toevoegt, eerlijk gedeeld door het aantal extra variabelen (**$\\Delta df$**). In de **noemer** staat de gewone gemiddelde ruis per vrijheidsgraad ($MSE$) van het *volledige* model. Is de verhouding groot, dan voegt de groep als geheel iets echts toe!',
        whenToUse: 'Wanneer je twee *geneste* modellen met elkaar vergelijkt (bijv. alle 3 SAT-scores samen toevoegen bovenop schoolcijfers).',
      },
    ],
    keyTakeaways: [
      '**Met $p$ predictoren moet je $\\frac{p(p+1)}{2}$ scatterplots bekijken.** Even snel uitrekenen voorkomt dat je een combinatie (zoals onderlinge overlap tussen twee predictoren) overslaat.',
      '**Vergelijk modellen nooit met gewone $R^2$, maar met kleinste $s$ of hoogste Adjusted $R^2$.** Gewone $R^2$ gaat altijd omhoog als je extra variabelen toevoegt, ook bij totale onzinvariabelen.',
      '**Bij een plafond-effect (zoals GPA max `4.0`) worden residuen linksscheef.** Dankzij een grote steekproef ($n = 150$) blijven je $t$- en $F$-toetsen gelukkig betrouwbaar, maar individuele **voorspellingsintervallen** worden wél onbetrouwbaar.',
      '**Eén overbodige variabele weghalen kan wonderen doen.** Haal je een overlappende variabele weg (zoals `HSE`), dan krijgt een buurvariabele (`HSS`) opeens ruimte om wél significant te worden.',
    ],
    lectureHighlights: [
      {
        lectureRef: 'College 7',
        title: 'Complete analyse, 4 assumpties & 6-stappen workflow',
        intro: 'In College 7 neemt de docent je heel rustig aan de hand door een *complete* meervoudige regressieanalyse van stap 1 tot stap 6 — precies zoals een onderzoeker het in het echt aanpakt. Bekijk hierboven ook het schema `mlr-complete-workflow`, dan zie je direct welke schatter er stukgaat bij welke schending!',
        points: [
          '**Jouw doel bepaalt hoe je bouwt:** bij *Prediction* (AI / machine learning) gooi je veel variabelen in het model en corrigeer je voor overfitting. Bij *Inferential statistics* (Stats2 & Stats3) start je altijd met een vooraf bedachte onderzoeksvraag en eerlijke modelvergelijking.',
          '**De 4 assumpties + 2 vaste extra checks:** (1) **Onafhankelijkheid** (check je onderzoeksprotocol; gaat mis bij herhaalde metingen of geneste data), (2) **Lineariteit** (leuk detail: polynomiale regressie $y = \\alpha + \\beta_1 x + \\beta_2 x^2 + \\varepsilon$ is wél nog steeds lineair in de *parameters*! Logistische regressie niet), (3) **Homoscedasticiteit**, (4) **Normaliteit** (een **Q-Q-plot** wint het altijd van een histogram of boxplot!). Plus altijd: **outliers/invloed** (`|std. res.| > 3` en/of **`Cook’s D > 1`**) en **multicollineariteit** (**`VIF < 4`**).',
          '**Wat doe je als je echt een outlier vindt?** Check eerst op typfouten! Verwijder een punt alleen als je daar een *goede inhoudelijke reden* voor hebt. Twijfel je? Rapporteer dan heel netjes **twee modellen** naast elkaar: eentje mét en eentje zónder de outlier.',
          '**College-casus Age & Fatigue ($n = 280$, alles $z$-gestandaardiseerd):** $F(4,275)=48.6, p<0.001, R^2=0.414$. Los leek leeftijd misschien belangrijk, maar na controle is `AGE` ($-0.098$) niet meer significant; gehoorverlies (`HEARIMPAIR`: $+0.234$), geheugenklachten (`MEMORY`: $-0.298$) en stemming (`MOODDISTURB`: $+0.321$) zijn dat wél!',
        ],
        examTip: 'Leer dit rijtje heel rustig uit je hoofd: schending van **lineariteit** maakt **zowel $b$ als $SE$** onbetrouwbaar; schending van **homoscedasticiteit** of **onafhankelijkheid** laat $b$ heel maar maakt de **$SE$** (en dus $t, p$ en het BI) onbetrouwbaar!',
      },
    ],
    practicalNotes: [
      {
        practicalRef: 'Practicum 7',
        title: 'Assumpties checken: Holzer (1977) & Halloween Candy',
        intro: 'In Practicum 7 leer je om als een zorgvuldige onderzoeker de assumpties in JASP na te lopen — en vooral om heel **bescheiden en wetenschappelijk zuiver** op te schrijven wat je in een Q-Q-plot ziet.',
        jaspSteps: 'Ga naar `Regression → Linear Regression`. Vink onder `Statistics → Residuals` **`Casewise diagnostics`** aan, en vink onder `Assumption Checks` **`Q-Q plot standardized residuals`** aan.',
        points: [
          '**Zo formuleer je een Q-Q-plotconclusie altijd!** Zeg: *“er is **geen bewijs voor een schending** van de normaliteitsaanname”*. Zeg dus **nooit**: *“aan de aanname is voldaan”* — we kunnen afwezigheid van een schending immers nooit 100% bewijzen, alleen kijken of er tegenbewijs is.',
          '**Extra visuele hulp:** naast de Q-Q-plot helpt een **boxplot (en/of histogram) van de opgeslagen residuen** je om symmetrie rustig te beoordelen.',
          '**`candy-data.csv` (7.3):** $\\widehat{\\text{winpercent}} = 39.787 + 15.586\\,\\text{pricepercent} + 6.731\\,\\text{sugarpercent}$. De assumpties zien er prima uit, maar toch verklaart het model weinig variantie (lage $R^2$): *schone assumpties maken een model nog niet automatisch een goed voorspelmodel!*',
        ],
      },
    ],
    psychologyExample: {
      title: 'Partiële F-toets: SAT-scores vs. Schoolcijfers (n = 150)',
      scenario: 'Alle 6 predictoren samen geven $F = 8.95, p < 0.0001, R^2 = 0.2730, RSS_{\\text{volledig}} = 72.465$ ($df = 143$) — maar let op: **géén enkele** individuele $t$-toets is significant! Alleen schoolcijfers: $RSS = 76.975$ ($df = 146$). Alleen SAT: $RSS = 88.286$ ($df = 146$).',
      interpretation: 'We vullen rustig twee keer de Partiële $F$-toets in:\n- **SAT bovenop schoolcijfers:** $F = \\frac{(76.975 - 72.465)/3}{72.465/143} = \\frac{1.5035}{0.50675} = \\mathbf{2.97}$ ($df = 3, 143; p = 0.0341$) → **significant!** Als groep voegen de 3 SAT-scores dus echt iets toe.\n- **Schoolcijfers bovenop SAT:** $F = \\frac{(88.286 - 72.465)/3}{0.50675} = \\mathbf{10.41}$ ($p < 0.0001$) → **heel sterk significant!**',
    },
    commonPitfalls: [
      '**Bij een linksscheve residuplot door een plafond-effect denken dat alles kapot is.** Bij een grote steekproef ($n = 150$) blijven $F$- en $t$-toetsen prima betrouwbaar — alleen individuele voorspellingsintervallen lijden er echt onder.',
      '**Modelselectie doen op basis van de gewone $R^2$.** Gebruik altijd $s$ of **Adjusted $R^2$**, anders blijf je eindeloos onnuttige predictoren toevoegen.',
    ],
    selfChecks: [
      {
        question: 'Een model heeft $p = 5$ predictoren (plus 1 respons). Hoeveel unieke scatterplots moet je bekijken in een scatterplotmatrix?',
        answer: 'Vul rustig de formule in: $\\frac{p(p+1)}{2} = \\frac{5 \\times 6}{2} = \\mathbf{15}$ unieke scatterplots.',
      },
    ],
  },

  // CHAPTER 7 — 12.1
  {
    id: 'ch-7',
    number: 10,
    title: '12.1 One-Way ANOVA: Model & Variantieanalyse',
    subtitle: 'Brug met t-toets (F = t²), 3 aannames, gepoolde s_p & de ANOVA-tabel',
    estimatedMinutes: 60,
    sourceRefs: ['Samenvatting 12.1 (pp. 39–42)'],
    summary:
      'Welkom bij **ANOVA** (*Analysis of Variance*)! Bij One-Way ANOVA willen we de gemiddelden van **$I$ onafhankelijke groepen** tegelijk vergelijken ($H_0: \\mu_1 = \\mu_2 = \\dots = \\mu_I$). Misschien denk je: *“huh, waarom heet een toets voor gemiddelden dan variantieanalyse?”* Dat is eigenlijk heel slim: we kijken hoeveel de groepsgemiddelden **tussen** groepen uit elkaar liggen (`MSG`), en vergelijken dat met de normale individuele ruis **binnen** groepen (`MSE` $= s_p^2$).',
    intuition:
      'Denk even terug aan de *pooled* $t$-toets voor twee groepen uit College 0! Kwadrateer die formule bij gelijke groepsgroottes, en je krijgt:\n\n$$F = t^2 = \\frac{(n/2)(\\bar{x}_1 - \\bar{x}_2)^2}{s_p^2}$$\n\nKijk eens hoe tastbaar die breuk is: de **teller** meet het *signaal* (hoe ver liggen de groepsgemiddelden uit elkaar?). De **noemer** meet de *ruis* (hoe erg schommelen mensen binnen elke groep?). Hoe groter het signaal ten opzichte van de ruis, hoe groter **$F$** wordt — en hoe sterker jouw bewijs dat niet alle groepsgemiddelden gelijk zijn! Let wel op: één significante $F$-toets vertelt je alleen *dát* er ergens een verschil zit, nooit *welke* groepen precies verschillen.',
    sections: [
      {
        heading: '7.1 Het model & de 3 aannames (rustig gecontroleerd)',
        body: 'In het One-Way ANOVA-model schrijven we elke waarneming als:\n\n$$x_{ij} = \\mu_i + \\epsilon_{ij} \\quad (i = 1, \\dots, I;\\; j = 1, \\dots, n_i)$$\n\nHierin is **$x_{ij}$** de score van persoon $j$ in groep $i$, **$\\mu_i$** het echte gemiddelde van groep $i$, en **$\\epsilon_{ij}$** de persoonlijke afwijking rond dat groepsgemiddelde. Je hebt dus $I$ groepsgemiddelden plus $1$ gedeelde spreiding $\\sigma$.\n\nDeze **drie aannames** check je altijd rustig:\n1. **Onafhankelijke SRSs** (of eerlijke willekeurige toewijzing in een experiment).\n2. **Normaliteit** van de fouttermen $N(0, \\sigma)$: check weer de **Q-Q-plot van de residuen**. Fijne geruststelling: dankzij de Centrale Limietstelling is ANOVA behoorlijk robuust bij grote groepen (bijv. $n > 45$ per groep), zolang er geen extreme scheefheid of gekke uitschieters zijn.\n3. **Gelijke SD’s (homoscedasticiteit)**: de beste *visuele* check in One-Way ANOVA is een **boxplot per groep van de residuen** (even brede doosjes!). Als numerieke vuistregel gebruik je **$\\max(s_i) < 2 \\times \\min(s_i)$** (de grootste SD is minder dan twee keer de kleinste).\n\nTwee fijne extra regeltjes:\n- **Grensgeval**: als *alle* steekproefgemiddelden exact gelijk zijn, dan is de variatie tussen groepen nul (**$SS_{\\text{between}} = 0$**), maar **$MSE$** is gewoon **$> 0$** (want mensen binnen groepen verschillen nog steeds van elkaar!).\n- **Enkelvoudig 95%-BI voor één groep op basis van eigen `sd`**: vraagt een tentamenvraag expliciet naar een interval *“gebaseerd op de sd van die groep”*, gebruik dan $\\bar{y}_i \\pm t^*_{(n_i - 1)} \\frac{sd_i}{\\sqrt{n_i}}$ (eigen $df = n_i - 1$, níet gepoolde $s_p$!).',
      },
      {
        heading: '7.2 Exacte SS-formules, robuustheid & softwarelabels (12.1)',
        body: 'In de ANOVA-tabel kom je drie kwadratensommen tegen:\n- **$SST = \\sum (x_{ij} - \\bar{x})^2$** (alle variatie van iedereen t.o.v. het grote gemiddelde $\\bar{x}$).\n- **$SSG = \\sum n_i (\\bar{x}_i - \\bar{x})^2$** (variatie *tussen* de groepen — het signaal).\n- **$SSE = \\sum (n_i - 1)s_i^2 = \\sum (x_{ij} - \\bar{x}_i)^2$** (variatie *binnen* de groepen — “Error” betekent hier gewone verschillen tussen mensen, géén meetfout!).\n\nNog vier praktische tips:\n- **Robuustheidsverschil**: de gewone omnibus $F$-toets kan best goed tegen iets ongelijke SD’s (zeker als alle $n_i$ gelijk zijn), maar voor **contrasten en multipele vergelijkingen** (Volgend hoofdstuk!) is gelijke variantie wél heel kritisch.\n- **Plot-valkuilen**: boxplots laten heel mooi medianen en spreiding zien, maar **tonen de groepsgrootte $n_i$ niet**! En maak je histogrammen bij ongelijke $n_i$, zet de verticale as dan in **procenten**.\n- **Tabel E & Excel**: rond $F$ af op 2 decimalen; staat jouw exacte $DFE$ niet in Tabel E, kies dan voorzichtigheidshalve de **eerstvolgende kleinere** $df$ (in Excel: `=F.DIST.RT(F, DFG, DFE)`).\n- **JMP `Std Error`-valkuil & andere labels**: `Means for Oneway Anova` gebruikt de *gepoolde* $s_p/\\sqrt{n_i}$, maar `Tabulate` de ongepoolde $s_i/\\sqrt{n_i}$! Overige labels: *Between Groups* (Excel) / *Group* (JMP/Minitab) / *Model*; *Within Groups* / *Error*; *Total* / *C. Total*.',
      },
    ],
    formulas: [
      {
        name: 'Gepoolde variantie ($s_p^2$) & standaarddeviatie ($s_p$)',
        latex: 's_p^2 = \\frac{\\sum_{i=1}^{I} (n_i - 1) s_i^2}{\\sum_{i=1}^{I} (n_i - 1)} = \\frac{SSE}{N - I} = MSE, \\qquad s_p = \\sqrt{MSE}',
        explanation: 'Omdat we aannemen dat alle groepen ongeveer dezelfde spreiding hebben, gooien we alle groepsvarianties ($s_i^2$) op een slimme, gewogen manier samen. Een grotere groep weegt via **$(n_i - 1)$** zwaarder mee dan een kleine groep. In de ANOVA-tabel staat **$s_p^2$** gewoon klaar als **`MSE`**, dus **$s_p = \\sqrt{MSE}$**!',
        whenToUse: 'Wanneer de SD-vuistregel klopt ($\\max(s_i) < 2\\min(s_i)$) en je de gedeelde ruis binnen de groepen wilt schatten.',
      },
      {
        name: 'One-Way ANOVA F-toets & $R^2$',
        latex: 'F = \\frac{MSG}{MSE} = \\frac{SSG/(I-1)}{SSE/(N-I)} \\sim F(I-1,\\, N-I), \\qquad R^2 = \\frac{SSG}{SST}',
        explanation: 'Je deelt het signaal per vrijheidsgraad (**$MSG$**, met $I-1$ vrijheidsgraden) door de ruis per vrijheidsgraad (**$MSE$**, met $N-I$ vrijheidsgraden). Omdat kwadratensommen nooit negatief zijn, is de $F$-toets **altijd rechtszijdig (eenzijdig)**. En **$R^2$** vertelt welk percentage van alle verschillen tussen mensen verklaard wordt door de groep waar ze in zitten.',
        whenToUse: 'Om 3 of meer onafhankelijke groepsgemiddelden tegelijk te vergelijken ($H_0: \\mu_1 = \\dots = \\mu_I$).',
      },
    ],
    keyTakeaways: [
      '**Gebruik de vuistregel $\\max(s_i) < 2 \\times \\min(s_i)$ voor gelijke SD’s.** We gebruiken liever geen formele toets op gelijke varianties omdat die veel te gevoelig is voor kleine afwijkingen van normaliteit.',
      '**$s_p$ is altijd $\\sqrt{MSE}$ — nooit het gewone gemiddelde van de losse $s_i$-waarden.** En het is ook niet de SD van alle deelnemers door elkaar heen (daar zitten de groepsverschillen namelijk nog bij in!).',
      '**Mean Squares tel je NOOIT bij elkaar op.** $SST = SSG + SSE$ en $DFT = DFG + DFE$ kloppen altijd, maar $MST \\neq MSG + MSE$.',
      '**De $F$-toets in ANOVA is altijd eenzijdig (rechtszijdig).** Grote $F$-waarden geven bewijs tegen $H_0$; het oppervlak onder de curve *rechts* van $F$ is dus altijd de $p$-waarde.',
    ],
    lectureHighlights: [
      {
        lectureRef: 'College 8',
        title: 'One-way ANOVA in JASP & Perceived Stress-casus',
        intro: 'In College 8 laat de docent je zien hoe soepel One-Way ANOVA in JASP werkt, én hoe mooi dit aansluit op regressie: eigenlijk is ANOVA wiskundig gezien gewoon een bijzonder familielid van meervoudige regressie!',
        points: [
          '**De JASP-route stap voor stap:** ga naar `ANOVA >> Classical ANOVA`, sleep je getalsuitkomst (bv. `PSTRESS`) naar `Dependent Variable` en je groepsvariabele (bv. `AGEGP5`) naar `Fixed Factor`. Vink direct aan: `Descriptive statistics`, `Assumption checks: Q-Q plot of residuals`, en `Descriptive plots` (+ `display error bars`).',
          '**Perceived Stress vs. Age ($I = 5$ leeftijdsgroepen, $N = 433$, Pallant-dataset):** $DFG = 4, DFE = 428, DFT = 432$; $SSG = 500.761$ en $SSE = 14271.082 \\Rightarrow F(4,428) = 3.755, p = 0.005$, maar $R^2 = 0.0339$ (slechts **$3.4\\%$** van de stressverschillen komt door leeftijd!).',
          '**Wat doe je bij één scheve groep?** Bij de groep `18–24` jaar is de verdeling scheef met enkele uitschieters ($\\bar{x} > \\text{mediaan}$), maar omdat zelfs de kleinste groep $n = 77$ deelnemers heeft, redt de **Centrale Limietstelling (CLT)** ons en blijft ANOVA betrouwbaar.',
          '**Mooie brug met regressie:** misschien viel het je al op dat er bij elke regressie-output ook een ANOVA-tabel staat! In Statistiek 3 leer je dat ANOVA eigenlijk een speciaal geval van meervoudige regressie is.',
        ],
        examTip: 'Snel punt scoren op het tentamen: je kunt uit elke JASP ANOVA-tabel direct **$I$ en $N$ terugrekenen** met $I = DFG + 1$ en $N = DFT + 1$ (check meteen even: klopt $DFE = N - I$?).',
      },
    ],
    practicalNotes: [
      {
        practicalRef: 'Practicum 8',
        title: 'Groepsplots, JASP One-Way ANOVA & handmatige kwadratensommen',
        intro: 'In Practicum 8 zie je een gigantische echte dataset over de leeftijd van Amerikaanse congresleden (`congress.csv`) én reken je een kleine ANOVA één keer helemaal zelf met de hand uit, zodat je echt voelt waar elk getal in die tabel vandaan komt.',
        jaspSteps: 'Voor groepsplots: `Descriptives → Customizable Plots → Boxplots`, sleep `age` bij Variables en `party` bij `Split by`. Voor de ANOVA zelf: `ANOVA → ANOVA`, `age` bij Dependent, `party` bij Fixed Factors, en vink onder `Additional Options → Marginal means` (voor 95%-BI’s per groep) én `Display → Descriptive statistics` aan.',
        points: [
          '**`congress.csv` ($N = 18.635$, $I = 3$ partijen):** $df_G = 2, df_E = 18.632, MSE = 114.0 \\Rightarrow s_p = \\sqrt{114.0} = 10.68$, en $p = .245$ (niet significant — zelfs met bijna 19.000 metingen!). Let altijd op of software-BI’s per groep berekend zijn met eigen **$s_i$** of met gepoolde **$s_p$**.',
          '**Belangrijk inzicht:** onder de nulhypothese $H_0$ (alle groepen gelijk) schatten zowel **`MSG`** als **`MSE`** precies dezelfde populatievariantie $\\sigma^2$ — daarom ligt $F$ onder $H_0$ rond de `1`!',
          '**Handmatige oefening (8.3, $3 \\times 4$, $N = 12$):** $SST = 74$, $SSG = 18$, $SSE = 56 \\Rightarrow F(2, 9) = 9.000 / 6.222 = \\mathbf{1.446}$ ($p = 0.285$).',
        ],
      },
    ],
    psychologyExample: {
      title: 'Muziekstudie ($I = 3, N = 447$ via MTurk)',
      scenario: 'Onderzoekers testen of studeren met muziek helpt: Stilte ($n=152, \\bar{x}=18.855, s=4.690$), Muziek zonder tekst ($n=149, \\bar{x}=17.745, s=4.175$) en Muziek met tekst ($n=146, \\bar{x}=17.815, s=4.238$). De ANOVA-tabel geeft $SSG = 116.4167$, $SSE = 8505.1314$ en $SST = 8621.5481$.',
      interpretation: 'We lopen hem rustig na: check eerst de SD-vuistregel: $4.690 < 2 \\times 4.175 = 8.350$ (prima!). Vrijheidsgraden: $DFG = 2, DFE = 444, DFT = 446$. Gepoolde variantie: $s_p^2 = 8505.1314 / 444 = 19.156 \\Rightarrow s_p = 4.377$. Dan $MSG = 58.2084$ en $F(2, 444) = 58.2084 / 19.1557 = \\mathbf{3.04}$ ($p = 0.0489$, net significant!). Maar kijk naar **$R^2 = 116.4167 / 8621.5481 = 1.4\\%$**: maar liefst **98.6%** van de verschillen tussen studenten komt dus *niet* door de muziek, maar door gewone persoonlijke verschillen!',
    },
    commonPitfalls: [
      '**$s_p$ uitrekenen als het simpele gemiddelde van $s_1, s_2$ en $s_3$.** Gebruik altijd de gewogen variantieformule (of nog sneller: $\\sqrt{MSE}$!).',
      '**Pas ná het zien van de data een slim contrast verzinnen.** Dat heet statistisch valsspelen; contrasten bedenk je altijd op basis van theorie *vóóraf*.',
      '**Opschrijven dat $MST = MSG + MSE$.** Dat mag nooit! Alleen $SS$ en $DF$ tel je bij elkaar op.',
    ],
    selfChecks: [
      {
        question: 'Een One-Way ANOVA met 4 groepen en in totaal $N = 222$ deelnemers — wat zijn dan $DFG$ en $DFE$?',
        answer: 'Heel simpel en precies:\n- **$DFG = I - 1 = 4 - 1 = 3$**\n- **$DFE = N - I = 222 - 4 = 218$** (check: samen $3 + 218 = 221 = N - 1$!).',
      },
    ],
  },
];
