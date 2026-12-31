// Personality Psychology (PSBA1-12) — Hoofdstukken 11 t/m 15 (Domein IV & Domein V start)
// 1-op-1 met Larsen & Buss (2025, 4th ed.) Chapters 11–15 + Colleges 4 (Dijkstra), 5 & 6 (Jeronimus).
// Warme, geduldige, verhalende docent-proza ("lieve docent vanaf 0") met exacte tweetalige NL/EN begrippen.

export const persPsyChaptersPart3 = [
  // =========================================================================
  // HOOFDSTUK 11 — Larsen & Buss Chapter 11 + College 5 (Cognitie)
  // =========================================================================
  {
    id: 'pers-11',
    number: 11,
    title: 'H11: Cognitieve & Sociaal-Cognitieve Benaderingen',
    subtitle: 'Domein IV · Witkin, Petrie, Kelly (PCT), Rotter, Beck/S-REF, ASQ, Bandura, Dweck & Mischel CAPS',
    estimatedMinutes: 70,
    sourceRefs: [
      'Larsen & Buss (2025) — Chapter 11: Cognitive Approaches to Personality',
      'College 5 (Bertus Jeronimus) — Waarneming, Cognitie, Pareidolie & Rorschach',
    ],
    summary:
      'Welkom in **Domein IV** (*het Cognitieve / Ervaringsgerichte Domein*)! Zoals de oude stoïcijnse filosoof Epictetus al zei: *"Mensen worden niet verontrust door de dingen zelf, maar door de opvattingen die zij over de dingen hebben."* In **Hoofdstuk 11** bekijken we drie oplopende lagen van jouw mentale wereld: eerst **perceptie** (*Witkins veldafhankelijkheid* en *Petries reducer/augmenter-theorie*), daarna **interpretatie** (*George Kelly’s mens-als-wetenschapper*, *Julian Rotters Locus of Control*, *Aaron Becks schema’s en het S-REF/CAS-model*, en *Seligmans aangeleerde hulpeloosheid & attributiestijl*), en tot slot **bewuste doelen en sociale cognitie** (*Brian Little*, *Albert Bandura*, *Carol Dweck* en *Walter Mischels CAPS*). We koppelen er meteen de scherpe kanttekeningen uit **College 5** van Dr. Bertus Jeronimus aan vast — onder meer over **pareidolie** en de **Rorschach-test**!',
    intuition:
      'Stel je voor dat twee huisgenoten samen dezelfde geadopteerde hond beschrijven. De ene vertelt glimlachend hoe warm, zacht en troostend het beestje aanvoelt (**personaliserende cognitie**); de andere somt netjes ras, gewicht, leeftijd en vachtkleur op (**objectiverende cognitie**). We zijn geen objectieve fotocamera’s of foutloze computers — ons brein *bouwt* actief betekenis, en precies *hoe* wij dat doen verraadt wie we zijn!',
    keyTakeaways: [
      '**Perceptie:** **Witkins veldafhankelijkheid** (continuüm, geen winnaar!; RFT & EFT) en **Petries reducer/augmenter** (*reducers* dempen prikkels → hogere **pijntolerantie**; *threshold* ≠ *tolerance*!).',
      '**Interpretatie:** **Kelly (PCT)** ziet ons als wetenschappers met bipolaire constructen. **Rotter** geeft $$BP = f(E, RV)$$ en **Locus of Control** (*intern* vs. *extern*; pas op voor *echt* oncontroleerbare situaties!). **Beck + S-REF/CAS** (*metacognitie* & piekeren!).',
      '**Attributiestijl (ASQ):** bij een *negatieve* gebeurtenis is een pessimist **intern, stabiel en globaal**; een optimist **extern, instabiel en specifiek** (en bij succes precies omgekeerd — let op **College 5 slide 16**!).',
      '**Sociale cognitie:** **Bandura** (*self-efficacy* + 4 modelling-stappen), **Dweck** (*entity* vs. *incremental* mindset) & **Mischel CAPS** (5 units & stabiele **`if… then…`-profielen**!).',
    ],
    visuals: [
      {
        id: 'perspsy-cognition-self',
        caption: 'Domein IV compleet: cognitieve en sociaal-cognitieve modellen (H11), intelligentie en ergodiciteit (H12) en het Zelf (H14).',
      },
    ],
    sections: [
      {
        heading: '11.1 Perceptie: Witkins veldafhankelijkheid, Petrie en College 5 over Rorschach',
        body:
          'We beginnen op de eerste verdieping van cognitie: **waarneming (*perception*)**. Dat ons brein geen fotokopie maakt, zie je al aan de **Necker-kubus** (die spontaan twee kanten op kantelt) en aan **pareidolie** (gezichten herkennen in wolken — genoemd in **College 5**!). In College 5 zette Dr. Jeronimus meteen drie kernwoorden scherp naast elkaar: **waarneming** (directe zintuiglijke interpretatie), **cognitie** (denken, geheugen, schema’s) en **intelligentie** (leren, aanpassen en problemen oplossen). Hij deelde daar ook een keiharde praktijkwaarschuwing uit: de **Rorschach-inktvlekkentest** heeft een *lage psychometrische autoriteit*, werd oorspronkelijk ontworpen voor **denkstoornissen (schizofrenie)** — *niet* als algemene persoonlijkheidstest! — en wordt desondanks helaas soms nog in rechtszaken gebruikt.\n\nDaarnaast leerde je in H11 twee klassieke perceptuele stijlen kennen. **Herman Witkin** bestudeerde bijna dertig jaar **veldafhankelijkheid vs. veldonafhankelijkheid** (*field dependence vs. independence*) met de *Rod and Frame Test* (denk aan Villa Volta in de Efteling!) en de *Embedded Figures Test* (*Test met verborgen figuren*). **Veldonafhankelijke** mensen halen makkelijk een detail los uit een drukke achtergrond, zijn analytisch en scoren goed bij veel ruis (zoals politieagenten in drukke scenario’s), maar zijn sociaal vaak wat afstandelijker. **Veldafhankelijke** mensen nemen de context mee, leren in grotere brokken en zijn sociaal gevoeliger. Onthoud: het is een **continuüm**, geen hokjes en geen winnaar!\n\nDe tweede stijl draait om pijn. **Haal deze twee termen nooit door elkaar:** de **pijndrempel (*pain threshold*)** is het moment waarop een prikkel *voor het eerst* pijn begint te doen (~16 sec in de *Cold Pressor Task*); de **pijntolerantie (*pain tolerance*)** is *hoe lang je het volhoudt*! Volgens **Asenath Petrie’s reducer/augmenter-theorie** dempen **reducers** sterke zintuiglijke prikkels (hogere pijntolerantie — maar omdat ze minder binnenkrijgen, zoeken ze juist vaker extra stimulatie zoals koffie, luide muziek of risicogedrag!). **Augmenters** versterken prikkels juist en hebben dus een lagere pijntolerantie. Extraverten hebben vaak een hogere pijntolerantie; hoog-neurotische mensen voelen pijn *echt* sterker (géén aanstellerij — er zit een fysiologische basis onder!).',
      },
      {
        heading: '11.2 Interpretatie: Kelly (PCT), Rotter (LoC), Beck (S-REF/CAS) en ASQ',
        body:
          'Op de tweede verdieping geven we *betekenis* aan wat we waarnemen. **George Kelly (1955)** ontketende de cognitieve revolutie met zijn **Persoonlijke Constructtheorie (PCT)** en het vrolijke mensbeeld van de **mens-als-wetenschapper**: net als een onderzoeker gebruiken we bipolaire **persoonlijke constructen** (zoals *eerlijk–oneerlijk*) om de toekomst te voorspellen. Zijn *fundamentele postulaat* zegt dat alles wat je denkt en doet wordt gekanaliseerd door hoe jij op gebeurtenissen **anticipeert** (neem een slok water uit een wijnglas terwijl je wijn verwacht, en je spuugt het uit!). Let op het verschil tussen *permeabele constructen* (flexibel voor nieuwe ervaringen) en *rigide constructen*, en tussen je systeem **definiëren** (verdiepen op vaste routes) en **uitbreiden** (nieuwe routes verkennen voor veerkracht!).\n\n**Julian Rotter** koppelde cognitie aan leren in zijn beroemde formule $$BP = f(E, RV)$$: het gedragspotentieel (*BP*) hangt af van je verwachting (*E*) én de waarde die de beloning voor jou heeft (*RV*). Daaruit groeide **Locus of Control** (*beheersingsoriëntatie* — **Rotter, 1966; Hovenkamp et al., 2019**): **intern** (uitkomsten komen door eigen inzet) versus **extern** (lot, geluk of anderen). Een interne LoC hangt samen met betere gezondheid en tijdiger afstuderen — *maar* blijf genuanceerd: in **werkelijk oncontroleerbare situaties** (zoals een ernstige ziekte of structurele belemmeringen) kan een te sterke interne LoC juist tot onterecht schuldgevoel en uitputting leiden!\n\nPsychiater **Aaron Beck** keek naar **cognitieve schema’s** (*kernovertuigingen* zoals *"ik ben waardeloos"*). **Wells en Matthews** bouwden daar bovenop het **S-REF-model** (*Self-Regulatory Executive Function*) met **metacognitie** (denken over je eigen denken!). Twee mensen met hetzelfde negatieve schema kunnen heel anders reageren: pas wanneer iemand vastloopt in het **Cognitive Attentional Syndrome (CAS)** — eindeloos piekeren, rumineren en dreiging scannen — ontstaan emotionele stoornissen! En bij **aangeleerde hulpeloosheid** (*learned helplessness*) meet de **ASQ** jouw **verklaringsstijl** (*explanatory style*) langs drie assen: **intern/extern, stabiel/instabiel en globaal/specifiek**. Bij een **negatieve gebeurtenis** verklaart een pessimist die *intern, stabiel en globaal*; een optimist *extern, instabiel en specifiek*!',
        calloutTitle: 'Opletten in College 5 (Slide 16!)',
        calloutBody:
          'Op slide 16 van College 5 staat kort *"Optimistische (extern, tijdelijk, specifiek)"*, maar de voorwaarde *"bij negatieve gebeurtenissen"* is daar weggelaten! Check op het tentamen dus altijd eerst of de casus gaat over een **mislukking** (*optimist = extern, instabiel, specifiek*) of over een **succes** (*optimist = intern, stabiel, globaal* — zie ook College 7!).',
      },
      {
        heading: '11.3 Bewuste doelen & sociale leertheorie: Little, Bandura, Dweck & Mischel CAPS',
        body:
          'Wil je een mens echt begrijpen, kijk dan niet alleen naar zijn verleden maar ook naar waar hij naartoe werkt! **Brian Little’s Personal Projects Analysis** vraagt mensen naar hun actuele *personal projects* (gemiddeld 18!). Geluk wordt daar sterkst voorspeld door *lage stress, veel controle en optimisme over slagen* — terwijl hoog-neurotische mensen hun projecten vaak als zwaar en oncontroleerbaar ervaren.\n\nDaarnaast schitteren drie grote sociaal-cognitieve denkers. **Albert Bandura** stelde **zelfeffectiviteit (*self-efficacy*)** centraal: het vertrouwen dat *jij specifiek* een bepaalde handeling succesvol kunt uitvoeren (dus anders dan algemene zelfwaardering!). Het groeit het beste door kleine, haalbare subdoelen en **modelleren** in **vier stappen**: *aandacht (attention), onthouden (retention), uitvoeren (reproduction)* en *motivatie (motivation)*. **Carol Dweck** liet zien waarom sommige kinderen opgeven na een fout en andere doorzetten: de **entiteitstheorie** (*fixed mindset*: "je bent slim of niet") maakt hard werken verdacht, terwijl de **incrementele theorie** (*growth mindset*: "je kunt groeien door oefening!") veerkracht bouwt. Complimenteer dus liever *inspanning* dan "slimheid"!\n\nTot slot loste **Walter Mischel** — dezelfde man die in 1968 het persoon–situatiedebat ontketende! — zijn eigen paradox op met het **CAPS-model (*Cognitive-Affective Personality System*)**. Mensen zijn niet in *elke* situatie precies hetzelfde, maar ze hebben stabiele, herkenbare **`if… then…`-proposities**! In zijn beroemde **zomerkampstudie** was geen enkel kind overal agressief, maar elk kind had een eigen stabiele signatuur (*"ALS geplaagd door een leeftijdgenoot, DAN schelden; ALS gewaarschuwd door een volwassene, DAN rustig worden"*). Daaronder draaien vijf *CAPS-eenheden*: **codering, competenties/zelfregulatie, verwachtingen, doelen/waarden** en **affectieve reacties**. Zo draait alles om de *psychologische situatie*: niet de objectieve kamer, maar wat zij voor *jou* betekent!',
      },
    ],
    formulas: [
      {
        label: 'Rotter’s Gedragspotentieel (H11)',
        latex: 'BP = f(E, RV)',
        explanation: 'De kans op een gedrag (*BP*) hangt af van je verwachting (*E*) en hoe waardevol de uitkomst (*RV*) voor je is.',
      },
    ],
    lectureHighlights: [
      {
        lectureRef: 'College 5 · Bertus Jeronimus — Waarneming & Cognitie',
        title: 'Scherpe begripsscheiding & Rorschach-kritiek',
        intro: 'Het eerste deel van College 5 sluit naadloos aan op H11 met deze drie ankers:',
        points: [
          'Houd **waarneming** (zintuiglijk interpreteren), **cognitie** (geheugen/denken/schema’s) en **intelligentie** (leren/aanpassen/probleemoplossen) helder uit elkaar.',
          'Maak onderscheid tussen **Alpha (α)** (wat er objectief gebeurt) en **Beta (β)** (hoe wij het interpreteren) — direct in lijn met Murray uit H10.',
          '**Pareidolie & Rorschach:** lage psychometrische autoriteit; ooit bedoeld om **denkstoornissen (schizofrenie)** op te sporen, *niet* om persoonlijkheid te meten (maar helaas nog steeds gebruikt in rechtszaken!).',
        ],
        examTip: 'Weet dat **Rotter’s** zwembadvoorbeeld in sommige samenvattingsversies een drukfout in de vermenigvuldiging bevat — reken altijd gewoon `E × RV` en kies de hoogste uitkomst!',
      },
    ],
    psychologyExample: {
      title: 'Twee studenten krijgen een 4,8 — waarom zet de een door en geeft de ander op?',
      scenario:
        'Daan en Sofie halen allebei een 4,8 op hun eerste oefententamen.',
      interpretation:
        'Daan volgt een **entiteitstheorie** (Dweck) en een **pessimistische verklaringsstijl** (ASQ, negatief event): *"Ik ben gewoon dom (*intern*), ik zal dit nooit snappen (*stabiel*) en alles op de universiteit mislukt (*globaal*)."* Sofie gebruikt een **incrementele mindset** en **optimistische stijl**: *"Ik had dit hoofdstuk nog niet genoeg geoefend (*instabiel/specifiek*) — als ik het opdeel in kleine subdoelen (*Bandura’s self-efficacy*), lukt het wel!"*',
      spssOrOutputTip: 'Check bij **CAPS**: niet "situatie wint van persoon", maar *unieke, stabiele `if… then…`-profielen*!',
    },
    commonPitfalls: [
      '**Pain threshold en pain tolerance omdraaien:** *threshold* = wanneer je het eerst pijn voelt; *tolerance* = hoe lang je het volhoudt.',
      '**Self-efficacy gelijkstellen aan self-esteem:** *self-efficacy* is taakspecifiek vertrouwen ("kan ik *deze* taak?"), geen algemeen oordeel over jezelf als mens.',
      '**Complimenten geven op "slimheid":** volgens Dweck voedt dat een *fixed/entity mindset* en maakt het kinderen kwetsbaar na falen!',
      '**Vergeten dat S-REF/CAS draait om *metacognitie*:** niet alleen *wat* je denkt (*schema*), maar *hoe* je omgaat met piekeren en aandacht.',
    ],
    selfChecks: [
      {
        question: 'Wat is het verschil tussen *definiëren* en *uitbreiden* van een persoonlijk construct bij Kelly?',
        answer: '**Definiëren** is verdiepen op een bekende route (meesterschap en voorspelbaarheid). **Uitbreiden** is nieuwe routes en perspectieven verkennen (flexibiliteit en veerkracht bij plotselinge verandering!).',
      },
      {
        question: 'Noem de vier noodzakelijke stappen voor succesvol *modelleren* volgens Bandura.',
        answer: '(1) **Attention** (aandacht richten), (2) **Retention** (onthouden), (3) **Reproduction** (zelf uitvoeren) en (4) **Motivation** (motivatie om het te doen).',
      },
    ],
  },

  // =========================================================================
  // HOOFDSTUK 12 — Larsen & Buss Chapter 12 + College 5 (Intelligentie)
  // =========================================================================
  {
    id: 'pers-12',
    number: 12,
    title: 'H12: Intelligentie en Persoonlijkheid',
    subtitle: 'Domein IV · CHC (g, Gf/Gc), P-FIT, Flynn, Big Five × IQ (Stanek & Ones 2023) & ergodiciteit (Zdanowski 2021)',
    estimatedMinutes: 75,
    sourceRefs: [
      'Larsen & Buss (2025) — Chapter 12: Intelligence and Personality',
      'College 5 (Bertus Jeronimus) — Intelligentie, Geschiedenis, Flynn & Ergodiciteit (42 slides)',
    ],
    summary:
      'Dit hoofdstuk koppelt **Hoofdstuk 12** aan het superrijke tweede deel van **College 5** (Dr. Bertus Jeronimus)! Eerst beantwoorden we de vraag *waarom* intelligentie überhaupt thuishoort in een boek over persoonlijkheid (**Investment Theory**, en waarom IQ gezondheid, levensduur, school en inkomen zo sterk voorspelt!). Daarna reizen we rustig door de geschiedenis (**Galton, Binet, Stern, Yerkes’ Army Alpha/Beta, Spearman’s *g*, Wechsler, Thurstone, Cattell’s *Gf/Gc*, Carroll & het CHC-model**, en waarom **Gardner** een *neuromythe* is!). We pakken ook de **biologische benadering** (*P-FIT, neurale efficiëntie*), **testmethoden** (*WAIS-IV, SB5, Raven, inspectietijd ≠ reactietijd*), **Emotionele Intelligentie** (*Ability* vs. *Trait EI*), het **Flynn-effect** en het **rasdebat** (*sociaal construct!*). Tot slot krijg je de grote college-updates: **Stanek & Ones (2023)**, **Herrmann et al. (2007)** en het baanbrekende **ergodiciteitsprobleem** (**Zdanowski et al., 2021: `d = 1.00`**!).',
    intuition:
      'De allerfijnste kapstok uit College 5 zet IQ en persoonlijkheid in één klap scherp naast elkaar: een **IQ-test** vraagt om **maximum performance** (*"laat vandaag het allerbeste zien wat je kunt!"*), terwijl een **persoonlijkheidsvragenlijst** vraagt om **typical behavior** (*"hoe doe je meestal op een gewone dinsdag?"*). Precies daarom zijn ze fundamenteel verschillend — én vullen ze elkaar zo prachtig aan!',
    keyTakeaways: [
      '**CHC-model** (Cattell–Horn–Carroll): **Gf** (*fluid*, nieuwe puzzels oplossen) vs. **Gc** (*crystallized*, opgebouwde kennis). *College 5-waarschuwing:* een statistische ***g*-factor bewijst géén één biologisch hersenmechanisme!** (En **Gardner** = *neuromythe*!)',
      '**Big Five × IQ (College 5):** **Openness `r = 0,30–0,32`** (vooral verbaal!), **Neuroticism `r = −0,10 tot −0,15`** (faalangst!). **Consciëntieusheid compenseert** voor een lager IQ bij school-/werksucces. (*Stanek & Ones 2023: k = 1.325, 60.690 associaties!*).',
      '**Ability EI (MSCEIT)** correleert met IQ; **Trait EI** overlapt sterk met persoonlijkheid. **Inspectietijd** ≠ reactietijd en heeft de *sterkste* psychofysische correlatie met IQ!',
      '**Flynn-effect (~3 pt/decennium, Dickens–Flynn)** & **Ergodiciteit (Zdanowski 2021):** dagelijkse cognitieve scores schommelen binnen één persoon rond **`d = 1.00` (1 SD!)** — pas dus op met één losse testafname!',
    ],
    visuals: [
      {
        id: 'perspsy-cognition-self',
        caption: 'Intelligentie (CHC, Big Five × IQ, Flynn & Zdanowski 2021) naast cognitie en het Zelf.',
      },
    ],
    sections: [
      {
        heading: '12.1 Waarom IQ ertoe doet — en de link met persoonlijkheid (College 5)',
        body:
          'Volgens de **investeringstheorie (*Investment Theory*)** stuurt jouw persoonlijkheid (zoals nieuwsgierigheid en doorzettingsvermogen) over de levensloop heen mede hoeveel je investeert in kennis en cognitieve groei. De grote vraag uit **College 5** is of intelligentie en persoonlijkheid eigenlijk hetzelfde zijn. De wetenschappelijke consensus (**Optie B**) is glashelder: **ze zijn fundamenteel verschillend** (*cognitief vs. non-cognitief, vaardigheidstests vs. vragenlijsten, maximum performance vs. typical behavior*), al hangen ze op specifieke punten samen. **Openheid voor ervaringen** correleert rond **`r = 0,30–0,32`** met IQ (sterker met verbaal dan non-verbaal IQ), en **Neuroticisme** licht negatief rond **`r = −0,10 tot −0,15`** (negatieve emoties drukken *Kennis −0,29* en *Verbaal −0,27*). En heel geruststellend voor elke student: **Consciëntieusheid compenseert voor een lager IQ** bij school- en werkprestaties! *(Let op een interne **tegenspraak op slide 18** van College 5: er staat "`O = 0.32, A = 0.21, N = −0.10`" pal boven "`geen verband met E en A`" — waarschijnlijk bedoelde de slide daar `E en C`!)*\n\nIntelligentie voorspelt indrukwekkend veel over vier levensdomeinen: werk/leiderschap (maar let op de **Terman-studie** in College 5: het verband IQ–leiderschap is **kromlijnig!**), lichamelijke gezondheid en levensduur (niet magisch direct, maar via betere *gezondheidsgeletterdheid*, opleiding en *cognitieve reserve*!), mentale gezondheid (salutogeen via betere coping), én onderwijs en carrière. *Leuk feitje:* de mythe dat hoogbegaafde kinderen sociaal onhandig zijn wordt door onderzoek weerlegd — wél toont Terman dat **human potential–education matching** belangrijk is, want hoogbegaafden in te laag onderwijs worden vaker ontevreden.',
      },
      {
        heading: '12.2 Geschiedenis, CHC-model, Gardner (neuromythe!) en Herrmann (2007)',
        body:
          'De geschiedenis van IQ-testen loopt vlot door een paar grote namen: **Francis Galton** begon met sensorische drempels; **Alfred Binet & Théodore Simon** (1904) bedachten de eerste *leeftijdstest* (*mentale leeftijd*) om zwakkere leerlingen te helpen; **William Stern** (1912) maakte daar het **ratio-IQ** van (`(MA/CA) × 100`, wat slecht werkt bij volwassenen); **Lewis Terman** maakte de *Stanford-Binet*; tijdens WO I ontwikkelde Yerkes **Army Alpha** (geletterden) en **Army Beta** (ongeletterden/anderstaligen). Daarna kwam **Charles Spearman (1927)** met factoranalyse, het *positive manifold* en de algemene factor ***g*** ("mentale energie"), terwijl **David Wechsler** het moderne **deviatie-IQ** invoerde (gemiddelde = **100**, SD = **15**).\n\nTegenover één losse *g* stonden multifactormodellen zoals **Thurstone** (7 *primary mental abilities*), **Guilford** (120, later **180** vaardigheden) en vooral **Raymond Cattell (1963)**: **vloeibare intelligentie (*Gf*)** (nieuwe patronen en puzzels oplossen, piekt vroeg) versus **gekristalliseerde intelligentie (*Gc*)** (opgebouwde kennis en taal, blijft lang groeien!). Dat mondde uit in **John Carrolls Drie-strata-model** en het bekende **Cattell–Horn–Carroll (CHC)-model** (de ruggengraat van WAIS-IV en SB5). *Superbelangrijke nuancering:* **Horn erkende *g* niet, Carroll wel** — en zoals **College 5** benadrukt: **een statistische *g*-factor bewijst géén één enkel biologisch hersenmechanisme!**\n\nKijk bij **Howard Gardners meervoudige intelligenties** meteen naar je alarmbel: ondanks enorme populariteit op scholen ontbreekt statistisch bewijs (zijn "onafhankelijke" intelligenties correleren wél sterk!) en noemt de neurowetenschap het een **neuromythe**! **Robert Sternbergs triarchische theorie** (*analytisch, creatief, praktisch*) doet het beter op het gebied van alledaags oplossen (denk aan vissers en shoppers die buiten school foutloos rekenen). En uit **College 5** een heerlijke ontwikkelingsvergelijking: **Herrmann et al. (2007)** lieten zien dat mensapen en **2,5-jarige peuters** ongeveer gelijk scoren op *fysieke* cognitie — maar de peuters winnen glansrijk op **sociale cognitie**!',
      },
      {
        heading: '12.3 Biologie, IQ-tests, psychofysische maten en Emotionele Intelligentie',
        body:
          'Op cognitief-experimenteel niveau verklaren simpele **elementaire cognitieve taken (ECT’s)** 50–70% van IQ-variantie. Op biologisch niveau correleert **hersenvolume** matig met IQ, en vat de **Parieto-Frontal Integration Theory (P-FIT)** van Jung & Haier (2007) intelligentie samen als snelle samenwerking tussen occipitale/temporale input, pariëtale abstractie en frontale toetsing via witte stof. Bij **neurale efficiëntie** (*neural efficiency*) verbruiken mensen met een hoger IQ bij makkelijke tot gemiddelde taken *minder* glucose (bij héél complexe taken zetten ze juist meer aan!). Op celniveau hebben neuronen vaak langere dendrieten en snellere actiepotentialen — maar blijf alert op het **causaliteitsprobleem**: hersenen veranderen ook door leren!\n\nDe bekendste tests zijn de **Stanford-Binet 5**, de **WAIS-IV** (4 indexschalen + Full-Scale IQ), **Raven’s Progressive Matrices** (vaak *culture-fair* genoemd, maar onbekendheid met matrixpuzzels benadeelt toch niet-westerse groepen!) en de **CAS / PASS-model** (Planning, Attention, Simultaneous, Successive). Twee psychofysische taken vragen scherpe aandacht: **keuzereactietijd** (de *Jensen box*, negatief gecorreleerd met IQ) en **inspectietijd** (een Pi-figuurtje van 30–250 ms gevolgd door een masker — *geen* reactiesnelheid, maar minimale waarnemingstijd, en de **sterkste psychofysische correlatie met IQ**!).\n\nTot slot is **Emotionele Intelligentie (EI)** (gepopulariseerd door Goleman) wetenschappelijk gesplitst in twee heel verschillende kampen: het **vaardigheidsmodel (*Ability EI*, MSCEIT)** correleert met traditioneel IQ maar nauwelijks met persoonlijkheid (kritiek: gescoord via *consensus*), terwijl het **gemengde/trekmodel (*Trait EI*, zelfrapportage)** nauwelijks met IQ correleert maar *extreem sterk* met persoonlijkheidstrekken! Golemans claim dat EI dubbel zo belangrijk is als IQ voor werkprestaties is weerlegd.',
      },
      {
        heading: '12.4 Genetica, Flynn-effect, het rasdebat en ergodiciteit (Zdanowski 2021)',
        body:
          'De erfelijkheid van intelligentie stijgt opmerkelijk genoeg met de leeftijd (lager bij baby’s, hoger bij volwassenen!), en toont een beroemde **SES-interactie**: in kansarme omgevingen bepaalt de omgeving meer (kinderen kunnen hun aanleg minder ontplooien), in kansrijke omgevingen spelen genen sterker mee. Tegelijk is IQ dus **kneedbaar** (*malleable*)! Het mooiste bewijs is het **Flynn-effect**: in de 20e eeuw stegen IQ-scores wereldwijd met gemiddeld **~0,3 punt per jaar (~3 per decennium)** (**72 landen: 2,2 pt/decennium in 1948–2020** volgens College 5!). Oorzaken zijn veel meer onderwijs (**~7 jaar rond 1900 → ≥14 jaar nu**!), betere voeding (al kampt nog steeds **~22%** van kinderen <5 jaar met groeiachterstand door ondervoeding!), en het **Dickens–Flynn-model** (kleine aanleg → rijkere omgeving → sneeuwbaleffect!). In enkele hoogontwikkelde landen (zoals Noorwegen en Zweden) wordt inmiddels een plateau of licht *negatief* Flynn-effect gezien. Let bij **werkgeheugentraining** en vroege interventies wel op het **fadeout-effect**: directe winst ebt vaak weer weg.\n\nBij het **rasdebat** moeten we vlijmscherp en wetenschappelijk blijven. **WEIRD**-bias (96% van de deelnemers!) speelt ook hier, en Adrian Dove’s *Chitling Test* maakte pijnlijk duidelijk hoe cultuurbias werkt. Claims over "nationale IQ’s" (**Lynn & Vanhanen**) worden scherp bekritiseerd (**Hunt & Sternberg, 2006**): lage scores meten armoede en omstandigheden, geen genen. Belangrijker nog: **ras heeft geen biologische basis maar is een sociaal construct** (de variatie *binnen* een groep is groter dan *tussen* groepen!).\n\nEn tot slot een **enorme methodologische eye-opener uit College 5**: **ergodiciteit**! **Zdanowski et al. (2021)** lieten 10 ouderen (61–83 jaar) *dagelijks* cognitieve taken doen gedurende 36–93 dagen. De schommeling *binnen één persoon* bedroeg maar liefst **`d = 1.00` (1 volle standaarddeviatie!)** — voor de meesten meer dan de helft van de verschillen *tussen* mensen! Daarom moet je grote beslissingen (zoals *slagboomdiagnostiek* in Nederland) **nooit** op één losse IQ-score baseren.',
      },
    ],
    formulas: [
      {
        label: 'Klassiek ratio-IQ (William Stern, 1912)',
        latex: '\\text{IQ} = \\frac{\\text{MA}}{\\text{CA}} \\times 100',
        explanation: 'Mentale leeftijd (*MA*) gedeeld door chronologische leeftijd (*CA*) × 100. Werkt slecht bij volwassenen; vervangen door Wechslers **deviatie-IQ** (gemiddelde = 100, SD = 15).',
      },
    ],
    lectureHighlights: [
      {
        lectureRef: 'College 5 · Bertus Jeronimus — Intelligentie (42 slides)',
        title: 'Grote meta-analyses & exacte collegecijfers',
        intro: 'Onthoud deze college-exclusieve getallen en nuanceringen voor het 25%-gedeelte:',
        points: [
          '**Stanek & Ones (2023):** reusachtige overzichtsstudie (`k = 1.325`, **60.690 associaties**, 79 persoonlijkheids- × 97 cognitieve constructen!). *(Let op de typfout "Stanes" op slide 19.)*',
          '**Anglim et al. (2022):** `N = 163k`, `k = 272`. **Openness** `r = 0,30–0,32`, **Neuroticism** `r = −0,10 tot −0,15`.',
          '**Extremen & staartratio’s:** *verstandelijke beperking* = **IQ < 70** (2 SD onder gemiddelde) + **≥2 adaptieve vaardigheden** (~2–3%). Sekse-staartratio’s: **126+ ≈ 2:1**, **135+ ≈ 3:1** (*Wai et al. 2012; Jackson & Rushton 2006*).',
          '**Zdanowski et al. (2021) — ergodiciteit:** dagelijkse *within-person* schommeling van **`d = 1,00` (1 SD)**!',
        ],
        examTip: 'Weet dat een **statistische *g*-factor** in CHC **géén bewijs** is voor één enkel biologisch mechanisme — en dat **inspectietijd** *niet* hetzelfde is als reactietijd!',
      },
    ],
    psychologyExample: {
      title: 'Waarom een eenmalige test bij opa of oma gevaarlijk kan zijn',
      scenario:
        'Een 74-jarige man haalt op maandag een prima geheugenscore, maar scoort een week later na slecht slapen plotseling een volle standaarddeviatie lager.',
      interpretation:
        'Dat is precies het **ergodiciteitsprobleem** uit **Zdanowski et al. (2021)**: de variatie *binnen* één persoon over dagen is enorm (**`d = 1,00`**). Een eenmalige meting (één foto) mag dus nooit zonder context worden aangezien voor een permanent oordeel over iemands vermogen (*maximum performance*!).',
      spssOrOutputTip: 'Check bij **EI**: *MSCEIT / vaardigheid* = correleert met IQ (**Ability EI**); *vragenlijst* = overlapt bijna volledig met persoonlijkheid (**Trait EI**)!',
    },
    commonPitfalls: [
      '**Gardner’s meervoudige intelligenties als wetenschappelijk bewezen zien:** het is een **neuromythe** zonder factoranalytische steun!',
      '**Inspectietijd verwarren met reactietijd:** inspectietijd meet *minimale waarnemingstijd* (Pi-figuur + masker), *niet* hoe snel je een knop indrukt.',
      '**Horn en Carroll gelijkstellen in CHC:** **Horn erkende *g* niet**, **Carroll wel** — en een statistische *g* bewijst geen één hersenmechanisme.',
      '**De tegenspraak op College 5 slide 18 missen:** er staat `A = 0.21` pal boven `"geen verband met E en A"` (waarschijnlijk typfout voor E en C).',
    ],
    selfChecks: [
      {
        question: 'Wat is het verschil tussen *vloeibare intelligentie* (`Gf`) en *gekristalliseerde intelligentie* (`Gc`) over de levensloop?',
        answer: '**Gf** (nieuwe patronen en problemen oplossen) piekt jong en neemt later af; **Gc** (opgebouwde kennis en woordenschat) blijft lang groeien en is beter bestand tegen hersenschade.',
      },
      {
        question: 'Hoe kan intelligentie tegelijk sterk erfelijk zijn én toch sterk stijgen in het Flynn-effect?',
        answer: 'Net als bij lengte (H6): **erfelijkheid** gaat over verschillen *binnen* één groep op één moment. Verbeterde voeding, zorg en scholing (van ~7 naar ≥14 jaar!) tillen het hele **groepsgemiddelde** omhoog (*Dickens–Flynn-model*).',
      },
    ],
  },

  // =========================================================================
  // HOOFDSTUK 13 — Larsen & Buss Chapter 13 (Emotie, Stemming & Welzijn)
  // =========================================================================
  {
    id: 'pers-13',
    number: 13,
    title: 'H13: Emoties, Stemmingen & Welzijn',
    subtitle: 'Domein IV · Weermetafoor, categorisch vs. circumplex, SWB vs. eudaimonie, AIM, mood brightening & Anglim (2020)',
    estimatedMinutes: 65,
    sourceRefs: [
      'Larsen & Buss (2025) — Chapter 13: Emotion, Mood, and Well-Being',
      'College 6 (korte brug naar hedonisch vs. eudaimonisch & zelfbewuste emoties)',
    ],
    summary:
      'Dit prachtige hoofdstuk draait bijna helemaal om **boekstudie** (Hoofdstuk 13, met een kleine brug in College 6) — en het is er eentje waar je *meteen* eigen levenservaring aan kunt vastknopen! We beginnen bij de fijne **weermetafoor** van Jeronimus om emoties, stemmingen, stoornissen en persoonlijkheid op hun eigen tijdschaal te zetten. Vervolgens bekijken we de **vier emotiecomponenten**, de evolutionaire boom van **Nesse**, en het debat tussen **categorische** modellen (Ekman, Panksepp) en het **dimensionele affect-circumplex** (valentie × arousal), aangevuld met **Damasio’s achtergrondemoties**. Daarna duiken we diep in **geluk en subjectief welzijn** (het *tripartite model* van Diener vs. *eudaimonie*, de *duistere kant van geluk*, *gelukkige neurotici* en *gezond neuroticisme*), **woede en agressie** (*reactief vs. proactief*), **emotiedynamiek & affectintensiteit (AIM)**, en het beroemde **direct vs. indirect model** plus **wederkerige causaliteit**!',
    intuition:
      'Bewaar de **weermetafoor van Dr. Jeronimus (2019)** als een cadeautje in je geheugen: **emoties** zijn het *weer* van vandaag (even zon, plots een regenbui). **Stemmingsepisodes** zijn een heel *weerpatroon* van dagen tot weken. **Emotionele stoornissen** lijken op maandenlange ontregelingen zoals *El Niño*. En jouw **persoonlijkheid** is je *interne klimaat*: hoe je emotionele thermostaat gemiddeld is afgesteld!',
    keyTakeaways: [
      'Elke emotie heeft vier bouwstenen: *subjectieve gevoelens, lichamelijke veranderingen, cognities* en *actietendensen* (waaronder *tend-and-befriend*!).',
      '**Categorische modellen** (discrete basisemoties: Ekman, Panksepp) vs. **dimensioneel affect-circumplex** (valentie × arousal, *V-vormig patroon*!) + **Damasio’s achtergrondemoties** (achtergrondmuziek!).',
      '**Inhoud** (*hedonic balance*) ≠ **stijl** (*affectintensiteit, AIM*). **Anglim et al. (2020):** demografie = **10–15%**, Big Five-domeinen = **45%**, facetten = **63%** van welzijn!',
      'Ken de **nuances voor het tentamen**: *gelukkige neurotici* (10% in top-25% geluk!), *gezond neuroticisme* (N+ & C+), de *duistere kant van geluk* (Mauss/Gruber), en *mood brightening* (hoge variabiliteit beschermt bij hoog negatief affect!).',
    ],
    visuals: [
      {
        id: 'perspsy-cognition-self',
        caption: 'Emotie, stemming & welzijn vormen samen met cognitie, IQ en het Zelf het hart van Domein IV.',
      },
    ],
    sections: [
      {
        heading: '13.1 Vier componenten, Nesse’s boom, categorisch vs. circumplex en Damasio',
        body:
          'Waar **affect** een voortdurende stroom van aangenaam/onaangenaam is, zijn **emotie-episodes** korte momentopnamen die signaleren dat iets voor ons welzijn telt. Elke emotie omvat **vier componenten**: *subjectieve gevoelens*, *lichamelijke veranderingen* (bloed naar de grote spieren bij angst), *cognities* (emoties sturen zelfs risicoschattingen!) en *actietendensen* (vechten, vluchten of **tend-and-befriend**: zorgen en steun zoeken onder dreiging). Evolutionair beeldde **Nesse (2004)** dit uit als een **boom**: vanuit basale opwinding splitsen kansen (*positief affect / promotie*) en dreiging (*negatief affect / preventie*) zich steeds verder uit. *Cruciale kanttekening:* er is geen simpele één-op-één-relatie tussen één emotie en één functie!\n\nOnderzoekers ordenen emoties op drie manieren. De **categorische benadering** (Darwin, Ekman, Izard, Panksepp) gelooft in een klein aantal discrete **basisemoties** (denk aan Panksepps zeven subcorticale circuits: *rage, care, fear, seeking, lust, panic/sadness, play*). De **dimensionele benadering** plaatst alle gevoelens in een **affect-circumplex** rond twee assen: **valentie** (*onaangenaam–aangenaam*) en **arousal/activatie** (*kalm–opgewonden*), vaak met een *V-vormig patroon* (sterkere valentie = hogere arousal!). (Fontaine et al. breidden dat zelfs uit met *kracht–controle* en *onvoorspelbaarheid*.) En **Antonio Damasio** voegde een derde, poëtische categorie toe: **achtergrondemoties** (*background emotions*), zoals kalmte of vermoeidheid. Ze werken als *filmmuziek* — je merkt ze nauwelijks op, maar verander de muziek en de hele scène voelt anders!',
      },
      {
        heading: '13.2 Geluk, subjectief welzijn (SWB), eudaimonie en de duistere kant van geluk',
        body:
          'In de psychologie praten we liever over **welzijn** dan over het vage woord "geluk". **Diener’s *tripartite model* van subjectief welzijn (SWB)** combineert **hedonisch welzijn** (veel positief affect, weinig negatief affect) met **levenstevredenheid** (een cognitief oordeel over je leven). Daartegenover staat **eudaimonisch / psychologisch welzijn** (Ryff, Frankl): zelfrealisatie, groei en **zingeving**. Die twee lopen vaak samen, maar niet altijd — een schrijver van een studieboek of een mantelzorger levert tijdelijk plezier in voor diepe betekenis!\n\nEen paar heerlijke wetenschappelijke feiten over geluk: zelfrapportages zijn wél valide (ze kloppen met dagboeken en vrienden!), en **positieve illusies** (een iets te rooskleurig zelfbeeld) zijn geen fout maar een beschermende buffer! Daarnaast werkt er een **inkomensdrempel**: onder die drempel geeft armoede echte ellende, maar zodra basisbehoeften gedekt zijn levert extra geld verrassend weinig extra geluk op (loterijwinnaars zijn na 6 maanden weer terug bij af!). Ook is **geluk cultuurafhankelijk**: het *World Happiness Report 2024* zet Finland op 1 en Nederland op 6 — maar in holistische Oosterse culturen worden negatieve emoties meer gezien als nuttige wegwijzers in plaats van vijanden!\n\nEn trap niet in de valkuil dat *meer geluk altijd beter* is: de **duistere kant van geluk** (Gruber; **Mauss et al., 2011/2012**) laat zien dat extreem geluk soms blind maakt voor risico’s en dat **krampachtig geluk najagen** mensen juist eenzamer en teleurgestelder maakt (*geluk is als een zeepbel!*).',
      },
      {
        heading: '13.3 Neuroticisme, woede, affectintensiteit (AIM) & dynamische modellen',
        body:
          'Hoog **Neuroticisme** is de sterkste psychologische kwetsbaarheid voor negatieve emoties en zorgkosten (in Nederland zijn de hoogste 25% goed voor ~20% van alle extra zorgkosten!). Maar vergeet twee schitterende **tegenvoorbeelden** niet: **gelukkige neurotici** (*HowNutsAreTheDutch*, Jeronimus 2020: **10%** van de hoogst-neurotische groep zit tóch in de top-25% van geluk!) en **gezond neuroticisme** (hoog N + hoog **Consciëntieusheid** leidt juist tot betere zelfzorg en een langer leven!). Bij **woede** toonde een recente meta-analyse (**Kjærvik & Bushman, 2024**) iets wat iedereen fout gokt: **afreageren (*venting*) en hardlopen helpen níét** tegen woede — *arousal-verlagende* dingen (ademhaling, meditatie, yoga) wél! Onderscheid ook **reactieve agressie** (*heet, impulsief, door frustratie*) van **proactieve agressie** (*koud, berekenend, psychopathie*).\n\nDaarnaast scheidt Hoofdstuk 13 **inhoud** (*hedonic balance*: wat je voelt) van **stijl** (*hoe intens en wisselvallig je het voelt!*). Mensen met hoge **affectintensiteit** (gemeten met de **AIM**, Larsen & Diener) beleven zowel hoge pieken als diepe dalen (net "neurotische extraverten"). Inhoud × intensiteit levert **vier emotionele levens** op: rustig positief (*tevredenheid*), intens positief (*uitbundigheid*), rustig negatief (*chronische melancholie*) en intens negatief (*heftige angst/depressie*). En in **dynamische modellen** (baseline, variabiliteit, *attractor strength* + *inertie*/*granulariteit*!) vonden **Maciejewski et al. (2022)** een fascinerende omkering (**mood brightening**): bij mensen met *veel* negatief affect voorspelt hoge variabiliteit juist *minder* depressieve klachten (oplevingen!), terwijl het bij mensen met weinig negatief affect op kwetsbaarheid wijst!',
      },
      {
        heading: '13.4 Persoonlijkheid en welzijn: Anglim (2020), direct/indirect & wederkerigheid',
        body:
          'Hoeveel invloed heeft persoonlijkheid nou echt op geluk? Demografische kenmerken (leeftijd, inkomen, opleiding, geslacht — geslacht <1%!) verklaren samen slechts **10% tot 15%**. De megameta-analyse van **Anglim et al. (2020; ~500 studies)** toont dat **Big Five-domeinen 45%** en **facetten zelfs 63%** van de variantie in welzijn verklaren!\n\nEn hoe werkt die oorzakelijke pijl? Er bestaan twee causale modellen. Het **directe model** zegt dat persoonlijkheid werkt als een **versterker (*amplifier*)**: in exact dezelfde situatie (experimenteel aangetoond met *stemmingsinductie*!) reageert een extravert sterker op blije prikkels en een neurotisch persoon sterker op nare prikkels. Het **indirecte model** zegt dat persoonlijkheid eerst een bepaalde *levensstijl* bouwt (wie steeds klaagt en piekert jaagt vrienden weg → eenzaamheid → ongeluk!). En vergeet ten slotte **wederkerige causaliteit** niet (**Lyubomirsky et al., 2005**): niet alleen leidt succes tot geluk, *geluk leidt aantoonbaar ook tot succes*, meer altruïsme, creatiever denken en een sterker immuunsysteem!',
      },
    ],
    formulas: [],
    lectureHighlights: [
      {
        lectureRef: 'Hoofdstuk 13 · Zelfstudie boek (+ korte brug in College 6)',
        title: 'Vier scherpe tentamenassen voor H13',
        intro: 'Hoofdstuk 13 is grotendeels zelfstudie; houd deze vier contrasten vlijmscherp voor elke casusvraag:',
        points: [
          '**State vs. Trait** (het weer vs. het klimaat — Jeronimus 2019).',
          '**Categorisch vs. Dimensioneel** (basisemoties vs. circumplex valentie × arousal).',
          '**Inhoud vs. Stijl** (hedonic balance vs. affectintensiteit / AIM).',
          '**Hedonisch vs. Eudaimonisch** (plezier & levenstevredenheid vs. zingeving & groei).',
        ],
        examTip: 'Onthoud naast de hoofdregel ("N = lager welzijn") ook de **nuances**: *gelukkige neurotici*, *gezond neuroticisme*, *de zeepbel van geluk* en *mood brightening*!',
      },
    ],
    psychologyExample: {
      title: 'Waarom "even lekker afreageren op een boksbal" je niet rustiger maakt',
      scenario:
        'Na een flinke ruzie op werk gaat Jeroen woedend op een boksbal slaan en schreeuwen om "zijn boosheid kwijt te raken".',
      interpretation:
        'Uit de meta-analyse van **Kjærvik & Bushman (2024)** blijkt dat **venting** en arousal-verhogende dingen (zoals hardlopen) woede *niet* duurzaam verminderen — ze houden de fysieke opwinding juist hoog! **Arousal-verlagende** technieken zoals rustige ademhaling, meditatie of yoga werken aantoonbaar beter om je autonome systeem weer omlaag te brengen.',
      spssOrOutputTip: 'Check bij *direct vs. indirect model*: werkt persoonlijkheid meteen als **versterker** van de situatie (*direct*) of via een **tussenstap in je levensstijl** zoals eenzaamheid (*indirect*)?',
    },
    commonPitfalls: [
      '**Afreageren (venting) zien als gezonde woederegulatie:** empirisch weerlegd; arousal verlagen werkt wél!',
      '**Hoge stemmingsvariabiliteit altijd slecht noemen:** bij mensen met veel negatief affect kan het via *mood brightening* juist beschermend werken.',
      '**Affectintensiteit (stijl) en hedonische balans (inhoud) door elkaar halen:** ze staan vrijwel los van elkaar!',
      '**Denken dat geld altijd gelukkiger maakt:** na het dekken van basisbehoeften (*inkomensdrempel*) vlakt het effect sterk af.',
    ],
    selfChecks: [
      {
        question: 'Wat is het verschil tussen het *directe* en *indirecte* model tussen persoonlijkheid en welzijn?',
        answer: '**Direct model**: persoonlijkheid werkt als *versterker* van reacties op gebeurtenissen (bewezen met stemmingsinductie). **Indirect model**: persoonlijkheid creëert een *levensstijl* (bijv. eenzaamheid) die vervolgens welzijn bepaalt.',
      },
      {
        question: 'Welke twee percentages vond Anglim et al. (2020) voor de verklaarde variantie in welzijn door Big Five-domeinen vs. facetten?',
        answer: 'Big Five-domeinen = **45%**, onderliggende facetten = **63%** (vergeleken met slechts **10–15%** door demografische kenmerken!).',
      },
    ],
  },

  // =========================================================================
  // HOOFDSTUK 14 — Larsen & Buss Chapter 14 + College 6 (Zelf & Identiteit)
  // =========================================================================
  {
    id: 'pers-14',
    number: 14,
    title: 'H14: Het Zelf, Zelfwaardering & Identiteit',
    subtitle: 'Domein IV · 3 pijlers, Higgins, Rubber Hand Illusion, 6 mythen Baumeister, Buss (1986) verlegenheid & Metzinger (C6)',
    estimatedMinutes: 75,
    sourceRefs: [
      'Larsen & Buss (2025) — Chapter 14: Approaches to the Self',
      'College 6 (Bertus Jeronimus — PSBE1-05 C8) — Zelf, Identiteit, Verlegenheid & Ego-tunnel (23 slides)',
    ],
    summary:
      'Wat een herkenbaar, rijk hoofdstuk is dit! We voegen **Hoofdstuk 14** volledig samen met **College 6** van Dr. Bertus Jeronimus (*PSBE1-05 College 08*, let op: hij gebruikt daar soms **`zelf-vertrouwen`** voor *self-esteem* en **`zou-moeten-zelf`** voor *ought self*!). Eerst zetten we de **drie pijlers van het Zelf** messcherp neer: **zelfconcept** (beschrijvend), **zelfwaardering** (evaluatief) en **sociale identiteit** (publiek). We volgen hoe het zelf vanaf babytijd opbloeit (via **Gallups spiegeltest**!), ontmoeten **Higgins’ zelfdiscrepantietheorie** en de **Rubber Hand Illusion**, prikken door alle **zes mythen over zelfwaardering van Baumeister (2003)** heen, en leren over **verlegenheid (Buss, 1986)**, **identity deficit vs. conflict** én **Thomas Metzinger’s Ego-tunnel**!',
    intuition:
      'Stel je een jongen voor die heel goed weet dat hij sociaal een beetje onhandig is (**zelfconcept**: *"zo ben ik"*), zichzelf daar diep voor veracht (**zelfwaardering**: *"dat vind ik waardeloos"*), maar op feestjes toch een extra stoer masker opzet om populair over te komen (**sociale identiteit**: *"zo wil ik gezien worden"*). Zodra je die drie lagen rustig uit elkaar haalt, klikt *elke* tentamencasus over het zelf meteen in elkaar!',
    keyTakeaways: [
      'De **3 pijlers**: *zelfconcept* (beschrijvend, **TST**, zelfschema’s, *possible selves*), *zelfwaardering* (evaluatief, **Rosenberg**, **Orth et al. 2018**: stijgt 4→30→60, daalt >70!) en *sociale identiteit* (publiek: continuïteit, contrast, coherentie).',
      '**Higgins’ zelfdiscrepantie:** *Actual ↔ Ideal* → **verdriet / teleurstelling / schuld** (depressief spoor). *Actual ↔ Ought* → **onrust / spanning / angst** (angstspoor).',
      '**Baumeisters 6 mythen (2003):** hoge zelfwaardering geeft *niet* automatisch hogere cijfers of populariteit — en **agressie komt door *bedreigd egotisme***, niet door lage zelfwaardering! (Plus *defensive high SE* ≠ *secure high SE*.)',
      '**College 6 toppers:** **Buss (1986)** verlegenheid (*fearful* = 1e jr, klassiek; *self-conscious* = vanaf 5 jr, operant; **zwakkere ToM = MÉÉR verlegenheid!**) en **Metzinger’s Ego-tunnel** (*PSM* = breinsimulatie, loslaten via mindfulness!).',
    ],
    visuals: [
      {
        id: 'perspsy-cognition-self',
        caption: 'Overzicht van Domein IV inclusief de 3 pijlers van het Zelf, Higgins’ zelfdiscrepantie en Buss (1986) verlegenheid.',
      },
    ],
    sections: [
      {
        heading: '14.1 Zelfconcept, spiegeltest, Higgins & de Rubber Hand Illusion',
        body:
          'Het **zelfconcept** (*self-concept*) is de cognitieve, beschrijvende kennisstructuur over *"wie ben ik?"* (vaak gemeten met de **Twintig Statement Test / TST**, 20× *"Ik ben…"* in 5–12 min). Het groeit stapsgewijs door de jeugd: eerst het ruwe onderscheid ik/niet-ik bij de baby, dan rond **15–18 maanden** **zelfherkenning in de spiegel** (**Gordon Gallup Jr., 1970** — mark test; lukt bij alle mensapen, olifanten, dolfijnen, orka’s en één ekstersoort, maar is niet universeel in alle niet-westerse culturen!). Daarna volgen fotoherkenning en eerste normen (rond 2 jaar), gender/leeftijd (2–3 jaar), concrete vaardigheden (3–12 jaar), **sociale vergelijking** (vanaf 5–6 jaar) plus een **privézelfconcept** (geheimen en liegen!), en in de adolescentie abstracte trekken en **objectief zelfbewustzijn** (jezelf bekijken door de ogen van een ander!).\n\nDie kennis ordenen we in **zelfschema’s** (*self-schemata*) en toekomstbeelden (**possible selves**). **Tory Higgins (1987)** koppelde daar zijn beroemde **zelfdiscrepantietheorie** aan met vier zelven: je **werkelijke zelf (*actual self*)**, je **ideale zelf (*ideal self* — wie je zelf wilt zijn)**, je **behorende zelf (*ought self* — wie anderen vinden dat je moet zijn)** en het **gevreesde zelf (*feared self*, Carver)**. Onthoud het exacte emotieverschil: een kloof tussen *actual* en **ideal self** geeft **teleurstelling, verdriet en schuld** (depressief spoor); een kloof met het **ought self** geeft **onrust, spanning en angst** (angstspoor)!\n\nDaarnaast kennen we ook een onbewust **lichamelijk zelf** (*bodily self*: eigendom, zelflocatie en perspectief). In de spectaculaire **Rubber Hand Illusion** wordt je verborgen echte hand tegelijk gestreeld met een zichtbare rubberhand, waardoor je brein beide koppelt en denkt dat de rubberhand van jou is — extra sterk bij mensen met een lage helderheid van het zelfconcept, borderline-symptomen of schizofrenie!',
      },
      {
        heading: '14.2 Zelfwaardering: falen, de 6 mythen van Baumeister & Kernis',
        body:
          '**Zelfwaardering** (*self-esteem*) is het emotionele, evaluatieve oordeel over je zelfconcept (globaal gemeten met **Rosenberg, 1965**). Over de levensloop laat de grote meta-analyse van **Orth, Erol & Luciano (2018; k=331, N=165k, 4–94 jr)** uit College 5/6 zien dat ze stijgt van **4 → 30 → 60 jaar**, en pas na **70** daalt! Bij faalfeedback kiezen mensen met een **lage** zelfwaardering vooral voor **zelfbescherming** (*fear of failure*, sneller opgeven; fMRI toont verhoogde vACC/mPFC-activiteit bij *positieve* feedback!). Mensen met een **hoge** zelfwaardering kiezen voor **zelfversterking** (*fear of not succeeding*, extra doorzetten). Twee slimme zelfbeschermingsstrategieën uit H14 zijn **defensief pessimisme** (bewust het ergste verwachten om je via zorg te motiveren extra hard te oefenen!) en **`self-handicapping`** (*zelfhandicapping*: opzettelijk een obstakel of excuus creëren vóór een belangrijke prestatie — zoals de avond voor een tentamen uitgebreid gaan stappen in plaats van leren — zodat je bij falen je zelfwaardering kunt beschermen met *"geen wonder dat ik zakte, ik was gewoon moe!"*, want falen *zonder* excuus doet veel harder pijn!).\n\nStamp de **zes mythen over zelfwaardering van Baumeister et al. (2003)** in je hoofd: (1) hoge SE hangt bij *objectieve* beoordelaars *niet* samen met knapper/slimmer/aardiger zijn; (2) hoge SE veroorzaakt *geen* betere schoolcijfers (de pijl loopt eerder andersom!); (3) *geen* beter werksucces; (4) *geen* hogere objectieve populariteit (alleen makkelijker sociaal initiatief!); (5) lage SE leidt *niet* aantoonbaar tot drank, drugs of vroege seks; en (6) **agressie komt niet door lage zelfwaardering**, maar juist door **bedreigd egotisme** (*threatened egotism*: een opgeblazen, kwetsbaar zelfbeeld/narcisme dat op kritiek botst!). Verder waarschuwen **Kernis** en **Lambird & Mann**: alleen **defensieve** hoge zelfwaardering (niet *veilige* hoge SE!) en hoge **variabiliteit** maken kwetsbaar voor depressie en egodreiging.',
      },
      {
        heading: '14.3 Sociale identiteit, Erikson & identity deficit vs. identity conflict',
        body:
          'De derde pijler is **sociale identiteit** (*social identity*): het publieke zelf dat anderen zien (naam, rol, reputatie). De drie kernkenmerken zijn **continuïteit** (voorspelbaarheid), **contrast** (wat jou onderscheidt) en **persoonlijkheidscoherentie** (samenhang over domeinen heen). **Erik Erikson (1968)** wees op twee routes naar identiteit: *experimenteren* ("verschillende hoeden passen") of *kant-en-klare rollen overnemen* (vroeg stabiel, maar risico op starheid!).\n\nAls een identiteit moet worden herdefinieerd ontstaat een **identiteitscrisis**. **Roy Baumeister (1997)** splitst die in twee kraakheldere types die je zeker op het tentamen terugziet: een **identiteitstekort (*identity deficit*)** is een gebrek aan stevig fundament (vaak na het loslaten van oude waarden → leegte, stemmingswisselingen en kwetsbaar voor sektes!). Een **identiteitsconflict (*identity conflict*)** is juist een botsing tussen *twee sterke, waardevolle ankers* (bijv. carrière vs. ouderschap → *approach–approach-conflict* met schuldgevoel!). De oplossing verloopt in twee stappen: eerst bepalen welke waarden het zwaarst wegen, en die daarna vertalen naar concrete doelen.',
      },
      {
        heading: '14.4 Verlegenheid (Buss, 1986), filosofie & Metzinger’s Ego-tunnel (College 6)',
        body:
          'Uit **College 6** (*Dr. Bertus Jeronimus*) komen prachtige unieke aanvullingen die puur **25% collegestof** zijn! Filosofisch begint hij bij **William James (1892)** (*"I"* reflecteert op *"Me"*), **Nietzsche’s Übermensch** en **Charles Taylor (1989)** (het zelf als *"reflexief project"*). Hij bespreekt **zelfbewuste emoties** (*schaamte, schuld, trots, hubris* — vragen om een 3e-persoonsperspectief!), de **Social Rank Theory** (*onderdanig* vs. *dominant*), en **drie self-biases** (*self-serving, self-enhancement, illusie van superioriteit*).\n\nDaarnaast is **verlegenheid (*shyness*)** een groot collegeblok! Onthoud eerst het vlijmscherpe verschil met *introversie*: een introvert kiest *graag* voor rust, terwijl een verlegen persoon **wél contact wil**, maar geremd wordt door evaluatievrees (~40% noemt zichzelf verlegen, 7–13% extreem, met hogere amygdala- en cortisolreactiviteit; Jerome Kagan: *tough love* helpt!). **Buss (1986)** onderscheidt twee volledig verschillende types:\n- **Vrees-verlegenheid (*fearful shyness*):** ontstaat al in het **1e levensjaar**, biologisch/genetisch, via **klassieke conditionering**.\n- **Zelfbewuste verlegenheid (*self-conscious shyness*):** ontstaat **vanaf 5 jaar**, piekt in de adolescentie, via **operante conditionering**. *Enorme tentamenvalkuil:* kinderen met een **zwakkere Theory of Mind (ToM)** tonen **MÉÉR** zelfbewuste verlegenheid — **ToM werkt dus beschermend!**\n\nTot slot introduceert Jeronimus filosoof **Thomas Metzinger’s Ego-tunnel**: jouw "zelf" is geen vast, tastbaar dingetje in je schedel, maar een handige **breinsimulatie** (*Fenomenaal Zelfmodel, PSM* — zie de Rubber Hand Illusion!). Boeddhistische mindfulness helpt om dat starre beeld van een vast "ik" met wat meer lucht en compassie los te laten.',
      },
    ],
    formulas: [],
    lectureHighlights: [
      {
        lectureRef: 'College 6 · Bertus Jeronimus (PSBE1-05 C08, 23 slides)',
        title: 'Let op terminologie + Buss (1986) + Metzinger!',
        intro: 'College 6 overlapt deels met H14 en de eerste 9 slides van College 5, maar brengt unieke begrippen en één handige naamshift:',
        points: [
          '**Terminologie-verschil:** College 6 zegt **`zelf-vertrouwen`** voor *self-esteem* (College 5 zegt *zelfwaardering*) en **`zou-moeten-zelf`** voor *ought self* (College 5 zegt *voorgeschreven zelf*).',
          '**Buss (1986) verlegenheid:** *fearful* (1e jaar, klassiek) vs. *self-conscious* (vanaf 5 jaar, operant, **zwakkere ToM = méér verlegenheid!**).',
          '**Kühnen et al. (2024):** ook **sociale klasse** vormt zelfcultuur (*working class* meer *interdependent*!).',
          '**Metzinger’s Ego-tunnel / PSM:** het zelf als breinsimulatie (verbonden met mindfulness en de rubberhandillusie).',
        ],
        examTip: 'Stamp de twee emotiesporen van **Higgins** erin: **Ideal** → *verdriet/teleurstelling*; **Ought** → *angst/spanning*!',
      },
    ],
    psychologyExample: {
      title: 'Drie labels op één casus: de zuinige student op een feestje',
      scenario:
        'Bram weet dondersgoed dat hij erg op zijn geld let en sociaal wat onzeker is. Hij walgt stiekem van zijn "gierige" karakter, maar geeft in de kroeg voor iedereen een rondje zodat niemand hem skeer vindt.',
      interpretation:
        'Kijk hoe mooi de **drie pijlers** hier werken: zijn besef *"ik let erg op geld / ik ben onzeker"* is het **zelfconcept** (beschrijvend). Zijn zelfafkeer (*"ik walg daarvan"*) is zijn **zelfwaardering** (evaluatief). En het rondje geven in de kroeg om een stoere reputatie te bewaren is zijn **sociale identiteit** (publiek)!',
      spssOrOutputTip: 'Check bij **identity deficit vs. conflict**: *leegte door te weinig ankers* = **deficit**; *schuldgevoel door twee sterke botsende ankers* = **conflict**!',
    },
    commonPitfalls: [
      '**Denken dat lage zelfwaardering agressie veroorzaakt:** Baumeister (2003) bewees het omgekeerde — **bedreigd egotisme** en narcisme lokken agressie uit!',
      '**Verlegenheid en introversie gelijkstellen:** verlegen mensen *willen* wél contact, maar vrezen afwijzing.',
      '**Denken dat betere Theory of Mind méér verlegenheid geeft:** volgens College 6 beschermt ToM juist (*zwakkere ToM = méér verlegenheid*!).',
      '**Higgins’ twee sporen omdraaien:** *ideal* = depressief spoor (teleurstelling/verdriet), *ought* = angstspoor (onrust/spanning).',
    ],
    selfChecks: [
      {
        question: 'Wat is het verschil tussen *defensive high self-esteem* en *secure high self-esteem*?',
        answer: 'Alleen **defensieve** (fragiele/opgeblazen) hoge zelfwaardering faalt in zelfregulatie bij egodreiging en lokt agressie uit — **veilige** hoge zelfwaardering doet dat niet!',
      },
      {
        question: 'Noem het verschil tussen Baumeisters *identity deficit* en *identity conflict*, inclusief één voorbeeld van elk.',
        answer: '**Deficit** = te weinig fundament (leegte, kwetsbaar voor sektes na het verliezen van oude waarden). **Conflict** = twee sterke botsende waarden (*approach–approach*, bijv. carrière vs. ouderschap → schuldgevoel).',
      },
    ],
  },

  // =========================================================================
  // HOOFDSTUK 15 — Larsen & Buss Chapter 15 + College 4 (Dr. Pieternel Dijkstra)
  // =========================================================================
  {
    id: 'pers-15',
    number: 15,
    title: 'H15: Persoonlijkheid en Sociale Interactie',
    subtitle: 'Domein V · Selectie/Evocatie/Manipulatie, Buss 11 tactieken + Gastcollege Relaties (Dr. Pieternel Dijkstra, C4)',
    estimatedMinutes: 80,
    sourceRefs: [
      'Larsen & Buss (2025) — Chapter 15: Personality and Social Interaction',
      'College 4 (Dr. Pieternel Dijkstra) — Persoonlijkheid & Individuele Verschillen in Relaties (82 slides)',
    ],
    summary:
      'Welkom in **Domein V** (*het Sociale en Culturele Domein*)! Persoonlijkheid zit niet opgesloten tussen je oren — ze leeft in de wisselwerking met andere mensen. In **Hoofdstuk 15** leer je de **drie neutrale interactiekanalen**: **selectie** (wie zoek je op?), **evocatie** (wat roep je onbedoeld op bij anderen?) en **manipulatie** (hoe beïnvloed je anderen doelbewust? — met alle **11 tactieken van Buss** én een paar verrassende uitkomsten!). We sluiten dat direct naadloos aan op het prachtige gastcollege van **Dr. Pieternel Dijkstra (College 4)**: waarom **86%** zegt iemand te willen die *aanvult*, maar stiekem toch kiest voor *gelijksoortig*, wat **Barelds & Dijkstra (2006, 2007)** bij Nederlandse koppels vonden, hoe het **VSA-model** en het **PEEP-model** werken, en waarom **Bowen’s Zelfdifferentiatie** (met de valkuilen *fusie* en *emotional cut-off*) plus **IBCT** zo ontzettend verhelderend zijn!',
    intuition:
      'Let even op het woord **manipulatie** in dit hoofdstuk: het klinkt misschien gemeen, maar Larsen & Buss gebruiken het puur *beschrijvend en neutraal* — een liefdevol compliment geven om iemand mee te krijgen naar een etentje hoort er net zo goed bij als doodzwijgen (*silent treatment*). Wij vormen allemaal actief onze sociale wereld, én die wereld vormt ons op haar beurt weer terug!',
    keyTakeaways: [
      'Drie kanalen: **selectie** (*attraction similarity* verslaat *complementary needs*; *assortative & aspirational mating*), **evocatie** (*hostile attributional bias*, *Pygmalion-effect*) en **manipulatie** (11 tactieken van Buss — let op de contraintuïtieve resultaten!).',
      '**Opvallende Buss-tactieken (H15!):** *lage* Dominantie → *self-abasement* én **hardball**! *hoge* Dominantie → *coercion* & *responsibility invocation*; *lage* Openheid → **social comparison** (*let op boek-erratum p. 436!*).',
      '**Dijkstra & Barelds (2008, College 4):** **86%** zegt een *complementaire* partner te willen, maar kiest impliciet/op apps **gelijksoortig**! (**Bohns & Higgins 2011:** gelijksoortig in *doelen*, complementair in *strategie!*).',
      '**Relatiekwaliteit & therapie (College 4):** **VSA-model** (*N−* & *introversie* drukken kwaliteit!), **PEEP-model** (problemen na 1–2 jaar onder stress!), **Bowen’s ZD** (*fusie*: 20%/5% PIV-pijn! vs. *emotional cut-off*), en **IBCT** (*3e generatie CGT*: *"Agree to disagree"*!).',
    ],
    visuals: [
      {
        id: 'perspsy-social-adjustment',
        caption: 'Sociaal-cultureel overzicht inclusief selectie/evocatie/manipulatie, VSA, PEEP en Bowen’s Zelfdifferentiatie.',
      },
    ],
    sections: [
      {
        heading: '15.1 Selectie: partnerkeuze, gelijkenis vs. complementariteit & Dijkstra’s datingstudies',
        body:
          'We beginnen bij **selectie**: welke mensen en situaties kiezen we op basis van onze trekken? Wereldwijd (33 landen; BBC-studie 53 landen) staan *wederzijdse liefde, betrouwbaarheid, emotionele stabiliteit en vriendelijkheid* bovenaan. Twee beroemde theorieën streden decennia lang: **opposites attract** (*complementary needs*) versus **birds of a feather** (*attraction similarity*). Een grote meta-analyse van **313 studies** (Montoya et al., 2008) gaf het overtuigende vonnis: **gelijkenis wint** — en we doen ook aan *assortatieve partnerkeuze* en *aspirationale* voorkeuren (een partner die op ons lijkt, maar nét iets leuker en stabieler is!). Maar onthoud een gouden les voor je tentamen: **niet de kloof met je wensenlijstje** bepaalt je relatiegeluk, maar de *absolute persoonlijkheid* van je partner (vooral hoge **Vriendelijkheid**, **Emotionele Stabiliteit** en **Consciëntieusheid** — al treedt na het eerste jaar vaak een *honeymoon-effect* op!).\n\nIn **College 4** vulde **Dr. Pieternel Dijkstra** dit aan met fantastische Groningse studies! In **Dijkstra & Barelds (2008; >600 singles)** koos **86%** bij een directe vraag voor een *complementaire* partner — maar op indirecte/impliciete metingen (en in dating-app onderzoek van **De La Mare & Lee, 2023**) won juist **gelijksoortigheid**! Conclusie: mensen hebben verrassend *weinig inzicht* in hun eigen voorkeuren! **Bohns & Higgins (2011)** verfijnden dat prachtig: we zoeken *gelijksoortigheid in doelen/uitkomsten*, maar *complementariteit in strategie/aanpak*! Bij **echte koppels** (**Visser & Bedard, 2025**) zijn persoonlijkheidscorrelaties overigens *heel laag positief*. En in **Barelds & Dijkstra (2007)** bleek dat stellen die **eerst vrienden waren** (N=62) sterker op elkaar leken in **Emotionele Stabiliteit (ES)** en **Extraversie (E)** dan stellen met **liefde op het eerste gezicht** (N=118)! (Buiten de liefde stuurt selectie ook *verlegenheid* via het sociale surrogaat, *need for closure* en **affectieve voorspelling / impactbias**.)',
      },
      {
        heading: '15.2 Evocatie en Manipulatie: Pygmalion, 11 tactieken & de Duistere Triade',
        body:
          'Bij **evocatie** lokt jouw persoonlijkheid *onbedoeld* reacties uit bij anderen. Een agressief persoon met een **vijandige attributiebias** ziet een per ongeluk botsinkje als opzet, reageert zelf agressief en creëert zo zijn eigen vijandige wereld! In huwelijken (Buss, 1991) zijn *lage Vriendelijkheid* (sterkste voorspeller!) en *Emotionele Instabiliteit* de grootste conflicttriggers. Ook **verwachtingsbevestiging (*Pygmalion-effect*)** hoort hier: verwachtingen van docenten of gesprekspartners roepen precies dat gedrag bij de ander op (ook online op Facebook: profielfoto’s, selfie-narcisme en *Facebook-jaloezie*!).\n\nBij **manipulatie** (opzettelijke beïnvloeding, neutraal bedoeld!) vond Buss elf tactieken: *charm, coercion, silent treatment, reason, regression, self-abasement, responsibility invocation, hardball, pleasure induction, social comparison* en *monetary reward*. Stamp nu **de verrassingen** erin, want daar zitten de echte tentamenvragen:\n- **Hoge Dominantie (Extraversie):** *coercion* en *responsibility invocation*.\n- **Lage Dominantie (onderdanigheid):** *self-abasement* én verrassend genoeg **hardball** (bedrog, liegen, geweld)!\n- **Hoge Vriendelijkheid:** *pleasure induction* en *reason*. **Hoge Consciëntieusheid:** *uitsluitend reason*.\n- **Hoog Neuroticisme:** breed palet, maar vooral strategische **regression** (pruilen, huilen, mokken — zoals Steve Jobs!).\n- **Lage Intellect-Openheid:** **social comparison**! *(Let op de fout in sommige samenvattingen op p. 436 die "hoog" zeggen — de hoofdtekst zegt nadrukkelijk **laag**!)*\n\nHoofdstuk 15 past alle drie de mechanismen toe op drie profielen: **Machiavellianisme** (*Dark Triad* — high Machs verdienen dubbel zoveel in losse organisaties, maar *half* zoveel in streng gereguleerde!), **zelfverberging (*self-concealment*)** (geheimhouding als *safety behaviour* die wantrouwen oproept) en **narcisme**. En zelfs in onze *fysieke* omgeving (Gosling’s kamers!) zijn selectie, evocatie en manipulatie zichtbaar.',
      },
      {
        heading: '15.3 Relatieproblemen, VSA, PEEP, Bowen’s ZD & IBCT (College 4 Dijkstra)',
        body:
          'Het sluitstuk van **College 4** is voor elke psychologiestudent (én voor je eigen liefdesleven!) goud waard. In **Barelds & Dijkstra (2006)** onderscheidden drie trekken koppels in relatietherapie scherp van gelukkige controlegroepen: **Inadequatie (Neuroticisme)**, **Sociale inadequatie (sociale angst/introversie)** en **Zelfwaardering**. Dat werkt via het **VSA-model** (*Vulnerability–Stress–Adaptation*, **Karney & Bradbury, 1997**): duurzame kwetsbaarheden (hoog N, introversie) beïnvloeden coping, ruziemaken en communicatie. (*Wist je dat* door **emotional contagion** bijna **de helft** van alle depressieve mensen een partner heeft die ook depressief is?)\n\nVolgens het **PEEP-model** (Christensen et al. — *let op citaatjaar: slide noemt zowel 2020 als 2023!*) worden verschillen tussen partners pas echt een probleem **onder stress én/of bij gebrekkige communicatie** — vaak **na 1 à 2 jaar**, zodra de verliefdheid is weggezakt! **Murray Bowen’s Zelfdifferentiatietheorie (ZD)** geeft ons het mooiste kompas: *jezelf blijven én verbonden blijven met je partner*. Ongemak over verschillen leidt vaak tot twee vermijdingsvalkuilen (*experiential avoidance*): (1) **Fusie** — jezelf wegcijferen, over-aanpassen en sussen (met het indringende collegevoorbeeld: **20% van de vrouwen** heeft soms pijn bij PIV-seks, **5% vaak**, en durft niet te weigeren!); en (2) **Emotional cut-off** — aanvallen, verdedigen of je koud terugtrekken. De moderne behandeling die ZD stimuleert is **IBCT (*Integrative Behavioral Couple Therapy*)**, een **derde-generatie CGT** die partners leert verschillen te verdragen (**"Agree to disagree"**) én beter te communiceren!',
        calloutTitle: 'Belangrijke transparante noot over College 4 (hechting & jaloezie)',
        calloutBody:
          'Veel studenten denken dat het gastcollege van **Dr. Pieternel Dijkstra** vol staat met hechtingsstijlen, jaloezie of Sternbergs liefdesdriehoek. In werkelijkheid noemt College 4 *hechting* slechts **één keer** (kort bij gelijkenis) en bevat het **géén** jaloezie- of liefdesstijlstudies! Jaloezie zit dus vooral in **Hoofdstuk 16** (boekstof).',
      },
    ],
    formulas: [],
    lectureHighlights: [
      {
        lectureRef: 'College 4 · Dr. Pieternel Dijkstra (82 slides)',
        title: 'Alle Groningse relatiestudies & modellen op een rij',
        intro: 'Deze hele lijn is pure **25% collegestof** naast H15:',
        points: [
          '**Dijkstra & Barelds (2008):** **86%** kiest direct voor *complementair*, maar impliciet wint **gelijksoortigheid**! (**Zhu et al. 2025:** voorkeur voor *zelf-lijkende* gezichten.)',
          '**Barelds & Dijkstra (2007):** *eerst vrienden* (N=62) lijken sterker op elkaar in **ES en E** dan *liefde op het eerste gezicht* (N=118).',
          '**Kelly & Conley** + **Barelds & Dijkstra (2006):** vooral **Neuroticisme (N)** en **Introversie (laag E)** schaden relatiekwaliteit; **emotional contagion** (~50% bij depressie!).',
          '**Bowen ZD:** **fusie** (20%/5% PIV-pijnvoorbeeld!) vs. **emotional cut-off**; therapie = **IBCT** (**3e generatie CGT**).',
        ],
        examTip: 'Onthoud **Bohns & Higgins (2011)**: *gelijksoortigheid* in **doelen/uitkomsten**, *complementariteit* in **strategie/aanpak**!',
      },
    ],
    psychologyExample: {
      title: 'Waarom een "rustige, toegeeflijke" relatie soms toch onder druk knapt',
      scenario:
        'Na anderhalf jaar samenwonen krijgt een stel hun eerste drukke baan en hypotheek. Een van beiden durft nooit nee te zeggen om de lieve vrede te bewaren, totdat de ander merkt dat de intimiteit helemaal verdwenen is.',
      interpretation:
        'Hier zie je drie concepten uit **College 4** live in actie: na **1–2 jaar** verdwijnt de verliefdheidsmasker en triggert stress via het **PEEP-model** de echte verschillen; **fusie** (jezelf wegcijferen tegen psychologisch ongemak) lost niets op; en **IBCT** (3e generatie CGT) helpt partners om dat kortdurende ongemak *samen* te verdragen in plaats van te vluchten.',
      spssOrOutputTip: 'Check bij Buss’ manipulatietactieken altijd de **contraintuïtieve**: *lage* D → **hardball**! *hoge* D → *responsibility invocation*! *lage* O → **social comparison**!',
    },
    commonPitfalls: [
      '**86% complementair verwarren met echt gedrag:** mensen *zeggen* dat ze tegenpolen willen, maar kiezen impliciet/op apps **gelijksoortigheid**!',
      '**PIV-pijnstatistiek (20%/5%) bij *emotional cut-off* zetten:** die illustreert juist **fusie** (jezelf wegcijferen)!',
      '**IBCT 1e of 2e generatie CGT noemen:** het is **derde generatie CGT**!',
      '**Social comparison koppelen aan *hoge* Openheid:** in de hoofdtekst van H15 hoort het bij **lage** Intellect-Openheid (corrigeer het erratum op p. 436!).',
    ],
    selfChecks: [
      {
        question: 'Wat bepaalt volgens Botwin et al. (1997) je relatiegeluk sterker: of je partner lijkt op jouw ideaalplaatje, of de *absolute* trekken van je partner?',
        answer: 'De **absolute persoonlijkheid van je partner**! Vooral hoge **Vriendelijkheid** (sterkste voorspeller), gevolgd door Emotionele Stabiliteit, Consciëntieusheid en Openheid.',
      },
      {
        question: 'Onderscheid *selection*, *evocation* en *manipulation* bij Machiavellianisme.',
        answer: '**Selection**: losse, ongereguleerde omgevingen kiezen. **Evocation**: woede en wraak oproepen bij uitgebuiten. **Manipulation**: vleierij, liegen en opportunisme.',
      },
    ],
  },
];
