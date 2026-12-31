// Personality Psychology (PSBA1-12) — Oefenvragen Deel 1 (Hoofdstukken 1 t/m 5)
// EXACT 20 vragen per hoofdstuk = 100 vragen totaal, met 3 antwoordopties en rijke optionExplanations.
// Bevat alle 14 bestaande vragen uit practiceData.mjs (ppq-1 t/m ppq-14), aangevuld met 86 nieuwe vragen.
// ~75% Larsen & Buss (2025, 4th ed.) / ~25% Colleges 1, 2 & 3 (Dick Barelds).

export const persPsyQuizPart1 = [
  // =========================================================================
  // HOOFDSTUK 1 — pers-1 (20 vragen: 0=7, 1=7, 2=6)
  // =========================================================================
  {
    id: 'ppq-1',
    chapterId: 'pers-1',
    question: 'Welke drie stappen vormen samen een *psychologisch mechanisme* volgens Larsen & Buss?',
    options: [
      'Traits, states en environments',
      'Inputs, decision rules en outputs',
      'Perceptie, aanleg en opvoeding',
    ],
    correctIndex: 1,
    optionExplanations: [
      'Traits, states en environments zijn algemene bouwstenen of niveaus in de persoonlijkheidspsychologie, maar vormen samen niet de driestaps-procesketen van een mechanisme.',
      'Precies! Een psychologisch mechanisme werkt als een actief mentaal algoritme: je pikt een signaal op (**input**), weegt een *als… dan…*-regel af (**decision rule**) en vertoont concreet gedrag (**output**).',
      'Perceptie is wel een van de vier interactiekanalen, en aanleg/opvoeding beschrijven het nature–nurture-debat, maar dit zijn niet de drie stappen van een mechanisme.',
    ],
    explanation:
      'Een **mechanisme** is een actief proces in drie stappen: iets opmerken (**input**), een *als… dan…*-regel (**decision rule**) en zichtbaar gedrag (**output**). Niet elk mechanisme staat continu aan!',
  },
  {
    id: 'ppq-2',
    chapterId: 'pers-1',
    question: 'Wat is volgens College 1 (Dick Barelds) de minimale voldoende score op het tentamen PSBA1-12 (40 3-optie MC + 10 SA)?',
    options: [
      '30 / 50 (gokkans = 10)',
      '34 / 50 (gokkans = 13,3)',
      '38 / 50 (gokkans = 20)',
    ],
    correctIndex: 1,
    optionExplanations: [
      'Een gokkans van 10 geldt bij 40 vierkeuzevragen ($40/4 = 10$), niet bij driekeuzevragen. Daardoor valt de cesuur in deze optie veel te laag uit.',
      'Helemaal goed! Bij 40 driekeuzevragen is de gokkans $40/3 \\approx 13{,}3$. Met de formule $13{,}3 + (50 - 13{,}3) \\times 0{,}56 = 33{,}8$ ligt de cesuur op **34/50**.',
      'Een gokkans van 20 zou horen bij tweekeuzevragen ($40/2 = 20$), zoals waar/niet-waar. Het tentamen PSBA1-12 gebruikt echter driekeuzevragen.',
    ],
    explanation:
      'Bij **3-optie MC** deel je altijd door 3: gokkans $= 40/3 = 13{,}3$ (niet 40/4!). Samen met 10 open vragen geeft dat een cesuur van **34/50**.',
  },
  {
    id: 'ppq-3',
    chapterId: 'pers-1',
    question: 'Welk temperament van Galenus hoort bij *gele gal* (vuur, warm/droog)?',
    options: [
      'Flegmatisch',
      'Cholerisch',
      'Melancholisch',
    ],
    correctIndex: 1,
    optionExplanations: [
      'Flegmatisch (kalm, onverstoorbaar) hoort volgens Galenus bij *slijm* en het element *water*, niet bij gele gal en vuur.',
      'Klopt! **Gele gal** (element *vuur*) hoort bij het **cholerische** temperament: driftig, opvliegend en impulsief — denk aan het Engelse woord *choleric*.',
      'Melancholisch (somber, zorgelijk) hoort bij *zwarte gal* en het element *aarde*. Het vierde type, sanguïnisch, hoort bij *bloed* en *lucht*.',
    ],
    explanation:
      '**Gele gal / vuur** hoort bij **cholerisch** (driftig, impulsief). Ezelsbruggetje: bloed = sanguïnisch, slijm = flegmatisch, zwarte gal = melancholisch.',
  },
  {
    id: 'ppq-4',
    chapterId: 'pers-1',
    question: 'Paul Meehls *broken-leg case* illustreert dat:',
    options: [
      'statistische persoonlijkheidsmodellen altijd fout zijn',
      'één unieke, tijdelijke omstandigheid een goede statistische voorspelling kan doorbreken',
      'fysiologisch onderzoek beter is dan vragenlijsten',
    ],
    correctIndex: 1,
    optionExplanations: [
      'Juist het tegenovergestelde: Meehl benadrukt dat statistische voorspelling in gewone omstandigheden het losse klinische oordeel consequent verslaat.',
      'Precies! Als een professor al tien jaar elke dinsdag naar de bioscoop gaat maar die ochtend zijn been breekt, ziet een menselijke beoordelaar de uitzondering die niet in het model zit.',
      'De *broken-leg case* gaat niet over de keuze tussen fysiologie en vragenlijsten, maar over de verhouding tussen statistische (actuariële) en klinische voorspelling.',
    ],
    explanation:
      'Statistische modellen zijn gemiddeld superieur, maar bij zeldzame, unieke uitzonderingen (zoals een gebroken been) blijft menselijk oordeel onmisbaar als aanvulling.',
  },
  {
    id: 'pp-ch1-05',
    chapterId: 'pers-1',
    question: 'In de formele definitie van persoonlijkheid staat het woord *georganiseerd* (*organized*). Wat drukt dat woord precies uit?',
    options: [
      'Trekken en mechanismen vormen een samenhangend systeem dat prioriteiten stelt',
      'Iemands persoonlijkheid is op iedere dag volledig star en onveranderlijk',
      'Alle mensen bezitten precies dezelfde verzameling voorkeuren en doelen',
    ],
    correctIndex: 0,
    optionExplanations: [
      'Juist! Persoonlijkheid is geen rommelige grabbelton: als je uitgehongerd thuiskomt, duwt je behoefte aan eten tijdelijk je behoefte aan een diep gesprek opzij totdat je gegeten hebt.',
      'Volledige starheid klopt niet; daarvoor staat er bovendien *relatief duurzaam* in de definitie, en mensen kunnen over de levensloop heen zeker groeien.',
      'Dat alle mensen precies dezelfde voorkeuren hebben druist in tegen individuele verschillen (niveau 2) en uniciteit (niveau 3) van Kluckhohn & Murray.',
    ],
    explanation:
      '*Georganiseerd* betekent dat trekken en mechanismen aan elkaar gekoppeld zijn in een geordend systeem met beslisregels en prioriteiten.',
  },
  {
    id: 'pp-ch1-06',
    chapterId: 'pers-1',
    question: 'Twee vriendinnen krijgen exact dezelfde korte e-mail in hoofdletters. De ene raakt in paniek ("ze is boos op mij!"), de andere lacht even ("ze heeft vast haast"). Welk interactiekanaal staat hier centraal?',
    options: [
      'Evocatie (*evocations*)',
      'Manipulatie (*manipulations*)',
      'Perceptie (*perceptions*)',
    ],
    correctIndex: 2,
    optionExplanations: [
      'Bij evocatie gaat het om reacties die jij (vaak onbedoeld) *bij anderen* oproept. Hier is de e-mail identiek en verschilt de interpretatie van de ontvanger.',
      'Manipulatie betreft doelgericht, bewust sturen van anderen (zoals charme of intimidatie). De vriendinnen proberen hier niemand te beïnvloeden.',
      'Helemaal raak! Bij **perceptie** kleurt iemands persoonlijkheid hoe een neutrale of ambigue gebeurtenis wordt gelezen en geïnterpreteerd.',
    ],
    explanation:
      'De vier interactiekanalen zijn *perceptie* (hoe je interpreteert), *selectie* (wat je kiest), *evocatie* (wat je oproept) en *manipulatie* (hoe je bewust stuurt).',
  },
  {
    id: 'pp-ch1-07',
    chapterId: 'pers-1',
    question: 'Welke denker uit de oudheid schreef in de lijn van College 1 *30 karakterschetsen*, zoals *De wantrouwige man*?',
    options: [
      'Theophrastus',
      'Empedocles',
      'Hippocrates',
    ],
    correctIndex: 0,
    optionExplanations: [
      'Correct! **Theophrastus** is in College 1 bekend als de schrijver van **30 karakterschetsen** van herkenbare mensentypes uit de oudheid.',
      'Empedocles introduceerde de **vier elementen** (aarde, vuur, water, lucht), die later de basis vormden voor de vier lichaamssappen — hij schreef niet de 30 karakterschetsen.',
      'Hippocrates koppelde de elementen aan de **vier lichaamssappen (*humores*)**: bloed, slijm, gele gal en zwarte gal.',
    ],
    explanation:
      'Historische lijn uit College 1: **Theophrastus** (30 karakterschetsen) en **Empedocles** (4 elementen) → **Hippocrates** (4 *humores*) → **Galenus** (4 temperamenten).',
  },
  {
    id: 'pp-ch1-08',
    chapterId: 'pers-1',
    question: 'Götz et al. (2018) vonden dat Duitstalige Zwitserse kantons gemiddeld hoger scoren op extraversie en neuroticisme dan Franstalige kantons. Op welk niveau van Kluckhohn & Murray past dit?',
    options: [
      'Menselijke natuur (*human nature*)',
      'Individuele uniciteit (*individual uniqueness*)',
      'Individuele en groepsverschillen (*individual and group differences*)',
    ],
    correctIndex: 2,
    optionExplanations: [
      'Menselijke natuur gaat over kenmerken die *alle* mensen gemeen hebben (zoals taal of *need to belong*), niet over regionale verschillen tussen groepen.',
      'Individuele uniciteit beschrijft waarin iemand is zoals *geen enkele* andere mens (idiografisch niveau), niet gemiddelde verschillen tussen twee taalregio’s.',
      'Precies! Dit gaat over waarin sommige mensen/groepen op elkaar lijken en van andere groepen verschillen (*zoals sommige anderen*).',
    ],
    explanation:
      'Kluckhohn & Murray (1948): *alle* anderen = menselijke natuur, *sommige* anderen = individuele/groepsverschillen, *geen enkele* ander = individuele uniciteit.',
  },
  {
    id: 'pp-ch1-09',
    chapterId: 'pers-1',
    question: 'Een onderzoeker schrijft een diepgaande psychobiografie over één unieke kunstenaar om diens levensloop te doorgronden. Welk type onderzoek is dit?',
    options: [
      'Idiografisch onderzoek',
      'Nomothetisch onderzoek',
      'Experimenteel groepsonderzoek',
    ],
    correctIndex: 0,
    optionExplanations: [
      'Goed gezien! *Idiografisch* betekent letterlijk "beschrijving van één" en sluit aan bij het derde niveau (individuele uniciteit), zoals Freuds analyse van Leonardo da Vinci.',
      'Nomothetisch onderzoek gebruikt juist grote groepen en statistische gemiddelden om algemene wetmatigheden en groepsverschillen te vinden (niveaus 1 en 2).',
      'Een experimenteel groepsonderzoek manipuleert een variabele bij meerdere proefpersonen om causaliteit te testen; een psychobiografie doet dat niet.',
    ],
    explanation:
      '**Idiografisch** onderzoek duikt diep in één individu (casestudie/psychobiografie), terwijl **nomothetisch** onderzoek algemene regels over groepen zoekt.',
  },
  {
    id: 'pp-ch1-10',
    chapterId: 'pers-1',
    question: 'Een heel druk kind lokt in bijna elke klas automatisch strengere begrenzing uit bij leraren, terwijl het kind dat zelf niet bewust plant. Welk interactiekanaal is dit?',
    options: [
      'Selectie',
      'Evocatie',
      'Manipulatie',
    ],
    correctIndex: 1,
    optionExplanations: [
      'Bij selectie kiest iemand zelf welke omgevingen hij of zij opzoekt (zoals een studie of hobby). Het kind kiest hier niet bewust voor een strengere leraar.',
      'Helemaal juist! **Evocatie** (*evocations*) omvat de vaak onbedoelde reacties die jouw eigenschappen of gedrag bij anderen oproepen.',
      'Manipulatie is bewust en doelgericht sturen van anderen, terwijl het kind deze reactie hier juist *onbedoeld* oproept.',
    ],
    explanation:
      'Onthoud het sleutelwoord bij **evocatie**: *onbedoelde* reacties oproepen bij anderen (zoals een druk kind dat begrenzing uitlokt).',
  },
  {
    id: 'pp-ch1-11',
    chapterId: 'pers-1',
    question: 'Hoe is de tentamenstof van Personality Psychology (`PSBA1-12`) volgens College 1 opgebouwd?',
    options: [
      '50% boek / 50% college, met een verplicht deeltentamen halverwege',
      '90% boek / 10% college, met alleen open vragen',
      '75% boek / 25% college, zonder deeltentamen (~40 driekeuze MC + ~10 SA)',
    ],
    correctIndex: 2,
    optionExplanations: [
      'Het aandeel college is niet 50%, en er is uitdrukkelijk *geen* deeltentamen bij PSBA1-12.',
      'Zowel de verhouding (90/10) als het vraagformaat (alleen open vragen) klopt niet: colleges tellen stevig mee voor ongeveer een kwart van het tentamen.',
      'Exact! Ongeveer **75% boek / 25% college**, **geen deeltentamen**, rond de **40 driekeuzevragen + 10 open vragen** en een cesuur van **34/50**.',
    ],
    explanation:
      'Voor een stevige voorbereiding op `PSBA1-12` neem je zowel de **75% boekstof** (Larsen & Buss) als de **25% collegestof** (Barelds) mee!',
  },
  {
    id: 'pp-ch1-12',
    chapterId: 'pers-1',
    question: 'Welk begrip uit H1 verwijst naar jouw persoonlijke uitsnede van de buitenwereld waar je door je trekken vooral op let?',
    options: [
      'Effectieve omgeving (*effective environment*)',
      'Intrapsychische omgeving (*intrapsychic environment*)',
      'Sterke situatie (*strong situation*)',
    ],
    correctIndex: 0,
    optionExplanations: [
      'Klopt precies! Omdat we vooral op prikkels letten die bij onze trekken passen, leven we in een eigen **effectieve omgeving** — een selectie uit de bredere fysieke en sociale wereld.',
      'De intrapsychische omgeving is juist je innerlijke wereld van herinneringen, dromen, fantasieën en verlangens, niet jouw selectie uit de buitenwereld.',
      'Een sterke situatie (zoals een begrafenis of volle lift) drukt een duidelijke norm op waardoor bijna iedereen zich gelijk gedraagt en trekken minder zichtbaar worden.',
    ],
    explanation:
      'De **drie omgevingen** zijn fysiek, sociaal en intrapsychisch; binnen de wereld vormt jouw persoonlijke selectie van opgemerkte prikkels de **effectieve omgeving**.',
  },
  {
    id: 'pp-ch1-13',
    chapterId: 'pers-1',
    question: 'Een onderzoeker bestudeert hoe persoonlijkheidstrekken helpen — of juist belemmeren — bij het omgaan met chronische stress, gezondheid en persoonlijkheidsstoornissen. Welk domein is dit?',
    options: [
      'Het intrapsychische domein',
      'Het cognitief-experiëntiële domein',
      'Het aanpassingsdomein (*adjustment domain*)',
    ],
    correctIndex: 2,
    optionExplanations: [
      'Het intrapsychische domein kijkt vooral naar grotendeels onbewuste mentale krachten, conflicten, afweermechanismen en impliciete motieven.',
      'Het cognitief-experiëntiële domein draait om bewuste gedachten, het zelfconcept, zelfwaardering, doelen, intelligentie en emoties.',
      'Juist! Het **aanpassingsdomein** onderzoekt hoe persoonlijkheid samenhangt met coping, stress, fysieke gezondheid, levensduur en psychopathologie.',
    ],
    explanation:
      'De **zes domeinen** van Larsen & Buss zijn complementaire lenzen: dispositioneel, biologisch, intrapsychisch, cognitief-experiëntieel, sociaal-cultureel en **aanpassing**.',
  },
  {
    id: 'pp-ch1-14',
    chapterId: 'pers-1',
    question: 'De *pathogeenprevalentiehypothese* (Schaller & Duncan) stelt dat regio’s met historisch veel infectieziekten strengere normen en lagere openheid voor buitenstaanders ontwikkelden. Wat illustreert dit vooral?',
    options: [
      'Een theorie geeft richting naar nieuwe vragen en verbindt meerdere domeinen',
      'Alleen het sociaal-culturele domein kan groepsverschillen in openheid verklaren',
      'Een wetenschappelijke theorie mag nooit verwijzen naar biologische factoren',
    ],
    correctIndex: 0,
    optionExplanations: [
      'Helemaal waar! De hypothese fungeert als **richtingaanwijzer** voor verrassend onderzoek (zelfs naar heavy metal-bands!) en koppelt het biologische aan het sociaal-culturele domein.',
      'Juist het omgekeerde: een fysieke/biologische dreiging (ziekteverwekkers) roept hier een evolutionair mechanisme op dat culturele normen beïnvloedt.',
      'Compatibiliteit en integratie met biologie, genetica en evolutie is juist een van de vijf officiële evaluatiecriteria voor een goede theorie!',
    ],
    explanation:
      'Goede theorieën doen drie dingen: ze geven een **richtingaanwijzer**, **organiseren** losse feiten en leveren toetsbare **voorspellingen**.',
  },
  {
    id: 'pp-ch1-15',
    chapterId: 'pers-1',
    question: 'Welk van Meehls/Larsen & Buss’ vijf evaluatiecriteria voor een goede theorie raakt vooral in de problemen bij delen van Freuds psychoanalyse?',
    options: [
      'Volledigheid (*comprehensiveness*)',
      'Toetsbaarheid (*testability*)',
      'Heuristische waarde (*heuristic value*)',
    ],
    correctIndex: 1,
    optionExplanations: [
      'Freuds theorie was juist heel breed en probeerde ontzettend veel menselijk gedrag te verklaren, dus op volledigheid liep ze niet primair vast.',
      'Precies! Veel psychoanalytische claims (zoals verdrongen conflicten die je in tegengesteld gedrag kunt terugzien) zijn nauwelijks te **weerleggen** en scoren dus zwak op **toetsbaarheid**.',
      'Freud heeft enorm veel nieuw onderzoek, discussie en nieuwe theorieën opgewekt — zijn heuristische waarde was historisch juist bijzonder groot.',
    ],
    explanation:
      'De vijf evaluatiecriteria zijn **volledigheid, heuristische waarde, toetsbaarheid, spaarzaamheid** en **compatibiliteit & integratie** met andere wetenschappen.',
  },
  {
    id: 'pp-ch1-16',
    chapterId: 'pers-1',
    question: 'Waarom raden Larsen & Buss aan om het criterium *spaarzaamheid* (*parsimony*) bij persoonlijkheidstheorieën met mate toe te passen?',
    options: [
      'Omdat ingewikkelde theorieën automatisch beter toetsbaar zijn',
      'Omdat wetenschappers niet mogen kiezen tussen rivaliserende modellen',
      'Omdat een té simpele theorie essentiële complexiteit mist en inboet aan volledigheid',
    ],
    correctIndex: 2,
    optionExplanations: [
      'Ingewikkelder theorieën zijn niet automatisch beter toetsbaar; extra aannames maken een theorie soms juist lastiger scherp te testen.',
      'Evaluatiecriteria zijn precies bedoeld om rivaliserende theorieën eerlijk naast elkaar te leggen en met elkaar te vergelijken.',
      'Goed onthouden! *Spaarzaamheid* (niet onnodig complex) is fijn, maar omdat echte mensen complex zijn, verliest een al te simpel model aan **volledigheid**.',
    ],
    explanation:
      'Een goede persoonlijkheidstheorie zoekt de balans tussen **spaarzaamheid** (overzichtelijk) en **volledigheid** (recht doen aan echte menselijke complexiteit).',
  },
  {
    id: 'pp-ch1-17',
    chapterId: 'pers-1',
    question: 'Iemand denkt: "Als ik naar een andere stad verhuis, verdwijnen mijn onzekere patronen vast vanzelf." Welk kernwoord uit de definitie van persoonlijkheid nuanceert deze gedachte?',
    options: [
      '*Binnen het individu* (*within the individual*): je neemt jezelf overal mee naartoe',
      '*Intrapsychische omgeving*: de buitenwereld speelt nooit enige rol in gedrag',
      '*Selectie*: files en uitgevallen treinen bepalen altijd 100% van onze keuzes',
    ],
    correctIndex: 0,
    optionExplanations: [
      'Exact! Persoonlijkheid zit **binnen het individu** — dus zelfs als je verhuist, verhuis je je eigen neigingen en patronen gewoon mee in de verhuiswagen.',
      'De buitenwereld (fysieke en sociale omgeving) speelt natuurlijk wél een grote rol via interacties en aanpassing.',
      'Bij *selectie* kiezen we actief omgevingen, al nuanceert het boek terecht dat toeval (files, uitgevallen treinen) mede bepaalt waar we belanden — niet voor 100%.',
    ],
    explanation:
      'Het kenmerk *within the individual* herinnert ons eraan dat persoonlijkheid over situaties en plaatsen heen met ons meereist.',
  },
  {
    id: 'pp-ch1-18',
    chapterId: 'pers-1',
    question: 'Het woord persoonlijkheid stamt af van het Latijnse *per sonare* ("dóórklinken"). Welke combinatie van Galenus’ temperamenten en lichaamssappen is **volledig juist**?',
    options: [
      'Sanguïnisch = slijm · Flegmatisch = bloed',
      'Cholerisch = zwarte gal · Melancholisch = gele gal',
      'Sanguïnisch = bloed · Flegmatisch = slijm · Melancholisch = zwarte gal',
    ],
    correctIndex: 2,
    optionExplanations: [
      'Deze twee zijn precies omgedraaid: sanguïnisch (*sanguis* = bloed!) staat voor vrolijk/energiek, terwijl flegmatisch (*flegma* = slijm) staat voor kalm/onverstoorbaar.',
      'Ook hier zijn de twee omgewisseld: gele gal hoort bij cholerisch (driftig), en zwarte gal bij melancholisch (somber).',
      'Helemaal correct! Bloed/lucht → sanguïnisch, slijm/water → flegmatisch, zwarte gal/aarde → melancholisch (en gele gal/vuur → cholerisch).',
    ],
    explanation:
      'De sappenleer van Galenus is medisch achterhaald, maar de achterliggende gedachte — biologie als basis voor stabiel temperament — is nog springlevend!',
  },
  {
    id: 'pp-ch1-19',
    chapterId: 'pers-1',
    question: 'Een normaal gesproken rustige student wordt één keer boos nadat iemand haar fiets aanrijdt. Hoe beschrijf je die boosheid het best volgens H1?',
    options: [
      'Als een tijdelijke *state* (toestand), niet als een duurzame *trait*',
      'Als bewijs dat haar trekken helemaal niet georganiseerd zijn',
      'Als een voorbeeld van de menselijke natuur (*human nature*) dat alle anderen uniek maakt',
    ],
    correctIndex: 0,
    optionExplanations: [
      'Precies! Een **trait** vat *gemiddelde neigingen* samen en is relatief duurzaam; één heftige reactie na een aanrijding is een vluchtige **state**.',
      'Eén enkele boze reactie onderbreekt niet de organisatie van haar hele persoonlijkheidssysteem; het is gewoon een situationeel passende emotie.',
      'De formulering klopt ook niet logisch: *menselijke natuur* gaat over wat alle mensen *delen*, niet over wat één persoon uniek maakt.',
    ],
    explanation:
      'Trekken (*traits*) zijn gemiddelde, relatief duurzame neigingen; toestanden (*states*) zijn tijdelijke schommelingen door wat er nu gebeurt.',
  },
  {
    id: 'pp-ch1-20',
    chapterId: 'pers-1',
    question: 'Waarom wordt in H1 de parabel van de blinde mannen en de olifant verteld naast de historische kloof (*fissure*) in de psychologie?',
    options: [
      'Om te laten zien dat alleen het biologische domein de echte werkelijkheid meet',
      'Om te benadrukken dat elk domein één stukje van de mens ziet en we ze moeten integreren',
      'Om aan te tonen dat grote klassieke theorieën (zoals Freud) alle zes domeinen al verenigden',
    ],
    correctIndex: 1,
    optionExplanations: [
      'De parabel keurt juist het idee af dat één enkel perspectief het hele dier (de hele mens) in zijn eentje kan vangen.',
      'Exact! De zes domeinen zijn complementaire lenzen — geen rivalen. Zonder dat overkoepelend kader dreigt het vakgebied uiteen te vallen door de kloof tussen niveau 1 (grote theorieën) en niveau 2 (empirische trekstudies).',
      'Klassieke theorieën zoals die van Freud richtten zich vooral op niveau 1 (menselijke natuur) en het intrapsychische domein, niet op alle zes domeinen tegelijk.',
    ],
    explanation:
      'Een psychoanalytische kijk en een cognitieve kijk sluiten elkaar niet uit: ze tasten verschillende kanten van dezelfde menselijke "olifant" af.',
  },

  // =========================================================================
  // HOOFDSTUK 2 — pers-2 (20 vragen: 0=7, 1=6, 2=7)
  // =========================================================================
  {
    id: 'ppq-5',
    chapterId: 'pers-2',
    question: 'Welke databron is het meest geschikt om bij jonge kinderen, mensen met een verstandelijke beperking of dementie te meten (College 3)?',
    options: [
      'S-data',
      'O-data',
      'L-data',
    ],
    correctIndex: 1,
    optionExplanations: [
      'S-data (zelfrapportage) vereist goed zelfinzicht, taalbegrip en de bereidheid om eerlijk te rapporteren — precies dat lukt bij deze doelgroepen vaak niet goed.',
      'Precies! **O-data** (observatie door anderen, zoals de *Observation Scale for Aggressive Behavior* van Hornsveld et al., 2007) vereist geen zelfreflectie of taalvaardigheid.',
      'L-data bestaat uit verifieerbare levensuitkomsten zoals diploma’s, scheidingen of boetes. Die zijn bij jonge kinderen nog niet aanwezig en meten actueel gedrag niet direct.',
    ],
    explanation:
      'In College 3 wordt **O-data** specifiek aanbevolen voor jonge kinderen, mensen met een verstandelijke beperking en dementerenden (bijv. Hornsveld et al., 2007).',
  },
  {
    id: 'ppq-7',
    chapterId: 'pers-2',
    question: 'Welk van de 7 **COTAN-criteria** wordt volgens College 3 het vaakst als *onvoldoende* beoordeeld?',
    options: [
      'Kwaliteit testmateriaal',
      'Betrouwbaarheid',
      'Criteriumvaliditeit',
    ],
    correctIndex: 2,
    optionExplanations: [
      'De kwaliteit van het testmateriaal (lay-out, scoreformulieren, duidelijkheid) is meestal veel eenvoudiger op orde te krijgen dan extern voorspellingsbewijs.',
      'Betrouwbaarheid (zoals interne consistentie) is relatief makkelijk hoog te maken met genoeg goede items en wordt niet het vaakst als onvoldoende beoordeeld.',
      'Juist! **Criteriumvaliditeit** (voorspelt de test echte externe uitkomsten?) vergt duur en lastig empirisch vervolgonderzoek en krijgt daarom het vaakst een `o`.',
    ],
    explanation:
      'Onthoud deze College 3-klassieker: van de 7 **COTAN-criteria** scoort **criteriumvaliditeit** in de praktijk het vaakst onvoldoende (`o`).',
  },
  {
    id: 'ppq-8',
    chapterId: 'pers-2',
    question: 'Wat is het verschil tussen *self-enhancement* en *faking good*?',
    options: [
      'Self-enhancement is onbewust; faking good is bewust (bijv. bij sollicitaties)',
      'Self-enhancement komt alleen voor in klinische settings',
      'Faking good is hetzelfde als acquiescence',
    ],
    correctIndex: 0,
    optionExplanations: [
      'Helemaal raak! Bij **self-enhancement** zie je jezelf *onbewust* iets rooskleuriger, terwijl **faking good** een *bewuste* poging is om een mooier beeld neer te zetten (typisch bij selectie).',
      'Self-enhancement komt heel breed voor bij gezonde mensen in alledaagse situaties — niet alleen in klinische settings.',
      'Acquiescence (*yea-saying*) is automatisch overal "eens" op zeggen ongeacht de inhoud; faking good draait om bewust sociaal wenselijk antwoorden.',
    ],
    explanation:
      '**Self-enhancement** = onbewust rooskleuriger zelfbeeld. **Faking good** = bewust mooier voordoen (sollicitaties). (*Faking bad* = bewust slechter voordoen, bijv. klinisch.)',
  },
  {
    id: 'pp-ch2-04',
    chapterId: 'pers-2',
    question: 'In de *Twenty Statements Test (TST)* van Kuhn & McPartland (1954) noemden Keniaanse studenten in 17% van hun antwoorden sociale groepen, tegenover 80% bij de Masai en 84% bij de Samburu. Wat voor soort data is de TST?',
    options: [
      'Ongestructureerde zelfrapportagedata (S-data)',
      'Gestandaardiseerde testdata in het lab (T-data)',
      'Levensuitkomstdata (L-data)',
    ],
    correctIndex: 0,
    optionExplanations: [
      'Juist! Je vult twintig keer open de zin *"Ik ben…"* in — zonder voorgegeven antwoordopties is dat een klassiek voorbeeld van **ongestructureerde S-data**.',
      'Bij T-data wordt iedereen in dezelfde gestandaardiseerde taak of fysiologische meting geplaatst om verschillen in gedrag of reactie te meten, niet via open zelfbeschrijvingen.',
      'L-data kijkt naar objectief verifieerbare feiten uit iemands leven (zoals opleiding, inkomen of boetes), niet naar hoe iemand zichzelf verwoordt.',
    ],
    explanation:
      'S-data bestaat in twee smaken: **ongestructureerd** (zoals de open TST) en **gestructureerd** (Likert-vragenlijsten zoals de NEO-PI-R of experience sampling).',
  },
  {
    id: 'pp-ch2-05',
    chapterId: 'pers-2',
    question: 'In Megargee’s (1969) experiment namen hoog-dominante vrouwen tegenover laag-dominante mannen slechts in 20% van de gevallen *openlijk* de leidersrol, maar bepaalden ze in 91% de eindbeslissing. Welke databron is dit?',
    options: [
      'S-data',
      'L-data',
      'T-data',
    ],
    correctIndex: 2,
    optionExplanations: [
      'De onderzoekers vroegen hier niet in een vragenlijst of de deelnemers zich dominant vonden, maar observeerden/registreerden reacties in een gestandaardiseerde taak.',
      'L-data verwijst naar echte levensuitkomsten buiten het lab (zoals carrièresucces of scheidingen), niet naar een gecontroleerde labopdracht.',
      'Klopt! Een gestandaardiseerde opdracht waarbij iedereen dezelfde situatie krijgt en het gedrag wordt gemeten (inclusief audio-opnames) is klassieke **T-data**.',
    ],
    explanation:
      'Ook **actigrafen**, **fysiologische maten** (eyeblink startle reflex) en **fMRI** vallen onder **T-data** — net als (omstreden) projectieve tests zoals de Rorschach.',
  },
  {
    id: 'pp-ch2-06',
    chapterId: 'pers-2',
    question: 'Caspi et al. (1987) vonden dat driftbuien bij 8- tot 10-jarigen scheidingen en onstabielere carrières op hun 40e voorspelden. Wat is volgens H2 de belangrijkste beperking van die **L-data** op volwassen leeftijd?',
    options: [
      'L-data kan nooit over meerdere jaren heen verzameld worden',
      'Grote levensuitkomsten zijn *multidimensionaal* veroorzaakt (kansen, geld en toeval spelen ook mee)',
      'L-data heeft exact dezelfde *acquiescence*-bias als Likert-vragenlijsten',
    ],
    correctIndex: 1,
    optionExplanations: [
      'De studie van Caspi et al. duurde juist 30 jaar — longitudinale L-data is heel goed over lange tijd te volgen.',
      'Precies! Een diploma, scheiding of baanverlies wordt nooit *alleen* door persoonlijkheid bepaald; sociale kansen, inkomen, gezondheid en toeval wegen ook zwaar mee.',
      'Acquiescence (*yea-saying*) is een antwoordtendens bij zelfrapportagevragenlijsten (S-data), niet bij harde verifieerbare feiten zoals een huwelijksakte of strafblad.',
    ],
    explanation:
      'Caspi et al. (1987) verbindt **O-data** in de kindertijd met **L-data** 30 jaar later — krachtig bewijs, maar let altijd op **multideterminatie**!',
  },
  {
    id: 'pp-ch2-07',
    chapterId: 'pers-2',
    question: 'Een badkamerweegschaal geeft drie keer achter elkaar precies 62,3 kg aan, terwijl je in werkelijkheid 72 kg weegt. Wat zegt deze analogie over psychologische tests?',
    options: [
      'Betrouwbaarheid is een noodzakelijke voorwaarde voor validiteit, maar geen garantie',
      'Een zeer betrouwbare test is automatisch ook hoog valide',
      'Een onbetrouwbare test kan toch prima constructvalide zijn als de steekproef groot is',
    ],
    correctIndex: 0,
    optionExplanations: [
      'Gouden regel! De weegschaal is heel *betrouwbaar* (weinig willekeurige ruis), maar totaal *niet valide* (hij meet systematisch bijna 10 kilo te weinig).',
      'Dat is precies de denkfout die deze analogie weerlegt: constante resultaten kunnen constant *fout* zijn.',
      'Een instrument dat elke keer wild willekeurige getallen geeft (62, 81, 54 kg) kan nooit betrouwbaar meten wat het beweert te meten — dus geen validiteit zonder betrouwbaarheid.',
    ],
    explanation:
      'Onthoud altijd: **betrouwbaarheid** (weinig toevallige ruis) is *noodzakelijk* voor **validiteit** (echt meten wat je wilt meten), maar zeker niet *voldoende*.',
  },
  {
    id: 'pp-ch2-08',
    chapterId: 'pers-2',
    question: 'Een onderzoeker wil de ruis van één humeurige maandagochtend wegfilteren en verzamelt daarom tien dagen achter elkaar korte stemmingsmetingen per persoon om ze te middelen. Welk principe gebruikt zij?',
    options: [
      'Meta-analyse',
      'Triangulatie',
      'Aggregatie (*aggregation*)',
    ],
    correctIndex: 2,
    optionExplanations: [
      'Een meta-analyse bundelt statistisch de uitkomsten van *talloze aparte studies* uit de literatuur, niet tien metingen binnen één persoon.',
      'Bij triangulatie combineer je *verschillende databronnen* (bijv. S-data plus O-data plus T-data) om een completer beeld te krijgen.',
      'Helemaal juist! Bij **aggregatie** tel je meerdere metingen of items op (of middel je ze), zodat toevallige ruis wegvalt en de stabiele trek zich opstapelt.',
    ],
    explanation:
      '**Aggregatie** middelt ruis binnen één bron weg (let wel op vermoeidheid bij 500 items!); **triangulatie** combineert *verschillende* bronnen (S, O, T, L).',
  },
  {
    id: 'pp-ch2-09',
    chapterId: 'pers-2',
    question: 'Welke reeks bevat alle **vier basisprincipes** van de Nederlandse **NIP-beroepscode** (College 3)?',
    options: [
      'Betrouwbaarheid, Validiteit, Normering en Handleiding',
      'Verantwoordelijkheid, Integriteit, Respect en Deskundigheid',
      'Autonomie, Competentie, Verbondenheid en Eerlijkheid',
    ],
    correctIndex: 1,
    optionExplanations: [
      'Dit zijn technische testkwaliteitscriteria die horen bij de COTAN-beoordeling, niet de vier ethische basisprincipes van de NIP-beroepscode.',
      'Exact! De **vier NIP-basisprincipes** uit College 3 zijn **Verantwoordelijkheid, Integriteit, Respect en Deskundigheid** (alleen werken met methoden waarvoor je opgeleid bent).',
      'Autonomie, competentie en verbondenheid zijn de drie universele psychologische basisbehoeften uit de *Self-Determination Theory* (Deci & Ryan, H10).',
    ],
    explanation:
      'Onder de **NIP-beroepscode** (Verantwoordelijkheid, Integriteit, Respect, Deskundigheid) hangen de **AST** en de **COTAN-beoordelingen**.',
  },
  {
    id: 'pp-ch2-10',
    chapterId: 'pers-2',
    question: 'Een Nederlandse psycholoog wil voor een advies een test inzetten die op één van de zeven COTAN-criteria een `o` (*onvoldoende*) scoort. Wat zegt de **AST-regel** (College 3)?',
    options: [
      'De test mag gebruikt worden, mits de psycholoog *afdoende kan argumenteren* waarom',
      'De test is in alle omstandigheden strikt verboden bij wet',
      'Alleen als de cliënt er mondeling om vraagt vervalt de hele COTAN-toetsing',
    ],
    correctIndex: 0,
    optionExplanations: [
      'Juist! Een `o` (of nog niet beoordeeld) verbiedt gebruik niet automatisch, maar verplicht de psycholoog tot een **afdoende argumentatie** waarom de test in dit specifieke geval toch geschikt is.',
      'Dat is een klassieke tentamenvalkuil: de AST is geen absoluut verbod bij één `o`, maar een strenge verantwoordingsplicht.',
      'Een mondelinge wens van de cliënt ontslaat een psycholoog nooit van de professionele deskundigheids- en kwaliteitseisen uit de Beroepscode en AST.',
    ],
    explanation:
      'De **AST-regel** (College 3): alle 7 COTAN-criteria `v`/`g` → vrij inzetbaar; ≥1 `o` of niet beoordeeld → alleen met **afdoende argumentatie**!',
  },
  {
    id: 'pp-ch2-11',
    chapterId: 'pers-2',
    question: 'Een deelnemer vinkt uit gewoonte bijna overal "Eens" aan, ongeacht de inhoud van de stelling. Hoe heet deze responstendens en hoe voorkom je haar?',
    options: [
      'Extreme responding — oplossen door alleen 2-puntsschalen te gebruiken',
      'Sociale wenselijkheid — oplossen door geen anonimiteit te beloven',
      'Acquiescence (*yea-saying*) — tegengaan met omgekeerd geformuleerde items',
    ],
    correctIndex: 2,
    optionExplanations: [
      'Extreme responding is juist alleen de uitersten (1 of 7) aanklikken, niet overal mee instemmen; bovendien zijn 2-puntsschalen geen oplossing voor *yea-saying*.',
      'Sociale wenselijkheid betekent jezelf sympathiek voordoen; gebrek aan anonimiteit zou dat juist *versterken* in plaats van verminderen.',
      'Precies! **Acquiescence** (*instemtendens*) spoor je op en breek je door positief én **omgekeerd geformuleerde items** in de vragenlijst te mengen.',
    ],
    explanation:
      'De drie bekendste **non-content response sets** in H2 zijn *acquiescence* (yea-saying), *extreme responding* en *sociale wenselijkheid*.',
  },
  {
    id: 'pp-ch2-12',
    chapterId: 'pers-2',
    question: 'Over *sociale wenselijkheid* in persoonlijkheidsvragenlijsten bestaan twee wetenschappelijke scholen. Wat beweert de **tweede** school?',
    options: [
      'Het is altijd pure meetruis die je altijd streng met de Crowne-Marlowe-schaal moet verwijderen',
      'Het hangt samen met geluk, aanpassing en gezondheid en weerspiegelt deels een geldige trek',
      'Het treedt alleen op bij T-data en nooit bij zelfrapportages',
    ],
    correctIndex: 1,
    optionExplanations: [
      'Dat is juist de *eerste* school, die sociale wenselijkheid uitsluitend als vertekening ziet die je moet meten en wegfilteren.',
      'Helemaal goed! De *tweede* school waarschuwt dat je met te streng wegfilteren mogelijk het kind met het badwater weggooit, omdat een positieve zelfpresentatie ook een echte aanpassingstrek kan bevatten.',
      'Sociale wenselijkheid is juist een beroemd probleem bij **S-data** (zelfrapportage), niet specifiek bij fysiologische of gestandaardiseerde T-data.',
    ],
    explanation:
      'Onthoud beide scholen: (1) pure vertekening wegfilteren (*Crowne-Marlowe* / *Tilburg Secrecy Scale-25*) vs. (2) deels een **geldige persoonlijkheidstrek**.',
  },
  {
    id: 'pp-ch2-13',
    chapterId: 'pers-2',
    question: 'Een nieuwe test voor *verlegenheid* correleert $r = 0{,}68$ met een bestaande verlegenheidsschaal, en slechts $r = 0{,}05$ met rekenvaardigheid. Wat tonen deze twee correlaties respectievelijk aan?',
    options: [
      'Convergente validiteit ($0{,}68$) en discriminante validiteit ($0{,}05$)',
      'Face validity ($0{,}68$) en interne consistentie ($0{,}05$)',
      'Test-hertestbetrouwbaarheid ($0{,}68$) en predictive validity ($0{,}05$)',
    ],
    correctIndex: 0,
    optionExplanations: [
      'Top! Hoog correleren met wat er inhoudelijk bij hoort = **convergente validiteit**; laag correleren met iets onverwants = **discriminante validiteit**. Samen ondersteunen ze de constructvaliditeit.',
      'Face validity is slechts de eerste indruk van de vragen, en interne consistentie (bijv. Cronbach’s alfa) meet samenhang *binnen* één schaal, niet met rekenvaardigheid.',
      'Test-hertest vergelijkt dezelfde test op twee momenten in de tijd, en predictive validity toetst voorspelling van extern toekomstig gedrag (zoals parachutespringen).',
    ],
    explanation:
      'Boven *face*, *criterion/predictive*, *convergent* en *discriminant validity* staat het brede totaalbewijs: **constructvaliditeit**.',
  },
  {
    id: 'pp-ch2-14',
    chapterId: 'pers-2',
    question: 'In een *within-subjects* experiment doorlopen alle proefpersonen zowel conditie A als conditie B. Welke techniek voorkomt vertekening door volgorde-effecten (zoals oefenen of vermoeidheid)?',
    options: [
      'Alleen *random assignment* naar twee losse groepen',
      'Een kwalitatieve casestudie toevoegen',
      'Contrabalanceren (*counterbalancing*)',
    ],
    correctIndex: 2,
    optionExplanations: [
      '*Random assignment* verdeelt verschillende mensen willekeurig over groepen in een *between-subjects* design — hier doet iedereen echter beide condities.',
      'Een casestudie is een ander onderzoeksdesign dat diepte biedt bij één persoon, maar volgorde-effecten binnen een experiment niet oplost.',
      'Juist! Bij **contrabalanceren** krijgt de ene helft eerst A en dan B, en de andere helft eerst B en dan A, zodat oefen- of vermoeidheidseffecten eerlijk worden uitgemiddeld.',
    ],
    explanation:
      'Houd ze scherp apart: **random assignment** = *between-subjects*; **counterbalancing** = *within-subjects*. Beide steunen causale conclusies in experimenten!',
  },
  {
    id: 'pp-ch2-15',
    chapterId: 'pers-2',
    question: 'Onderzoek vindt een sterke correlatie ($r = 0{,}60$) tussen extraversie en geluk. Waarom mag je daaruit **niet** concluderen dat extraversie geluk *veroorzaakt*?',
    options: [
      'Omdat $r = 0{,}60$ volgens Cohens vuistregels een verwaarloosbaar klein effect is',
      'Vanwege het directionaliteitsprobleem en het derde-variabeleprobleem',
      'Omdat correlaties alleen werken bij categorische variabelen zoals geslacht',
    ],
    correctIndex: 1,
    optionExplanations: [
      'Volgens Cohens vuistregels ($0{,}10$ klein, $0{,}30$ middelgroot, $\\ge 0{,}50$ groot) is $r = 0{,}60$ juist een *grote* correlatie!',
      'Exact! Misschien maakt geluk mensen extraverter (**directionaliteit**), of stuurt een ongemeten factor C beide aan (**derde-variabeleprobleem**, zoals warm weer bij ijs en verdrinkingen).',
      'Correlaties zoals Pearson’s $r$ worden juist bij continue variabelen zoals extraversie en geluk gebruikt.',
    ],
    explanation:
      'Alleen een **experiment** bewijst causaliteit. Bij **correlaties** liggen *directionaliteit* en *derde variabelen* altijd op de loer.',
  },
  {
    id: 'pp-ch2-16',
    chapterId: 'pers-2',
    question: 'Welk vragenlijstitem voldoet het **slechtst** aan de negen itemregels uit College 3?',
    options: [
      '"Ik vind het niet onprettig om op feestjes nooit alleen te staan en nieuwe mensen te ontmoeten."',
      '"Ik ga graag naar feestjes."',
      '"Ik praat makkelijk met onbekenden."',
    ],
    correctIndex: 0,
    optionExplanations: [
      'Raak! Dit item schendt meerdere regels tegelijk: het bevat een **dubbele ontkenning** (*niet onprettig… nooit*), is lang en stelt **twee vragen in één** (alleen staan én nieuwe mensen ontmoeten).',
      'Dit is juist een schoolvoorbeeld van een kort, simpel, onvoorwaardelijk en eenduidig item zonder ontkenningen.',
      'Ook dit item voldoet keurig aan de regels: enkelvoudig, helder geformuleerd en maar op één manier te interpreteren.',
    ],
    explanation:
      'De **9 itemregels** (College 3): relevant, dekkend, kort, simpel, één interpretatie, *geen (dubbele) ontkenningen*, onvoorwaardelijk, één vraag tegelijk, niet racistisch/seksistisch.',
  },
  {
    id: 'pp-ch2-17',
    chapterId: 'pers-2',
    question: 'Wat is zowel de grootste kracht als de grootste beperking van een **casestudie** (zoals over Gandhi of Ted Bundy)?',
    options: [
      'Bewijst causaliteit heel scherp, maar kost te weinig tijd om patronen te zien',
      'Geeft alleen gemiddelde groepsnormen, maar mist concrete levensverhalen',
      'Levert rijke diepte voor nieuwe hypotheses, maar kan geen causaliteit bewijzen of breed generaliseren',
    ],
    correctIndex: 2,
    optionExplanations: [
      'Een casestudie kan juist *geen* causaliteit bewijzen omdat er geen manipulatie of controlegroep is, en duurt vaak heel lang.',
      'Dat is precies omgedraaid: groepsgemiddelden komen uit nomothetische studies, terwijl een casestudie juist uitblinkt in unieke levensverhalen.',
      'Helemaal juist! Casestudies zijn ideaal om nieuwe hypotheses te ontdekken bij zeldzame gevallen, maar mogen niet zonder meer naar de hele bevolking worden doorgetrokken.',
    ],
    explanation:
      'De drie onderzoeksdesigns van H2: **experiment** (causaliteit), **correlatie** (samenhang) en **casestudie** (diepte & hypothesevorming).',
  },
  {
    id: 'pp-ch2-18',
    chapterId: 'pers-2',
    question: 'Welke drie strenge eisen stellen McCrae & Terracciano voor **cross-culturele generaliseerbaarheid** van een persoonlijkheidsinstrument?',
    options: [
      'Het moet gratis zijn, online staan en door hoogleraren vertaald worden',
      'Het construct moet in elke cultuur bestaan, het instrument moet daar constructvaliditeit hebben en scores moeten dezelfde betekenis dragen',
      'De gemiddelde scores moeten in elk land exact gelijk zijn en dezelfde standaarddeviatie hebben',
    ],
    correctIndex: 1,
    optionExplanations: [
      'Praktische toegankelijkheid (zoals bij de gratis FFPI) is mooi, maar zegt niets over de wetenschappelijke cross-culturele meetequivalentie.',
      'Precies die drie eisen! Pas als bestaan, constructvaliditeit én gelijke scorebetekenis kloppen, mag je culturen eerlijk met elkaar vergelijken.',
      'Gemiddelden hoeven in elk land helemaal niet gelijk te zijn — culturele verschillen in gemiddelden kunnen immers juist échte, inhoudelijke bevindingen zijn.',
    ],
    explanation:
      '**Generaliseerbaarheid** toetst of validiteit standhoudt over andere groepen, tijden en culturen (McCrae & Terracciano).',
  },
  {
    id: 'pp-ch2-19',
    chapterId: 'pers-2',
    question: 'Welke denkfout ligt volgens College 3 onder **fysiognomie** (karakter aflezen aan iemands gezicht of uiterlijk)?',
    options: [
      '"Genen beïnvloeden zowel uiterlijk als gedrag, dus voorspelt uiterlijk automatisch gedrag"',
      '"Iedereen heeft een grote behoefte aardig gevonden te worden" (Barnum-effect als enige oorzaak)',
      '"Observatoren kunnen per definitie nooit overeenstemming bereiken"',
    ],
    correctIndex: 0,
    optionExplanations: [
      'Exact de klassieke denkfout uit College 3! Twee verschillende gevolgen van dezelfde oorzaak (genen) maken nog niet dat het ene het andere betrouwbaar voorspelt.',
      'Het Barnum-/Forer-effect verklaart wél waarom mensen zich zo sterk *herkennen* in vage horoscopen en profielen, maar is niet de specifieke logische denkfout van fysiognomie.',
      'Interbeoordelaarsbetrouwbaarheid kan bij goede O-data juist heel hoog zijn; dat is niet de denkfout waar fysiognomie op stukloopt.',
    ],
    explanation:
      'Pseudowetenschap (astrologie, grafologie, frenologie, fysiognomie) overleeft vooral door "goede ervaringen" en het **Barnum-/Forer-effect**.',
  },
  {
    id: 'pp-ch2-20',
    chapterId: 'pers-2',
    question: 'Wat is volgens de examtip uit College 3 het verschil tussen een *normgerichte* en een *domein-/criteriumgerichte* test?',
    options: [
      'Normgericht meet alleen kinderen; criteriumgericht meet alleen volwassenen',
      'Normgericht gebruikt alleen O-data; criteriumgericht alleen S-data',
      'Normgericht vergelijkt je score met een normgroep; criteriumgericht vergelijkt je score met een vaste standaard',
    ],
    correctIndex: 2,
    optionExplanations: [
      'Beide referentiekaders kunnen zowel bij kinderen als bij volwassenen worden ingezet (bijv. in onderwijs of kliniek).',
      'Het onderscheid gaat niet over de databron (S/O/T/L), maar over de maatstaf waarmee je een ruwe testscore interpreteert.',
      'Helemaal raak! Bij **normgericht** kijk je waar je staat ten opzichte van anderen (bijv. percentiel); bij **domein-/criteriumgericht** of je een vaste norm of beheersingsdrempel haalt.',
    ],
    explanation:
      'Handig bruggetje uit College 3: **norm** = vergelijken met de *groep*; **criterium/domein** = vergelijken met een *vaste standaard*.',
  },

  // =========================================================================
  // HOOFDSTUK 3 — pers-3 (20 vragen: 0=7, 1=6, 2=7)
  // =========================================================================
  {
    id: 'ppq-10',
    chapterId: 'pers-3',
    question: 'Wie publiceerde als **eerste** een vijf-factorenstructuur van persoonlijkheidstrekken?',
    options: [
      'Costa & McCrae (1985)',
      'Fiske (1949)',
      'Ashton & Lee (2001)',
    ],
    correctIndex: 1,
    optionExplanations: [
      'Costa & McCrae ontwikkelden later het beroemde FFM en de NEO-PI/NEO-PI-R (vragenlijsttraditie), ruim dertig jaar na de allereerste vijffactorenoplossing.',
      'Precies! **Donald Fiske (1949)** vond als *allereerste* een structuur van vijf factoren — jaren vóór Tupes & Christal (1961), Norman (1963) en Costa & McCrae!',
      'Ashton & Lee (2001) ontwierpen veel later het **zes**-factorenmodel **HEXACO** (met *Honesty-Humility* als extra factor).',
    ],
    explanation:
      'Klassieke tentamenvalkuil: niet Costa & McCrae, maar **Donald Fiske (1949)** publiceerde als eerste een vijffactorenstructuur!',
  },
  {
    id: 'ppq-11',
    chapterId: 'pers-3',
    question: 'Welke drie **nieuwe** factoren vonden **De Raad & Barelds (2008)** in hun Groningse **Big Eight**-studie?',
    options: [
      'Honesty-Humility, Positive Valence en Negative Valence',
      'Virtue, Competence en Hedonism',
      'Sattvic, Rajasic en Tamasic',
    ],
    correctIndex: 1,
    optionExplanations: [
      'Dit mengt twee andere modellen door elkaar: *Honesty-Humility* hoort bij HEXACO (Ashton & Lee), en *Positive/Negative Valence* hoort bij de Big Seven (Almagor et al., 1995).',
      'Helemaal goed! Door naast bijvoeglijke naamwoorden ook **werkwoorden** en **zelfstandig naamwoorden** (2.331 NL-termen) mee te nemen, vonden zij **Virtue, Competence en Hedonism**.',
      '*Sattvic, Rajasic en Tamasic* zijn de drie traditionele Hindi *gunas* (een *emic* model), niet de Groningse Big Eight.',
    ],
    explanation:
      'Haal de drie uitbreidingen niet door elkaar: **HEXACO** = *Honesty-Humility*, **Big Seven** = *Positive/Negative Valence*, **Big Eight (2008)** = *Virtue, Competence, Hedonism*!',
  },
  {
    id: 'ppq-12',
    chapterId: 'pers-3',
    question: 'Welke drie factoren bleken in **De Raad et al. (2010)** (14 talen) echt cross-cultureel repliceerbaar?',
    options: [
      'ACE (Agreeableness, Conscientiousness, Extraversion)',
      'NEO (Neuroticism, Extraversion, Openness)',
      'PEN (Psychoticism, Extraversion, Neuroticism)',
    ],
    correctIndex: 0,
    optionExplanations: [
      'Exact! In de statistische vergelijking van **14 taal-taxonomieën** repliceerden alleen **A, C en E** (*Agreeableness, Conscientiousness, Extraversion*) betrouwbaar in alle talen.',
      'NEO verwijst naar de oorspronkelijke drie domeinen van Costa & McCrae’s eerste NEO-PI-vragenlijst — niet naar de universele factoren uit De Raad et al. (2010).',
      'PEN is het biologisch gefundeerde driefactorenmodel van Hans Eysenck, niet de uitkomst van de 14-talenvergelijking van De Raad et al. (2010).',
    ],
    explanation:
      'De Raad et al. (2010) toonden een scherpe grens aan de universaliteit van de Big Five: vooral **ACE** (*Agreeableness, Conscientiousness, Extraversion*) is robuust in 14 talen!',
  },
  {
    id: 'ppq-13',
    chapterId: 'pers-3',
    question: 'Wat beweert de **Openness-to-Experience**-nuance uit College 2 over **Big Five vs. FFM**?',
    options: [
      'Openness is de enige zuiver lexicale factor',
      'Openness is strikt genomen géén lexicale factor, maar komt uit vragenlijstonderzoek (FFM)',
      'Big Five en FFM zijn volledig synoniem',
    ],
    correctIndex: 1,
    optionExplanations: [
      'Precies omgekeerd: de vijfde factor uit *lexicale* studies heet doorgaans *Intellect/Autonomie/Cultuur*, niet Openness-to-Experience.',
      'Precies! De **Big Five** is een *lexicaal model* (5e factor: Intellect/Autonomie/Cultuur), terwijl het **FFM** (Costa & McCrae) een *vragenlijst-operationalisatie* is met **Openness**.',
      'In alledaags gebruik worden ze vaak door elkaar gebruikt, maar College 2 maakt bewust scherp onderscheid tussen het lexicale Big Five-kader en het vragenlijst-FFM.',
    ],
    explanation:
      'Check op het tentamen altijd de herkomst: *lexicaal* → Big Five (*Intellect/Autonomie/Cultuur*); *vragenlijst (NEO-PI-R)* → FFM (*Openness-to-Experience*).',
  },
  {
    id: 'pp-ch3-05',
    chapterId: 'pers-3',
    question: 'Waarom vergelijkt H3 een trek als *interne causale eigenschap* met de breekbaarheid van een wijnglas dat veilig in de kast staat?',
    options: [
      'Een trek kan *slapend* (*dormant*) aanwezig zijn zonder nu direct zichtbaar gedrag te tonen',
      'Een trek verdwijnt volledig zodra iemand in een andere situatie terechtkomt',
      'Een trek is puur een achteraf gemaakte samenvatting zonder innerlijke oorzaak',
    ],
    correctIndex: 0,
    optionExplanations: [
      'Prachtige metafoor en helemaal juist! Zoals glas breekbaar blijft ook zonder te vallen, kan een dominant persoon rustig zwijgen zolang de professor aan het woord is.',
      'Juist niet: een latente eigenschap blijft bestaan in het individu, zelfs wanneer ze tijdelijk niet tot uiting komt.',
      'Dat beschrijft de *andere* opvatting (*trekken als puur beschrijvende samenvattingen*, waartoe de AFA behoort), niet de causale eigenschapsvisie.',
    ],
    explanation:
      'Twee visies op trekken: **interne causale eigenschappen** (mogen *slapend* aanwezig zijn) vs. **beschrijvende samenvattingen** (doen nog geen oorzaakaanname).',
  },
  {
    id: 'pp-ch3-06',
    chapterId: 'pers-3',
    question: 'In welke juiste volgorde verlopen de drie fasen van de **Act Frequency Approach (AFA)**?',
    options: [
      'Prototypicality judgement → recording → factoranalyse',
      'Act nomination → factoranalyse → clinical interview',
      'Act nomination → prototypicality judgement → recording of act performance',
    ],
    correctIndex: 2,
    optionExplanations: [
      'Je kunt handelingen niet op prototypischheid laten beoordelen voordat ze eerst door een groep mensen zijn aangedragen (*act nomination*).',
      'Factoranalyse en klinische interviews zijn niet de tweede en derde fase van de AFA; de AFA draait om prototypischheid en het turven van concreet gedrag.',
      'Exact! Eerst voorbeelden noemen (**act nomination**), dan beoordelen hoe kenmerkend ze zijn (**prototypicality judgement**), en ten slotte meten hoe vaak iemand ze uitvoert (**recording of act performance**).',
    ],
    explanation:
      'De **AFA** hoort bij de *beschrijvende* visie op trekken en maakt vage trekwoorden tastbaar in drie vaste fasen.',
  },
  {
    id: 'pp-ch3-07',
    chapterId: 'pers-3',
    question: 'Wat zijn de **twee belangrijkste beperkingen** van de Act Frequency Approach (AFA)?',
    options: [
      'Onduidelijke rol van *context* én het missen van verborgen handelingen of nagelaten gedrag',
      'Geen rekening houden met factorladingen én ongeschikt voor westerse culturen',
      'Alleen toepasbaar op baby’s én afhankelijk van fMRI-scans',
    ],
    correctIndex: 0,
    optionExplanations: [
      'Precies! Zonder context weet je niet altijd of een daad echt dominant is, en innerlijke/stille handelingen (zoals stille moed of iets bewust *niet* doen) vallen buiten de boot.',
      'De AFA gebruikt helemaal geen factoranalyse en is juist bruikbaar om culturele verschillen in prototypische gedragingen op te sporen.',
      'De AFA werkt via zelf- en ander-rapportage van alledaagse handelingen — niet via baby-observaties of hersenscans.',
    ],
    explanation:
      'AFA is heel concreet en tastbaar, maar mist **context** én **verborgen / nagelaten handelingen** (alleen openlijke *overt acts* tellen mee).',
  },
  {
    id: 'pp-ch3-08',
    chapterId: 'pers-3',
    question: 'Op welke twee criteria letten onderzoekers bij de **lexicale hypothese** (Goldberg, 1982; Allport & Odbert, 1936) om belangrijke trekken in een taal te herkennen?',
    options: [
      'Erfelijkheid en aanwijsbaar hersensubstraat',
      'Gemiddelde lengte van een woord en uitspraakgemak',
      'Synoniemfrequentie en cross-culturele universaliteit',
    ],
    correctIndex: 2,
    optionExplanations: [
      'Erfelijkheid en fysiologisch substraat (ARAS, limbisch systeem, MAO) waren de strenge theoretische criteria van **Hans Eysenck**, niet van de lexicale benadering.',
      'Woordlengte en uitspraakgemak hebben niets te maken met de psychologische betekenis of relevantie van een trek in een taal.',
      'Klopt! Hoe belangrijker een dimensie, hoe meer synoniemen (*bossy, assertive, pushy, dominant*) en hoe vaker vrijwel elke taal er een woord voor kent.',
    ],
    explanation:
      'De lexicale hypothese stelt dat sociaal belangrijke verschillen als woord in taal worden opgeslagen (zoals bijvoeglijke naamwoorden, maar ook werkwoorden en zelfstandig naamwoorden!).',
  },
  {
    id: 'pp-ch3-09',
    chapterId: 'pers-3',
    question: 'Hoeveel bijvoeglijke naamwoorden haalden Allport & Odbert (1936) oorspronkelijk uit Webster’s woordenboek — en hoeveel kerntermen bleven er uiteindelijk over in het **Nederlandse** lexicale project (College 2)?',
    options: [
      '17.953 in het Engels; 551 kerntermen in het Nederlands (vanuit 200.000 → 8.700)',
      '551 in het Engels; 17.953 in het Nederlands',
      '2.331 in het Engels; 16 kerntermen in het Nederlands',
    ],
    correctIndex: 0,
    optionExplanations: [
      'Exact de getallen uit H3 en College 2! Allport & Odbert startten met **17.953** (~4.500 stabiele trekken), en in Nederland ging men van 200.000 → 8.700 → **551 kerntermen**.',
      'Hier zijn de Engelse en Nederlandse aantallen precies omgedraaid.',
      '2.331 is het aantal Nederlandse termen (inclusief werkwoorden en zelfstandig naamwoorden) uit de **Big Eight**-studie van De Raad & Barelds (2008), en 16 is Cattells 16PF.',
    ],
    explanation:
      'Let op de reductiecriteria van Allport & Odbert: *synonimiteit, familiariteit, ambiguïteit en relevantie*.',
  },
  {
    id: 'pp-ch3-10',
    chapterId: 'pers-3',
    question: 'Wat bedoelen Larsen & Buss met de waarschuwing *"you get out of it only what you put into it"* bij **factoranalyse**?',
    options: [
      'Factoranalyse bewijst automatisch dat een trek erfelijk is',
      'Een hoge factorlading betekent altijd dat er een oorzakelijk verband is',
      'Factoranalyse is atheoretisch: wat je vooraf vergeet in je vragenlijst te stoppen, kan de statistiek nooit ontdekken',
    ],
    correctIndex: 2,
    optionExplanations: [
      'Factoranalyse kijkt alleen naar correlaties tussen items; erfelijkheid kun je er helemaal niet mee aantonen (daarvoor heb je tweelingstudies nodig).',
      'Een factorlading is de correlatie tussen een los item en de onderliggende factor (gedeelde variantie $= r^2$), geen bewijs van causaliteit.',
      'Helemaal raak! Als je bijvoorbeeld nooit eerlijkheidsitems opneemt, zal factoranalyse nooit uit zichzelf *Honesty-Humility* vinden.',
    ],
    explanation:
      'De **statistische benadering** ordent slim wat er in de dataset zit, maar is blind voor trekken die je vooraf niet hebt gemeten.',
  },
  {
    id: 'pp-ch3-11',
    chapterId: 'pers-3',
    question: 'In welke volgorde lopen de **vier hiërarchische niveaus** van **Hans Eysenck** (PEN-model) van *breed* naar *specifiek*?',
    options: [
      'Handelingen → gewoonten → smalle trekken → supertrek',
      'Supertrek (bijv. Extraversie) → smalle trekken (sociabiliteit) → gewoonten → losse handelingen',
      'Genen → hormonen → supertrek → cultuur',
    ],
    correctIndex: 1,
    optionExplanations: [
      'Deze reeks staat helemaal goed, maar in precies de *omgekeerde* volgorde: van specifiek naar breed in plaats van breed naar specifiek.',
      'Top! Helemaal bovenaan staat de supertrek (**P, E of N**), daaronder smalle trekken, dan gewoonten (vaak koffiepauzes nemen) en onderaan losse handelingen (*"ik appte net een vriend"*).',
      'Dit vermengt biologische verklaringen en cultuur met Eysencks vier beschrijvende hiërarchische gedragsniveaus.',
    ],
    explanation:
      'Bij Eysenck geldt voor **P** (*Psychoticism*): koud, agressief, impulsief, ongevoelig — mannen scoren hier gemiddeld ongeveer dubbel zo hoog op.',
  },
  {
    id: 'pp-ch3-12',
    chapterId: 'pers-3',
    question: 'Wat is een klassiek probleem bij **Raymond Cattells 16PF**-model (zestien persoonlijkheidsfactoren)?',
    options: [
      'De exacte zestien factoren bleken moeilijk betrouwbaar te repliceren door latere onderzoekers',
      'Het model bevatte slechts twee interpersoonlijke assen en miste Consciëntieusheid',
      'Cattell gebruikte nooit statistische methoden of factoranalyse',
    ],
    correctIndex: 0,
    optionExplanations: [
      'Klopt! Zelfs Cattell zelf en latere onderzoekers kregen de exacte 16 factoren niet stabiel gerepliceerd, mede door rekenfouten vóór het computertijdperk.',
      'Die beperking hoort bij het interpersoonlijke circumplexmodel van **Jerry Wiggins (1979)**, niet bij Cattells brede 16PF.',
      'Cattell was juist een pionier van de factoranalyse (hij werkte samen met Spearman!) en paste die grootschalig toe op de 35 clusters.',
    ],
    explanation:
      'Cattell zette een enorme stap van duizenden woorden naar factoren, maar **16** bleek minder goed repliceerbaar dan de **5** factoren van de Big Five.',
  },
  {
    id: 'pp-ch3-13',
    chapterId: 'pers-3',
    question: 'In **Wiggins’ (1979) interpersoonlijke circumplex** staan *dominant* en *warm* ongeveer $90^\\circ$ haaks op elkaar. Wat betekent dat wiskundig?',
    options: [
      'Bipolariteit (*bipolarity*): sterk negatieve correlatie',
      'Adjacency: sterk positieve correlatie',
      'Orthogonaliteit (*orthogonality*): correlatie rond nul (onafhankelijk)',
    ],
    correctIndex: 2,
    optionExplanations: [
      'Bipolariteit geldt voor trekken die recht tegenover elkaar staan ($180^\\circ$), zoals warm tegenover koud — die correleren sterk *negatief*.',
      'Adjacency betekent dat twee trekken pal *naast* elkaar op de cirkel liggen; die correleren juist positief.',
      'Precies! Op $90^\\circ$ (*orthogonaliteit*) is de correlatie rond nul: een dominant persoon kan zowel vriendelijk als vijandig zijn!',
    ],
    explanation:
      'Onthoud de drie circumplex-relaties: **naast elkaar** = *adjacency* (+), **tegenover elkaar ($180^\\circ$)** = *bipolarity* (−), **haaks ($90^\\circ$)** = *orthogonality* (≈ 0).',
  },
  {
    id: 'pp-ch3-14',
    chapterId: 'pers-3',
    question: 'Welk opvallend historisch verschil noemt College 2 tussen de *eerste* **NEO-PI** en de latere **NEO-PI-R** van Costa & McCrae?',
    options: [
      'De eerste NEO-PI had al zes factoren inclusief Honesty-Humility',
      'De eerste NEO-PI mat slechts drie domeinen (N, E en O); A en C werden pas later toegevoegd',
      'De NEO-PI-R liet Neuroticisme juist weg uit het model',
    ],
    correctIndex: 1,
    optionExplanations: [
      'Honesty-Humility is pas veel later in 2001 door Ashton & Lee in het **HEXACO**-model geïntroduceerd, niet in de NEO-PI.',
      'Exact! De naam **NEO** verraadt het nog steeds: eerst waren er alleen *Neuroticism, Extraversion* en *Openness*; later kwamen *Agreeableness* en *Conscientiousness* erbij (*OCEAN*).',
      'Neuroticisme is altijd een van de vijf kerndomeinen gebleven (elke factor in de NEO-PI-R heeft zes fijne facetten).',
    ],
    explanation:
      'Slim ezelsbruggetje: **NEO** = de oorspronkelijke 3 domeinen; de **NEO-PI-R** voegde **A** en **C** toe tot alle 5 (*OCEAN*) met elk 6 facetten!',
  },
  {
    id: 'pp-ch3-15',
    chapterId: 'pers-3',
    question: 'Een collega is heel eerlijk en bescheiden, maar vliegt razendsnel uit zijn slof als iets tegenzit. Waar landt dat *korte lontje* in **HEXACO** (Ashton & Lee, 2001) vergeleken met de Big Five?',
    options: [
      'In Big Five bij hoog Neuroticisme; in HEXACO verhuist boosheid naar *lage Agreeableness*',
      'In beide modellen uitsluitend bij lage Openness',
      'In Big Five bij lage Agreeableness; in HEXACO bij lage Honesty-Humility',
    ],
    correctIndex: 0,
    optionExplanations: [
      'Helemaal raak! Een beroemd detail van HEXACO is niet alleen de extra 6e factor *Honesty-Humility*, maar ook de herverdeling van **prikkelbaarheid/boosheid** van Neuroticisme naar **lage A**.',
      'Openness heeft in geen van beide modellen te maken met opvliegendheid of een kort lontje.',
      'Hier zijn de plekken verwisseld: *eerlijkheid en bescheidenheid* landen in HEXACO op Honesty-Humility, niet een kort lontje.',
    ],
    explanation:
      '**HEXACO** (100 of 60 items, 24 facetten + *Altruïsme vs. Antagonisme* als interstitiële schaal) voegt **Honesty-Humility** toe en schuift **boosheid** van N naar lage A.',
  },
  {
    id: 'pp-ch3-16',
    chapterId: 'pers-3',
    question: 'Waarom wijst College 2 op het **Hongaars** (*honest/humane/altruistic*) en het **Italiaans** (*rebellious/progressive*) bij de Big Five?',
    options: [
      'Omdat deze talen helemaal geen bijvoeglijke naamwoorden voor persoonlijkheid kennen',
      'Omdat alleen in die twee landen alle vijf factoren exact identiek uitvielen',
      'Omdat de betekenis van vooral de *vijfde factor* vaag en sterk taalafhankelijk blijkt',
    ],
    correctIndex: 2,
    optionExplanations: [
      'Beide talen kennen wel degelijk uitgebreide lexicale sets van persoonsbeschrijvende woorden; precies daarom konden ze vergeleken worden.',
      'Juist het tegenovergestelde: in het Amerikaans Engels is het *creative/intellectual*, in Duits *intelligent/talented*, maar in Hongaars en Italiaans schuift de inhoud totaal op.',
      'Precies het eerste kritiekpunt uit College 2! Die verschuivingen laten zien dat de 5e factor niet zomaar één heldere, universele kern heeft.',
    ],
    explanation:
      'De **5 kritiekpunten op de Big Five** (College 2): vage 5e factor, niet volledig, niet universeel (ACE!), gebrek aan theorie, en brede factoren missen soms facet-precisie.',
  },
  {
    id: 'pp-ch3-17',
    chapterId: 'pers-3',
    question: 'Volgens **Colin DeYoung’s Big Two** metatrekken bundelt **Stabiliteit** (*Stability*) welke drie Big Five-componenten?',
    options: [
      'Extraversie, Openheid en hoog Neuroticisme',
      'Agreeableness, Conscientiousness en *lage* Neuroticisme',
      'Honesty-Humility, Hedonism en Competence',
    ],
    correctIndex: 1,
    optionExplanations: [
      'Extraversie en Openheid vormen samen juist de *andere* metatrak: **Plasticiteit** (*Plasticity*), die nieuwsgierig verkennen stuurt.',
      'Exact! **Stabiliteit** beschermt je langetermijndoelen tegen impulsen en bundelt **A, C en lage N** (Emotionele Stabiliteit).',
      'Dit zijn factoren uit respectievelijk HEXACO en de Groningse Big Eight, niet uit DeYoungs cybernetische Big Two.',
    ],
    explanation:
      'DeYoung keek *boven* de Big Five: **Stabiliteit** (A, C, ↓N) houdt koers; **Plasticiteit** (E, O) verkent nieuwe doelen.',
  },
  {
    id: 'pp-ch3-18',
    chapterId: 'pers-3',
    question: 'Wat is in College 2 het verschil tussen een **etic** en een **emic** cross-culturele benadering?',
    options: [
      '*Etic* onderzoekt één uniek individu; *emic* gebruikt altijd grote internationale groepen',
      '*Etic* komt uitsluitend uit Azië (Hindi *gunas*); *emic* komt uitsluitend uit het Westen (FFM)',
      '*Etic* legt van buitenaf een bestaand westers model op; *emic* ontdekt termen van binnenuit de eigen taal',
    ],
    correctIndex: 2,
    optionExplanations: [
      'Dat verwart *etic/emic* met *idiografisch/nomothetisch* (H1).',
      'Precies omgedraaid! De *gunas* (*Rajasic, Sattvic, Tamasic*) en Swahili-factoren (*Wema/Unafiki*) zijn *emic* voorbeelden, terwijl het opleggen van het FFM *etic* is.',
      'Helemaal raak! **Etic** = van buitenaf opleggen (vergelijkbaar, maar mist lokale nuances); **emic** = van binnenuit de eigen taal/cultuur vertrekken.',
    ],
    explanation:
      'Ezelsbruggetje: **em**ic = **e**igen cultuur (van binnenuit, bijv. Swahili *Wema/Unafiki*); **et**ic = **et**alon van buitenaf opleggen.',
  },
  {
    id: 'pp-ch3-19',
    chapterId: 'pers-3',
    question: 'Een 18-jarige sensatiezoeker gaat skydiven; op haar 75e zet dezelfde vrouw vooral iets hoger in bij het kaartspel. Hoe noemen Larsen & Buss dat verschijnsel?',
    options: [
      'Persoonlijkheidscoherentie (*personality coherence*)',
      'Orthogonaliteit (*orthogonality*)',
      'Positive Valence (Big Seven)',
    ],
    correctIndex: 0,
    optionExplanations: [
      'Klopt helemaal! De **manifeste vorm** verandert mee met de levensfase, maar de onderliggende **latente trek** blijft herkenbaar gelijk.',
      'Orthogonaliteit is een wiskundige relatie in Wiggins’ circumplex (correlatie rond nul bij $90^\\circ$).',
      '*Positive Valence* is een van de twee toegevoegde evaluatieve dimensies in de Big Seven van Almagor et al. (1995), naast *Negative Valence*.',
    ],
    explanation:
      '**Persoonlijkheidscoherentie** verbindt H3 en H4: de *kern* (latente trek) blijft stabiel, ook als het zichtbare *jasje* (gedrag) met de leeftijd verandert.',
  },
  {
    id: 'pp-ch3-20',
    chapterId: 'pers-3',
    question: 'Welke verrassende uitkomst uit H3 (Smillie et al., 2006) laat zien dat hoge Big Five-scores niet altijd één simpel verhaal vertellen?',
    options: [
      'Alleen introverten krijgen ooit verkeersongelukken door hoge voorzichtigheid',
      'Consciëntieusheid verlaagt altijd de studieresultaten op de universiteit',
      'Bij extreem onverwachte werkdruk presteerden hoog-neurotische medewerkers soms juist *beter*',
    ],
    correctIndex: 2,
    optionExplanations: [
      'In H3 blijkt juist dat extraverte mensen weliswaar gelukkiger en vaker leider zijn, maar ook sneller rijden en *vaker* verkeersongelukken krijgen.',
      'Juist het tegenovergestelde: hoge C samen met hoge Emotionele Stabiliteit (minder uitstelgedrag) voorspelt sterk *betere* studieresultaten.',
      'Precies! Smillie et al. (2006) vonden dat verhoogde waakzaamheid/spanning bij extreem onverwachte werkdruk hoog-neurotische werknemers soms zelfs hielp beter te presteren.',
    ],
    explanation:
      'Slimme combinaties voorspellen het sterkst (geluk = ↑E + ↓N; Everest = ↑E + ↑ES + ↑P; risico-seks = ↑E + ↑N + ↓C + ↓A), met soms verrassende nuances!',
  },

  // =========================================================================
  // HOOFDSTUK 4 — pers-4 (20 vragen: 0=7, 1=6, 2=7)
  // =========================================================================
  {
    id: 'ppq-6',
    chapterId: 'pers-4',
    question: 'Een persoonlijkheidstest heeft $SD = 10$ en betrouwbaarheid $r_{xx} = 0{,}84$. Wat is de **standaardmeetfout (Smf)**?',
    options: [
      '1,6',
      '4,0',
      '8,4',
    ],
    correctIndex: 1,
    optionExplanations: [
      'Dat is de klassieke tentameninstinker! Je krijgt $1{,}6$ als je het **wortelteken vergeet** ($10 \\times 0{,}16 = 1{,}6$).',
      'Helemaal goed — het exacte College 3-voorbeeld! $\\text{Smf} = 10 \\times \\sqrt{1 - 0{,}84} = 10 \\times \\sqrt{0{,}16} = 10 \\times 0{,}4 = \\mathbf{4{,}0}$.',
      'Hier is $SD$ vermenigvuldigd met de betrouwbaarheid zelf ($10 \\times 0{,}84 = 8{,}4$) in plaats van met de wortel van de onbetrouwbaarheid ($1 - r_{xx}$).',
    ],
    explanation:
      'Exact College 3-voorbeeld! $\\text{Smf} = SD \\times \\sqrt{1 - r_{xx}} = 10 \\times \\sqrt{0{,}16} = 4{,}0$. Vergeet nooit het wortelteken!',
  },
  {
    id: 'ppq-9',
    chapterId: 'pers-4',
    question: 'Hoeveel schalen heeft de **NVM** (gebruikt in het type-testmodel **DTP** in College 3)?',
    options: [
      '4 schalen (I/E, N/S, T/F, J/P)',
      '5 schalen (NEG, SOM, VERL, PSY, EX)',
      '9 schalen',
    ],
    correctIndex: 1,
    optionExplanations: [
      'Die 4 binaire dimensies (I/E, N/S, T/F, J/P → 16 hokjes) horen bij de **MBTI**, niet bij de Nederlandse NVM.',
      'Exact! De **NVM** telt **5 schalen**: **NEG** (Negativisme), **SOM** (Somatisering), **VERL** (Verlegenheid), **PSY** (Ernstige psychopathologie) en **EX** (Extraversie).',
      '9 types/schalen hoort bij het **Enneagram** (met types zoals Perfectionist en Vredestichter), een andere type-test die College 3 afraadt.',
    ],
    explanation:
      'DTP gebruikt de **NVM (5 schalen: NEG, SOM, VERL, PSY, EX)** en plakt er dubieuze psychodynamische typen op. College 3: *type-tests niet gebruiken!*',
  },
  {
    id: 'pp-ch4-03',
    chapterId: 'pers-4',
    question: 'Stel een schaal heeft $SD = 12$ en een test-hertestbetrouwbaarheid van $r_{xx} = 0{,}75$. Wat is dan de standaardmeetfout (`Smf`)?',
    options: [
      '6,0',
      '3,0',
      '9,0',
    ],
    correctIndex: 0,
    optionExplanations: [
      'Helemaal raak! $\\text{Smf} = 12 \\times \\sqrt{1 - 0{,}75} = 12 \\times \\sqrt{0{,}25} = 12 \\times 0{,}5 = \\mathbf{6{,}0}$.',
      'Opgepast: $3{,}0$ ontstaat als je het wortelteken vergeet ($12 \\times 0{,}25 = 3{,}0$). Altijd eerst de wortel nemen!',
      'Hier is vermenigvuldigd met $r_{xx}$ ($12 \\times 0{,}75 = 9{,}0$) in plaats van met $\\sqrt{1 - r_{xx}}$. Hoe *hoger* $r_{xx}$, hoe *kleiner* de meetfout!',
    ],
    explanation:
      'Hoe betrouwbaarder een test is ($r_{xx}$ dichter bij 1), hoe kleiner $\\sqrt{1 - r_{xx}}$ en dus hoe nauwkeuriger de score (`Smf` kleiner).',
  },
  {
    id: 'pp-ch4-04',
    chapterId: 'pers-4',
    question: 'Wat zijn volgens H4 de **drie basisaannames** van de trekpsychologie?',
    options: [
      'Unidimensionaliteit, monotoniciteit en lokale onafhankelijkheid',
      'Binaire typen, volledige stabiliteit en afwezigheid van meetfouten',
      'Betekenisvolle individuele verschillen, consistentie over tijd en consistentie over situaties',
    ],
    correctIndex: 2,
    optionExplanations: [
      'Dit zijn de drie strenge psychometrische eisen van **Item Response Theory (IRT)**, niet de drie brede basisaannames van de trekpsychologie.',
      'Trekpsychologen zien trekken juist als *continu* (niet binair), *relatief* duurzaam en erkennen nadrukkelijk meetfouten ($X = T + E$).',
      'Exact! De drie steunpilaren van trekpsychologie — waarbij *situatie-consistentie* door Mischel (1968) het hardst werd aangevallen.',
    ],
    explanation:
      'Let op de nuance bij de tweede aanname: een **latente trek** kan constant blijven terwijl het **manifeste gedrag** over de leeftijd verandert.',
  },
  {
    id: 'pp-ch4-05',
    chapterId: 'pers-4',
    question: 'Wat was de grote oplossing op het persoon–situatiedebat tussen **Walter Mischel (1968)** (*situationisme*) en klassieke trekonderzoekers?',
    options: [
      'Interactionisme: gedrag ontstaat uit de wisselwerking $B = f(P \\times S)$ (Funder)',
      'De conclusie van Hartshorne & May (1928) dat aggregatie helemaal niet werkt',
      'Volledig afstappen van trekmetingen en alleen nog de situatie meten',
    ],
    correctIndex: 0,
    optionExplanations: [
      'Precies! Niet óf de persoon óf de situatie, maar beide samen: **Funders triade** $B = f(P \\times S)$ (ook om te draaien als $P = f(B \\times S)$ en $S = f(B \\times P)$!).',
      'Juist het tegenovergestelde: Hartshorne & May (1928) vonden zulke lage correlaties *omdat* ze per situatie maar één meting deden zonder aggregatie.',
      'Volledig situationisme bleek onhoudbaar: over meerdere situaties geaggregeerd voorspellen trekken gedrag juist krachtig.',
    ],
    explanation:
      'Het **interactionisme** (o.a. Funder en Fleesons *whole trait theory*) beëindigde de óf-óf-strijd tussen persoon en situatie.',
  },
  {
    id: 'pp-ch4-06',
    chapterId: 'pers-4',
    question: 'In een **MTMM-correlatietabel** (Campbell & Fiske, 1959) kijk je naar de correlatie tussen *extraversie (zelfrapportage)* en *consciëntieusheid (zelfrapportage)*. Welke waarde verwacht je idealiter?',
    options: [
      'Zo hoog mogelijk, omdat ze met dezelfde methode zijn gemeten',
      'Precies gelijk aan de test-hertestbetrouwbaarheid',
      'Laag, want verschillende trekken moeten ook bij dezelfde methode onderscheiden blijven (*discriminante validiteit*)',
    ],
    correctIndex: 2,
    optionExplanations: [
      'Een heel hoge correlatie tussen twee *verschillende* trekken wijst juist op *methodevariantie* (dat de vragenlijstmethode de scores domineert) in plaats van zuivere meting.',
      'De betrouwbaarheidsdiagonaal vergelijkt dezelfde trek met zichzelf; twee verschillende trekken mogen daar helemaal niet zo hoog uitkomen.',
      'Helemaal goed! Bij **discriminante validiteit** moeten theoretisch losstaande trekken *laag* correleren — zelfs als ze met dezelfde methode worden gemeten.',
    ],
    explanation:
      'In een **MTMM-matrix** wil je *hoge* correlaties voor dezelfde trek via verschillende methoden (*convergent*) en *lage* voor verschillende trekken (*discriminant*).',
  },
  {
    id: 'pp-ch4-07',
    chapterId: 'pers-4',
    question: 'In welke setting komt de invloed van persoonlijke trekken volgens H4 het **sterkst** naar voren?',
    options: [
      'In een *sterke situatie* zoals een begrafenis of een volle lift',
      'In een *zwakke of ambigue situatie* zoals een vage glimlach van een onbekende',
      'Uitsluitend tijdens gestandaardiseerde IQ-tests onder tijdsdruk',
    ],
    correctIndex: 1,
    optionExplanations: [
      'Een *sterke situatie* legt zulke duidelijke gedragsnormen op dat bijna iedereen hetzelfde doet; persoonlijkheidsverschillen verdwijnen tijdelijk naar de achtergrond.',
      'Exact! Wanneer de situatie weinig vaste regels of duidelijke signalen geeft (*zwak/ambigu*), vullen mensen die ruimte in vanuit hun eigen persoonlijkheid.',
      'Een strak gestandaardiseerde IQ-test is juist vrij sterk gestructureerd met één duidelijk doel (*maximum performance*).',
    ],
    explanation:
      '**Sterke situatie** → de *situatie* stuurt bijna iedereen gelijk. **Zwakke situatie** → de *persoonlijkheid* schijnt maximaal door!',
  },
  {
    id: 'pp-ch4-08',
    chapterId: 'pers-4',
    question: 'Iemand met sterke *self-concealment* wekt onbedoeld afstandelijkheid en wantrouwen op bij collega’s. Welke van de vijf interactievormen uit H4 beschrijft dit?',
    options: [
      'Evocatie',
      'Manipulatie',
      'Situationele selectie',
    ],
    correctIndex: 0,
    optionExplanations: [
      'Helemaal raak! Onbedoelde reacties die jij bij anderen losmaakt heten **evocatie** — H4 vergelijkt dit zelfs met psychoanalytische *overdracht*.',
      'Manipulatie is *bewust* en doelgericht sturen van anderen, bijvoorbeeld via charme, *silent treatment* (doodzwijgen) of dwang.',
      'Situationele selectie gaat over *zelf kiezen* welke omgevingen je opzoekt (*person-environment fit*), niet over de reactie van collega’s.',
    ],
    explanation:
      'De 5 interactievormen in H4: *situationele specificiteit*, *sterke/zwakke situaties*, *selectie*, *evocatie* en *manipulatie*.',
  },
  {
    id: 'pp-ch4-09',
    chapterId: 'pers-4',
    question: 'Wat vonden **Kandler et al. (2011)** (12-jarige Duitse tweelingstudie) en **Fleeson et al. (2002)** (labstudie) over de relatie tussen persoonlijkheid en situaties?',
    options: [
      'Alleen omgevingsfactoren bepalen iemands levensgebeurtenissen; trekken spelen geen rol',
      'Gedrag veranderen in het lab heeft geen enkel effect op hoe iemand zich voelt',
      'Trekken voorspellen welke levensgebeurtenissen je *selecteert* (Kandler), én tijdelijk extravert handelen verhoogt je positieve stemming (Fleeson)',
    ],
    correctIndex: 2,
    optionExplanations: [
      'Kandler et al. vonden juist duidelijke trek-effecten: Neuroticisme voorspelt controleerbare negatieve events, Extraversie positieve, en Openheid beide!',
      'Fleeson et al. (2002) vonden precies het tegenovergestelde: proefpersonen die de opdracht kregen zich extravert te gedragen, voelden zich *meteen positiever*.',
      'Precies die tweerichtingsweg! Persoonlijkheid stuurt situaties (*selectie*, Kandler), en de situatie/het gedrag stuurt ook het gevoel terug (Fleeson).',
    ],
    explanation:
      'Zelfs digitale sporen (*likes*, Kosinski et al. 2013 — bekend van Cambridge Analytica) verraden trekken via alledaagse *situationele selectie*!',
  },
  {
    id: 'pp-ch4-10',
    chapterId: 'pers-4',
    question: 'Hoe spoor je in een lange vragenlijst **onzorgvuldigheid** (*carelessness*, bijvoorbeeld vermoeide of verveelde invullers) betrouwbaar op?',
    options: [
      'Met een *infrequentieschaal* (bizarre items) en verspreide duplicaatvragen',
      'Met de Crowne-Marlowe-schaal voor uitsluitend *fake good*',
      'Door alle negatief geformuleerde items uit de lijst te schrappen',
    ],
    correctIndex: 0,
    optionExplanations: [
      'Klopt helemaal! Wie "Ik geloof niet dat hout echt brandt" bevestigt (*infrequentieschaal*) of twee identieke vragen totaal anders beantwoordt, vult waarschijnlijk zomaar iets in.',
      'De Crowne-Marlowe-schaal meet sociale wenselijkheid (jezelf extra sympathiek neerzetten), niet willekeurige onzorgvuldigheid.',
      'Het schrappen van omgekeerde items maakt de lijst juist *kwetsbaarder* voor non-content responding zoals *acquiescence* (*yea-saying*).',
    ],
    explanation:
      'H4 onderscheidt drie vijanden van zelfrapportage: **onzorgvuldigheid**, **defensiviteit** (middencategorieën) en **opzettelijk vertekenen (*faking*)**.',
  },
  {
    id: 'pp-ch4-11',
    chapterId: 'pers-4',
    question: 'Waarom kiezen testmakers soms voor een **forced-choice format** met een *even* aantal antwoordopties (2, 4 of 6) — en wat is het nadeel?',
    options: [
      'Het verhoogt het Barnum-effect, zodat kandidaten de test leuker vinden',
      'Het vervangt de hele betrouwbaarheidsanalyse van Cronbach’s alfa',
      'Het voorkomt defensief vluchten in het midden ("weet ik niet"), maar kost validiteit als iemand het echt niet weet',
    ],
    correctIndex: 2,
    optionExplanations: [
      'Een *forced-choice format* is niet bedoeld om herkenbaarheid of het Barnum-effect te verhogen, maar om ontwijkend antwoordgedrag te beperken.',
      'Het antwoordformaat vervangt natuurlijk nooit een formele betrouwbaarheids- of validiteitsanalyse.',
      'Precies! Je dwingt mensen kleur te bekennen als ze defensief zijn, maar forceert ook een nepkeuze bij mensen die oprecht neutraal of onzeker zijn.',
    ],
    explanation:
      'Even aantal opties = **geen middencategorie** (*forced choice*): minder defensieve middenantwoorden, maar soms iets meer meetruis bij echte twijfel.',
  },
  {
    id: 'pp-ch4-12',
    chapterId: 'pers-4',
    question: 'Volgens de (vaak omgedraaide!) terminologie in **Figuur 4.3** van Larsen & Buss is een **vals-negatieve** fout:',
    options: [
      'iemand die *faket*, maar door de psycholoog ten onrechte als *eerlijk* wordt gezien',
      'iemand die in werkelijkheid *eerlijk* is, maar door de psycholoog ten onrechte als *faker* wordt weggezet',
      'iemand die een vragenlijst met alleen maar even opties overslaat',
    ],
    correctIndex: 1,
    optionExplanations: [
      'Opgepast — dat is in Figuur 4.3 juist een **vals-positieve** fout (*faker* → ten onrechte "eerlijk" bestempeld)!',
      'Heel scherp onthouden! In **Figuur 4.3** is **vals-negatief** een *eerlijke* kandidaat die door een zenuwachtige uitschieter ten onrechte als *oneerlijke faker* wordt afgewezen (goede data weggegooid!).',
      'Vragen overslaan is *missing data* of onzorgvuldigheid, geen vals-negatieve classificatiefout uit Figuur 4.3.',
    ],
    explanation:
      'Check bij **Figuur 4.3** altijd twee woorden: *wat is de waarheid?* en *wat zegt de psycholoog?* **Vals-negatief** = eerlijk → genoemd "faker".',
  },
  {
    id: 'pp-ch4-13',
    chapterId: 'pers-4',
    question: 'Een sollicitant *faket* bewust op de vragenlijst, maar de selectiepsycholoog ziet hem toch aan voor volledig eerlijk (zelfs met een *Lie scale* in de MMPI). Welke fout uit **Figuur 4.3** is dit?',
    options: [
      'Vals-positief (*false positive*)',
      'Vals-negatief (*false negative*)',
      'Acquiescence-fout',
    ],
    correctIndex: 0,
    optionExplanations: [
      'Exact! In **Figuur 4.3** betekent **vals-positief** dat iemand *faket*, maar de psycholoog concludeert ten onrechte dat diegene *eerlijk* is!',
      'Vals-negatief is in Figuur 4.3 het omgekeerde: een daadwerkelijk eerlijke persoon wordt ten onrechte als faker gelabeld.',
      'Acquiescence is de neiging om overal "eens" op te zeggen; dit scenario gaat over het verkeerd beoordelen van eerlijkheid versus faking.',
    ],
    explanation:
      'De **L-scale (Lie scale)** in de MMPI gebruikt kleine universele ondeugden (*"Ik roddel weleens"*): wie heiliger doet dan de paus valt door de mand.',
  },
  {
    id: 'pp-ch4-14',
    chapterId: 'pers-4',
    question: 'Wat is het kernverschil tussen **Klassieke Testtheorie (CTT: $X = T + E$)** en **Item Response Theory (IRT)**?',
    options: [
      'CTT analyseert individuele items; IRT kijkt alleen naar de totale score en negeert fouten',
      'CTT is alleen voor intelligentietests; IRT alleen voor projectieve tests zoals Rorschach',
      'CTT kijkt naar de totale score ($X = T + E$); IRT modelleert de relatie per *afzonderlijk item* en is moderner/krachtiger',
    ],
    correctIndex: 2,
    optionExplanations: [
      'Dat draait CTT en IRT precies om: IRT (*strong true score theory*) kijkt juist per afzonderlijk item, terwijl CTT werkt met de optelsom $X = T + E$.',
      'Beide zijn brede psychometrische meetmodellen voor vragenlijsten en cognitieve tests — IRT wordt juist *niet* gebruikt voor de omstreden Rorschach.',
      'Precies! In CTT is elke waargenomen score ($X$) de som van ware score ($T$) plus meetfout ($E$); **IRT** kijkt veel fijner per item naar de onderliggende latente trek.',
    ],
    explanation:
      'IRT heet ook wel *strong true score theory* en vormt de moderne opvolger van **CTT** ($X = T + E$).',
  },
  {
    id: 'pp-ch4-15',
    chapterId: 'pers-4',
    question: 'Welke reeks bevat alle **drie strenge eisen** waarop **Item Response Theory (IRT)** items toetst?',
    options: [
      'Stabiliteit, plasticiteit en betrouwbaarheid',
      'Unidimensionaliteit, monotoniciteit en lokale onafhankelijkheid',
      'Synoniemfrequentie, universaliteit en face validity',
    ],
    correctIndex: 1,
    optionExplanations: [
      'Stabiliteit en plasticiteit zijn DeYoungs Big Two metatrekken uit H3 — niet de drie psychometrische IRT-aannames.',
      'Top! **Unidimensionaliteit** (één trek tegelijk), **monotoniciteit** (hogere trek → hogere kans op hoge itemscore) en **lokale onafhankelijkheid** (items beïnvloeden elkaar niet).',
      'Synoniemfrequentie en universaliteit komen uit de lexicale hypothese (H3); face validity is een oppervlakkige indruk (H2).',
    ],
    explanation:
      'Geliefde tentamencombinatie uit H4: ken alle drie de IRT-eisen (**unidimensionality, monotonicity, local independence**) scherp uit elkaar!',
  },
  {
    id: 'pp-ch4-16',
    chapterId: 'pers-4',
    question: 'Waarom wordt de **Hogan Personality Inventory (HPI)** in H4 als *best practice* boven de **MBTI** gesteld voor personeelsselectie?',
    options: [
      'De HPI gebruikt continue Big Five-schalen (7 primaire + 6 beroepsschalen), terwijl de MBTI trekken kunstmatig in 16 binaire hokjes kapt',
      'De MBTI meet uitsluitend fysieke kracht en niet de persoonlijkheid',
      'De HPI is volledig gebaseerd op Jungs typen zonder enige statistische validatie',
    ],
    correctIndex: 0,
    optionExplanations: [
      'Exact! Omdat echte trekken *continu* verdeeld zijn, krijgt iemand die nét over het midden valt bij de MBTI bij hertest zomaar een heel ander type; de HPI meet precies en valide voor werk.',
      'De MBTI pretendeert wél degelijk persoonlijkheid te meten (gebaseerd op Jung: I/E, S/N, T/F, J/P), maar schiet psychometrisch tekort.',
      'Precies omgekeerd: de *MBTI* leunt op Jungs typen, terwijl de *HPI* wetenschappelijk op de continue Big Five is gebouwd.',
    ],
    explanation:
      'Zowel Larsen & Buss (**MBTI vs. HPI**) als College 3 raden **MBTI** af: continue schalen met aangetoonde validiteit (zoals HPI/FFM) winnen altijd!',
  },
  {
    id: 'pp-ch4-17',
    chapterId: 'pers-4',
    question: 'Welke twee andere bekende **type-tests** keurt College 3 (Dick Barelds) naast de MBTI en DTP/NVM uitdrukkelijk af?',
    options: [
      'NEO-PI-R en FFPI',
      'HPI en MMPI-2',
      'Insights Discovery (4 kleuren / 8 types) en het Enneagram (9 types)',
    ],
    correctIndex: 2,
    optionExplanations: [
      'NEO-PI-R en de gratis FFPI zijn juist serieuze, wetenschappelijk onderbouwde Big Five/FFM-vragenlijsten met continue schalen.',
      'De HPI is de *best practice* voor personeelsselectie uit H4 en de MMPI-2 is een breed onderzochte klinische vragenlijst — geen type-tests.',
      'Helemaal raak! College 3 zegt glashelder: **"Type-tests niet gebruiken!"** — dit geldt voor **MBTI, Insights Discovery, Enneagram én DTP/NVM**.',
    ],
    explanation:
      'Dat mensen Insights, MBTI of het Enneagram toch "zooo herkenbaar!" vinden, komt meestal niet door validiteit maar door het **Barnum-effect**.',
  },
  {
    id: 'pp-ch4-18',
    chapterId: 'pers-4',
    question: 'Hoe wordt de **MMPI-2** (College 3: 567 items, 10 klinische schalen) bij de **politie** en in selectie gebruikt?',
    options: [
      'Om het exacte IQ tot op twee decimalen te schatten',
      'Om ernstige problematiek of ongeschiktheid uit te sluiten (*de-selecteren*)',
      'Om kandidaten in precies één van vier kleurentypes in te delen',
    ],
    correctIndex: 1,
    optionExplanations: [
      'De MMPI-2 is een klinische persoonlijkheidsvragenlijst (Hypochondrie, Depressie, Paranoia, Schizofrenie, enz.), geen intelligentietest.',
      'Precies! Bij risicovolle beroepen zoals de politie wordt de MMPI-2 gebruikt om *de-selectie* te ondersteunen: ernstige psychopathologie uitsluiten.',
      'Indelen in vier kleurentypes hoort bij Insights Discovery (Jung), een type-test die College 3 juist afraadt.',
    ],
    explanation:
      'Ken de exacte College 3-feiten van de **MMPI-2**: **567 items** (Akkoord/Niet akkoord) en **10 klinische schalen**, inclusief schalen tegen *faking*.',
  },
  {
    id: 'pp-ch4-19',
    chapterId: 'pers-4',
    question: 'Wat vonden **Wismeijer & Gomà-i-Freixanet (2012)** in het onderzoek naar het persoonlijkheidsprofiel van **strandwachten**?',
    options: [
      'Een verrassend nuchter profiel: laag N, laag E en hoog *Sensation Seeking*',
      'Het stereotype Baywatch-profiel: extreem hoog E en extreem hoog N',
      'Geen enkel verband tussen persoonlijkheid en het kiezen voor het beroep strandwacht',
    ],
    correctIndex: 0,
    optionExplanations: [
      'Juist! Strandwachten bleken juist **kalm en emotioneel stabiel (laag N)**, **niet extreem extravert (laag E)** en **sensatiezoekend** — geen Hollywood-cliché!',
      'Dat is exact het stereotype beeld dat het onderzoek van Wismeijer & Gomà-i-Freixanet ontkrachtte.',
      'Er kwam wel degelijk een herkenbaar, functioneel beroepsprofiel naar voren dat goed aansluit bij rustig blijven onder risicovolle omstandigheden.',
    ],
    explanation:
      'In bedrijven zijn **integriteitstests** (tegen diefstal en verzuim) de meest gebruikte persoonlijkheidstests voor selectie.',
  },
  {
    id: 'pp-ch4-20',
    chapterId: 'pers-4',
    question: 'Een cliënt hoopt op een hogere schadevergoeding na een ongeval en zet op elke vraag de ergst mogelijke klacht aan. Welk verschijnsel past hier het best?',
    options: [
      'Self-enhancement (onbewust)',
      'Fake good (sollicitatiecontext)',
      'Fake bad (bewust slechter voordoen, typisch in klinische context of bij schadeclaims)',
    ],
    correctIndex: 2,
    optionExplanations: [
      'Self-enhancement is *onbewust* te positief over jezelf denken — het tegenovergestelde van klachten bewust aandikken.',
      'Fake good betekent jezelf juist *mooier en gezonder* voordoen, wat typisch bij sollicitaties gebeurt.',
      'Klopt helemaal! **Fake bad** is bewust ernstiger klachten rapporteren dan werkelijk het geval is, typisch in klinische contexten of bij schadeclaims.',
    ],
    explanation:
      'Driehoek om nooit te vergeten: **self-enhancement** (onbewust +), **fake good** (bewust +, selectie), **fake bad** (bewust −, klinisch/claims).',
  },

  // =========================================================================
  // HOOFDSTUK 5 — pers-5 (20 vragen: 0=6, 1=7, 2=7)
  // =========================================================================
  {
    id: 'ppq-14',
    chapterId: 'pers-5',
    question: 'Volgens het **maturity principle** veranderen volwassenen gemiddeld over de tijd richting:',
    options: [
      '↑N, ↓A, ↓C',
      '↓N, ↑A, ↑C',
      '↓E, ↓O, ↑N',
    ],
    correctIndex: 1,
    optionExplanations: [
      'Dat is precies de *omgekeerde* richting — het lijkt meer op een tijdelijke dip dan op volwassen rijping (Caspi et al., 2005).',
      'Helemaal raak! Tussen vooral je 22e en 40e word je gemiddeld **minder neurotisch (↓N)**, **vriendelijker (↑A)** en **zorgvuldiger (↑C)**, én stijgt positief affect.',
      'Een daling in E en O en stijging in N past niet bij het *maturity principle* (Openheid is wisselender en daalt meestal pas op hogere leeftijd wat).',
    ],
    explanation:
      'Met de jaren worden we volgens het **maturity principle** (Caspi et al., 2005) gemiddeld **rustiger (↓N)**, **vriendelijker (↑A)** en **betrouwbaarder (↑C)**!',
  },
  {
    id: 'pp-ch5-02',
    chapterId: 'pers-5',
    question: 'Wanneer mogen psychologen pas echt spreken van **persoonlijkheidsverandering** (en niet alleen van een tijdelijk humeur of andere omgeving)?',
    options: [
      'Als de verschuiving zowel *intern* als *relatief duurzaam* is',
      'Zodra iemand van een druk klaslokaal naar een stille bibliotheek loopt',
      'Alleen als alle vijf Big Five-factoren met minstens 2 standaarddeviaties dalen',
    ],
    correctIndex: 0,
    optionExplanations: [
      'Precies! Beide eisen zijn nodig: **intern** (dus niet puur door een andere ruimte) én **relatief duurzaam** (een griepje of te veel wijn op vrijdag telt niet).',
      'Stiller worden in de bibliotheek is een puur *externe* situationele aanpassing, geen interne, duurzame persoonlijkheidsverandering.',
      'Een grens van 2 SD is veel te extreem en bestaat helemaal niet als criterium; ook kleinere duurzame interne verschuivingen tellen als verandering.',
    ],
    explanation:
      'Echte **persoonlijkheidsverandering** voldoet altijd aan twee eisen: **intern** én **relatief duurzaam**.',
  },
  {
    id: 'pp-ch5-03',
    chapterId: 'pers-5',
    question: 'Een hele jaarlaag studenten wordt tussen hun 20e en 35e gemiddeld veel minder neurotisch, maar de meest neurotische studenten van vroeger staan relatief nog steeds bovenaan. Wat zie je hier?',
    options: [
      'Hoge gemiddelde-niveaustabiliteit en lage rangordestabiliteit',
      'Zowel lage rangordestabiliteit als lage gemiddelde-niveaustabiliteit',
      'Lage gemiddelde-niveaustabiliteit (*mean-level change*) en *hoge* rangordestabiliteit',
    ],
    correctIndex: 2,
    optionExplanations: [
      'Hier zijn beide soorten precies omgedraaid: het *gemiddelde* veranderde immers sterk, terwijl de *volgorde* gelijk bleef!',
      'De volgorde binnen de groep bleef juist behouden, dus de rangordestabiliteit is hoog — niet laag.',
      'Perfect! Net als een groeiende schoolklas tussen 14 en 20 jaar: het **groepsgemiddelde schuift**, maar ieders **relatieve plek** blijft opvallend stabiel.',
    ],
    explanation:
      'Een van de belangrijkste onderscheiden in H5: **rangordestabiliteit** (positie in de groep) kan torenhoog zijn terwijl het **gemiddelde** stevig verandert!',
  },
  {
    id: 'pp-ch5-04',
    chapterId: 'pers-5',
    question: 'Welke wetmatigheid vond **Mary Rothbart (1981)** in haar onderzoek naar de **zes dimensies** van babytemperament (vanaf 3 maanden)?',
    options: [
      'Alle correlaties over tijd zijn positief, vooral *activiteitsniveau* en *glimlachen* zijn stabiel, en stabiliteit groeit met de leeftijd (9–12 mnd > 3–6 mnd)',
      'Babytemperament is in het eerste jaar volledig onstabiel en correleert zelfs negatief over tijd',
      'Lange tijdsintervallen geven altijd hogere stabiliteit dan korte tijdsintervallen',
    ],
    correctIndex: 0,
    optionExplanations: [
      'Exact de vier wetmatigheden van Rothbart! De zes dimensies zijn activiteitsniveau, glimlachen/lachen, angst, ongemak bij beperkingen, troostbaarheid en duur van oriëntatie.',
      'Juist het tegenovergestelde: alle stabiliteitscorrelaties over het eerste levensjaar waren positief.',
      'Korte intervallen leveren altijd hogere stabiliteit op dan lange intervallen — precies zoals later in het leven ook geldt.',
    ],
    explanation:
      'Bij baby’s spreken we van **temperament** (vroege, deels erfelijke verschillen in emotionaliteit en prikkelbaarheid) — Rothbarts 6 dimensies zijn een klassieker.',
  },
  {
    id: 'pp-ch5-05',
    chapterId: 'pers-5',
    question: 'Wat is een belangrijke methodologische kritiek op stabiliteitsstudies van babytemperament (zoals via vragenlijsten ingevuld door ouders)?',
    options: [
      'Baby’s kunnen na 9 maanden al zelf een Likert-vragenlijst invullen',
      'Er bestaan überhaupt geen verschillen in activiteitsniveau tussen baby’s',
      'Ouders vormen snel een vast beeld van hun kind, waardoor we deels de stabiliteit van *hun blik* meten',
    ],
    correctIndex: 2,
    optionExplanations: [
      'Jonge baby’s kunnen uiteraard nog geen zelfrapportages invullen; daarom leunt men op O-data en T-data (zoals actigrafen).',
      'Activiteitsniveau is juist een van de *meest* duidelijk zichtbare en stabiele verschillen tussen baby’s.',
      'Scherp! Daarom vullen onderzoekers in de kindertijd ouderbeoordelingen graag aan met objectieve metingen zoals **actigrafen**.',
    ],
    explanation:
      'Bij **O-data** van ouders meet een hoge correlatie tussen T1 en T2 niet alleen het kind, maar deels ook het stabiele beeld dat ouders hebben gevormd.',
  },
  {
    id: 'pp-ch5-06',
    chapterId: 'pers-5',
    question: 'In de tweelingstudie van **Saudino (2012; 304 paren)** worden activiteitsscores op twee manieren gecorreleerd. Welk onderscheid klopt?',
    options: [
      'Actigraaf × observatie op T1 = stabiliteitscoëfficiënt; actigraaf op T1 × actigraaf op T2 = validiteitscoëfficiënt',
      'Dezelfde meting op T1 en T2 = *stabiliteitscoëfficiënt*; twee verschillende metingen op hetzelfde tijdstip (actigraaf × observatie) = *validiteitscoëfficiënt*',
      'Beide correlaties worden in H5 *cohorteffecten* genoemd',
    ],
    correctIndex: 1,
    optionExplanations: [
      'Hier zijn de twee begrippen precies omgewisseld — een heel bekende tentameninstinker uit H5!',
      'Exact! **Stabiliteit** = zelfde maat over *tijd* (T1 ↔ T2). **Validiteit** = twee *verschillende* maten op *hetzelfde* moment (actigraaf ↔ observatie).',
      'Cohorteffecten gaan over de historische generatie/tijdperk waarin je opgroeit, niet over meetcorrelaties in Saudino’s tweelingstudie.',
    ],
    explanation:
      'Gouden ezelsbruggetje bij **Saudino (2012)**: *stabiliteit* kijkt **over tijd** (zelfde maat); *validiteit* kijkt **over methoden** (zelfde tijd).',
  },
  {
    id: 'pp-ch5-07',
    chapterId: 'pers-5',
    question: 'Wat laat een **transactionele** kijk op opvoeding (en bijv. de NL peuterstudie van van den Akker et al., 2010) zien?',
    options: [
      'Ouders en kind beïnvloeden elkaar wederzijds (een "tango"), en 72% van de peuters behield over één jaar hetzelfde profiel',
      'Alleen ouders beïnvloeden het kind; de persoonlijkheid van een peuter heeft nul invloed op de ouder',
      'Peuters veranderen elk jaar volledig willekeurig van profiel (0% stabiliteit)',
    ],
    correctIndex: 0,
    optionExplanations: [
      'Helemaal raak! Een vrolijke baby lokt ouderlijke extraversie uit, en ouderlijke extraversie helpt bij *effortful control* van het kind. De NL-profielen (*typisch, expressief, angstig*) waren bij 72% stabiel.',
      'Dat is een verouderde eenrichtingsvisie; transactionele modellen benadrukken juist het wederzijdse samenspel.',
      'In van den Akker et al. (2010) bleef maar liefst **72%** van de Nederlandse peuters binnen een jaar in hetzelfde profiel.',
    ],
    explanation:
      'Ontwikkeling is een **tango**: kind en ouder vormen elkaar voortdurend wederzijds (*transactioneel model*).',
  },
  {
    id: 'pp-ch5-08',
    chapterId: 'pers-5',
    question: 'Wat toonde **Dan Olweus** aan in zijn beroemde Zweedse longitudinale studie naar **pesten** op de basisschool?',
    options: [
      'Vrijwel alle pesters groeiden er zonder gevolgen overheen vóór hun 18e',
      'Slachtoffers kregen later vaker een strafblad dan pesters',
      '55% van de basisschoolpesters had op zijn 24e een strafblad, terwijl slachtoffers vooral psychologisch kwetsbaar bleven',
    ],
    correctIndex: 2,
    optionExplanations: [
      'Integendeel: Olweus vond juist een opvallend sterke continuïteit in antisociaal gedrag richting de vroege volwassenheid.',
      'Het was andersom: het criminele risico zat sterk bij de *pesters*, terwijl slachtoffers vooral angstig, onzeker en met weinig steun bleven.',
      'Exact! Ook Caspi et al. (2003, Nieuw-Zeeland) bevestigde sterke continuïteit: persoonlijkheid op 3-jarige leeftijd voorspelde al het functioneren op 26 jaar.',
    ],
    explanation:
      'Persoonlijkheidspatronen uit de kindertijd (pesters bij **Olweus**; 3-jarigen bij **Caspi et al., 2003**) werken opvallend lang door!',
  },
  {
    id: 'pp-ch5-09',
    chapterId: 'pers-5',
    question: 'Wanneer bereikt de rangordestabiliteit volgens de grote meta-analyse van **Roberts & DelVecchio (2000; 152 studies)** haar piek?',
    options: [
      'Al op 18-jarige leeftijd',
      'In de vijftiger jaren (50s), na een geleidelijke stijging door de 20s en 30s',
      'Pas na het 85e levensjaar',
    ],
    correctIndex: 1,
    optionExplanations: [
      'Op 18-jarige leeftijd zit persoonlijkheid juist nog volop in beweging en ligt de rangordeconsistentie veel lager dan in de middelbare leeftijd.',
      'Helemaal goed! De meta-analyse van 152 longitudinale studies toont een mooi stijgende lijn die piekt in de **50s** — dus zeker niet al "in beton gegoten" op je 30e!',
      'Bij Roberts & DelVecchio piekt de lijn al rond de vijftiger jaren (en Specht et al. ziet bij vier trekken daarna zelfs een lichte daling).',
    ],
    explanation:
      'Een hoopvolle uitkomst van **Roberts & DelVecchio (2000)**: consistentie stijgt veel langer dan tot je 30e en piekt pas in de **50s**.',
  },
  {
    id: 'pp-ch5-10',
    chapterId: 'pers-5',
    question: 'Hoe verfijnen **Specht et al. (2011; 15.000 Duitsers van 16–82 jaar)** het beeld van stabiliteit op latere leeftijd?',
    options: [
      'Alle vijf de Big Five-trekken dalen scherp na het 30e levensjaar',
      'Alle vijf de trekken blijven exact vlak tussen 16 en 82 jaar',
      'Vier trekken volgen een omgekeerde U-vorm (piek rond 40–60), maar *alleen Consciëntieusheid* stijgt lineair door op hoge leeftijd',
    ],
    correctIndex: 2,
    optionExplanations: [
      'Tussen 16 en 40–60 stijgt de stabiliteit juist — van een scherpe daling na het 30e is geen sprake.',
      'De data lieten duidelijke leeftijdsgebonden curven zien over de levensspanne van 16 tot 82 jaar.',
      'Precies het beroemde detail uit H5! Een klassieke tentamenvraag: **4 trekken = omgekeerde U**, **Consciëntieusheid = lineair stijgend** tot op hoge leeftijd.',
    ],
    explanation:
      'Vergelijk steeds beide topstudies: **Roberts & DelVecchio (2000)** = stijging tot piek in 50s; **Specht et al. (2011)** = 4× omgekeerde U, **alleen C blijft lineair stijgen**!',
  },
  {
    id: 'pp-ch5-11',
    chapterId: 'pers-5',
    question: 'Wat wordt bedoeld met de **adolescentiedip** (*Soto et al., 2011*)?',
    options: [
      'Een tijdelijke daling in vooral Agreeableness, Conscientiousness en scherp in Extraversion tijdens de puberteit',
      'Het blijvend kelderen van het IQ tussen 12 en 18 jaar',
      'Een plotselinge daling van Neuroticisme tot nul aan het begin van de middelbare school',
    ],
    correctIndex: 0,
    optionExplanations: [
      'Klopt! Vóórdat het *maturity principle* inzet, zakken A, C en E in de adolescentie tijdelijk wat weg — een herkenbaar patroon bij pubers.',
      'De adolescentiedip gaat over persoonlijkheidstrekken (mean-level veranderingen), niet over intelligentie of IQ.',
      'Neuroticisme daalt juist *niet* tot nul in de puberteit; bij veel adolescenten (en vooral meisjes) stijgt emotionele kwetsbaarheid dan juist tijdelijk.',
    ],
    explanation:
      'Eerst de **adolescentiedip** (*Soto et al., 2011*), daarna in de volwassenheid het **maturity principle** (↓N, ↑A, ↑C)!',
  },
  {
    id: 'pp-ch5-12',
    chapterId: 'pers-5',
    question: 'Wat concludeerde de grote review van **Roberts et al. (2017; 207 studies)** over de invloed van **therapie** op persoonlijkheid?',
    options: [
      'Therapie heeft geen enkel meetbaar effect op stabiele persoonlijkheidstrekken',
      'Therapie levert duurzame stijgingen op, vooral in *Emotionele Stabiliteit* en *Extraversie*',
      'Alleen Openness stijgt door therapie; Emotionele Stabiliteit daalt zelfs',
    ],
    correctIndex: 1,
    optionExplanations: [
      'Met 207 studies toonde deze review juist verrassend overtuigende en blijvende persoonlijkheidsveranderingen na psychotherapie aan.',
      'Precies! Therapie helpt mensen echt duurzame stappen te zetten, vooral richting meer **Emotionele Stabiliteit (↓N)** en **Extraversie (↑E)**.',
      'Emotionele Stabiliteit stijgt juist het sterkst door therapie — precies het doel waar veel cliënten hulp voor zoeken.',
    ],
    explanation:
      'Goed nieuws uit **Roberts et al. (2017)**: persoonlijkheid is echt plastischer dan oude mythen beweerden — therapie werkt blijvend door!',
  },
  {
    id: 'pp-ch5-13',
    chapterId: 'pers-5',
    question: 'Hoe verschillen **Five-Factor Theory (FFT, McCrae & Costa)** en **Social Investment Theory (SIT, Roberts et al., 2005)** in hun verklaring voor het *maturity principle*?',
    options: [
      'FFT kiest voor sociale rollen (*nurture*); SIT kiest voor puur biologische rijping (*nature*)',
      'Beide ontkennen dat volwassenen überhaupt gemiddeld rijpen met de jaren',
      'FFT kiest voor *nature* (genetisch/biologisch voorgeprogrammeerd); SIT kiest voor *nurture* (volwassen rollen zoals werk, huwelijk en ouderschap)',
    ],
    correctIndex: 2,
    optionExplanations: [
      'Hier zijn beide theorieën precies omgewisseld! Costa & McCrae’s FFT is het biologische kamp, terwijl Roberts’ SIT de nadruk legt op sociale rollen.',
      'Allebei de theorieën erkennen het *maturity principle* als een robuust feit — ze verschillen alleen over het *waarom* ervan.',
      'Helemaal raak! **FFT** = intrinsieke biologische rijping (*nature*); **SIT** = nieuwe volwassen rollen belonen betrouwbaar, rijp gedrag (*nurture*).',
    ],
    explanation:
      'De waarheid ligt genuanceerd: erfelijkheid piekt in de adolescentie, terwijl de omgeving in de vroege volwassenheid extra sterk meespeelt.',
  },
  {
    id: 'pp-ch5-14',
    chapterId: 'pers-5',
    question: 'Wat vonden **den Boer et al. (2019; 900 Nederlandse deelnemers)** toen zij een directe toets deden op de *Social Investment Theory* (SIT)?',
    options: [
      'Geen simpel verschil in persoonlijkheidsrijping tussen werkende en niet-werkende studenten',
      'Werkende studenten werden binnen één maand 100% consciëntieus',
      'Niet-werkende studenten scoorden veel lager op erfelijkheid dan werkende studenten',
    ],
    correctIndex: 0,
    optionExplanations: [
      'Juist! Een mooie Nederlandse nuance bij de SIT: alleen de overgang naar werk was in deze studie niet automatisch genoeg om een groot simpel verschil te zien.',
      'Zulke extreme en onmiddellijke veranderingen bestaan niet in persoonlijkheidsonderzoek; rijping verloopt geleidelijk en genuanceerd.',
      'Erfelijkheid is een eigenschap op populatieniveau binnen een bepaalde omgeving/leeftijdsfase, geen directe maat die zo tussen twee studentengroepen verschilt.',
    ],
    explanation:
      'Den Boer et al. (2019) herinnert ons eraan om het debat tussen **FFT (*nature*)** en **SIT (*nurture*)** genuanceerd te blijven bekijken.',
  },
  {
    id: 'pp-ch5-15',
    chapterId: 'pers-5',
    question: 'Volgens **Michael Kernis** moet je bij zelfbeeld onderscheid maken tussen *level* (niveau) en *variability* (schommeling). Welke combinatie is bij stress het **kwetsbaarst** voor depressie?',
    options: [
      'Een hoog én heel stabiel zelfbeeld',
      'Een *hoog maar wankel* (sterk schommelend) zelfbeeld',
      'Het niveau speelt geen rol en variabiliteit kan nooit gemeten worden',
    ],
    correctIndex: 1,
    optionExplanations: [
      'Een hoog en *stabiel* zelfbeeld fungeert juist als buffer tegen kritiek en tegenslag.',
      'Precies! Mensen met een **hoog maar instabiel** zelfbeeld (*high variability*) raken veel harder geraakt door kritiek of stress en zijn kwetsbaarder voor depressie.',
      'Kernis toonde juist aan dat *variability* uitstekend te meten is via herhaalde dagelijkse metingen en een belangrijke eigen voorspeller vormt.',
    ],
    explanation:
      'Onthoud Kernis’ dubbele lens op zelfwaardering: kijk niet alleen naar **hoe hoog** iemands zelfbeeld gemiddeld is (*level*), maar ook **hoe stabiel** (*variability*)!',
  },
  {
    id: 'pp-ch5-16',
    chapterId: 'pers-5',
    question: 'In de beroemde **Mills College-studie** (Helson) stegen werkende moeders, gescheiden moeders en niet-moeders sterk op onafhankelijkheid — traditionele huisvrouwen niet. Welke methodologische valkuil moet je op het tentamen altijd noemen?',
    options: [
      'Het onderzoek gebruikte alleen fysiologische EEG-maten',
      'Het was een gerandomiseerd experiment waarbij vrouwen willekeurig een echtscheiding kregen toegewezen',
      'Het is *correlationeel* onderzoek: we weten niet of de *rol* de vrouwen veranderde (*socialisatie*) of dat onafhankelijkere vrouwen eerder voor werk kozen (*selectie*)',
    ],
    correctIndex: 2,
    optionExplanations: [
      'De Mills College-studie volgde vrouwen longitudinaal met persoonlijkheidsvragenlijsten en levensdata — niet alleen met EEG.',
      'Dat zou ethisch totaal onmogelijk zijn; vrouwen kozen uiteraard zelf hun levenspad en rollen.',
      'Helemaal raak! Bij levensloopstudies zonder randomisatie blijven **selectie-effecten** en **socialisatie-effecten** lastig uit elkaar te houden.',
    ],
    explanation:
      'Examtip uit H5/College 2: zodra je *Mills College* ziet, roep je meteen **correlationele beperking (*selectie vs. socialisatie*)**!',
  },
  {
    id: 'pp-ch5-17',
    chapterId: 'pers-5',
    question: 'Wat is de kern van de discussie tussen **Twenge & Campbell** en critici zoals **Donnellan et al. (2009)** over **cohorteffecten** (College 2 & H5)?',
    options: [
      'Twenge claimde een stijgende "narcisme-epidemie" door het tijdperk/cohort, maar Donnellan et al. (2009) vonden slechts een verwaarloosbaar effect',
      'Beide groepen vonden dat oudere generaties veel narcistischer zijn dan studenten nu',
      'Twenge onderzocht alleen babytemperament volgens Rothbart en geen cohorteffecten',
    ],
    correctIndex: 0,
    optionExplanations: [
      'Exact! Veranderende vrouwenrollen en cultuur geven wel degelijk cohorteffecten (zoals schommelingen in assertiviteit), maar de "narcisme-epidemie" bleek volgens critici vooral een leeftijdsfase-effect en verwaarloosbaar klein.',
      'Dat spreekt de hele discussie tegen: het debat ging juist over de bewering dat *jongere* generaties hoger op narcisme en zelfwaardering zouden scoren.',
      'Jean Twenge is juist bekend van onderzoek naar **cohorteffecten** (tijdperk van opgroeien), zoals vrouwelijke assertiviteit en zelfwaardering.',
    ],
    explanation:
      '**Cohorteffect** = verschil door het *tijdperk* waarin je opgroeit, niet simpelweg door je biologische leeftijd. Blijf altijd kritisch op spectaculaire generatieclaims!',
  },
  {
    id: 'pp-ch5-18',
    chapterId: 'pers-5',
    question: 'Sanne is als trek duidelijk introvert, maar geeft op woensdag een enthousiast college en lacht vrijdag uitbundig op een verjaardag. Hoe lost **William Fleeson** deze schijnbare tegenstelling op?',
    options: [
      'Door te stellen dat introversie helemaal niet bestaat als stabiele trek',
      'Met *density distributions of states*: binnen één persoon schommelt gedrag evenveel als tussen mensen, maar rond een eigen stabiel gemiddelde',
      'Door het *Barnum-effect* toe te passen op Sannes vriendinnen',
    ],
    correctIndex: 1,
    optionExplanations: [
      'Fleeson schaft trekken juist *niet* af: hij laat precies zien hoe een stabiel trek-gemiddelde en wisselende toestanden prachtig samengaan.',
      'Geniaal model en precies goed! *Within-person variability* over twee weken is ongeveer even groot als *between-person variability*, maar iedereen draait rond een eigen vast centraal punt.',
      'Het Barnum-effect verklaart herkenbaarheid van vage horoscopen en type-tests (H2/H4), niet Fleesons meting van dagelijkse persoonlijkheidstoestanden.',
    ],
    explanation:
      'Met **density distributions of states** verzoent **Fleeson** het persoon–situatiedebat: zowel *veranderlijke states* als een *stabiele trek* zijn echt!',
  },
  {
    id: 'pp-ch5-19',
    chapterId: 'pers-5',
    question: 'Zo’n 80% van de studenten wil bewust iets aan zijn of haar persoonlijkheid veranderen (*volitional personality change*). Welke **drie voorwaarden** (Hennecke et al., 2014) bepalen of dat *bottom-up* lukt?',
    options: [
      'Alleen een dure coach, een MBTI-type en een vast woonadres',
      'Hoge erfelijkheid, een sterke situatie en volledige afwezigheid van stress',
      'De verandering is (1) wenselijk/nuttig, (2) haalbaar en wordt (3) herhaaldelijk geoefend',
    ],
    correctIndex: 2,
    optionExplanations: [
      'MBTI-types worden in H4/College 3 juist afgeraden, en externe voorwaarden zoals een vast woonadres behoren niet tot de drie eisen van Hennecke et al.',
      'Hoge erfelijkheid en nul stress zijn geen praktische veranderingsvoorwaarden — gedragsverandering werkt juist via kleine dagelijkse gewoonten.',
      'Helemaal raak! *"Fake it until you make it"* in kleine haalbare dagelijkse *states*, totdat het nieuwe gedrag vanzelf een gewoonte en trek wordt.',
    ],
    explanation:
      '**Volitional change** werkt *bottom-up*: kies iets **(1) wenselijks**, houd het **(2) haalbaar** en **(3) oefen het herhaaldelijk**!',
  },
  {
    id: 'pp-ch5-20',
    chapterId: 'pers-5',
    question: 'Hoe ontwikkelen **sensatiezucht** en **impulsiviteit** zich gemiddeld over de jeugd, én wat vonden **Caspi & Herbener (1990)** over romantische partners?',
    options: [
      'Beide stijgen lineair door tot het 80e levensjaar; ongelijke partners houden elkaar het stabielst',
      'Sensatiezucht piekt in de tienerjaren en daalt daarna; impulsiviteit daalt al vanaf 12 jaar; op elkaar lijkende partners houden persoonlijkheid extra stabiel',
      'Impulsiviteit piekt pas in de 50s; partners hebben nul effect op stabiliteit',
    ],
    correctIndex: 1,
    optionExplanations: [
      'Dat klopt op geen van beide punten: zowel sensatiezucht als impulsiviteit daalt na de jeugd, en juist *gelijksoortige* partners versterken stabiliteit.',
      'Precies! Een mooi overzichtelijk trio aan feiten uit H5: piek sensatiezucht in tienerjaren, daling impulsiviteit vanaf 12, en stabielere persoonlijkheid bij gelijke partners (*Caspi & Herbener*).',
      'Impulsiviteit piekt beslist niet in de 50s (dat is de piek van rangordestabiliteit bij Roberts & DelVecchio), en partnerkeuze speelt wel degelijk een stabiliserende rol.',
    ],
    explanation:
      'Gelijke partners bevestigen elkaars patronen en omgeving (*selectie* + *socialisatie*), wat volgens **Caspi & Herbener (1990)** extra stabiliteit geeft.',
  },
];
