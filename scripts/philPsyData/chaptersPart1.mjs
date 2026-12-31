// Philosophy in Psychology — Hoofdstukken 1 t/m 5 (Sessie 1, Sessie 2 & Sessie 3a)
// Warme, geduldige "lieve docent vanaf 0"-uitleg met exacte Engelse vakbegrippen.

export const philPsyChaptersPart1 = [
  // =========================================================================
  // HOOFDSTUK 1 — Sessie 1a: O'Donohue & Kitchener (1996) + Dutilh Novaes (2021)
  // =========================================================================
  {
    id: 'phil-1',
    number: 1,
    title: 'Filosofie & Psychologie + Argumentatie',
    subtitle: 'Waarom een psycholoog niet zonder filosofie kan — en hoe goede argumenten werken',
    estimatedMinutes: 65,
    sourceRefs: [
      'O’Donohue & Kitchener (1996) — Introduction to The Philosophy of Psychology',
      'Dutilh Novaes (2021) — Argument and Argumentation (SEP)',
      'Sessie 1 slides (2627PhilPsy_Session 1.pdf)',
    ],
    summary:
      'Welkom bij het allereerste hoofdstuk! Misschien klinkt "Philosophy of Psychology" een beetje hoogdravend of abstract, maar adem even rustig in: eigenlijk ga je precies leren *waarom* psychologen soms vastlopen als ze alleen naar cijfers kijken. In dit hoofdstuk leggen we samen twee onmisbare funderingen. Eerst bekijken we via **O’Donohue & Kitchener (1996)** waarom de vroegere muur tussen psychologie (feiten) en filosofie (begrippen en normen) na de jaren ’60 is ingestort. Daarna bouwen we met **Dutilh Novaes (2021)** jouw eigen "gereedschapskist" voor het herkennen van **deductie, inductie, abductie, analogie** en veelvoorkomende **drogredenen** — een vaardigheid die in élke volgende sessie terugkomt.',
    intuition:
      'Stel je voor dat je een huis wilt bouwen. De empirisch onderzoeker is de bouwvakker die bakstenen metselt, meetlinten pakt en test of de vloer stevig ligt. Maar wat als niemand eerst goed heeft nagedacht over *wat* een "kamer" of een "veilig huis" eigenlijk is, of als de bouwtekening vol tegenstrijdigheden zit? Dan kun je jarenlang prachtig meten en metselen aan een scheef huis. Vroeger dachten mensen: "Laat de filosoof de boekhouding doen en de psycholoog het echte werk." Tegenwoordig weten we: meten, denken en waarden zijn onlosmakelijk met elkaar verweven.',
    keyTakeaways: [
      'De **Standard / Received View** (1930–1960, logisch empirisme) probeerde een keiharde muur te bouwen tussen psychologie (*is*, feiten, *synthetic*, *a posteriori*, *object-language*) en filosofie (*ought*, normen, *analytic*, *a priori*, *meta-language*). Die scheiding viel uit elkaar door **Quine** (*Two Dogmas* en *Web of Belief*), **Kuhn** (*theory-ladenness* van observatie) en **Davidson** (*Principle of Charity*).',
      'Zelfs na de jaren ’60 blijft het nuttig om twee klassieke denkfouten te herkennen: **psychologism** (een filosofische of normatieve vraag proberen op te lossen met empirische psychologie) en **logicism** (een empirische vraag alleen met zuivere logica proberen te beantwoorden). Filosofie vervult vandaag **vijf extra-empirische taken** binnen de psychologie, waaronder het opsporen van conceptuele problemen (**Laudan**) en verborgen aannames (**O’Donohue**).',
      'Bij argumenten onderscheiden we vier hoofdsoorten: **deduction** (noodzakelijke waarheidsgarantie, niet-ampliatief, monotoon), **induction** (patroon naar regel, ampliatief, *defeasible*), **abduction / IBE** (beste verklaring, ampliatief, lijkt op *affirming the consequent*) en **analogy** (bron- naar doeldomein).',
      'Volgens **Mercier & Sperber (2017)** is redeneren geen eenzame computersom in één hoofd, maar een sociale vaardigheid: *confirmation bias* (*myside bias*) is in een groepsdebat geen ontwerpfout (*bug*), maar juist een slimme **feature** dankzij de *division of cognitive labor*.',
    ],
    visuals: [
      {
        id: 'philpsy-course-arc',
        caption: 'Het hele vak in één oogopslag: de 5 sessies, de 3 rode draden (ontologie, epistemologie, ethiek/praktijk) en de echte tentamenweging (60% MC / 20% Perusall / 20% Open Vraag).',
        linkedLab: 'concept-map',
      },
      {
        id: 'philpsy-conceptual-argument',
        caption: 'Sessie 1 Pipeline: check eerst de betekenis van begrippen (Racine), kies daarna de juiste redeneervorm (Dutilh Novaes) en onthoud dat alles samenhangt in Quine’s Web of Belief.',
      },
    ],
    sections: [
      {
        heading: '1.1 De haat-liefdeverhouding tussen psychologie en filosofie',
        body:
          'We beginnen helemaal bij nul. Lange tijd waren filosofie en psychologie gewoon één vakgebied — denk aan Aristoteles of Descartes die nadachten over de ziel, waarneming en geheugen. Pas rond **1879** (de tijd van Wundt en het eerste psychologische lab) splitsten ze zich institutioneel op. Toch was die breuk in het begin vooral op papier groot: pioniers als Wundt, William James, Fechner en Helmholtz schreven nog volop filosofisch werk.\n\nDaarna kwamen twee grote golven die de muur tussen beide vakken zo hoog mogelijk wilden maken. In de jaren 1920 keerde het **behaviorisme** (zoals Watson) zich fel tegen alles wat "vaag" en "mentaal" klonk. En tussen **1930 en 1960** sloten het neo-behaviorisme en het **logisch empirisme** (Carnap, Hempel, Feigl) een soort "verstandshuwelijk". Dit leverde de **Standard / Received View** op:\n\n- **Psychologie** gaat over *wat er is* (**is**): empirische feiten (*fact vs. norm*), observaties, **synthetic statements** (waar of onwaar door te kijken naar de wereld), **contingent** (had ook anders kunnen zijn), **a posteriori** (na ervaring) en het **object-level** (*object-language*).\n- **Filosofie** gaat over *hoe het hoort / wat begrippen betekenen* (**ought**): normen (*fact vs. norm*), logica, **analytic statements** (waar puur door de definitie van de woorden), **necessary** (moet logisch wel zo zijn), **a priori** (zonder experiment te weten) en het **meta-level** (*meta-language*).\n\nVanuit dit **Logical Empiricism** (ook wel *Neo-Positivism* of *Logical Positivism*) gold een strak beeld van **scientific knowledge**: waardevrije, cumulatief groeiende kennis die steunt op het **Verification Principle** en **epistemological reductionism** (let op de voetnoot van de docent: *epistemologisch*, niet ontologisch!). Zoals Nelson Goodman (1972) het geestig samenvatte: *"The practical scientist does the business, but the philosopher keeps the books."*\n\nDie verdeling klinkt heerlijk overzichtelijk, maar er hoorden ook twee strenge waarschuwingen bij:\n- **Psychologism** (Frege/Poppers verwijt aan psychologen): je probeert een normatieve of logische vraag op te lossen door mensen te observeren (bijvoorbeeld: bepalen wat *geldig* redeneren is door te meten hoe mensen *feitelijk* redeneren).\n- **Logicism** (Piagets verwijt aan Popper): je probeert een empirische vraag over de echte wereld alleen vanuit je leunstoel met logica op te lossen.',
        calloutTitle: 'Even geruststelling voor je begint',
        calloutBody:
          'Je hoeft bij dit vak *geen* honderden jaartallen uit je hoofd te stampen. De docent zegt letterlijk op de slides: *"We don’t want to trick you!"* Het draait erom dat je het **grote idee** snapt — hier bijvoorbeeld: *waarom* een strikte scheiding tussen "pure feiten" en "pure filosofie" veel te simpel bleek — en dat je die termen rustig kunt toepassen op een kort voorbeeldje uit de psychologie.',
      },
      {
        heading: '1.2 Waarom de muur instortte: Quine, Kuhn en Davidson',
        body:
          'In de jaren ’60 stortte de mooie strakke **Received View** in. Drie denkers speelden daar een hoofdrol in, en als je hen eenmaal op een menselijke manier snapt, wordt het hele vak meteen tien keer makkelijker:\n\n1. **W. V. O. Quine —** *Two Dogmas* (1951/1961) & **Web of belief**\nQuine viel beide pijlers van het logisch empirisme aan. Ten eerste liet hij zien dat **analyticity** (de grens tussen **analytic** en **synthetic**) niet vlijmscherp is (pogingen om "analytic" te definiëren via synoniemen of logica draaien in een kringetje rond). Ten tweede bestaat er geen één-op-één-koppeling tussen één losse wetenschappelijke zin en één waarneming. Onze kennis lijkt eerder op een **Web of Belief** (epistemologisch holisme): feiten, theorieën, meetmethoden en begrippen hangen samen als een spinnenweb. Als een experiment iets geks oplevert, kunnen we *meerdere* draadjes in het web aanpassen om het geheel kloppend te houden. Theoretische termen hebben dus altijd **surplus meaning** — meer betekenis dan wat je direct met je ogen ziet. Dat leidde tot Quine’s **naturalistic epistemology** (1969): kennistheorie wordt zelf onderdeel van de psychologie en natuurwetenschap.\n\n2. **Donald Davidson — *Principle of Charity* (1984)**\nDavidson liet zien dat het verkeer ook de *andere* kant op stroomt! Als we willen begrijpen wat iemand zegt of gelooft (*radical interpretation*), moeten we wel aannemen dat die persoon grotendeels ware en rationele overtuigingen heeft (**Principle of Charity**). Daarmee sluipt de *normatieve* vraag "wat is rationeel?" de gewone en wetenschappelijke psychologie binnen.\n\n3. **Thomas Kuhn — *Theory-ladenness of observation* (1970)**\nWat wij "neutraal waarnemen" wordt altijd meegekleurd door de theorieën, **theoretical perspectives** en paradigma’s die we al gebruiken. En wanneer psychologen tussen twee theorieën kiezen, gebruiken ze niet alleen data, maar ook niet-empirische **epistemic values** (eenvoud, precisie, coherentie, diepte en vruchtbaarheid) — een terugkeer van **(Epistemological) Rationalism**!\n\n*(Handig voor de tentamenlijst: **What is the Philosophy of Psychology?** Het systematisch onderzoeken van **ontology** — onderdeel van **metaphysics** — **epistemology**, **methodology** en **ethics** in alle deelgebieden van de psychologie!)*',
        calloutTitle: 'Belangrijke voorbeeldjes van de Sessie 1-slides',
        calloutBody:
          'Op het tentamen zie je graag concrete zinnen voor **analytic** vs. **synthetic**:\n• *Analytic* (waar door betekenis): *"All bachelors are unmarried"*, *"A person who is asleep is not fully conscious"*, *"A person with amnesia suffers from memory loss."*\n• *Synthetic* (empirisch toetsbaar): *"Anxiety reduces working-memory performance"*, *"Children who receive more parental encouragement have higher self-esteem."*',
      },
      {
        heading: '1.3 Vijf taken van filosofie in de psychologie (en niet alleen cognitie!)',
        body:
          'Nu de muur weg is, betekent dat dat filosofen maar wat mogen kletsen op een "regenachtige zondagmiddag"? Nee, zeker niet! O’Donohue & Kitchener (1996) wijzen op **vijf extra-empirische taken** waar filosofische training psychologen echt scherper maakt:\n\n1. **Epistemologische analyse van methoden** — bijvoorbeeld Adolf Grünbaums scherpe kritiek op de klinische methode van Freud.\n2. **Verbindingen in het *Web of Belief* blootleggen** — hoe hangen jouw meetinstrument, jouw theorie en jouw conclusie stilzwijgend samen?\n3. **Problematische zetten herkennen** in onderzoeksprogramma’s — zoals **ad hoc-noodgrepen** (Lakatos, 1980) waarmee onderzoekers een wankel model proberen te redden.\n4. **Conceptuele problemen oplossen** (**Laudan, 1977**) — interne tegenstrijdigheden, vage begrippen, of botsingen met andere goed onderbouwde theorieën (zelfs Newton kreeg dat al van Locke, Berkeley en Leibniz over *absolute space* en *action-at-a-distance*!).\n5. **Onvermijdelijke filosofische keuzes zichtbaar maken** (**O’Donohue, 1989**): in elke onderzoeksvraag schuilen (a) **ontologie** (bestaat *antisocial personality disorder* echt als ding?), (b) **epistemologie** (welke alternatieve verklaring vinden we plausibel?) en (c) **ethiek** (waarom geven we geld uit aan sportprestaties in plaats van aan autismezorg?).\n\nTot slot leveren de auteurs nog een subtiele maar belangrijke **afbakening**: filosoof **Ned Block (1979/1980)** omschreef filosofie van de psychologie mooi breed als de studie van conceptuele problemen in de theoretische psychologie, maar reduceerde het in de praktijk vooral tot *cognitieve psychologie*. O’Donohue & Kitchener volgen daarom **Kitchener (1992)**: betrek epistemologie, metafysica en ethiek op álle deelgebieden (ontwikkeling, sociaal, klinisch, persoonlijkheid, praktijk én beleid).',
      },
      {
        heading: '1.4 Dutilh Novaes (2021): Vier soorten argumenten rustig uit elkaar halen',
        body:
          'Nu schakelen we naar jouw argumentatie-gereedschapskist! **Dutilh Novaes (2021)** maakt een helder onderscheid tussen drie dingen die mensen vaak door elkaar halen:\n- **Argument**: de *structuur* zelf — één of meer premissen die een conclusie ondersteunen (vaak gemarkeerd met *therefore*, *hence*, *dus*).\n- **Argumentation**: de *sociale, communicatieve activiteit* waarin mensen redenen geven, uitdagen en verdedigen bij twijfel of onenigheid (*"giving and asking for reasons"*, Brandom 1994). Dit fungeert als **epistemic vigilance** (Sperber et al., 2010): elkaars verhalen kritisch filteren.\n- **Reasoning**: het *mentale proces* waarin je tot een conclusie komt — volgens moderne onderzoekers eigenlijk vaak **geïnternaliseerde argumentatie**!\n\nDaarna moet je voor je tentamen de vier **types of argument** feilloos kunnen vergelijken op hun **logical structure**, **ampliativiteit** (zit er *nieuwe* informatie in de **conclusion** die nog niet in de **premise** stond?) en **monotonicity** (*monotoon* vs. *non-monotonic / defeasible*):\n\n1. **Deduction** — *Niet-ampliatief & monotoon.* Als elke **premise** waar is, móét de **conclusion** waar zijn. Let op **valid** (geldige logische vorm) vs. **sound** (geldige vorm én feitelijk ware premissen!). *Slide-voorbeeld:* Als alle kinderen sterfelijk zijn en Jeremy een kind is, dan is Jeremy sterfelijk.\n2. **Induction** — *Ampliatief & niet-monotoon (defeasible).* Je gaat van geobserveerde patronen naar een algemene regel. Een sterk inductief argument met ware premissen heet **cogent** (het inductieve zusje van *sound*!). Hierop rust het **Uniformity Principle** (over tijd, context en categorie). Pas op voor **Hume’s problem of induction** (en Goodmans *grue*-voorbeeld!). *Slide-voorbeeld:* Proefpersonen met slaaptekort scoorden slechter op geheugentests → dus slaaptekort verslechtert het geheugen.\n3. **Abduction (Inference to the Best Explanation / IBE)** — *Ampliatief & defeasible.* Je geeft *justification* voor de beste *verklaring* (zoals een arts die een diagnose stelt). Lijkt gevaarlijk veel op *affirming the consequent*. *Slide-voorbeeld:* Tijdens REM-slaap wordt geheugen geconsolideerd → dus slaaptekort verstoort waarschijnlijk geheugenconsolidatie.\n4. **Analogy** — Je draagt eigenschappen over van een **source domain** naar een **target domain** op basis van relevante overeenkomsten (computer vs. brein). Klopt de overeenkomst niet, dan heb je een **faulty analogy**!',
        calloutTitle: 'Valkuil voor het tentamen: inductie vs. abductie',
        calloutBody:
          'Studenten halen **induction** en **abduction** vaak door elkaar omdat ze allebei *ampliatief* en *defeasible* zijn! Onthoud deze simpele vuistregel:\n• **Inductie** = een waargenomen *patroon* doortrekken naar een algemene regel (*"deze deelnemers scoorden lager → mensen met slaaptekort scoren lager"*).\n• **Abductie** = een *oorzaak of mechanisme* voorstellen dat het patroon het best verklaart (*"het komt doordat REM-consolidatie verstoord raakt"*).',
      },
      {
        heading: '1.5 Drogredenen, diepe onenigheid en waarom myside bias soms helpt!',
        body:
          'Een **fallacy** (drogreden) is volgens Hamblin (1970) *"an argument that seems valid or good, but is not."* Je hebt **formele** drogredenen (waar de logische vorm breekt, zoals *affirming the consequent* en *denying the antecedent*) en **informele** drogredenen (waar de inhoud of context ontspoort):\n- **Ad hominem** (de persoon aanvallen in plaats van het argument)\n- **Straw man** (een verzwakte karikatuur van de tegenstander aanvallen)\n- **Slippery slope** (overdreven doemketting zonder bewijs)\n- **Begging the question** (stiekem de conclusie al verstoppen in je premisse)\n- **Appeal to authority** (*ad verecundiam*)\n- **Equivocation** (een woord halverwege van betekenis laten wisselen — *slide-voorbeeld:* *"Therapy helps people discover their true feelings. Truth is objectively real. Therefore, therapy always reveals objective reality."*)\n- **Faulty analogy** (computers kunnen geprogrammeerd worden, dus hersenen vast ook!)\n\nLet op de nuance van **Walton (1995)** en **Hahn & Oaksford (2007)**: veel informele "drogredenen" zijn eigenlijk vuistregels (*heuristics*) waarvan de kwaliteit afhangt van de context (een expert aanhalen over een vaccin is iets anders dan een popster aanhalen over een vaccin!).\n\nSoms lukt het zelfs met de beste argumenten niet om het eens te worden. Dat noemt **Fogelin (1985)** een **deep disagreement**: een botsing over diepe achtergrondkaders (Wittgensteins *hinge propositions*). Ook speelt **argumentative injustice** (voortbouwend op Frickers *epistemic injustice*) een rol: niet ieders stem krijgt evenveel gezag in het debat.\n\nEn tot slot een prachtige psychologische twist in §4.3: **Wason Selection Task** en **Kahneman & Tversky** lieten zien dat mensen in hun eentje vol *confirmation / myside bias* zitten. Na de **Bayesian turn** (Oaksford & Chater, 2007) en vooral door **Mercier & Sperber (2011, 2017)** (*The Enigma of Reason*) kijken we daar anders naar: **confirmation bias is een feature, geen bug!** Dankzij een **division of cognitive labor** verdedigt elk groepslid bevlogen het eigen standpunt (sterke *productie*), terwijl iedereen keihard de fouten van de ander doorprikt (scherpe *evaluatie*). Samen in debat kom je dus véél dichter bij de waarheid dan alleen op je zolderkamer.',
      },
    ],
    formulas: [],
    lectureHighlights: [
      {
        lectureRef: 'Sessie 1 · 10.11 (2627PhilPsy_Session 1.pdf)',
        title: 'Wat de docent extra benadrukte over Sessie 1 & het tentamen',
        intro:
          'De allereerste sessie gaf meteen een kijkje achter de schermen van het tentamen én voegde hele duidelijke psychologie-voorbeelden toe die niet allemaal in de losse papers stonden. Even rustig alles op een rij:',
        points: [
          '**Tentamenopbouw (exact uit de slides):** **MC-tentamen = 60%** (~50 vragen met **3 antwoordopties**), **Integration Assignments (Perusall) = 20%** (beste 4 van 6 tellen, score 0–3), **Open-Ended Question = 20%** (schaal: `0=5, 1=7, 2=8, 3=10`).',
          '**4 soorten MC-vragen:** (1) *Knowledge* (begrippen definiëren), (2) *Conceptual Understanding* (vergelijken & contrasteren), (3) *Summarize* (kernargumenten), (4) *Apply* (toepassen op een nieuwe casus!).',
          '**Verification principle & reductionism (voetnoot):** Op de slide staat een expliciete voetnoot bij reductionisme: *epistemologisch*, niet ontologisch — een klassieke detailsvraag!',
          '**Equivocation = "foreshadowing Quine":** Let extra goed op hoe woorden stiekem van betekenis verschuiven (bijv. *"true feelings"* vs. *"objective truth"*).',
          '**Slide-tip over O’Donohue & Kitchener:** De docent voegt expliciet **practice & policy** toe naast theoretische psychologie.',
        ],
        examTip:
          'Gebruik de gouden studievraag van de docent bij élk hoofdstuk: *"How does this apply to the construct of X?"* (bijvoorbeeld *memory*, *depression* of *self-esteem*).',
      },
    ],
    psychologyExample: {
      title: 'Gewelddadige media & het slaap-geheugenonderzoek',
      scenario:
        'Een onderzoeker ziet in een labstudie dat studenten die na een leertaak een nacht worden wakker gehouden, de volgende ochtend 25% minder woorden herinneren. In de conclusie schrijft ze: "Slaaptekort verslechtert het menselijk geheugen, omdat de REM-slaap normaal de geheugenconsolidatie verzorgt."',
      interpretation:
        'Het eerste deel van de zin is **inductie** (een waargenomen patroon uit deze steekproef wordt veralgemeniseerd via het *Uniformity Principle* over tijd en context). Het tweede deel ("omdat REM-slaap consolidatie verzorgt") is **abductie / IBE**: een verklarend mechanisme dat het patroon aannemelijk maakt, maar niet deductief gegarandeerd is. Een collega in het peer-reviewdebat die op zoek gaat naar alternatieve verklaringen (zoals pure vermoeidheid tijdens de test) gebruikt precies de **division of cognitive labor** uit Mercier & Sperber!',
      spssOrOutputTip:
        'Op het tentamen: let bij korte casussen altijd op het verschil tussen *veralgemeniseren* (inductie) en *een verklaring kiezen* (abductie).',
    },
    commonPitfalls: [
      '**Psychologism en logicism omwisselen:** *Psychologism* = filosofische/normatieve vraag oplossen met empirische data. *Logicism* = empirische vraag oplossen met alleen logica.',
      '**Valid verwarren met sound:** Een deductief argument kan *valid* (geldig van vorm) zijn met compleet onzinnige premissen. Pas als de premissen ook *waar* zijn, is het argument *sound*.',
      '**Confirmation bias alleen negatief zien:** Vergeet niet de nuance van **Mercier & Sperber (2017)** — individueel lijkt het een fout, maar in groepsargumentatie zorgt het juist voor betere kritische evaluatie.',
      '**Denken dat Quine’s *Web of Belief* betekent dat alles "maar een mening" is:** Quine zegt niet dat data er niet toe doen, alleen dat uitspraken *samen* als netwerk tegenover de ervaring staan in plaats van één voor één.',
    ],
    selfChecks: [
      {
        question: 'Waarom viel de strikte scheiding tussen analytic en synthetic volgens Quine uit elkaar?',
        answer:
          'Omdat elke poging om *analytic* scherp te definiëren (bijv. via synoniemen of logica) uiteindelijk in een kringetje ronddraait. Bovendien worden uitspraken niet los van elkaar getest, maar als onderdeel van een samenhangend **Web of Belief**.',
      },
      {
        question: 'Geef in één zin het verschil tussen *induction* en *abduction*.',
        answer:
          '**Induction** generaliseert een geobserveerd patroon naar een algemene regel; **abduction** (*IBE*) kiest een verklarende oorzaak of mechanisme dat het beste past bij de waarneming. Beide zijn ampliatief en *defeasible*.',
      },
    ],
  },

  // =========================================================================
  // HOOFDSTUK 2 — Sessie 1b: Racine (2015) Conceptual Analysis
  // =========================================================================
  {
    id: 'phil-2',
    number: 2,
    title: 'Conceptuele Analyse & Wittgenstein',
    subtitle: 'Eerst kijken wat een woord eigenlijk betekent, vóórdat je het brein gaat scannen',
    estimatedMinutes: 55,
    sourceRefs: [
      'Racine (2015) — Conceptual Analysis (Wiley Handbook)',
      'Sessie 1 slides (2627PhilPsy_Session 1.pdf)',
    ],
    summary:
      'Heb je wel eens een wetenschappelijke kop gelezen zoals *"Je hersenen beslissen al voordat jij het weet"* of *"Baby’s van 6 maanden zijn rationeel"*? Dan voel je misschien een heel klein beetje kriebel in je buik: *wacht even, gebruiken we die woorden hier wel zoals ze bedoeld zijn?* Precies daar gaat **Timothy Racine (2015)** over! Met de latere **Ludwig Wittgenstein** laat hij zien dat psychologie altijd begint bij alledaagse taal. Conceptuele analyse is geen saaie woordenschatles, maar een praktische bril om **conceptuele verwarring** (zoals de beroemde *mereological fallacy*) op te sporen vóórdat een hele theorie scheefgroeit.',
    intuition:
      'Stel dat een onderzoeker trots aankondigt: *"Ik heb gemeten dat vrijgezellen gelukkiger zijn als ze getrouwd zijn!"* Daar hoef je geen $t$-toets, geen fMRI en geen steekproef van 10.000 mensen voor uit te voeren — je weet *logisch* al dat er iets misgaat met de betekenis van het woord *vrijgezel*. Wittgenstein zegt daarom beroemd over de psychologie: ze heeft *"experimental methods and conceptual confusion"*. Hoe mooi je labapparaat ook is, als het concept troebel is, schiet je er dwars naast.',
    keyTakeaways: [
      'Volgens Wittgenstein is een **concept** geen opgeslagen dingetje in je hoofd, maar een *talige gewoonte* geworteld in sociale praktijken: **meaning as use**, **language-games** en **family resemblance**.',
      '**Logische prioriteit ≠ temporele prioriteit:** Je moet *logisch* eerst weten wat als X telt (*grammatical/conceptual question*) voordat je X zinvol empirisch kunt meten (*empirical question*) — ook al zijn je data toevallig al eerder verzameld.',
      'De **mereological fallacy** (Bennett & Hacker, 2003) ontstaat wanneer je psychologische vermogens (denken, hopen, angst voelen, beslissen) letterlijk toeschrijft aan een *deel* van een persoon (zoals het brein of de amygdala) in plaats van aan de *hele* persoon.',
      'Racine onderscheidt vier manieren om een concept te gebruiken (*established/conventional*, *restricted/attenuated*, *metaphorical* en *borderline / Robovie cases*), en geeft een heldere **3-stappenmethode** (toegepast op *rational imitation* bij baby’s).',
    ],
    visuals: [
      {
        id: 'philpsy-conceptual-argument',
        caption: 'Kijk nog eens naar Stage 1 links: Racine’s pre-empirische check beschermt ons tegen het verwarren van grammaticale (betekenis) en empirische (feitelijke) vragen.',
      },
    ],
    sections: [
      {
        heading: '2.1 De Wittgenstein-triade: Meaning as Use, Language-Games & Family Resemblance',
        body:
          'In de cognitieve psychologie leren we vaak dat **concepts** mentale categorieën of informatiedossiers in ons brein zijn. De latere **Wittgenstein** (**ordinary language philosophy**, en daarmee **Racine, 2015**) draait dat helemaal om! Wil je weten wat een woord als *geloof*, *geheugen*, *emotie* of *intentie* betekent? Kijk dan hoe echte mensen dat woord **gebruiken** in **everyday human practices**:\n\n1. **Meaning as use:** De betekenis van een woord zit in de rol die het speelt in ons spreken en handelen.\n2. **Language-games (taalspelen):** Woorden zijn verweven met menselijke activiteiten (een grap maken, waarschuwen, een belofte doen, troosten).\n3. **Family resemblance (familiegelijkenis):** Veel psychologische begrippen hebben *geen* strak lijstje van noodzakelijke-en-voldoende kenmerken, maar een netwerk van overlappende gelijkenissen (zoals het woord *spel*).\n\nDaarbovenop komt **public vs. private language** (taal is fundamenteel *publiek* gedeeld; een compleet geïsoleerde *private language* kan geen vaste betekenis hebben!) en de **autonomy of grammar**: *"Objects do not name themselves."* Zo bewaakt **Conceptual Analysis** de **meaningfulness & coherence** van een claim — en waarschuwt Racine wanneer onderzoekers **familiar concepts** gebruiken in **unfamiliar ways**!',
        calloutTitle: 'Even geruststelling over "grammatical"',
        calloutBody:
          'Als filosofen het woord **grammatical** gebruiken, bedoelen ze *niet* "waar staat de d of de t in dit werkwoord?". Ze bedoelen: **conceptuele spelregels** — wat rekenen we binnen onze taal wel of niet tot "herinneren", "geloven" of "bang zijn"? Dus: *grammatical* = over betekenis; *empirical* = over meetbare feiten in de wereld.',
      },
      {
        heading: '2.2 De Mereological Fallacy en de vier manieren van woordgebruik',
        body:
          'Een van de allerberoemdste concepten uit het hele vak (bijna zeker tentamenstof!) is de **mereological fallacy** (Bennett & Hacker, 2003). *Meros* betekent "deel". Je begaat deze fout wanneer je een psychologisch vermogen dat hoort bij een **geheel levend wezen** (een mens die handelt in een sociale wereld) letterlijk toeschrijft aan een **onderdeel** daarvan — meestal het brein!\n\nDus: *"De amygdala voelt angst"* of *"de prefrontale cortex neemt een weloverwogen beslissing"* is conceptueel verward. Hersengebieden zijn *noodzakelijk* zodat een persoon bang kan zijn of kan beslissen, maar ze zijn zelf niet het wezen dat bang is of beslist.\n\nMaar let op — we moeten ook niet flauw en overdreven streng doen! Daarom onderscheidt Racine **vier soorten conceptgebruik**:\n1. **Established / conventional use:** Het gewone alledaagse gebruik (bijv. *"Mijn buurman denkt dat er een blad in zijn tuin ligt"* terwijl hij zijn hark pakt — al zou hij stiekem ook een eekhoorn kunnen wegjagen!).\n2. **Restricted / attenuated use:** Een afgeslankte vorm bij dieren of kleine kinderen (bijv. *"De hond gelooft dat zijn speeltje in de kast ligt"* omdat hij er kwispelend voor staat te krabben).\n3. **Metaphorical use:** Beeldspraak — zoals een 15-jarige die na wiskundehuiswerk zucht: *"Mijn brein doet pijn!"* Dat is **geen** mereological fallacy! Iedereen snapt dat het figuurlijk bedoeld is.\n4. **Borderline / "Robovie cases":** Grensgevallen waarin nieuwe technologie of situaties ons woordgebruik oprekken.\n\nIn het bekende debat met **Daniel Dennett (2007)** ging het precies over de mensachtige robot **Robovie** (Kahn et al., 2012). Toen Robovie voor straf in een kast werd opgesloten, vonden kinderen dat zielig (*"It’s called empathy, Dad!"*, grapte Racine’s 13-jarige dochter). Racine geeft toe: omdat Robovie op een mens lijkt en menselijk reageert, *zou* hij een echt grensgeval kunnen zijn. Maar **hersenonderdelen** en **schaakcomputers** zijn dat *niet*: zelfs als je een brein in Robovie zou transplanteren, zouden kinderen zeggen dat *Robovie* bang is — niet dat *Robovie’s brein* bang is!',
      },
      {
        heading: '2.3 Twee grote bezwaren tegen Conceptuele Analyse — en hoe Racine ze pareert',
        body:
          'Goede filosofen stellen altijd de vraag: *"Ja maar, is dit niet gewoon gezeur?"* Racine behandelt twee grote bezwaren:\n\n- **Bezwaar 1: "Language-policing" / taalpolitie** (Sytsma, 2007; Dennett, 2007)\nMoet de filosoof met een fluitje langs de zijlijn staan om elke wetenschapper te bekeuren die een woord net anders gebruikt? Nee! Racine volgt Wittgenstein (*Philosophical Investigations* §§130–132) en Kuusela (2008): zie regels niet als dogmatische wetten (*rule as standard*), maar als **rule as guideline** — *objects of comparison* (meetlatten). Afwijkend woordgebruik is pas een probleem als het leidt tot theoretische verwarring of **"idling language"** (taal die nergens echt op aangrijpt maar toch grootse claims suggereert). Onderzoekers mogen woorden best oprekken — *mits ze uitleggen en verantwoorden waarom!*\n\n- **Bezwaar 2: Het Quineaans bezwaar** (Quine, 1951; Laurence & Margolis, 2003)\nAls Quine gelijk heeft dat de grens tussen *analytic* en *synthetic* vervaagt, stort conceptuele analyse dan niet in? Racine pareert dit met **Grice & Strawson (1956)**: (a) dat een grens geen haarscherpe definitie heeft, betekent niet dat het verschil waardeloos is; en (b) denk aan het briljante gedachte-experiment van het **3-jarige wonderkind**: het is empirisch heel onwaarschijnlijk, maar *logisch voorstelbaar* dat een kleuter van 3 Russells verzamelingenleer begrijpt. Het is daarentegen *logisch onmogelijk* dat een 3-jarige een volwassene is! Dat verschil blijft glashelder bestaan.\n\nOok goed om te kennen: **kritische** Wittgensteiniaanse CA (Hacker, Baker, Bennett — verwarring opruimen) vs. **positieve** CA (Frank Jackson, 1998 — eerst exact definiëren hoe een concept werkt).',
      },
      {
        heading: '2.4 Racine’s 3-stappenmethode in actie: "Rational Imitation" bij baby’s',
        body:
          'Hoe voer je zelf zo’n conceptuele analyse uit (handig voor de **Open Vraag** van 20%!)? Racine laat het zien aan de hand van het beroemde experiment van **Gergely, Bekkering & Király (2002)**. Een volwassene drukt met haar *voorhoofd* een lamp aan. Als haar handen vrij zijn, imiteren baby’s dat met hun voorhoofd; als haar handen vol zijn (een deken vasthouden), drukken baby’s liever met hun hand. De auteurs concludeerden: baby’s doen aan **"rational imitation"** (rijke interpretatie: *natural pedagogy*, versus een magere/lean interpretatie van Paulus et al., 2011: *motor resonance*).\n\nKijk hoe rustig en netjes Racine’s **3 stappen** dit uitpakken:\n1. **Vergelijk het gewone gebruik van het woord:** "Rational" kan betekenen: (a) geestelijk gezond, (b) het denkvermogen bezitten, (c) een *te rechtvaardigen handeling* (*justifiable course of action*), of (d) bewust *redenatie/oordeel* toepassen bij een keuze. Gergely et al. leunen op betekenis **(d)**.\n2. **Check de theoretische consequenties:** Het is raar om op een lamp drukken "het uitoefenen van rede" te noemen. Erger nog, er ontstaat een **paradox**: ze gebruiken "rational imitation" om het verschil te verklaren tussen baby’s die *wel* imiteren en baby’s die *niet* imiteren! Anders dan *intentie* zit *rationaliteit* niet automatisch in het woord imitatie zelf.\n3. **Verhelder de claim:** De data passen véél eerlijker bij betekenis **(c)** (*justifiable course of action*) — en dat zegt helemaal niets over complexe mentale redeneringen in het babyhoofd! Het past zowel bij de rijke *als* bij de magere theorie.',
        calloutTitle: 'Valkuil voor het tentamen: "ruling out ≠ ruling in"',
        calloutBody:
          'Racine sluit af met een waarschuwing die docenten geweldig vinden: een goede conceptuele analyse kan een verwarde verklaring *uitsluiten* (**"condemned out of their own mouths"**, Bennett & Hacker), maar ze bewijst daarmee **niet automatisch** dat een andere theorie (bijv. een nativistische of interactivistische theorie) waar is! Daar heb je altijd nog netjes empirisch onderzoek voor nodig.',
      },
    ],
    formulas: [],
    lectureHighlights: [
      {
        lectureRef: 'Sessie 1 · 10.11 (2627PhilPsy_Session 1.pdf)',
        title: 'Racine op de slides: taal, rechtvaardiging en "memory?"',
        intro:
          'Op de slides van Sessie 1 vatte de docent Racine heel krachtig samen in vier hoofdlessen en zette een oefenvraag open voor jullie:',
        points: [
          '**Wittgenstein-triade extra groot op de slide:** *1. Meaning as use*, *2. Language-games*, *3. Family resemblance* — leer deze drie moeiteloos onderscheiden.',
          '**Rechtvaardigingsplicht:** Als onderzoekers een alledaags woord op een ongebruikelijke manier gebruiken, moeten ze dat *expliciet uitleggen en rechtvaardigen*.',
          '**Oefenprompt op de slide: `memory?`** Probeer thuis eens: wat bedoelen mensen alledaags met "geheugen" vs. wat bedoelt een labtest (woordenlijstje onthouden)? Zit daar een conceptuele kloof?',
        ],
        examTip:
          'Bij een casusvraag met fMRI of een breingebied als onderwerp van een zin ("de hippocampus herinnert zich..."): denk direct aan **mereological fallacy**, én check eerst of het niet gewoon *metaforisch* bedoeld is!',
      },
    ],
    psychologyExample: {
      title: 'Looking-time studies bij baby’s ("false belief understanding")',
      scenario:
        'Baillargeon, Scott & He (2010) lieten baby’s kijken naar een onverwachte verplaatsing van speelgoed en zagen dat ze iets langer keken. Conclusie: baby’s begrijpen al *false beliefs* (onjuiste overtuigingen) van anderen.',
      interpretation:
        'Volgens Tafreshi, Thompson & Racine (2014) wordt hier een enorm verschil gemaakt tussen alledaags taalgebruik (*"een overtuiging begrijpen"* — met praten, antwoorden, handelen) en een lab-indicator (*langer kijken*). Door het gewone woord zomaar op een kijkduur-experiment te plakken, wordt een empirisch resultaat veel groter voorgesteld dan wat de data echt dragen.',
    },
    commonPitfalls: [
      '**Metaforen voor een mereological fallacy aanzien:** *"Mijn brein zit vol"* of *"mijn brein doet pijn"* is gewone beeldspraak — pas als iemand dit *letterlijk* als verklaring of wetenschappelijke claim brengt, is het een mereological fallacy.',
      '**Logische en temporele prioriteit verwarren:** Logische prioriteit betekent niet dat je eerst 5 jaar moet filosoferen voordat je data mag verzamelen, maar dat *wat als X geldt* logisch voorafgaat aan *wat we over X ontdekken*.',
      '**Denken dat CA de vervangende theorie al oplevert:** CA ruimt rommel op (*ruling out*), maar kiest niet de winnende empirische theorie (*ruling in*).',
    ],
    selfChecks: [
      {
        question: 'Waarom is het voorbeeld van de 3-jarige en Russell’s Theory of Types belangrijk?',
        answer:
          'Het is **Grice & Strawson’s (1956)** antwoord op Quine: het is empirisch onwaarschijnlijk maar *logisch voorstelbaar* dat een 3-jarige complexe logica snapt, terwijl het *logisch onmogelijk* is dat een 3-jarige een volwassene is. Zo blijft het conceptuele vs. empirische onderscheid overeind.',
      },
      {
        question: 'Noem de drie stappen van Racine’s conceptuele analyse in eigen woorden.',
        answer:
          '(1) Vergelijk de verschillende gewone gebruiken van het begrip; (2) controleer of het wetenschappelijke gebruik vreemde consequenties, paradoxen of drogredenen veroorzaakt; (3) herformuleer de claim zodat die eerlijk past bij wat de data echt ondersteunen.',
      },
    ],
  },

  // =========================================================================
  // HOOFDSTUK 3 — Sessie 2a: Neufeld (2022) + O'Doherty et al. (2024)
  // =========================================================================
  {
    id: 'phil-3',
    number: 3,
    title: 'Essenties, Determinisme & Impliciete Ontologie',
    subtitle: 'Waarom ons brein zo graag in "verborgen kernen" denkt — en wat dat doet met mensen en wetenschap',
    estimatedMinutes: 65,
    sourceRefs: [
      'Neufeld (2022) — Psychological essentialism and the structure of concepts',
      'O’Doherty, Fairley, Badulescu & Fabricius (2024) — Analyzing Discourse for Implicit Ontologies',
      'Sessie 2 slides (PhilPsy2627_Session 2_Substance & Process Ontology .pdf)',
    ],
    summary:
      'In Sessie 2 duiken we in een superinteressante vraag: *wat denken we eigenlijk dat "bestaat"?* (**Ontologie**). Misschien heb je zelf wel eens gedacht: *"Dat zit nou eenmaal in haar genen"* of *"Hij is gewoon typisch een introvert."* In dit hoofdstuk kijk je met **Eleonore Neufeld (2022)** in onze eigen hoofden: waarom zijn mensen van nature zo geneigd om te geloven in verborgen, onveranderlijke **essenties** (**psychological essentialism**)? En met **O’Doherty et al. (2024)** ontdek je dat zelfs wetenschappelijke vragenlijsten en beleidsstukken stiekem vol **impliciete ontologieën** zitten — aannames over wat iets *is* die enorme maatschappelijke gevolgen hebben.',
    intuition:
      'Stel je voor dat iemand een kangoeroe helemaal opereert en verft zodat hij sprekend op een geit lijkt. Blijft het een kangoeroe? Bijna elk kind van 4 jaar zegt vol overtuiging: *"Ja natuurlijk! Vanbinnen is het toch nog een kangoeroe!"* Dat gevoel — dat er ergens diep vanbinnen een onzichtbare "kern" zit die bepaalt wat iets écht is — is ontzettend handig als we nadenken over dieren en natuur. Maar als we datzelfde trucje toepassen op persoonlijkheid, depressie, gender of etniciteit, wordt het ineens heel tricky.',
    keyTakeaways: [
      '**Psychological essentialism** (Neufeld, 2022) is een *cognitieve neiging* — géén uitspraak dat echte essenties metafysisch bestaan! Mensen houden een lege **placeholder** vrij voor een verborgen, onveranderlijke, causaal sterke kern.',
      'De **Sessie 2-slides** maken een cruciaal tentamenonderscheid tussen **specific essences** (genen, hersengebieden, testosteron, chromosomen) en **nonspecific essences** (attitudes, hechtingsstijlen, motivatie, *drive*, het onbewuste), én laten zien dat zowel **bio-determinisme** als **sociaal determinisme** dezelfde essentialistische ontologie delen.',
      'Bij sociale groepen werkt **Haslam’s two-factor model**: de **natural kind**-dimensie (*specieslike*) en de **entitativity**-dimensie (uniformiteit, informativiteit, inherentie, exclusiviteit — sterk gekoppeld aan stigmatisering!). **Generics** en **slurs** houden die essentie-ideeën stevig in stand.',
      '**O’Doherty et al. (2024)** laten zien dat **a-ontologisme** (neutraal blijven over wat er bestaat) onmogelijk is. Elke tekst en vragenlijst draagt een **implicit ontology** met zich mee die vier grote gevolgen heeft: voor **waarden**, **meetinstrumenten**, **onderzoeksvelden** en **institutioneel gezag**.',
    ],
    visuals: [
      {
        id: 'philpsy-substance-vs-process',
        caption: 'Vergelijk Kolom A (Substance / Essentialism — Neufeld) alvast met Kolom C (Implicit Ontology & looping effects — O’Doherty et al.). In Hoofdstuk 4 pakken we Kolom B (Process Ontology) er helemaal bij!',
      },
    ],
    sections: [
      {
        heading: '3.1 Neufeld (2022): Wat is psychological essentialism precies?',
        body:
          'Laten we beginnen met de belangrijkste waarschuwing uit de slides: **psychological essentialism** betekent *niet* dat er echt overal geheime essenties in de natuur zitten! Het is een psychologische theorie over **hoe mensen categorieën voorstellen in hun hoofd**. Neufeld omschrijft het via Leslie (2017) en Medin (1989) als de overtuiging dat leden van een soort een *"hidden, nonobvious, and persistent property or underlying nature"* delen die al hun zichtbare kenmerken veroorzaakt.\n\nHet slimme is de **placeholder view**: je hoeft zelf helemaal niet te weten *wat* die essentie precies is (een kind weet echt nog niets van DNA!). Je reserveert gewoon een soort leeg mentaal vakje ("het kangoeroe-iets") dat al die eigenschappen bij elkaar houdt.\n\nUit Table 1 van Neufeld (p. 3) komen **9 kenmerken** van essentialistische representaties — let vooral op de 4 kernwoorden van de tentamenlijst: **shared ontology**, **immutability**, **exclusiveness** (scherpe grenzen) en **inductive potential** (grote voorspellingskracht), naast natuurlijke soorten (**natural kinds** vs. **social kinds**), causale kracht, homogeniteit, intrinsiekheid, aangeboren potentieel en verborgen/onwaarneembaar.\n\n*(Even scherp voor de tentamenlijst: **Positivism** uit de 19e eeuw — Comte — vertrouwde enkel op observeerbare feiten; **Neo-Positivism / Logical Positivism** voegde daar in de jaren ’30 formele logica en het verificatiecriterium aan toe!)*\n\nDat mensen echt zo denken, is bewezen met **vier klassieke experimentele paradigma’s**:\n1. **Triad task** (Gelman & Markman, 1986): een *leaf-insect* lijkt op een blad, maar kinderen voorspellen dat het zich gedraagt als een kever (zelfde categorie!).\n2. **Adoption / switched-at-birth task** (Gelman & Wellman, 1991): een kangoeroe opgevoed door geiten zal volgens kinderen tóch springen en een buidel krijgen.\n3. **Transformation / discovery paradigm** (Keil, 1989): een paard met strepen geschilderd en chirurgisch veranderd tot "zebra" blijft volgens kinderen gewoon een paard — *insides* winnen van *outsides*.\n4. **Membership vs. typicality** (Diesendruck & Gelman, 1999): natuurlijke soorten voelen *absoluut* (je bent het of niet), terwijl gemaakte voorwerpen (*artifacts*) meer *gradueel* voelen.\n\nLet ook op **artifacts** (**essence-as-function**): bij een potlood of koffiebeker dient niet het hout of klei als kern, maar de *bedoelde functie*. En bij **dual character concepts** (Knobe et al., 2013) zie je zowel beschrijvende criteria als een normatief ideaal (*"een echte wetenschapper zoekt naar waarheid"* — zelfs bij *water*!).',
        calloutTitle: 'Belangrijke taaltip voor het tentamen: twee bezwaren tegen Neufeld',
        calloutBody:
          '• **Malt (1994):** Thee bestaat voor ~91% uit H₂O en wordt toch *geen* "water" genoemd, terwijl zwembadwater (~81% H₂O) dat wél wordt. Neufelds antwoord: essentie is soms *noodzakelijk*, niet altijd *voldoende*.\n• **Strevens (2000) Minimal Hypothesis:** We representeren geen verborgen essentie, alleen causale wetten (*"iets aan eekhoorns veroorzaakt..."*). Antwoord (Ahn et al., 2001): dát *"iets"* is nou precies de placeholder!',
      },
      {
        heading: '3.2 Sociale essenties, generics, slurs en de twee determinismes',
        body:
          'Bij kangoeroes en zebra’s is essentialisme vrij onschuldig. Maar we passen het ook toe op **menselijke groepen** — en daar kan het gevaarlijk worden! **Haslam et al. (2000, 2004)** vonden een **two-factor model** van sociaal essentialisme:\n- **Natural kind-factor:** de groep voelt "soortachtig" (*specieslike*), natuurlijk, onveranderlijk en scherp begrensd.\n- **Entitativity-factor:** de groep voelt als één strak samenhangend geheel (uniformiteit, informativiteit, inherentie, exclusiviteit). Vooral deze factor voorspelt sterk **stigmatisering**!\n\nOnderzoek (besproken in Neufeld, 2022) laat zien dat **gender-essentialisme** al heel vroeg en relatief universeel opduikt (3–5 jaar) en erg hardnekkig is, terwijl **ras-essentialisme** later opkomt (7–10 jaar) en veel sterker afhangt van de sociale en culturele omgeving, de mate van diversiteit (bijv. VS vs. Israël) en het horen van *generics*. Ook onze **taal** blaast het vuurtje flink op:\n- **Generics** (Leslie, 2008, 2017): korte zinnetjes zoals *"Muggen dragen malaria"* blijven hangen zelfs als maar een piepklein deel van de muggen dat echt doet — dat verklaart waarom stereotypen over gevaarlijke eigenschappen zo kleverig zijn!\n- **Zelfstandige naamwoorden vs. bijvoeglijke naamwoorden** (Ritchie, 2021): *"hij is een autist"* essentialiseert veel sterker dan *"hij heeft autistische trekken"*.\n- **Slurs** (Neufeld, 2019): scheldwoorden voor groepen verpakken compacte essentialistische mini-theorieën. En **David Livingstone Smith (2011–2016)** laat zien hoe **dehumanization** (een "submenselijke essentie" toekennen) onze morele rem op geweld kan uitschakelen.\n\n**En kijk nu naar de geweldige slide uit Sessie 2 over essenties en determinisme:**\nDe docent onderscheidt **two types of essences**:\n- **Specific essences:** concrete biologische aanwijsbare dingen (genen, hersengebieden, testosteron, chromosomen).\n- **Nonspecific essences:** vage interne dingen in psychologische theorieën (attitudes, hechtingsstijlen, motivatie, *drive*, het onbewuste).\n\nEn nu het **aha-moment** van de hele sessie: zowel **bio-determinisme** (het ligt vast door biologie/genen) als **sociaal determinisme** (het ligt vast door vroege opvoeding/sociale invloed) delen **exact dezelfde essentialistische ontologie**! Het verschil is alleen het *moment* waarop de eigenschap zogenaamd "vastgeklikt" wordt.',
        calloutTitle: 'Valkuil voor het tentamen: circulaire causaliteit bij persoonlijkheid!',
        calloutBody:
          'Kijk naar het slide-voorbeeld dat letterlijk kan terugkomen:\n*"Een persoonlijkheidstrek (trait) is de neiging om op een bepaalde manier te denken, voelen en doen. Die neiging wordt... veroorzaakt door de persoonlijkheidstrek!"*\nDat draait in een kringetje rond — en vergeet bovendien de hele context!',
      },
      {
        heading: '3.3 O’Doherty et al. (2024): Impliciete Ontologieën & waarom neutraal blijven niet lukt',
        body:
          'In de samenvatting en op de slides van Sessie 2 (én volop in Sessie 3!) duikt **O’Doherty, Fairley, Badulescu & Fabricius (2024)** op (*"Analyzing Discourse for Implicit Ontologies"*). Hun kerngedachte is verfrissend eerlijk: veel psychologen proberen aan filosofie te ontsnappen door **a-ontologisme** (Koch, 1981) — *"ik meet gewoon variabelen, ik neem geen standpunt in over wat er echt bestaat."* O’Doherty et al. laten zien dat dat onmogelijk is!\n\nDoor hoe je een vraag stelt (*"Alcoholism is a...?"*), stop je er altijd al **ontological commitments** en een **implicit ontology** in. Het zichtbaar maken van zulke aannames heet **meta-ontology** *(niet verwarren met **ontology** zelf!)*.\n\nKijk naar de **5 brede gevolgen** (4 dimensies uit O’Doherty et al. + concrete praktijken!):\n1. **Values (waarden):** Wat zien we als "goed", "gezond" of "normaal"?\n2. **Metrics (meetinstrumenten):** Wat gaan we tellen, scoren en subsidiëren?\n3. **Fields (vakgebieden):** Wie "mag" hierover praten — medici, psychologen, sociologen?\n4. **Institutional authority:** Wie krijgt macht over diagnosen, behandeling of beleid?\n5. **Concrete practices & beleid:** Hoe mensen in het echt worden gelabeld, behandeld of geholpen!\n\n*(Link naar Sessie 2-slides: bij **concepts & conceptualization** onderscheiden we een **conceptual definition** — ook *theoretical definition* — van een **operational definition** / **operationalization**. Omdat de geest geen tastbare **tangible referent** heeft maar **intangible referents**, worden **latent traits** al snel via **reductionism & objectification** tot vaste "dingen" gemaakt!)*\n\nPrachtig voorbeeld uit de paper is de **Forest Health study**: kijk je naar een bos als een *houtvoorraad/grondstof* (resource ontology) of als een *levend ecosysteem* (ecosystem ontology)? Dezelfde bomen, compleet andere meetlatten en ander beleid! Zo beschrijft **Annemarie Mol (2002)** ook hoe *atherosclerose* in het ziekenhuis iets anders "is" onder de microscoop van de patholoog dan in de spreekkamer met de patiënt. En op het micro-niveau gebeurt in psychologieonderzoek vaak **variable slippage**: een voorzichtige observatie in een labtaak wordt in de conclusie stiekem opgetild tot een vast bestaand ding in de echte wereld (denk aan *resilience* of *self-esteem*).',
      },
    ],
    formulas: [],
    lectureHighlights: [
      {
        lectureRef: 'Sessie 2 · 17.11 (PhilPsy2627_Session 2_Substance & Process Ontology .pdf)',
        title: 'Wat Sessie 2 scherp op de kaart zette',
        intro:
          'In de collegeslides van Sessie 2 legde de docent drie bruggetjes die je ontzettend helpen om alle papers van Week 2 aan elkaar te knopen:',
        points: [
          '**Specific vs. nonspecific essences:** Niet alleen genen en hersengebieden (*specific*), maar ook psychologische containerbegrippen als *motivation*, *attitude* en *attachment style* (*nonspecific*) worden vaak als essentie behandeld!',
          '**Bio-determinism & Social determinism delen dezelfde ontologie:** Allebei zien ze eigenschappen als vaststaand en onveranderlijk — alleen het startmoment waarop ze "vastklikken" verschilt.',
          '**Essentialism = Substance Ontology:** De slides zetten er letterlijk een `=` tussen: reductionisme + atomisme + reïficatie door zelfstandige naamwoorden (met een knipoog naar Billig!).',
          '**"Alcoholism is a...?" & Self-esteem:** Voorbeelden hoe één los zinnetje of een 1–5 vragenlijstitem stiekem een hele ontologie binnensmokkelt.',
        ],
        examTip:
          'Staat er in een casus iets over *"vroege jeugd bepaalt voor altijd jouw hechtingsstijl"*? Trap niet in de val te zeggen "dat is niet essentialistisch omdat het geen genen zijn" — het is **sociaal determinisme** met een **nonspecific essence**!',
      },
    ],
    psychologyExample: {
      title: 'Zelfvertrouwen (Self-esteem) en de verborgen ontologie',
      scenario:
        'Een onderzoeker wil zelfvertrouwen bestuderen en gebruikt het item: *"How good do you feel about yourself as a person? (1–5)"*. In het artikel staat daarna: "Mensen met een laag zelfvertrouwen trekken zich vaker terug uit sociale interacties."',
      interpretation:
        'Volgens de slides en **O’Doherty et al. (2024)** schuilt hier een *impliciete ontologie*: zelfvertrouwen wordt behandeld als een stabiel, innerlijk ding (*nonspecific essence*) dat je met één getal kunt aflezen. Zegt het item eigenlijk niet iets over een *situationeel gevoel* op dat moment? Dit is een klassiek voorbeeld van hoe taal en meetlat samen het fenomeen al vormgeven voordat het eerste cijfer wordt verzameld.',
    },
    commonPitfalls: [
      '**Psychological essentialism verwarren met metafysisch essentialisme:** Neufeld bestudeert een *menselijke denkneiging* in ons hoofd, en beweert *niet* dat soorten in het echt magische essenties hebben.',
      '**Vergeten dat ook *sociale* verklaringen essentialistisch kunnen zijn:** Niet alleen "het zit in je DNA" (bio-determinisme), maar ook "door je jeugd ben je voorgoed getekend" (sociaal determinisme) werkt met gefixeerde essenties.',
      '**Denken dat a-ontologisme mogelijk is:** "Ik gebruik gewoon neutrale variabelen" werkt niet — elk begrip en elke schaal bevat stilzwijgende ontologische keuzes.',
    ],
    selfChecks: [
      {
        question: 'Wat is het verschil tussen een *specific* en een *nonspecific essence*?',
        answer:
          'Een **specific essence** verwijst naar een concreet aanwijsbaar biologisch mechanisme (genen, hersengebieden, chromosomen, testosteron). Een **nonspecific essence** verwijst naar een onbepaald innerlijk psychologisch construct (trait, attitude, motivatie, *drive*, het onbewuste).',
      },
      {
        question: 'Welke twee factoren zitten in Haslam’s model van sociaal essentialisme?',
        answer:
          '(1) **Natural kind** (het idee dat de groep natuurlijk, soortachtig en onveranderlijk is) en (2) **Entitativity** (uniformiteit, informativiteit, inherentie en exclusiviteit — de factor die sterk samenhangt met stigmatisering).',
      },
    ],
  },

  // =========================================================================
  // HOOFDSTUK 4 — Sessie 2b: Van Geert & De Ruiter (2022)
  // =========================================================================
  {
    id: 'phil-4',
    number: 4,
    title: 'Substantie- vs. Procesontologie',
    subtitle: 'Van "dingen die blijven" naar "rivieren die stromen" (en de achtbaan van tijdschalen)',
    estimatedMinutes: 60,
    sourceRefs: [
      'Van Geert & De Ruiter (2022) — Ch. 1: Change, the Final Frontier',
      'Sessie 2 slides (PhilPsy2627_Session 2_Substance & Process Ontology .pdf)',
    ],
    summary:
      'Dit hoofdstuk is vaak een echte *eye-opener* voor psychologiestudenten! In bijna elk vak leer je over "eigenschappen" die mensen *hebben*: iemand *heeft* extraversion, ADHD of depressie, en variatie over tijd behandelen we als hinderlijke "ruis" (*error*). **Paul van Geert & Naomi de Ruiter (2022)** (zelf uit de complexe dynamische systemen-hoek!) draaien dat heel vriendelijk maar radicaal om: wat als **verandering** niet de storing is, maar de échte basis? Stap met ze mee in de rivier van Heraclitus — en je zult je studie psychologie nooit meer helemaal op dezelfde manier zien.',
    intuition:
      'Denk aan een **rivier** of een **dans**. Een rivier *is* geen bak stilstaand water — zodra het water stopt met stromen, is het geen rivier meer maar een modderige kuil! Toch proberen wij in de psychologie vaak een dans stil te zetten, er een foto van te maken en te roepen: *"Kijk, dit is de dans-substantie!"* Onze taal helpt daar ook aan mee: in het Nederlands en Engels denken we graag in zelfstandige naamwoorden (dingen). Van Geert & De Ruiter nodigen ons uit om vaker in **werkwoorden en processen** te denken.',
    keyTakeaways: [
      '**Substance ontology** (Latijn *substare* = eronder staan; Parmenides) ziet stabiele, onderliggende essenties als primair en verandering als oppervlakkig of ruis. **Process-relational ontology** (Heraclitus: *panta rhei*) ziet **verandering/dynamicity** als primair, en stabiliteit als iets wat op grotere tijdschalen *emergeert* (Rescher, 1996).',
      'De **Sessie 2-slides** vatten het causale verschil prachtig samen: Substance = **component-dominant** causaliteit (strategie: *decomposition*), Process = **interaction-dominant** causaliteit (strategie: *understanding dynamics*, vgl. Borsboom’s netwerkmodel!).',
      'De **7 kenmerken van een proces** (let op: de tekst zegt "six", maar beschrijft er echt **zeven**!): iterativiteit (*t → t+1*), subjecten vs. subject-loze processen, gelaagde context, actie-gebaseerd met vage grenzen, temporele structuur, meerdere tijdschalen (micro–meso–macro) en onderlinge verwevenheid (emergentie omhoog, begrenzing omlaag).',
      'De auteurs pleiten *niet* voor het afschaffen van traditionele psychologie, maar voor **critical realism**, **pluralism** en **integratie/complementariteit** (scenario 3 uit hun toekomstbeeld): de *what of being* (substantie) en *how of becoming* (proces) vullen elkaar aan!',
    ],
    visuals: [
      {
        id: 'philpsy-substance-vs-process',
        caption: 'Kijk vooral naar Kolom B in het midden: micro-interacties (t → t+1 → t+2) vormen samen meso- en macro-patronen, die op hun beurt weer terugkoppelen op het micro-gedrag.',
      },
    ],
    sections: [
      {
        heading: '4.1 Waarom is substantie-denken zo verleidelijk? (En Overton’s 10 paren)',
        body:
          'Het woord **substance** komt uit het Latijn: *sub* (onder) + *stare* (staan) — iets wat stevig onder de veranderlijke oppervlakte blijft staan en tijdelijke *accidents* ondersteunt. Waarom trapt bijna de hele westerse psychologie daar zo makkelijk in? Van Geert & De Ruiter geven twee redenen:\n1. **Indo-Europese voorkeur voor zelfstandige naamwoorden** (Billig, 2013; Raeff, 2019): we zeggen niet *"hij gedraagt zich nu onrustig en dromerig in een saaie les"*, maar *"hij heeft ADHD"* — plotseling klinkt het als een steentje in zijn zak!\n2. **The illusion of the moment** (Rescher, 1996): op een heel kort tijdsmoment lijkt een boom, een gebouw of iemands karakter volkomen stil te staan (*"at best a useful fiction and at worst a misleading delusion"*).\n\nVia **Willis Overton (2015)** zetten de auteurs twee grote wereldbeelden recht tegenover elkaar in **10 contrastparen**. De hoofdlijn is superhelder om te onthouden:\n- **Cartesian-split-mechanistic (Substance):** *Atomism*, *Fixity*, *Stasis & Being*, *Substance*, *Uniformity*, *Dualism*, *Realism*, *Either-or split*, *Objectivism vs. subjectivism*, *Efficient-material causality*.\n- **Process-relational (Process):** *Holism*, *Activity*, *Change & Becoming*, *Process*, *Necessary organization*, *Pluralistic universe*, *Constructivism*, *Relational*, *Multiple perspectives*, *Multiple forms of explanation*.\n\nAl eeuwen terug begon deze spanning bij de Grieken: **Parmenides** (de echte werkelijkheid verandert nooit — voedingsbodem voor atomisme) versus **Heraclitus** (*panta rhei*, alles stroomt; je kunt nooit twee keer in exact dezelfde rivier stappen). Zelfs de moderne natuurkunde (quantumvelden, Prigogine’s *"human becomings"*) en biologie (Dupré & Nicholson, 2018) schuiven steeds meer richting procesdenken!',
      },
      {
        heading: '4.2 De 7 kenmerken van een proces (en de beroemde achtbaan!)',
        body:
          'Wat is een **proces** eigenlijk? Volgens **Seibt (2020)** zijn het dynamische entiteiten die *gebeuren* (**Being vs. Becoming**!). Onthoud ook **Rescher’s Principles: Change & Stability**: (1) verandering (*dynamicity*) is essentieel, (2) stabiliteit is secundair en emergeert uit kleinere processen. Grappig detail in de paper: de tekst kondigt "six characteristics" aan, maar werkt er in feite **zeven** uit!\n\n1. **Sequential nature / iterativity (process causality):** Wat er nu gebeurt (`t+1`) bouwt voort op `t`. *Groningen-voorbeeld:* **een wandeling over de Grote Markt**!\n2. **Concrete subjects vs. subject-loze processen:** Levende processen hebben een *subject* (persoon, gezin, cultuur); regen of wind zijn *subject-loos*.\n3. **Embeddedness (gelaagde context):** Materieel, sociaal en cultureel — in **systems** met **internal & external components**!\n4. **Actie-gebaseerd met vage grenzen:** *"not so much by where they are as by what they do"* (Dupré & Nicholson, 2018).\n5. **Temporal properties & structuur:** Patronen en *affordances* zorgen voor praktische stabiliteit.\n6. **Meerdere time-scales (micro-meso-macro):** *"The world is process all the way up and all the way down"* (Bickhard, 2011).\n7. **Onderling verweven tijdschalen (*downward constraint*):** Micro-variabiliteit *emergeert* omhoog tot meso-/macro-patronen, en omgekeerd oefenen die langzamere macro-patronen (zoals identiteit, gewoonten of cultuur) **`downward constraint`** uit: ze *beperken en sturen* omlaag welke snelle micro-processen op dit moment waarschijnlijk of mogelijk zijn.\n\n**Het mooiste beeld uit het hoofdstuk: de achtbaan (roller coaster)!**\n- *Micro (minuten):* één razendsnel ritje door de bochten.\n- *Meso (uren/dagen):* het smeervet warmt op, waardoor de karretjes iets sneller gaan.\n- *Langere meso (weken/maanden):* de bouw en afstelling van de baan.\n- *Macro (jaren):* slijtage, onderhoud en renovatie. Alles draait tegelijk en beïnvloedt elkaar!',
        calloutTitle: 'Even goed onthouden: bracketing (Husserl)',
        calloutBody:
          'Procesdenkers zeggen niet dat je *nooit* tijdelijk op een stabiel moment mag focussen! Dat heet **bracketing (*Einklammerung*)**: je zet de langere tijdschalen heel bewust even "tussen haakjes" om één moment scherp te bekijken — zolang je maar niet vergeet dat die haakjes er staan!',
      },
      {
        heading: '4.3 Critical Realism, Aristoteles en drie toekomstscenario’s voor de psychologie',
        body:
          'Wordt de werkelijkheid dan "zweverig" als alles altijd verandert? Nee! Van Geert & De Ruiter koppelen hun procesbenadering aan **critical realism** (Pilgrim, 2019), een fijne middenweg tussen naïef realisme en radicaal anti-realisme:\n- Het verwerpt **intransitivity** (de werkelijkheid verandert mee wanneer wij ermee interacteren!).\n- Het kiest voor **epistemic humility** (epistemisch relativisme): onze kennis is altijd gesitueerd en feilbaar.\n- Het omarmt **pluralism & judgmental rationalism**: niet elk verhaal is automatisch even goed — sommige verklaringen zijn echt sterker dan andere.\n\nOok waarschuwen ze met **Aristoteles’** onderscheid tussen **potentiality (*dunamis*)** en **actuality (*energeia*)** voor die bekende cirkelredenering: we "verklaren" gedrag uit een aanleg/dispositie, terwijl we die aanleg alleen maar kennen uit datzelfde gedrag!\n\nTot slot schetsen ze **drie scenario’s** voor de toekomst van psychologie als *praxis*: (1) *Replacement* (proces vervangt substantie helemaal), (2) *Differentiation / split* (twee aparte eilandjes), en (3) **Integration & complementarity** (Kelso & Engström, 2006). De auteurs kiezen volmondig voor **scenario 3**: substantie vraagt naar *the what of being*, proces vraagt naar *the how of becoming* — samen zijn ze het sterkst!',
      },
    ],
    formulas: [],
    lectureHighlights: [
      {
        lectureRef: 'Sessie 2 · 17.11 (PhilPsy2627_Session 2_Substance & Process Ontology .pdf)',
        title: 'Extra tentamengoud op de slides: Component vs. Interaction-Dominant',
        intro:
          'Dit superoverzichtelijke tabelletje staat *wel* op de collegeslides maar niet letterlijk in de korte samenvatting van Ch. 1 — sla het dus goed op in je geheugen!',
        points: [
          '**Substance Ontology = Component-dominant causation:** De oorzaak zit *in* losse onderdelen (bijv. één breingebied of één trait). Onderzoeksstrategie: **Decomposition** (uit elkaar halen).',
          '**Process Ontology = Interaction-dominant causation:** De oorzaak *emergeert uit interacties* tussen onderdelen. Onderzoeksstrategie: **Understanding Dynamics**.',
          '**Link naar Borsboom (2007):** Psychische stoornissen als **netwerkprocessen** (symptomen die elkaar in stand houden + externe *perturbations*), niet als één verborgen "ziekte-essentie".',
          '**A walk on Grote Markt:** Onthoud dit Groningse voorbeeld als de snelste uitleg van **iterativiteit** (`t → t+1 → t+2`).',
        ],
        examTip:
          'Zie je een vergelijkingsvraag over hoe twee onderzoekers naar *depressie* of *angst* kijken? Contrasteer dan: latent defect (*substance, component-dominant, decomposition*) vs. zichzelf versterkend netwerk in context (*process, interaction-dominant, dynamics*).',
      },
    ],
    psychologyExample: {
      title: 'ADHD en een ruzie tussen partners door twee brillen',
      scenario:
        'Een kind wiebelt op zijn stoel, let niet op en roept door de klas. Een ander voorbeeld: een stel heeft elke vrijdagavond ruzie na een lange werkweek.',
      interpretation:
        'Door een **substantie-bril** heeft het kind "ADHD" (een stabiele interne eigenschap die het wiebelen veroorzaakt) en is één partner "te defensief". Door een **proces-bril** (Van Geert & De Ruiter; Gottman, 2003) kijken we naar *iteratieve ketens* in context: een te lange uitleg → onrust → strenge correctie → schaamte → nog meer onrust. Op micro-niveau (minuten) lijkt het losse chaos; over weken/maanden emergeert een herkenbaar patroon (*meso/macro*) dat mensen ten onrechte als "vast karakter" gaan labelen.',
    },
    commonPitfalls: [
      '**Denken dat procesontologie stabiliteit ontkent:** Stabiliteit bestaat wél — alleen is het geen vaste "klomp materie", maar een *emergent patroon* op een grotere tijdschaal (zoals een draaikolk die stabiel oogt terwijl het water voortdurend ververst).',
      '**Procesontologie verwarren met anti-realisme ("alles is relatief"):** Van Geert & De Ruiter zijn **critical realists** met *judgmental rationalism* — sommige analyses zijn wel degelijk beter dan andere.',
      '**Component-dominant en interaction-dominant omdraaien:** Component = in de losse deeltjes (*decomposition*). Interaction = tussen de deeltjes in beweging (*understanding dynamics*).',
    ],
    selfChecks: [
      {
        question: 'Wat is het verschil tussen *component-dominant* en *interaction-dominant* causaliteit?',
        answer:
          'Bij **component-dominant** causaliteit (substantie) komt het effect voort uit eigenschappen van losse onderdelen; je onderzoekt dit door *decompositie*. Bij **interaction-dominant** causaliteit (proces) *emergeert* het effect uit de dynamische wisselwerking tussen onderdelen; je onderzoekt dit door *dynamiek te begrijpen*.',
      },
      {
        question: 'Welk van de drie toekomstscenario’s kiezen Van Geert & De Ruiter voor de psychologie?',
        answer:
          'Scenario 3: **Integration and complementarity** — substantie-denken (*what of being*) en proces-denken (*how of becoming*) sluiten elkaar niet uit, maar vullen elkaar aan.',
      },
    ],
  },

  // =========================================================================
  // HOOFDSTUK 5 — Sessie 3a: Billig (2009) Discursive Psychology + Slides 1
  // =========================================================================
  {
    id: 'phil-5',
    number: 5,
    title: 'Discursieve Psychologie, Retorica & Agency',
    subtitle: '"Anti-Cognitivism, NOT Anti-Cognition" — waarom we denken omdat we kunnen praten',
    estimatedMinutes: 60,
    sourceRefs: [
      'Billig (2009) — Discursive psychology, rhetoric and the issue of agency',
      'Sessie 3 slides deel 1 & 2 (PhilPsy2627_Session 3_Discourse &Social Construction)',
    ],
    summary:
      'Welkom bij de **Linguistic Turn** (Sessie 3)! In de eerste twee sessies keken we naar argumenten, essenties en processen. Nu richten we de schijnwerper op iets wat zo dichtbij is dat we het bijna vergeten: **taal**. De meeste psychologen behandelen taal als een soort doorgeefluik — een doorzichtig buisje waar gedachten uit je hoofd door naar buiten rollen. **Michael Billig (2009)** zet dat helemaal op zijn kop! Taal is geen neutrale doorgeeflijn, maar het toneel waarop psychologie *gebeurt*: waar we houdingen innemen, argumenten afwegen, verdringen, en identiteiten bouwen.',
    intuition:
      'Denk even aan je eigen hoofd als je twijfelt of je naar een feestje gaat. *Hoor* je dan vage elektrische flitsjes, of hoor je eigenlijk een soort innerlijk gesprekje (*"Aan de ene kant ben ik moe, maar ja, als ik niet ga baal ik morgen weer..."*)? Billig zegt prachtig simpel: **"We think because we can talk."** Eerst leer je als kind hardop redetwisten en uitleggen met andere mensen; pas daarna kun je dat gesprek stil in je eigen hoofd voeren!',
    keyTakeaways: [
      'Billig (2009) verwerpt **cognitivism** (mensen voorstellen als interne informatieverwerkers) en **telementation** (het idee dat woorden gewoon kant-en-klare mentale plaatjes doorsturen). De beroemde slideslogan: **"Anti-Cognitivism — Not Anti-Cognition."**',
      'Een **attitude** is in de discursieve psychologie geen onzichtbaar dingetje in je hoofd, maar een **stance** (stellingname) in een retorische discussie — gevoed door **ideological dilemmas** (tegenstrijdige waarden binnen onze eigen cultuur).',
      'Zelfs **Freud’s repression** (verdringing) herdenkt Billig als een *aangeleerde, sociale, dialogische vaardigheid*: net zoals we leren beleefd van onderwerp te veranderen in een gesprek, leren we innerlijk gevoelige gedachten weg te sturen!',
      'Op de Sessie 3-slides zie je hoe taal macht uitoefent via **presuppositions** (*"the lecture was so boring"*), **naturalization**, **nominalization/passive voice**, en **subjectification** (denk aan *Psychobabble* en Ian Hacking’s *looping effects*!).',
    ],
    visuals: [
      {
        id: 'philpsy-social-construction',
        caption: 'Bekijk vooral het onderste linkervak: Billig’s "Anti-Cognitivism, NOT Anti-Cognition" én de keten Presuppositie → Naturalisatie → Subjectificatie uit de Sessie 3-slides!',
      },
    ],
    sections: [
      {
        heading: '5.1 Cognitivism & telementation: wat bekritiseert Billig precies?',
        body:
          'Laten we heel rustig kijken naar **central assumptions of cognitivism**: dat de geest werkt via interne **information processing** en mentale **representation** (of **schema**). Taal wordt dan via de **telementation theory of language** gereduceerd tot een simpele **expression** van wat er *binnen* zit (**internal vs. external**): gedachte verpakken in woorden, versturen, uitpakken.\n\n**Discursive Psychology** en **the "project" of discursive psychology** (Billig, 2009) draaien dat helemaal om! Ze kijken naar de **pragmatic function of language**: wat mensen met taal *doen* (**performativity** — **talk constitutes reality**!). Net als Saussure’s onderscheid tussen *la langue* en ***la parole*** speelt het echte leven zich af in levende gesprekken!\n\nDaarom hamert de docent op **anti-cognitivism vs. anti-cognition**: **"Anti-Cognitivism — Not Anti-Cognition!"** Billig ontkent niet dat jij nadenkt of gevoelens hebt. Hij ontkent dat de beste manier om dat te snappen is door te doen alsof er onzichtbare "interne machientjes" op de achtergrond draaien die losstaan van onze gesprekken en cultuur.',
      },
      {
        heading: '5.2 De retorische revolutie: Attitudes, Ideological Dilemmas & Repression',
        body:
          'Billig laat prachtig zien hoe bekende psychologische thema’s ineens tot leven komen als je ze **retorisch** (in debat/gesprek) bekijkt:\n- **Attitude = stance (stellingname):** In een vragenlijst kruis je "4/5" aan alsof er een vaste attitude-meter in je hersenen zit. In het echte leven betekent ergens *voor* zijn altijd ergens *tegen* argumenteren! (Kijk ook naar Billig’s beroemde studie naar **banal nationalism**: vlaggetjes, "ons weerbericht", dagelijkse woordjes die ongemerkt een nationaal gevoel levend houden.)\n- **Ideological dilemmas:** Culturen zijn niet netjes consistent; ons gezond verstand zit vol tegengestelde spreuken (*"vele handen maken licht werk"* vs. *"te veel koks bederven de brij"*). Juist daardoor kunnen mensen *nadenken* en discussiëren — anders zouden we robots zijn!\n- **Repression (verdringing) opnieuw gedacht:** Freud dacht dat verdringing een duister mechanisme diep in het onbewuste was. Billig keert het om: we *leren* verdringen via sociale dialogen! Ouders leren kinderen beleefd bepaalde dingen *niet* te zeggen en over iets anders te beginnen; die vaardigheid internaliseer je uiteindelijk ook in je eigen gedachten.\n\n**En pas op voor taaltrucs in wetenschappelijke teksten!** Billig wijst speciaal op **nominalization** (een werkwoord/proces veranderen in een vast zelfstandig naamwoord, zoals *aandacht geven* → *attention*) en de **passive voice** (de handelende mens weglaten, zoals *"data were collected"* of *"mistakes were made"*). Daardoor verdwijnt menselijke **agency** (wie deed wat?) stilletjes uit beeld — een direct bruggetje terug naar Van Geert & De Ruiter en de substantie-ontologie!',
      },
      {
        heading: '5.3 Vier smaken Discursieve Psychologie & Harré’s Paradox',
        body:
          'Niet alle discursieve psychologen (DP) werken op exact dezelfde manier. Billig noemt **vier smaken** (*flavours of DP*), en vooral de spanning rond **agency** (*Harré’s paradox*) is een mooie verdieping:\n- Van strakke **conversatie-analyse** (kijken naar micro-pauzes, lachjes en beurtwisselingen in *talk*) tot **kritische/retorische en Foucauldiaanse discoursanalyse** (kijken naar bredere maatschappelijke machts- en betekenissystemen).\n- **Harré’s paradox:** Als wij helemaal "gevormd" worden door taal en sociale regels (discoursen), hoeveel eigen **agency** (keuzevrijheid, verantwoordelijkheid) houden we dan nog over? Billig betoogt dat precies dankzij de *retorische* botsing tussen verschillende stemmen en dilemma’s in een cultuur, mensen ruimte houden om *zelf* positie te kiezen en tegen te spreken!',
        calloutTitle: 'Even goed onthouden: "Talk" vs. "Discourse"',
        calloutBody:
          'De Sessie 3-slides maken het verschil kristalhelder met het voorbeeld **Compulsory Romance**:\n• **Talk (kleine d):** Het concrete gesprekje tussen **Jenny & Caro** (*"What was your longest relationship?" — "I don’t do relationships" — "That’s interesting, why not?"*).\n• **Discourse (hoofdletter D):** Het grotere culturele model daarachter — de onuitgesproken norm dat iedereen een romantische relatie hoort te hebben (*Compulsory Romance*)!',
      },
      {
        heading: '5.4 Presuppositions, Naturalization, Subjectification & Psychobabble (Slides)',
        body:
          'Op de slides van Sessie 3 laat de docent precies zien hoe kleine alledaagse zinnetjes onze werkelijkheid vormgeven:\n1. **Presupposition (vooronderstelling):** Een aanname die stilzwijgend als al waar wordt behandeld in een uitspraak. *Slide-voorbeeld:* *"Student 2: The lecture was so boring. He repeated things over and over."* Hierin zitten verborgen presuppositions: (a) studenten *mogen* onderwijs beoordelen, (b) onderwijs moet *entertaining* zijn, (c) *nieuwheid* is belangrijk voor leren.\n2. **Naturalization:** Door taal worden bepaalde ideeën, waarden of rollen zo "gewoon" gemaakt dat ze natuurlijk lijken — de **reproduction of Discourse** (kleine *discourse* herhaalt grote *Discourse*).\n3. **Social Kinds (Ian Hacking) & Looping Effects:** Discoursen bieden modellen voor *ways of being* (hoe je een "type mens" kunt zijn — denk aan het opkomen van het label **burnout** in de jaren ’70!). Zodra het label bestaat, gaan mensen zichzelf ermee beschrijven en gedragen, waardoor het fenomeen zelf verandert.\n4. **Subjectification:** Jezelf gaan zien en begrijpen in de termen van een discours. *Slide-voorbeeld (**Psychobabble**):* *"I would say I am an extroverted-introvert"* of *"I think I am quite open to new experiences."*\n5. **Passieve constructies & *agent deletion*:** Een klassieke discursieve truc om verantwoordelijkheid weg te gummen is het klassieke zinnetje ***"errors were made"*** (of in onderzoekstaal: *"attention declined"*). Doordat de handelende persoon (*agent*) is weggelaten, lijkt de gebeurtenis bijna vanzelf te zijn opgetreden — een prachtig voorbeeld van hoe taal *agency* actief kan verbergen!',
      },
    ],
    formulas: [],
    lectureHighlights: [
      {
        lectureRef: 'Sessie 3 · 24.11 (Session 3 slides deel 1 & deel 2)',
        title: 'De 7 taalaanpakken & het "John"-openingsvoorbeeld',
        intro:
          'Sessie 3 bestaat uit twee slidedecks, waarbij deel 2 (41 pagina’s) een grote uitbreiding is met het officiële **model-tentamenantwoord** (dat behandelen we uitgebreid in Hoofdstuk 6!). Uit deel 1 en 2 moet je deze accenten meenemen:',
        points: [
          '**Empirische opener ("John"):** Dezelfde persoon kun je beschrijven als biologisch, cognitief of in sociale interactie — taal kiest al een hele wereld.',
          '**Overzicht van 7 benaderingen van taal** (o.a. CA, DP, DA, CDA): van lokale individuele gesprekken (*local / talk*) naar grote maatschappelijke patronen (*Discourse*).',
          '**Billig-slogan:** *"Anti-Cognitivism — Not Anti-Cognition"* + **"We think because we can talk."**',
          '**Psychobabble & Burnout (jaren ’70):** Mooi praktijkvoorbeeld van Hacking’s *social kinds* en *subjectification*!',
        ],
        examTip:
          'Let op het verschil tussen *presupposition* (kan ook epistemologisch of ethisch zijn!) en *implicit ontology* (gaat specifiek over aannames over *wat er bestaat*). Dit komt letterlijk in het officiële modelantwoord!',
      },
    ],
    psychologyExample: {
      title: 'Jenny & Caro — Compulsory Romance in 10 seconden',
      scenario:
        'Jenny vraagt met een kleine pauze en lachje: *"What was your longest relationship?"* Caro antwoordt lachend: *"I don’t do relationships."* Jenny haalt haar schouders op: *"That’s interesting — why not?"*',
      interpretation:
        'Let op dat laatste zinnetje: *"why not?"* Niemand vraagt aan iemand mét een relatie *"why do you have one?"*! In dat piepkleine woordje **talk** reproduceert en *naturaliseert* het gesprek dus een heel **Discourse** (*Compulsory Romance*): het idee dat een relatie hebben de normale standaard is en niet hebben iets wat uitleg vereist.',
    },
    commonPitfalls: [
      '**Denken dat Billig ontkent dat mensen denken:** Fout! *"Anti-Cognitivism, NOT Anti-Cognition."* Hij bekritiseert de *computermetafoor* en het negeren van sociale dialoog.',
      '**Presupposition en implicit ontology als 100% synoniem zien:** Ze lijken op elkaar (allebei achtergrond-aannames), maar *niet elke presupposition is ontologisch* — ze kan ook ethisch zijn (*"onderwijs moet leuk zijn"*) of epistemologisch.',
      '**Vergeten waarom *nominalization* en *passive voice* riskant zijn:** Ze laten het proces en de handelende persoon verdwijnen, waardoor iets als een vast "ding" zonder menselijke keuzes lijkt te bestaan.',
    ],
    selfChecks: [
      {
        question: 'Wat bedoelt Billig met *ideological dilemma* en waarom is dat belangrijk voor menselijk denken?',
        answer:
          'Onze cultuur bevat tegenstrijdige waarden en gezegden (bijv. vrijheid vs. verantwoordelijkheid). Juist doordat die met elkaar botsen, hebben mensen iets om te *bewegen, beargumenteren en over na te denken* — in plaats van automatisch één script af te draaien.',
      },
      {
        question: 'Leg kort het verschil uit tussen *talk* en *Discourse* met het Jenny & Caro-voorbeeld.',
        answer:
          '**Talk** is het concrete, lokale gesprekje zelf (de lachjes, de vraag *"why not?"*). **Discourse** is het grotere culturele model van de wereld dat door dat gesprekje wordt herhaald en genormaliseerd (*Compulsory Romance*).',
      },
    ],
  },
];
