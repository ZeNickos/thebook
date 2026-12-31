// Official English Exam Concepts List — Philosophy of Psychology (RUG)
// All 133 terms from Sessions 1–5 with warm, friendly Dutch explanations + concrete examples.
// Note from lecturer (Session 3): "I will not ask questions about the article on biopower" (Johnson, 2008).

export const philPsyExamTerms = [
  {
    "term": "(Epistemological) Rationalism",
    "aliases": [
      "Epistemological Rationalism",
      "epistemologisch rationalisme"
    ],
    "session": 1,
    "chapterId": "phil-1",
    "definition": "De opvatting dat rede en niet-empirische evaluatiecriteria (zoals eenvoud, coherentie, gedachte-experimenten) een wezenlijke rol spelen bij kennisverwerving en theoriekeuze.",
    "friendlyExplanation": "Stel dat je alleen maar zou vertrouwen op wat je met je ogen ziet en meet. Toch merk je in de wetenschap dat we ook ons *gezonde verstand*, logica en schoonheidscriteria (zoals eenvoud en samenhang) gebruiken om te kiezen welke theorie het sterkst is. **Epistemological rationalism** zegt precies dat: naast data speelt ons *denkvermogen* en niet-empirische criteria een onmisbare rol bij kennis verwerven.",
    "example": "Wanneer twee psychologische theorieën allebei bij dezelfde data passen, kiezen onderzoekers vaak de *eenvoudigste* en meest *consistente* theorie (Kuhn’s *epistemic values*), of gebruiken ze een gedachte-experiment."
  },
  {
    "term": "A posteriori vs. a priori",
    "aliases": [
      "a posteriori",
      "a priori"
    ],
    "session": 1,
    "chapterId": "phil-1",
    "definition": "*A posteriori* = kennis op basis van ervaring/observatie (psychologie); *a priori* = kennis onafhankelijk van ervaring (logica, definities).",
    "friendlyExplanation": "Dit is een heel fijn duo om in je hoofd te parkeren! **A posteriori** betekent letterlijk \"ná de ervaring\": je moet eerst kijken, meten of een experiment doen om het te weten. **A priori** betekent \"vóór de ervaring\": je kunt het puur door nadenken of door de betekenis van woorden weten, zonder één proefpersoon te zien.",
    "example": "*\"Angst verlaagt het werkgeheugen\"* is **a posteriori** (dat moet je testen!). *\"Alle vrijgezellen zijn ongetrouwd\"* is **a priori** (dat weet je meteen uit de definitie)."
  },
  {
    "term": "Abduction",
    "aliases": [
      "abductie"
    ],
    "session": 1,
    "chapterId": "phil-1",
    "definition": "Redeneervorm die de beste verklaring voor een waarneming kiest (*Inference to the Best Explanation*); ampliatief en *defeasible*.",
    "friendlyExplanation": "Abductie is eigenlijk detective-denken! Je ziet een opvallend spoor of patroon, en je vraagt je af: *\"welke verklaring maakt dit het allerbeste begrijpelijk?\"* Het is superbruikbaar in de psychologie, maar let op: het is **ampliatief** en **defeasible** — een nieuwe aanwijzing kan jouw verklaring later altijd nog onderuit halen.",
    "example": "Je ziet dat studenten na een nacht doorhalen slecht scoren op een geheugentest. Je vermoedt: *\"waarschijnlijk verstoort slaaptekort de REM-consolidatie.\"* (Lijkt op *affirming the consequent*, maar is als hypothese heel waardevol!)"
  },
  {
    "term": "Analogy",
    "aliases": [
      "analogical"
    ],
    "session": 1,
    "chapterId": "phil-1",
    "definition": "Eigenschappen overdragen van een bekend brondomein (*source domain*) naar een doeldomein (*target domain*) op basis van relevante overeenkomsten.",
    "friendlyExplanation": "Als iets ingewikkeld is, vergelijken mensen het graag met iets bekends. Bij een **analogy** neem je eigenschappen uit een bekend domein (*source domain*) en pas je ze toe op iets nieuws (*target domain*). Dat werkt geweldig zolang de overeenkomst *echt relevant* is — anders ontstaat een *faulty analogy*.",
    "example": "Het menselijk brein vergelijken met een computer (werkgeheugen ≈ RAM). Handig als beeld, maar riskant als je denkt dat mensen letterlijk \"geprogrammeerd\" worden zoals laptops!"
  },
  {
    "term": "Analyticity (Quine)",
    "aliases": [
      "Analycity",
      "Analyticity"
    ],
    "session": 1,
    "chapterId": "phil-1",
    "definition": "Het idee van een vlijmscherpe scheiding tussen waarheid puur door betekenis (*analytic*) en waarheid door feiten (*synthetic*) — door Quine (1951/1961) bekritiseerd als circulair.",
    "friendlyExplanation": "Vroeger dachten filosofen dat er een keiharde scheidslijn lag tussen zinnen die waar zijn *puur door taal* (**analytic**) en zinnen die waar zijn *door feiten* (**synthetic**). **Quine (1951/1961)** prikte dat in *Two Dogmas* rustig door: als je probeert \"analytic\" precies te definiëren (bijv. via synoniemen), draai je steeds in een kringetje rond!",
    "example": "Probeer maar eens uit te leggen waarom *\"een vrijgezel is ongetrouwd\"* analytic is: je zegt \"het zijn synoniemen\", maar hoe weet je dat? Omdat ze verwisselbaar zijn *salva veritate*... en zo kom je weer bij het begin uit."
  },
  {
    "term": "Analytic & synthetic statements",
    "aliases": [
      "analytic statements",
      "synthetic statements",
      "analytic statement",
      "synthetic statement"
    ],
    "session": 1,
    "chapterId": "phil-1",
    "definition": "*Analytic* = waar puur door definitie (*\"all bachelors are unmarried\"*); *synthetic* = waar/onwaar door hoe de echte wereld in elkaar zit.",
    "friendlyExplanation": "Even rustig naast elkaar: een **analytic statement** is waar puur dankzij de betekenis van de woorden — ontkennen voelt als een interne tegenspraak. Een **synthetic statement** vertelt je echt iets *nieuws* over de wereld, en je moet empirisch checken of het klopt.",
    "example": "Slide-voorbeelden: *\"A person with amnesia suffers from memory loss\"* = **analytic**. *\"Children who receive more parental encouragement have higher self-esteem\"* = **synthetic**."
  },
  {
    "term": "Sound vs. valid, cogent; premise, conclusion",
    "aliases": [
      "cogent",
      "sound vs. valid",
      "premise",
      "conclusion"
    ],
    "session": 1,
    "chapterId": "phil-1",
    "definition": "Deductie: *valid* (geldige vorm) vs. *sound* (valid + ware premissen). Inductie: *cogent* (sterk inductief argument met ware premissen). Elke redenering bestaat uit *premissen* en een *conclusion*.",
    "friendlyExplanation": "Elke redenering bestaat uit onderbouwende beweringen (**premises**) en een eindpunt (**conclusion**). Bij *deductie* kijk je eerst of de vorm klopt (**valid**: als de premissen waar *zouden* zijn, móét de conclusie volgen) en daarna of de premissen echt waar zijn (**sound** = valid + ware premissen). Bij *inductie* bestaat geen 100% garantie, dus heet het sterkste compliment **cogent** (sterke redenering + ware premissen!).",
    "example": "*\"Alle katten vliegen; Minoes is een kat; dus Minoes vliegt\"* is **valid** (de vorm klopt!), maar **niet sound** (de eerste premisse is onzin!)."
  },
  {
    "term": "Concepts",
    "aliases": [
      "concept"
    ],
    "session": 1,
    "chapterId": "phil-2",
    "definition": "Bij Wittgenstein geen opgeslagen mentale objecten in het brein, maar talige gewoonten en categorieën ingebed in menselijk gebruik en praktijken.",
    "friendlyExplanation": "In de cognitiewetenschap leer je vaak dat een **concept** een soort laatje of dossier in je brein is. Maar de latere **Wittgenstein** (en Racine) zegt: een concept is eigenlijk een *talige gewoonte* die leeft in hoe mensen woorden in het dagelijks leven gebruiken. Zo kom je niet in de war als je probeert te \"zien\" waar een concept in het brein zit.",
    "example": "Denk aan *vriendschap*: je begrijpt het concept niet door een hersenscan te maken, maar door te zien hoe mensen vrienden noemen, troosten, helpen en vertrouwen."
  },
  {
    "term": "Contingent vs. necessary",
    "aliases": [
      "contingent",
      "necessary"
    ],
    "session": 1,
    "chapterId": "phil-1",
    "definition": "*Contingent* = had ook anders kunnen zijn (empirische feiten); *necessary* = moet logisch wel zo zijn (logische waarheden).",
    "friendlyExplanation": "Iets is **necessary** (noodzakelijk) als het logisch *niet anders kan* — het tegenovergestelde is ondenkbaar. Iets is **contingent** (toevallig/feitelijk) als het nu toevallig zo is, maar in principe ook anders had kunnen zijn.",
    "example": "*\"Een driehoek heeft drie hoeken\"* is **necessary**. *\"De meeste studenten drinken graag koffie tijdens het studeren\"* is **contingent** (dat hadden ze ook niet kunnen doen!)."
  },
  {
    "term": "Deduction",
    "aliases": [
      "deductie"
    ],
    "session": 1,
    "chapterId": "phil-1",
    "definition": "Niet-ampliatieve, monotone redeneervorm: als de premissen waar zijn, móét de conclusie noodzakelijk waar zijn.",
    "friendlyExplanation": "Deductie is het meest \"waterdichte\" type argument: er wordt **geen** nieuwe informatie verzonnen (*niet-ampliatief*) en nieuwe feiten kunnen een geldige deductieve conclusie nooit omverwerpen (*monotoon*). Als je startpunten waar zijn, is het eindpunt 100% gegarandeerd waar.",
    "example": "Slide-voorbeeld: *\"Alle kinderen zijn sterfelijk; Jeremy is een kind; dus Jeremy is sterfelijk.\"* Geen millimeter twijfel mogelijk!"
  },
  {
    "term": "Epistemology",
    "aliases": [
      "epistemologie"
    ],
    "session": 1,
    "chapterId": "phil-1",
    "definition": "De studie van kennis: hoe we dingen weten, wat als goed bewijs geldt en hoe kennis tot stand komt.",
    "friendlyExplanation": "Een duur Grieks woord (*episteme* = kennis), maar de vraag is supermenselijk: **hoe weten we eigenlijk wat we denken te weten?** Welke methoden zijn betrouwbaar? Wat telt als \"goed bewijs\"? In dit vak komt epistemologie in élke sessie terug naast *ontology* (wat bestaat er?).",
    "example": "Tentamen-ezelsbruggetje: **Ontologie** = *wat is er?* · **Epistemologie** = *hoe komen we erachter?*"
  },
  {
    "term": "Ethics",
    "aliases": [
      "ethiek"
    ],
    "session": 1,
    "chapterId": "phil-1",
    "definition": "Normatieve vragen over goed handelen, waarden en verantwoordelijkheid — ook in probleemkeuze en klinische praktijk.",
    "friendlyExplanation": "**Ethics** gaat over waarden: wat is goed, eerlijk en zorgvuldig om te doen — zowel in onderzoek als in therapie? Zelfs de keuze *welk* onderwerp we onderzoeken (en waar subsidie heen gaat!) is al een ethische keuze, niet alleen een neutrale feitenkwestie.",
    "example": "Waarom geven we veel geld aan onderzoek naar sportprestaties in plaats van aan autismezorg? Of waarom moet een therapeut iemands cultuur respecteren als *doel op zich* (Willemsen)?"
  },
  {
    "term": "Everyday human practices",
    "aliases": [
      "everyday human practice"
    ],
    "session": 1,
    "chapterId": "phil-2",
    "definition": "De alledaagse sociale activiteiten waarin psychologische woorden (zoals geloven, herinneren, bang zijn) hun oorspronkelijke betekenis krijgen.",
    "friendlyExplanation": "Dit zijn gewoon alle alledaagse dingen die mensen samen doen: een belofte houden, een grapje maken, troosten, afspreken, ruziemaken. Volgens Wittgenstein en Racine krijgen woorden als *geloof*, *intentie* en *herinnering* precies **daar** hun betekenis — en niet in een geïsoleerd lab.",
    "example": "Als je buurman zijn hark pakt in de herfst, begrijpen we in gewone menselijke praktijken dat hij bladeren gaat harken — al zou hij stiekem ook een eekhoorn kunnen wegjagen!"
  },
  {
    "term": "Fact vs. norm",
    "aliases": [
      "is vs. ought"
    ],
    "session": 1,
    "chapterId": "phil-1",
    "definition": "Onderscheid tussen beschrijvende feiten (*is*, empirische psychologie) en voorschrijvende normen (*ought*, logica, rationaliteit, ethiek).",
    "friendlyExplanation": "Een **fact** (*is*) beschrijft hoe de wereld feitelijk werkt; een **norm** (*ought*) zegt hoe dingen *zouden moeten* zijn (bijvoorbeeld wat goed redeneren of goede zorg is). De oude *Received View* probeerde psychologie aan de feitenkant en filosofie aan de normenkant op te sluiten — maar in het echt lopen ze door elkaar!",
    "example": "Dat mensen vaak last hebben van *confirmation bias* is een **fact**. Dat een wetenschapper alternatieven *hoort* te onderzoeken is een **norm**."
  },
  {
    "term": "Fallacies of argumentation",
    "aliases": [
      "fallacy",
      "fallacies",
      "drogredenen"
    ],
    "session": 1,
    "chapterId": "phil-1",
    "definition": "Argumenten die goed of geldig *lijken* maar dat niet zijn — formeel (*affirming the consequent*) of informeel (*equivocation*, *ad hominem*, *straw man*, *slippery slope*).",
    "friendlyExplanation": "Volgens Hamblin is een **fallacy** (drogreden) *\"een argument dat goed of geldig lijkt, maar dat niet is.\"* Je hebt **formele** drogredenen (fout in de structuur, zoals *affirming the consequent*) en **informele** drogredenen (fout in inhoud/taal, zoals *straw man*, *ad hominem*, *equivocation* of *slippery slope*). Let op Walton’s nuance: sommige informele vuistregels zijn in de juiste context toch nuttig!",
    "example": "*\"Therapy helps discover your true feelings. Truth is objective. Therefore therapy reveals objective reality.\"* → **equivocation** (het woord *true/truth* wisselt stiekem van betekenis!)."
  },
  {
    "term": "Familiar concepts – unfamiliar ways",
    "aliases": [
      "unfamiliar ways",
      "familiar concepts"
    ],
    "session": 1,
    "chapterId": "phil-2",
    "definition": "Racine’s waarschuwing: onderzoekers die alledaagse woorden (zoals *rational* of *belief*) op een ongebruikelijke manier gebruiken, moeten dat expliciet rechtvaardigen.",
    "friendlyExplanation": "Psychologen gebruiken vaak vertrouwde woorden uit het dagelijks leven (zoals *rational*, *belief*, *memory* of *empathy*), maar geven ze in een labexperiment ineens een héél smalle of vreemde betekenis. Racine’s redelijke verzoek: prima als je een woord oprekt — **maar leg het eerlijk uit en rechtvaardig waarom!**",
    "example": "In baby-onderzoek wordt \"langer kijken naar speelgoed\" soms meteen *\"understanding false beliefs\"* genoemd, terwijl dat in het dagelijks leven veel meer inhoudt."
  },
  {
    "term": "Grammatical vs. empirical issues",
    "aliases": [
      "grammatical issues",
      "empirical issues",
      "grammatical question",
      "empirical question"
    ],
    "session": 1,
    "chapterId": "phil-2",
    "definition": "*Grammatical* (conceptueel) = wat telt als X (regels van woordgebruik); *empirical* = feitelijke eigenschappen van X in de wereld.",
    "friendlyExplanation": "Hier schrikken studenten soms van het woord *grammatical*, maar haal opgelucht adem: het gaat *niet* om d’s en t’s! **Grammatical (conceptueel)** betekent: *wat rekenen we volgens onze taalregels tot X?* **Empirical** betekent: *welke feitelijke eigenschappen heeft X in de wereld?*",
    "example": "*\"Heeft een pasgeboren baby al gedachten?\"* klinkt empirisch, maar bevat eerst een **grammatical** vraag: *wat noemen wij eigenlijk \"gedachten\" bij iemand die nog niet praat?*"
  },
  {
    "term": "Induction",
    "aliases": [
      "inductie"
    ],
    "session": 1,
    "chapterId": "phil-1",
    "definition": "Ampliatieve, niet-monotone (*defeasible*) redeneervorm die vanuit geobserveerde patronen generaliseert naar een algemene regel.",
    "friendlyExplanation": "Inductie is het kloppend hart van wetenschappelijk onderzoek: je kijkt naar een groep voorbeelden (*een patroon*) en trekt dat voorzichtig door naar een algemene regel. Het voegt echte nieuwe kennis toe (*ampliatief*), maar blijft altijd **herroepbaar** (*defeasible*): één zwarte zwaan kan de regel \"alle zwanen zijn wit\" breken!",
    "example": "Slide-voorbeeld: *\"Proefpersonen met slaaptekort scoorden lager op geheugentests → dus slaaptekort verslechtert het geheugen.\"*"
  },
  {
    "term": "Inference to the best explanation (IBE)",
    "aliases": [
      "inference to the best explanation",
      "IBE",
      "justification"
    ],
    "session": 1,
    "chapterId": "phil-1",
    "definition": "Ander woord voor *abduction*: een hypothese rechtvaardigen omdat die de waargenomen feiten beter verklaart dan alternatieven.",
    "friendlyExplanation": "Dit is gewoon de sjieke naam voor **abduction**: uit een stapel mogelijke verklaringen kies je degene die het meest logisch, eenvoudig en volledig uitlegt wat je ziet. In de klinische psychologie en geneeskunde doe je dit de hele dag!",
    "example": "Een cliënt slaapt slecht, is somber en heeft nergens zin in. Een psycholoog zoekt met *IBE* naar de meest passende verklaring (let op: altijd checken of het niet ook iets lichamelijks of rouw is!)."
  },
  {
    "term": "Logical empiricism",
    "aliases": [
      "Logical Positivism",
      "Neo-Positivism"
    ],
    "session": 1,
    "chapterId": "phil-1",
    "definition": "Stroming (1930–1960, o.a. Carnap, Hempel) die zinvolle kennis beperkte tot logica en direct verifieerbare observaties (*Received View*).",
    "friendlyExplanation": "Tussen ca. 1930 en 1960 was dit dé dominante wetenschapsfilosofie (Carnap, Hempel, Feigl). Ze wilden alle \"vage metafysica\" opruimen: alleen logisch kloppende en direct *zintuiglijk controleerbare* uitspraken mochten meedoen. Mooi ideaal — maar Quine en Kuhn lieten zien dat echte wetenschap veel rommeliger en menselijker werkt.",
    "example": "Het *behaviorisme* sloot er naadloos op aan: alleen zichtbaar gedrag tellen, en alles \"in het hoofd\" even negeren!"
  },
  {
    "term": "Logical priority vs. temporal priority",
    "aliases": [
      "logical priority",
      "temporal priority",
      "logische prioriteit",
      "temporele prioriteit"
    ],
    "session": 1,
    "chapterId": "phil-2",
    "definition": "Weten *wat* X betekent gaat *logisch* vooraf aan meten — ook als data *temporeel* (in de tijd) al eerder zijn verzameld.",
    "friendlyExplanation": "**Temporele prioriteit** gaat over de klok: wat gebeurde *eerder in de tijd*? **Logische prioriteit** gaat over begrip: wat moet *eerst helder zijn* voordat een andere uitspraak betekenis heeft? Zelfs als je data al gisteren hebt verzameld, gaat de vraag *\"wat meten we hier eigenlijk?\"* er **logisch** nog altijd aan vooraf.",
    "example": "Je kunt duizend vragenlijsten afnemen (eerst in de tijd), maar zonder heldere betekenis van *self-esteem* (logisch eerst!) weet je nog niet wat je cijfers zeggen."
  },
  {
    "term": "Logical structure",
    "session": 1,
    "chapterId": "phil-1",
    "definition": "De abstracte opbouw van een argument (hoe premissen naar een conclusie leiden), los van of de inhoud in het echt waar is.",
    "friendlyExplanation": "De **logical structure** is het skelet van een argument: de manier waarop premissen aan elkaar gekoppeld zijn om een conclusie te dragen. Je kunt het skelet checken *zonder* eerst te weten of elk los feitje waar is.",
    "example": "*\"Als A dan B; A; dus B\"* (*modus ponens*) heeft altijd een sterke logische structuur, ongeacht of A gaat over regen of over dopamine."
  },
  {
    "term": "Meaningfulness & coherence",
    "aliases": [
      "meaningfulness",
      "coherence"
    ],
    "session": 1,
    "chapterId": "phil-2",
    "definition": "Eerst nagaan of een claim conceptueel zinvol en intern consistent (*coherent*) is voordat je hem empirisch gaat testen.",
    "friendlyExplanation": "Voordat je een onderzoekshypothese gaat testen met statistiek, moet je checken of ze überhaupt **zinvol** (*meaningful*) is en **niet met zichzelf in tegenspraak** (*coherent*). Met een verwarde zin kun je immers geen verstandig experiment draaien!",
    "example": "*\"De amygdala voelt spijt over gisteren\"* is misschien pakkend geschreven, maar conceptueel incoherent als je het letterlijk bedoelt (*mereological fallacy*)."
  },
  {
    "term": "Metaphysics",
    "aliases": [
      "metafysica"
    ],
    "session": 1,
    "chapterId": "phil-1",
    "definition": "De tak van de filosofie die onderzoekt wat de fundamentele aard van de werkelijkheid is (waar *ontology* deel van uitmaakt).",
    "friendlyExplanation": "**Metaphysics** klinkt zweverig, maar het is gewoon de brede tak van de filosofie die de allergrootste vragen over de werkelijkheid stelt: wat bestaat er fundamenteel? Hoe werkt causaliteit? Hoe verhouden geest en lichaam zich tot elkaar? *Ontology* is daar het belangrijkste onderdeel van voor dit vak.",
    "example": "De klassieke vraag of \"de geest\" losstaat van \"het brein\" (*mind–body dualism*) is een typisch metafysisch vraagstuk."
  },
  {
    "term": "Methodology",
    "aliases": [
      "methodologie"
    ],
    "session": 1,
    "chapterId": "phil-1",
    "definition": "Reflectie op en rechtvaardiging van de onderzoeksmethoden en -keuzes waarmee we kennis verzamelen.",
    "friendlyExplanation": "**Methodology** is meer dan alleen \"welk knopje druk ik in\": het is het *kritisch nadenken* over welke onderzoeksmethode past bij jouw vraag en waarom. Als jouw ontologie (wat iets *is*) botst met jouw methode, meet je langs het fenomeen heen!",
    "example": "Wil je een dynamisch proces over tijd snappen? Dan past een eenmalige vragenlijst veel slechter dan herhaalde metingen of kwalitatieve interactie-analyse."
  },
  {
    "term": "Monotonicity",
    "aliases": [
      "monotoon",
      "non-monotonic",
      "monotonic"
    ],
    "session": 1,
    "chapterId": "phil-1",
    "definition": "*Monotoon* (deductie): extra premissen maken een geldige conclusie nooit ongeldig. *Niet-monotoon / defeasible* (inductie/abductie): nieuw bewijs kan de conclusie onderuit halen.",
    "friendlyExplanation": "Een heerlijk logisch woord dat eigenlijk heel simpel is: **monotoon** betekent \"niet terug te draaien door extra info\". *Deductie* is monotoon: als een geldig bewijs klopt, kan een nieuw feit de conclusie nooit kapotmaken. *Inductie* en *abductie* zijn **niet-monotoon (*defeasible*)**: nieuwe informatie kan alles veranderen!",
    "example": "*\"Alle zwanen die ik zag waren wit → dus alle zwanen zijn wit.\"* Tot je naar Australië vliegt en één zwarte zwaan ziet — conclusie ingetrokken!"
  },
  {
    "term": "Object level vs. meta-level",
    "aliases": [
      "object-level",
      "meta-level",
      "object-language",
      "meta-language"
    ],
    "session": 1,
    "chapterId": "phil-1",
    "definition": "In de *Received View*: psychologie doet uitspraken op *object-level* (over fenomenen), filosofie op *meta-level* (over begrippen en methoden van de wetenschap).",
    "friendlyExplanation": "Denk aan een voetbalwedstrijd: op het **object-level** (*object-language*) rennen de spelers en scoren ze goals (zoals de psycholoog gedrag bestudeert). Op het **meta-level** (*meta-language*) zitten de commentatoren en scheidsrechters die naar de *regels van het spel* kijken (zoals de filosoof begrippen en methoden analyseert).",
    "example": "*\"Stress verhoogt cortisol\"* = **object-level**. *\"Wat verstaan we precies onder een stress-indicator?\"* = **meta-level**."
  },
  {
    "term": "Ontology",
    "aliases": [
      "ontologie"
    ],
    "session": 1,
    "chapterId": "phil-1",
    "definition": "De filosofische studie van *wat bestaat* en welke soorten entiteiten er in de menselijke en natuurlijke wereld zijn.",
    "friendlyExplanation": "**Ontology** is hét sleutelwoord van dit hele vak! Het stelt één kalme maar diepgravende vraag: **wat bestaat er eigenlijk, en wat voor soort ding is het?** Bestaat *depressie* als een vast dingetje in je hersenen, als een proces van klachten, of als een sociaal label?",
    "example": "Tentamen-check (letterlijk oefenvraag Q4!): *Ontology* = the study of what exists and what can be known about the human world (niet verwarren met *epistemology*!)."
  },
  {
    "term": "Psychologism vs. logicism",
    "aliases": [
      "psychologism",
      "logicism"
    ],
    "session": 1,
    "chapterId": "phil-1",
    "definition": "*Psychologism*: een normatieve/filosofische vraag empirisch willen oplossen. *Logicism*: een empirische vraag puur met logica willen oplossen.",
    "friendlyExplanation": "Twee spiegelbeeldige denkfouten om nooit meer te verwarren! **Psychologism** = proberen een *normatieve/logische* vraag op te lossen met psychologische data. **Logicism** = proberen een *empirische* vraag over echte mensen puur vanuit je leunstoel met logica op te lossen.",
    "example": "Zeggen *\"2+2=4 is waar omdat ons brein zo werkt\"* = **psychologism**. Zeggen *\"kinderen leren zo omdat mijn logische model dat vereist\"* zonder naar kinderen te kijken = **logicism**."
  },
  {
    "term": "Reductionism (epistemological)",
    "aliases": [
      "epistemological reductionism",
      "reductionism"
    ],
    "session": 1,
    "chapterId": "phil-1",
    "definition": "Het logisch-empiristische idee dat elke zinvolle theoretische uitspraak direct herleidbaar moet zijn tot losse zintuiglijke observaties (niet ontologisch!).",
    "friendlyExplanation": "Let goed op de voetnoot van je docent bij Sessie 1: hier gaat het om **epistemologisch** reductionisme (over *kennis/uitspraken*), niet ontologisch! Het logisch empirisme wilde elke theoretische zin rechtstreeks vertalen naar losse zintuiglijke observaties — Quine liet zien dat dat niet lukt door *surplus meaning*.",
    "example": "*\"Angst\"* volledig gelijkstellen aan *\"hartslag > 100 bpm\"*: dan raak je de rest van de betekenis kwijt."
  },
  {
    "term": "Scientific knowledge (Logical Empiricist perspective)",
    "aliases": [
      "scientific knowledge"
    ],
    "session": 1,
    "chapterId": "phil-1",
    "definition": "Volgens het logisch empirisme: waardevrije, cumulatief groeiende kennis, direct gegrond in verifieerbare observaties en strakke logica.",
    "friendlyExplanation": "Zo zag het logisch empirisme de ideale wetenschap: volkomen **waardevrij, objectief, neutraal**, en stapje voor stapje groeiend doordat harde feiten netjes via logica aan elkaar worden geregen. Dat droombeeld gebruiken we in dit vak als startpunt om te zien *waarom* post-positivisten dat nuanceren.",
    "example": "In het oude ideaal telt een hypothese alleen mee als je haar helder kunt verifiëren via directe meting — theorieën met waarden vallen eruit."
  },
  {
    "term": "Source domain & target domain",
    "aliases": [
      "source domain",
      "target domain"
    ],
    "session": 1,
    "chapterId": "phil-1",
    "definition": "Bij een *analogy*: het bekende voorbeeld (*source domain*, bijv. computer) waaruit we eigenschappen overdragen naar het onderzochte fenomeen (*target domain*, bijv. brein).",
    "friendlyExplanation": "Bij elke **analogy** heb je twee kanten: het **source domain** (het *bekende* voorbeeld waar je iets van leent) en het **target domain** (het *nieuwe* ding dat je beter wilt begrijpen). Controleer altijd of de vergelijking ook echt klopt op de punten die ertoe doen!",
    "example": "Bij *\"het geheugen werkt als een bibliotheek\"*: **bibliotheek** = *source domain*, **menselijk geheugen** = *target domain*."
  },
  {
    "term": "Theoretical perspectives",
    "aliases": [
      "theoretical perspective"
    ],
    "session": 1,
    "chapterId": "phil-1",
    "definition": "De bredere filosofische en conceptuele kaders (bijv. cognitivistisch, discursief, proces-relationeel) van waaruit psychologen fenomenen verklaren.",
    "friendlyExplanation": "Elke psycholoog kijkt door een bril (**theoretical perspective**): een cognitivist zoekt informatieverwerking, een discursief psycholoog luistert naar taal, en een procesdenker volgt patronen over tijd. Die bril bepaalt mede *wat* je ziet en *wat* je een goede verklaring vindt.",
    "example": "Eenzelfde kind dat wiebelt in de klas krijgt heel andere \"feiten\" afhankelijk van of je er met een biomedische, pedagogische of procesbril naar kijkt."
  },
  {
    "term": "Types of argument",
    "aliases": [
      "types of arguments",
      "argument types"
    ],
    "session": 1,
    "chapterId": "phil-1",
    "definition": "De vier hoofdsoorten argumenten: *deduction*, *induction*, *abduction (IBE)* en *analogy*.",
    "friendlyExplanation": "In Sessie 1 leer je **vier** hoofdsoorten argumenten onderscheiden: **deduction** (zeker), **induction** (patroon → regel), **abduction / IBE** (beste verklaring) en **analogy** (vergelijking). Door te herkennen welke vorm iemand gebruikt, zie je meteen hoe hard een conclusie staat!",
    "example": "Kijk in een paper altijd: trekt de auteur een *algemene regel* uit de steekproef (**induction**) of kiest hij een *mechanisme* (**abduction**)?"
  },
  {
    "term": "Uniformity Principle",
    "session": 1,
    "chapterId": "phil-1",
    "definition": "De aanname achter inductie dat waargenomen verbanden ook gelden over andere *tijden*, *contexten* en *categorieën*.",
    "friendlyExplanation": "Inductie werkt alleen dankzij een stille aanname: het **Uniformity Principle** — het idee dat de verbanden die we hier en nu zien, ook blijven gelden op andere **tijden**, in andere **contexten** en voor andere **categorieën**. Handig, maar altijd goed om kritisch te checken!",
    "example": "Een leerregel uit een onderzoek bij muizen in een lab doortrekken naar studenten in een collegezaal steunt heel sterk op het *Uniformity Principle*."
  },
  {
    "term": "Verification principle",
    "session": 1,
    "chapterId": "phil-1",
    "definition": "Logisch-empiristische regel: een feitelijke uitspraak is alleen betekenisvol als ze in principe empirisch geverifieerd kan worden.",
    "friendlyExplanation": "De strenge entreeregel van het logisch empirisme: een feitelijke uitspraak heeft pas écht *betekenis* als je in principe kunt aangeven hoe je haar empirisch controleert (verifieert). Klinkt superstrak — maar ironisch genoeg kun je het verificatieprincipe *zélf* niet empirisch verifiëren!",
    "example": "Uitspraken over \"de ziel\" werden met deze regel meteen als \"betekenisloos\" de deur gewezen."
  },
  {
    "term": "Web of belief",
    "session": 1,
    "chapterId": "phil-1",
    "definition": "Quine’s holistische model: uitspraken, theorieën en waarden staan als één samenhangend netwerk tegenover ervaring (met *surplus meaning*).",
    "friendlyExplanation": "Een van de mooiste metaforen uit de filosofie (**Quine**)! Onze kennis is geen losse rij tegels die je één voor één test, maar een **spinnenweb** van feiten, theorieën, meetmethoden en woorden. Trek je aan één draadje door een gek resultaat, dan trilt het hele web mee — en kun je kiezen *welk* draadje je aanpast.",
    "example": "Als een experiment jouw hypothese tegenspreekt, hoef je niet meteen je hele theorie weg te gooien: je kunt ook checken of je meetinstrument of een achtergrond-aanname haperde!"
  },
  {
    "term": "Philosophy of Psychology",
    "aliases": [
      "What is the Philosophy of Psychology"
    ],
    "session": 1,
    "chapterId": "phil-1",
    "definition": "Het systematisch onderzoeken van de ontologische, epistemologische, conceptuele en ethische grondslagen van alle deelgebieden van de psychologie (Kitchener, 1992).",
    "friendlyExplanation": "Simpel gezegd: **nadenken over de grondslagen van je eigen studie psychologie!** Wat bestaat er (*ontology*)? Hoe weten we dingen (*epistemology*)? Kloppen onze woorden (*conceptual analysis*)? En wat is goede, eerlijke zorg (*ethics*)? En dat voor *alle* deelgebieden, niet alleen cognitie (Kitchener, 1992).",
    "example": "Niet alleen vragen *\"werkt deze therapie?\"*, maar ook *\"wat bedoelen we eigenlijk met herstel, en wie bepaalt dat?\"*"
  },
  {
    "term": "Meaning as use, language-games, family resemblance",
    "aliases": [
      "Meaning as use",
      "language-games",
      "family resemblance"
    ],
    "session": 1,
    "chapterId": "phil-2",
    "definition": "De Wittgenstein-triade: betekenis zit in het *gebruik* in sociale activiteiten (*language-games*), vaak via overlappende *family resemblances* i.p.v. één essentie.",
    "friendlyExplanation": "De beroemde **Wittgenstein-triade**! (1) **Meaning as use**: een woord betekent wat het *doet* in gebruik. (2) **Language-games**: woorden horen bij sociale spelletjes/activiteiten. (3) **Family resemblance**: veel begrippen hebben geen ene vaste kern, maar overlappende gelijkenissen — net als gezichten in een familie.",
    "example": "Schaken, voetbal, solitaire en verstoppertje zijn allemaal een *spel* — niet door één magisch kenmerk, maar door *family resemblance*!"
  },
  {
    "term": "Basic Characteristics of Processes",
    "aliases": [
      "sequential nature",
      "iterativity",
      "embeddedness",
      "temporal properties",
      "micro-meso-macro",
      "time-scales"
    ],
    "session": 2,
    "chapterId": "phil-4",
    "definition": "De kernkenmerken van processen: sequentiële *iterativiteit* (`t → t+1`), subjecten vs. subject-loos, gelaagde inbedding (*embeddedness*), actie-gebaseerd, temporele structuur en verweven *micro-meso-macro* tijdschalen.",
    "friendlyExplanation": "Van Geert & De Ruiter (en Seibt) laten zien dat een *proces* geen vaag woord is, maar hele concrete kenmerken heeft: **sequential nature / iterativity** (`t+1` volgt op `t`), levende *subjects* vs. subject-loze processen (regen!), **embeddedness** in context, actie-gebaseerd met vage grenzen, **temporal properties**, en meerdere verweven **time-scales** (*micro-meso-macro*).",
    "example": "Denk aan de **achtbaan**: één ritje (*micro*, minuten), smeervet dat opwarmt (*meso*, uren), en slijtage/onderhoud (*macro*, jaren) — alles werkt tegelijk!"
  },
  {
    "term": "Being vs. Becoming",
    "aliases": [
      "Being vs Becoming"
    ],
    "session": 2,
    "chapterId": "phil-4",
    "definition": "Centrale contrast: *Being* (stabiele zijnsvorm/substantie — Parmenides) vs. *Becoming* (voortdurend veranderen/proces — Heraclitus).",
    "friendlyExplanation": "Een eeuwenoud contrast tussen twee manieren om naar mensen te kijken! **Being** (Parmenides / substantie) focust op *wat je bent* als vast, stabiel iets. **Becoming** (Heraclitus / proces) focust op *hoe je voortdurend verandert en wordt* in interactie met je omgeving.",
    "example": "Zeggen *\"hij is een angstig persoon\"* = **Being**. Zeggen *\"in spannende situaties bouwt zijn angst zich stap voor stap op\"* = **Becoming**."
  },
  {
    "term": "Positivism vs. Neo-Positivism / Logical Positivism",
    "aliases": [
      "Positivism",
      "Neo-Positivism"
    ],
    "session": 2,
    "chapterId": "phil-3",
    "definition": "Klassiek *positivisme* (Comte: alleen observeerbare feiten tellen) vs. *neo-positivisme / logisch empirisme* (voegt moderne formele logica en verificatiecriterium toe).",
    "friendlyExplanation": "Beide vertrouwen heel sterk op harde observaties en meten. Klassiek **Positivism** (19e eeuw, Comte) keek vooral naar pure feiten en wetmatigheden. **Neo-Positivism / Logical Positivism** (jaren ’30) gooide daar moderne *formele logica* en het *verification principle* bovenop — dat leidde tot de *Received View*.",
    "example": "Op het tentamen hoef je alleen het brede verschil te herkennen: *observatie alleen* vs. *observatie + formele logica & verificatie*."
  },
  {
    "term": "Component vs. Interaction Dominant Causation",
    "aliases": [
      "component-dominant",
      "interaction-dominant",
      "Component-dominant causation",
      "Interaction-dominant causation"
    ],
    "session": 2,
    "chapterId": "phil-4",
    "definition": "*Component-dominant* (substantie): oorzaak zit *in* losse onderdelen (*decomposition*). *Interaction-dominant* (proces): oorzaak *emergeert uit interacties* (*understanding dynamics*).",
    "friendlyExplanation": "Dit is een echte **tentamenfavoriet** uit de Sessie 2-slides! Bij **component-dominant** causaliteit (substantie) zit de oorzaak *in* losse onderdelen — je onderzoekt dit met *decomposition*. Bij **interaction-dominant** causaliteit (proces) *emergeert* het effect uit de wisselwerking *tussen* onderdelen — je onderzoekt dit met *understanding dynamics*.",
    "example": "Een klok werkt grotendeels *component-dominant* (één kapot tandwiel). Een gesprek of depressienetwerk werkt *interaction-dominant* (alles beïnvloedt elkaar!)."
  },
  {
    "term": "Concepts & Conceptualization",
    "aliases": [
      "conceptualization"
    ],
    "session": 2,
    "chapterId": "phil-3",
    "definition": "Het scherp en bewust afbakenen van *wat* een abstract psychologisch idee betekent voordat je het operationaliseert.",
    "friendlyExplanation": "**Concepts** zijn de ideeën en categorieën waarmee we denken. **Conceptualization** is het bewuste, zorgvuldige werk om zo’n idee scherp af te bakenen *voordat* je het in een vragenlijst stopt — zodat iedereen weet waar je het eigenlijk over hebt.",
    "example": "Voordat je *well-being* meet, bepaal je eerst: bedoel ik \"gelukkig voelen\" (hedonisch) of \"zinvol leven\" (eudaimonisch)?"
  },
  {
    "term": "Conceptual Analysis",
    "aliases": [
      "conceptuele analyse"
    ],
    "session": 2,
    "chapterId": "phil-2",
    "definition": "Het systematisch onderzoeken van betekenis, vooronderstellingen en coherentie van psychologische begrippen (Racine, 2015).",
    "friendlyExplanation": "De praktische kunst (Racine, 2015) om een stap terug te doen en te checken: *klopt ons woordgebruik eigenlijk wel?* Je vergelijkt alledaags met wetenschappelijk gebruik, spoort verwarring op (zoals de *mereological fallacy*), en herformuleert claims eerlijk.",
    "example": "Racine past dit in 3 stappen toe op *\"rational imitation\"* bij baby’s — en laat zien dat de data beter passen bij *\"justifiable action\"* dan bij *\"redenerende baby’s\"*."
  },
  {
    "term": "Conceptual & Operational Definition",
    "aliases": [
      "conceptual definition",
      "operational definition",
      "theoretical definition"
    ],
    "session": 2,
    "chapterId": "phil-3",
    "definition": "*Conceptual/theoretical definition*: wat het begrip inhoudelijk betekent (*\"overall evaluation of self-worth\"*). *Operational definition*: hoe je het concreet meet (*\"score 1–5 op item X\"*).",
    "friendlyExplanation": "Twee stappen die je heel vaak tegenkomt in onderzoek: een **conceptual (theoretical) definition** legt in woorden uit *wat* een begrip inhoudt. Een **operational definition** vertaalt dat naar *hoe* je het concreet gaat meten in getallen.",
    "example": "Slide-voorbeeld (*self-esteem*): **Conceptueel**: *\"overall subjective evaluation of one’s own worth.\"* **Operationeel**: *\"score 1–5 op: How good do you feel about yourself as a person?\"*"
  },
  {
    "term": "Epistemic Humility",
    "session": 2,
    "chapterId": "phil-4",
    "definition": "Bescheidenheid over onze kennis (critical realism): erkennen dat wetenschappelijke uitspraken altijd gesitueerd, onvolledig en feilbaar zijn.",
    "friendlyExplanation": "Een supergezonde houding in de wetenschap (*critical realism*): bescheiden blijven over wat we weten! Onze kennis is altijd gekleurd door onze plek, taal en tijd — dus we kunnen heel goed onderzoek doen, *zonder* te doen alsof we de absolute, eeuwige waarheid in pacht hebben.",
    "example": "In plaats van *\"deze scan bewijst wie jij bent\"* zeg je eerlijk: *\"binnen deze taak en context zien we dit patroon.\"*"
  },
  {
    "term": "Essences & Kinds: Shared ontology, Immutability, Exclusiveness, Inductive Potential",
    "aliases": [
      "shared ontology",
      "immutability",
      "exclusiveness",
      "inductive potential"
    ],
    "session": 2,
    "chapterId": "phil-3",
    "definition": "Kerncriteria van essentialistisch denken: een gedeelde diepe kern (*shared ontology*), onveranderlijk (*immutability*), scherpe grenzen (*exclusiveness*) en rijke voorspellingskracht (*inductive potential*).",
    "friendlyExplanation": "Deze vier woorden vatten samen hoe ons brein over \"soorten met een essentie\" denkt: leden delen dezelfde diepe kern (**shared ontology**), die kern verandert niet zomaar (**immutability**), je hoort er wel of niet scherp bij (**exclusiveness**), en als je het label weet, denk je meteen heel veel te kunnen voorspellen (**inductive potential**).",
    "example": "Denk aan *\"hij is gewoon een echte introvert\"* → alsof alle introverten dezelfde vaste kern delen en zich altijd op dezelfde manier gedragen."
  },
  {
    "term": "Essentialism & determinism (bio & social)",
    "aliases": [
      "bio-determinism",
      "social determinism",
      "bio-determinisme",
      "sociaal determinisme"
    ],
    "session": 2,
    "chapterId": "phil-3",
    "definition": "Zowel *bio-determinisme* (genen/brein) als *sociaal determinisme* (vroege opvoeding) delen een gefixeerde essentialistische ontologie; alleen het startmoment verschilt.",
    "friendlyExplanation": "Hier zit een supermooi **aha-moment** van Sessie 2! Mensen denken vaak dat *bio-determinisme* (\"zit in je genen\") heel anders is dan *sociaal determinisme* (\"komt door je jeugd\"). Maar ze delen **precies dezelfde essentialistische ontologie**: allebei beweren ze dat eigenschappen vastliggen! Alleen het *moment* waarop ze vastklikken verschilt.",
    "example": "*\"Hij is agressief door zijn testosteron\"* én *\"hij is voorgoed beschadigd door zijn jeugd\"* behandelen agressie allebei als een vaste, onveranderlijke kern."
  },
  {
    "term": "Latent Traits | Essences & Indicators",
    "aliases": [
      "latent traits",
      "latent trait"
    ],
    "session": 2,
    "chapterId": "phil-3",
    "definition": "Het klassieke meetmodel behandelt *latent traits* vaak alsof ze verborgen *essenties* zijn die zichtbare *indicators* (vragenlijstantwoorden) veroorzaken.",
    "friendlyExplanation": "In veel statistische modellen teken je één groot rondje (de **latent trait**, bijv. *extraversie*) met pijltjes naar de vragen (**indicators**). Filosofisch gezien lijkt dat ontzettend op **essentialisme**: alsof er een verborgen kern in jou zit die elk antwoord op de vragenlijst rechtstreeks veroorzaakt!",
    "example": "Als je alleen naar een factoranalyse kijkt, lijkt het alsof \"depressie\" als één latent ding de slapeloosheid en somberheid *veroorzaakt* — terwijl die symptomen elkaar ook direct in een netwerk kunnen aanjagen."
  },
  {
    "term": "Meta-ontology, Ontological Commitments & Implicit Ontologies",
    "aliases": [
      "meta-ontology",
      "metaontology",
      "ontological commitments",
      "ontological commitment",
      "implicit ontologies",
      "implicit ontology"
    ],
    "session": 2,
    "chapterId": "phil-3",
    "definition": "*Implicit ontologies*: onuitgesproken aannames over wat bestaat binnen een praktijk/tekst. *Meta-ontology*: het bestuderen van zulke *ontological commitments* (let op: niet hetzelfde als *ontology* zelf!).",
    "friendlyExplanation": "Even netjes uit elkaar houden! **Ontology** = wat bestaat er? **Ontological commitments / implicit ontologies** = de vaak onuitgesproken aannames over wat bestaat die stiekem in jouw tekst, test of beleid zitten. **Meta-ontology** = een stapje achteruit doen om precies die verborgen aannames bloot te leggen!",
    "example": "Een vragenlijst over *\"alcoholisme\"* vraagt niets over filosofie, maar door de items doet hij stiekem al een aanname (*implicit ontology*): \"is het een ziekte, gewoonte of keuze?\""
  },
  {
    "term": "Natural and Social Kinds",
    "aliases": [
      "natural kinds",
      "natural kind",
      "social kinds",
      "social kind"
    ],
    "session": 2,
    "chapterId": "phil-3",
    "definition": "*Natural kinds*: categorieën onafhankelijk van menselijke taal (bijv. goud, water). *Social kinds*: categorieën gevormd door menselijke praktijken en labels (bijv. geld, burnout; Hacking).",
    "friendlyExplanation": "**Natural kinds** zijn categorieën die bestaan los van menselijke taal of afspraken (zoals *goud*, *water* of *zuurstof*). **Social kinds** bestaan mede dankzij menselijke taal, cultuur en praktijken (zoals *geld*, *huwelijk*, *burnout* of *student*). Pas op: social kinds kunnen nog steeds keihard echt aanvoelen!",
    "example": "Een **$10-biljet** is papier (*natural stuff*), maar dat het *geld* is maakt het een **social kind**!"
  },
  {
    "term": "Non-specific & Specific Essences",
    "aliases": [
      "non-specific essences",
      "nonspecific essences",
      "specific essences",
      "nonspecific essence",
      "specific essence"
    ],
    "session": 2,
    "chapterId": "phil-3",
    "definition": "*Specific essences*: aanwijsbaar biologisch (genen, hersengebieden, testosteron). *Non-specific essences*: vaag intern construct (attitudes, hechtingsstijl, motivatie, *drive*, het onbewuste).",
    "friendlyExplanation": "Op de Sessie 2-slides onderscheidt de docent twee smaken verborgen essenties. **Specific essences** zijn concrete, biologisch aanwijsbare dingen (genen, hersengebieden, hormonen). **Non-specific essences** zijn vage, abstracte innerlijke dingen in psychologische theorieën (attitudes, motivatie, *drive*, hechtingsstijl, het onbewuste).",
    "example": "Ook een psycholoog die *nooit* over DNA praat, kan dus toch essentialistisch denken via *non-specific essences*!"
  },
  {
    "term": "Operationalization",
    "aliases": [
      "operationalisatie",
      "operationalisation"
    ],
    "session": 2,
    "chapterId": "phil-3",
    "definition": "De vertaling van een abstract concept/construct naar een concreet meetbaar item, schaal of procedure.",
    "friendlyExplanation": "**Operationalization** is het omzetten van een abstract idee (*zelfvertrouwen*, *stress*, *intelligentie*) in iets concreets dat je echt kunt tellen of meten in een onderzoek. Dat is praktisch heel nodig — zolang je niet vergeet dat je smalle meetlat *niet* het hele begrip is!",
    "example": "*Werkstress* operationaliseren als *\"score op 5 vragen over tijdsdruk\"*: handig, maar het mist misschien emotionele uitputting of onveilige werksfeer."
  },
  {
    "term": "Process Causality",
    "session": 2,
    "chapterId": "phil-4",
    "definition": "Iteratieve causaliteit over tijd: elke stap (`t+1`) wordt begrensd en voortgedreven door de voorafgaande toestand (`t`) in context.",
    "friendlyExplanation": "In plaats van één biljartbal die een andere raakt, werkt **process causality** *iteratief* over tijd: wat er op moment `t+1` gebeurt, bouwt voort op en wordt begrensd door wat er op moment `t` gebeurde. Elk stapje vormt het beginpunt voor het volgende!",
    "example": "Denk aan de **wandeling over de Grote Markt** (Sessie 2-slide): elke stap die je zet bepaalt wat je daarna ziet, wie je tegenkomt en waar je volgende stap kan landen."
  },
  {
    "term": "Psychological Essentialism",
    "session": 2,
    "chapterId": "phil-3",
    "definition": "Een *cognitieve neiging* van mensen om categorieën voor te stellen met een verborgen placeholder-essentie (géén metafysische claim dat echte essenties bestaan!).",
    "friendlyExplanation": "Heel belangrijk voor het tentamen: **psychological essentialism** is een *denkneiging in ons hoofd*, géén bewering dat er in de natuur echt magische essenties bestaan! We houden als mens gewoon van nature een leeg vakje (*placeholder*) vrij voor de \"verborgen kern\" van een categorie.",
    "example": "Kinderen van 4 zeggen dat een kangoeroe die geopereerd wordt tot geit tóch nog een kangoeroe blijft — dat is onze ingebakken neiging tot *psychological essentialism*!"
  },
  {
    "term": "Reductionism & Objectification (Reification)",
    "aliases": [
      "objectification",
      "reification",
      "reïficatie"
    ],
    "session": 2,
    "chapterId": "phil-3",
    "definition": "Het omzetten van een dynamisch, complex psychologisch proces in een vast, zelfstandig \"ding\" of gereduceerd onderdeel.",
    "friendlyExplanation": "Wanneer je een rijk, levendig, veranderlijk menselijk proces plat slaat tot één klein onderdeel (**reductionism**) en er een vast, tastbaar \"ding\" van maakt (**objectification / reification** — Latijn *res* = ding), verlies je de context en dynamiek helemaal uit het oog.",
    "example": "Zeggen *\"hij gedraagt zich nu verdrietig na een afwijzing\"* → omzetten naar *\"hij heeft een laag serotonine-niveau / een depressie-ding\"*."
  },
  {
    "term": "Rescher’s Principles: Change & Stability",
    "aliases": [
      "Rescher"
    ],
    "session": 2,
    "chapterId": "phil-4",
    "definition": "(1) Verandering/*dynamicity* is primair en essentieel (een rivier stopt met rivier zijn als hij stilstaat); (2) stabiliteit is secundair en emergeert uit kleinschaligere processen.",
    "friendlyExplanation": "Filosoof Nicholas Rescher vat de proces-ontologie in twee prachtige zinnen samen: **(1)** verandering (*dynamicity*) is essentieel voor wat iets *is*, en **(2)** stabiliteit is niet de basis, maar juist iets wat *emergeert* uit voortdurende kleine processen.",
    "example": "Een **rivier** blijft alleen een rivier zolang het water stroomt — stopt het stromen, dan blijft er een stilstaande plas over!"
  },
  {
    "term": "Substance Ontology vs. Process Ontology",
    "aliases": [
      "substance ontology",
      "process ontology",
      "process-relational ontology"
    ],
    "session": 2,
    "chapterId": "phil-4",
    "definition": "*Substance*: stabiele entiteiten met vaste eigenschappen los van context; variatie = ruis. *Process*: dynamische patronen over tijd; variatie is een fundamenteel kenmerk!",
    "friendlyExplanation": "Hét kernduel van Sessie 2! **Substance ontology** ziet psychologische fenomenen als *stabiele dingen* met vaste eigenschappen los van context (variatie = hinderlijke meetfout!). **Process ontology** ziet ze als *levende dynamische patronen* over tijd (variatie = juist een wezenlijk kenmerk!).",
    "example": "Letterlijk oefenvraag Q6 & Q8: bij *process approach* is variabiliteit **geen error**, maar een fundamenteel kenmerk van het proces zelf!"
  },
  {
    "term": "5 broad consequences of Implicit Ontologies",
    "aliases": [
      "consequences of implicit ontologies",
      "5 brede gevolgen"
    ],
    "session": 2,
    "chapterId": "phil-3",
    "definition": "O’Doherty et al. (2024): (1) *values*, (2) *metrics*, (3) *fields of investigation*, (4) *institutional authority* en (5) concrete *practices & beleid* (wie wordt geholpen of gestigmatiseerd).",
    "friendlyExplanation": "Welke wereldvisie je stilzwijgend in een definitie of vragenlijst stopt (**implicit ontology**), heeft vijf hele echte gevolgen: het stuurt onze **(1) values**, **(2) metrics** (wat we tellen), **(3) fields** (wie expert mag zijn), **(4) institutional authority** (wie beslist) en **(5) concrete practices & beleid**!",
    "example": "In de *Forest Health*-studie bepaalt of je een bos ziet als *houtvoorraad* of als *ecosysteem* welke cijfers je meet en welke bomen worden gekapt."
  },
  {
    "term": "Systems: internal & external components",
    "aliases": [
      "external components",
      "internal components"
    ],
    "session": 2,
    "chapterId": "phil-4",
    "definition": "In een dynamisch netwerksysteem (bijv. Borsboom, 2007) horen *zowel* interne symptomen als externe *perturbations* / contextuele factoren bij het geheel.",
    "friendlyExplanation": "In een dynamisch systeem (en in Borsboom’s netwerkmodel van psychische stoornissen!) trek je geen dikke muur rond \"het hoofd\": *zowel* **internal components** (gevoelens, gedachten, slaap) *als* **external components** (verlies, werkdruk, steun van vrienden) horen bij het systeem.",
    "example": "Rouw of ontslag (*extern*) is geen losse bijkomstigheid buiten het systeem, maar kan het hele symptomennetwerk in beweging zetten (*perturbation*)!"
  },
  {
    "term": "Tangible & Intangible Referents",
    "aliases": [
      "tangible referent",
      "intangible referent",
      "tangible referents"
    ],
    "session": 2,
    "chapterId": "phil-3",
    "definition": "De geest mist een tastbare, direct zichtbare *tangible referent* (zoals een liniaal of rots), waardoor psychologie extra afhankelijk is van conceptualisering.",
    "friendlyExplanation": "Een **tangible referent** kun je letterlijk aanraken of op een weegschaal zetten (zoals een tafel of een knikker). Psychologie werkt bijna altijd met **intangible referents** (geest, gedachten, gevoelens): ze zijn niet rechtstreeks tastbaar, waardoor scherp nadenken over begrippen extra belangrijk is!",
    "example": "Je kunt een *stoeptegel* aanraken; *zelfvertrouwen* of *motivatie* niet — je ziet alleen sporen ervan in gedrag en woorden."
  },
  {
    "term": "Anti-cognitivism vs. anti-cognition",
    "aliases": [
      "anti-cognitivism",
      "anti-cognition"
    ],
    "session": 3,
    "chapterId": "phil-5",
    "definition": "Billig’s slogan: DP ontkent *niet* dat mensen denken (*cognition*), maar bekritiseert *cognitivism* (de geest als interne computer los van dialoog).",
    "friendlyExplanation": "Heel makkelijk misverstand dat je nu voorgoed kwijt bent! **Michael Billig** is **anti-cognitivism** (hij bekritiseert het idee dat mensen als geïsoleerde computers werken los van taal en cultuur), maar hij is absoluut **niet anti-cognition** (hij ontkent natuurlijk niet dat we denken en voelen!).",
    "example": "Je twijfelt over een feestje: je \"hoort\" geen elektrische binaire codes, je voert een *innerlijk gesprekje* — *\"we think because we can talk!\"*"
  },
  {
    "term": "Central Assumptions of Cognitivism",
    "aliases": [
      "information processing",
      "cognitivism"
    ],
    "session": 3,
    "chapterId": "phil-5",
    "definition": "De aanname dat mensen primair werken via interne *information processing* en mentale *representations* in het hoofd.",
    "friendlyExplanation": "De mainstream cognitieve psychologie gaat vaak uit van twee centrale aannames: mensen werken via **(1) information processing** (zoals een computer input → verwerking → output) en **(2) interne representations** (opgeslagen plaatjes/modellen in je hoofd). Discursieve psychologie zet daar vraagtekens bij!",
    "example": "Als je herinnert wat je gisteren at, zie je dat volgens cognitivisme als een *bestandje ophalen*; volgens DP als iets wat je *opnieuw vertelt* in gesprek."
  },
  {
    "term": "Constructivism vs. constructionism",
    "aliases": [
      "constructivism",
      "social constructivism",
      "social constructionism"
    ],
    "session": 3,
    "chapterId": "phil-6",
    "definition": "*Constructivism* focust vaak op hoe het *individu* kennis opbouwt; *social constructionism* focust op hoe *taal, interactie en cultuur* samen betekenissen en sociale werkelijkheid vormen (Spider-Man slide!).",
    "friendlyExplanation": "Onderdeel van de beroemde **Spider-Man meme**! **Constructivism** richt zich vaak op hoe *het individu* (of de geest) actief kennis opbouwt (bijv. Piaget of Kelly). **Social constructionism** richt zich op hoe *mensen samen* via taal, interactie en cultuur betekenissen en sociale realiteiten scheppen.",
    "example": "Onthoud de `n` van **constructio*n*ism** = **n**etwerk / samen met anderen via taal!"
  },
  {
    "term": "Discourse vs. discourse; reproduction of Discourse",
    "aliases": [
      "reproduction of Discourse",
      "Compulsory Romance"
    ],
    "session": 3,
    "chapterId": "phil-5",
    "definition": "*discourse* / *talk* (kleine d): lokaal concreet gesprek. *Discourse* (hoofdletter D): breder cultureel wereldbeeld dat door lokaal *talk* wordt herhaald en genaturaliseerd.",
    "friendlyExplanation": "Kleine letters vs. hoofdletter! **discourse** (of *talk*, kleine d) is een concreet lokaal gesprekje tussen mensen. **Discourse** (hoofdletter D) is het grotere culturele model daarachter. Via **reproduction of Discourse** houden gewone dagelijkse gesprekjes die grote culturele normen ongemerkt levend!",
    "example": "Jenny vraagt aan Caro: *\"I don’t do relationships\" → \"Why not?\"* Dat korte **talk**-momentje reproduceert het grote **Discourse** van *Compulsory Romance*!"
  },
  {
    "term": "Discursive Psychology",
    "aliases": [
      "discursieve psychologie"
    ],
    "session": 3,
    "chapterId": "phil-5",
    "definition": "Benadering die psychologische fenomenen (attitudes, herinneringen, emoties, verdringing) bestudeert als sociale *handelingen in taal en retorica*.",
    "friendlyExplanation": "**Discursive Psychology (DP)** kijkt op een hele frisse manier naar psychologie: in plaats van te zoeken naar verborgen \"dingen\" diep in het hoofd, bestudeert ze *echte gesprekken en teksten*. Hoe gebruiken mensen woorden om iets uit te leggen, zich te verdedigen, schuld af te schuiven of een houding in te nemen?",
    "example": "Een *attitude* is bij DP geen vast vakje dat je aankruist (4/5), maar een levende **stellingname (stance)** in een debat!"
  },
  {
    "term": "Internal vs. External",
    "session": 3,
    "chapterId": "phil-5",
    "definition": "DP verschuift de aandacht van veronderstelde *interne* mentale toestanden naar zichtbare, *externe* sociale interacties en gesprekken.",
    "friendlyExplanation": "Mainstream psychologie zoekt oorzaken bijna altijd **internal** (in je brein, persoonlijkheid of onbewuste). Discursieve psychologie verschuift de lens naar **external**: naar de zichtbare sociale wereld, interacties en gesprekken *tussen* mensen!",
    "example": "Zelfs Freud’s *repression* (verdringing) herdenkt Billig als iets wat je eerst *extern* in beleefde gesprekken leert (\"daar praten we nu even niet over\") en pas daarna intern doet."
  },
  {
    "term": "Naturalization",
    "aliases": [
      "naturalisatie",
      "naturalised"
    ],
    "session": 3,
    "chapterId": "phil-5",
    "definition": "Het proces waarbij cultureel bepaalde ideeën, rollen of waarden via taal zo vanzelfsprekend worden gemaakt dat ze \"natuurlijk\" lijken.",
    "friendlyExplanation": "Wanneer iets cultureels zó vaak en zó vanzelfsprekend wordt herhaald dat iedereen denkt *\"nou ja, zo zit de wereld nou eenmaal in elkaar\"*, noemen we dat **naturalization**. Het verbergt dat het eigenlijk door mensen gemaakt is — en dus ook veranderd zou kunnen worden!",
    "example": "Doen alsof een romantische relatie hebben \"gewoon biologisch normaal\" is, of alsof gezondheid een \"persoonlijke investering\" is."
  },
  {
    "term": "Ontological vs. Epistemological Sense of Social Construction",
    "aliases": [
      "epistemic sense",
      "ontological sense"
    ],
    "session": 3,
    "chapterId": "phil-6",
    "definition": "*Epistemological*: onze *kennis/taal* over X is sociaal geconstrueerd (de berg!). *Ontological*: het *bestaan zelf* van X hangt af van sociale regels/taal (autodiefstal!).",
    "friendlyExplanation": "Hét grootste misverstand over sociaal constructionisme (Edley, 2001 & Spider-Man meme!). **Epistemological sense**: onze *kennis en taal* over iets zijn sociaal gevormd. **Ontological sense**: het *bestaan zelf* hangt af van sociale regels en taal. Door die twee uit elkaar te houden verdwijnt bijna alle paniek!",
    "example": "Een **berg** = alleen *epistemologisch* geconstrueerd (de rotsen blijven echt!). **Autodiefstal** = *ontologisch* geconstrueerd (zonder eigendomsregels is er geen \"diefstal\")."
  },
  {
    "term": "Ordinary language philosophy",
    "session": 3,
    "chapterId": "phil-2",
    "definition": "Filosofische traditie (Wittgenstein, Austin) die conceptuele verwarring oplost door te kijken hoe woorden echt worden gebruikt in alledaagse taal.",
    "friendlyExplanation": "Een heel nuchtere filosofische stroming (o.a. de latere Wittgenstein & Austin) die zegt: veel wetenschappelijke verwarring ontstaat doordat filosofen en psychologen *woorden losrukken uit het dagelijks leven*. Kijk eerst gewoon eens hoe mensen het woord normaal gebruiken!",
    "example": "Racine’s hele *Conceptual Analysis* leunt op deze traditie: eerst heldere alledaagse taal, dan pas grote lab-theorieën."
  },
  {
    "term": "Performativity",
    "aliases": [
      "performatief"
    ],
    "session": 3,
    "chapterId": "phil-5",
    "definition": "Taal en metingen *beschrijven* de werkelijkheid niet alleen, maar *doen* en *vormen* iets (bijv. \"ik verklaar jullie getrouwd\", of een label dat gedrag mee stuurt).",
    "friendlyExplanation": "**Performativity** betekent dat taal niet alleen een neutrale beschrijving geeft (*\"het regent\"*), maar echt **iets dóét en verandert in de wereld**. In Sessie 3 gaat dat over taalhandelingen; in Sessie 5 laat Truijens zien dat zelfs *vragenlijsten* performatief zijn!",
    "example": "Als een ambtenaar zegt *\"ik verklaar jullie getrouwd\"*, beschrijft die zin geen bestaand feit — ze **maakt** het huwelijk ter plekke!"
  },
  {
    "term": "Pragmatic function of language",
    "aliases": [
      "pragmatic function"
    ],
    "session": 3,
    "chapterId": "phil-5",
    "definition": "Waarvoor taal in een concrete situatie *wordt gebruikt* (overtuigen, verdedigen, schuld afschuiven, positioneren) i.p.v. pure overdracht van info.",
    "friendlyExplanation": "We denken vaak dat taal vooral dient om netjes informatie door te geven. De **pragmatic function** kijkt naar *wat je probeert te bereiken* met je zin: troosten, overtuigen, verontschuldigen, imponeren, of de schuld ergens anders leggen.",
    "example": "*\"Het was echt heel druk hoor!\"* geeft niet alleen info over het verkeer — het werkt pragmatisch als een excuus omdat je te laat bent!"
  },
  {
    "term": "Presupposition",
    "aliases": [
      "vooronderstelling",
      "presuppositions"
    ],
    "session": 3,
    "chapterId": "phil-5",
    "definition": "Een achtergrond-aanname die in een uitspraak al als waar en vanzelfsprekend wordt behandeld (kan ontologisch, epistemologisch of ethisch zijn!).",
    "friendlyExplanation": "Een **presupposition** (vooronderstelling) is een aanname die in een uitspraak al stiekem als \"waar\" wordt meegenomen. Let op het verschil met *implicit ontology* (model-tentamenvraag Sessie 3!): beide zijn achtergrond-aannames, maar een presupposition kan ook *ethisch* of *epistemologisch* zijn!",
    "example": "*\"Het college was zo saai, hij herhaalde alles\"* veronderstelt stiekem: (a) studenten mogen onderwijs beoordelen, en (b) onderwijs moet entertaining zijn."
  },
  {
    "term": "Public vs. private language",
    "aliases": [
      "private language",
      "public language"
    ],
    "session": 3,
    "chapterId": "phil-2",
    "definition": "Wittgenstein’s argument dat taal fundamenteel *publiek* en sociaal gedeeld is — een compleet geïsoleerde *private language* kan geen consistente betekenis hebben.",
    "friendlyExplanation": "Wittgenstein liet zien dat een compleet eigen, geheime **private language** (die alleen jijzelf kunt begrijpen) niet kan werken: hoe zou je ooit zeker weten of je een woord vandaag op dezelfde manier gebruikt als gisteren? Taal is daarom altijd fundamenteel **public** (sociaal gedeeld)!",
    "example": "Woorden voor pijn of blijdschap leer je in contact met anderen (*\"au, dat doet pijn!\"*), niet door alleen in een donker kamertje te zitten."
  },
  {
    "term": "Representation, Schema, Expression",
    "aliases": [
      "representation",
      "schema",
      "expression"
    ],
    "session": 3,
    "chapterId": "phil-5",
    "definition": "De cognitivistische keten (S3-slides): taal wordt gereduceerd tot een simpele *expression* van een interne *representation* of *schema*.",
    "friendlyExplanation": "Dit drietal staat voor het klassieke cognitivistische plaatje van taal (Sessie 3-slides): jij hebt eerst een interne **representation** of **schema** in je hoofd, en wat je hardop zegt is slechts de uiterlijke **expression** daarvan. DP laat zien dat taal veel actiever en socialer is dan dat!",
    "example": "In het oude plaatje is je mond gewoon een *printer* die uitprint wat al klaar in je hoofd staat."
  },
  {
    "term": "Social Construction",
    "aliases": [
      "socially constructed"
    ],
    "session": 3,
    "chapterId": "phil-6",
    "definition": "Dat een fenomeen, categorie of kennisvorm bedoeld of onbedoeld voortkomt uit menselijke sociale praktijken (betekent *niet* \"verzonnen\"!).",
    "friendlyExplanation": "Zeggen dat iets **socially constructed** is, betekent dat menselijke sociale praktijken, taal en afspraken het bedoeld of onbedoeld hebben gevormd. Het betekent **absoluut niet** \"zomaar verzonnen\" of \"niet echt\" — denk aan **MacKinnon’s brughoofd**!",
    "example": "Een brug, geld en een universiteitsdiploma zijn allemaal *socially constructed* — en hebben toch gigantische, keiharde gevolgen in het echte leven."
  },
  {
    "term": "Social Construction: generic, causal, constitutive, pragmatic (weak & strong)",
    "aliases": [
      "generic social construction",
      "causal construction",
      "discursive construction",
      "constitutive construction",
      "weak pragmatic",
      "strong pragmatic"
    ],
    "session": 3,
    "chapterId": "phil-6",
    "definition": "Haslanger (2012): *generic* (product van praktijk), *causal/discursive* (*\"script, not map\"*), *constitutive* (definitie vereist sociale relaties), *weak/strong pragmatic* (classificaties).",
    "friendlyExplanation": "Haslanger (2012) helpt ons om niet slordig te praten: **(1) Generic**: product van een sociale praktijk. **(2) Causal / discursive**: sociale factoren veroorzaken het (*\"more like a script than a map\"*). **(3) Constitutive**: je kunt het alleen *definiëren* met sociale relaties. **(4) Pragmatic**: *weak* (doelen helpen kiezen) vs. *strong* (illusie/projectie die macht verbergt).",
    "example": "Een wasmachine = *generic*. *Cool dude* (gebaseerd op groepsnorm, niet een innerlijke kern!) = *strong pragmatic* (*manifest* vs. *operative concept*)."
  },
  {
    "term": "Subjectification & social kinds",
    "aliases": [
      "subjectification",
      "subjectificatie"
    ],
    "session": 3,
    "chapterId": "phil-5",
    "definition": "*Social kinds* (Hacking) bieden *ways of being*; *subjectification* is jezelf gaan zien en ervaren in termen van dat discours (bijv. *Psychobabble*, burnout).",
    "friendlyExplanation": "Ian Hacking’s prachtige idee: **social kinds** zijn categorieën van \"soorten mensen\" (zoals *introvert* of *burnout*). Via **subjectification** gaan mensen *zichzelf* gaan begrijpen, voelen en gedragen in termen van dat label — waardoor het fenomeen zelf weer verandert (*looping effect*)!",
    "example": "Slide-voorbeeld (*Psychobabble*): *\"Ik denk dat ik een extroverted-introvert ben.\"* Zo’n label wordt een bril waardoor je je eigen leven ziet!"
  },
  {
    "term": "Talk constitutes reality",
    "session": 3,
    "chapterId": "phil-5",
    "definition": "Kernprincipe uit Sessie 3: door te praten brengen mensen sociale werkelijkheden, normen en identiteiten mede tot stand en houden ze in stand.",
    "friendlyExplanation": "Een van de drie kernzinnen van Sessie 3: als mensen met elkaar praten, spiegelen ze niet alleen een vaste wereld daarbuiten — ze **bouwen en onderhouden** de sociale werkelijkheid mede door hun woorden (*rollen, normen, identiteiten*).",
    "example": "Door een collega steeds *\"te gevoelig\"* of juist *\"assertief\"* te noemen, wordt de werkvloer zelf anders ingevuld en beleefd."
  },
  {
    "term": "Telementation theory of language",
    "aliases": [
      "telementation"
    ],
    "session": 3,
    "chapterId": "phil-5",
    "definition": "Het model dat taal een neutrale buis is die kant-en-klare gedachten van het ene naar het andere hoofd verstuurt (bekritiseerd door Billig).",
    "friendlyExplanation": "**Telementation** klinkt als telepathie — en dat lijkt er ook een beetje op! Het is het (bekritiseerde) idee dat communicatie werkt als een doorgeefluik: gedachte in hoofd A → omgezet in woorden → naar hoofd B → exact dezelfde gedachte uitgepakt. Billig laat zien dat taal zo helemaal niet werkt!",
    "example": "Dezelfde zin *\"Het is hier koud\"* kan een feitelijke opmerking zijn, een hint om het raam dicht te doen, óf een grap — niet één kant-en-klaar pakketje!"
  },
  {
    "term": "The \"project\" of discursive psychology",
    "aliases": [
      "project of discursive psychology"
    ],
    "session": 3,
    "chapterId": "phil-5",
    "definition": "Psychologische onderwerpen (herinnering, attitude, emotie, verdringing) opnieuw begrijpen als *sociale, retorische praktijken* in interactie.",
    "friendlyExplanation": "Wat is het grote doel (*project*) van discursieve psychologie? Niet alle psychologie afschaffen, maar klassieke psychologische thema’s (attitudes, herinneringen, emoties, verdringing, identiteit) **opnieuw bestuderen in levende sociale interacties** in plaats van als onzichtbare interne dingetjes.",
    "example": "In plaats van *\"hoeveel vooroordeel zit er in iemands brein?\"* vraag je: *\"hoe praten mensen over minderheden en hoe verantwoorden ze hun uitspraken?\"*"
  },
  {
    "term": "Aristotle’s virtues",
    "aliases": [
      "Aristotle's virtues",
      "epistemè",
      "technè"
    ],
    "session": 4,
    "chapterId": "phil-8",
    "definition": "*Epistemè* (universele theorie), *technè* (praktisch ambacht) en *phronesis* (praktische wijsheid in unieke ethische situaties).",
    "friendlyExplanation": "Willemsen (2022) gebruikt Aristoteles’ drie slimme denk-deugden om te laten zien dat therapie meer is dan alleen statistiek! **(1) Epistemè**: universele wetenschappelijke kennis. **(2) Technè**: praktisch ambacht/techniek. **(3) Phronesis**: praktische wijsheid in een unieke menselijke situatie.",
    "example": "Een goede psycholoog weet wat RCT’s zeggen (*epistemè*), kan een oefening goed begeleiden (*technè*), én voelt aan wat *déze* cliënt nu echt nodig heeft (*phronesis*)."
  },
  {
    "term": "Clinical expertise",
    "aliases": [
      "klinische expertise"
    ],
    "session": 4,
    "chapterId": "phil-8",
    "definition": "Tweede poot van het APA tripartite model: tact, timing, flexibiliteit en oordeelsvermogen in de therapeutische relatie.",
    "friendlyExplanation": "De tweede poot van het APA *tripartite model*: de vaardigheid, ervaring en fijngevoeligheid van de behandelaar. Onderzoek laat zien dat tact, timing, *pacing* en flexibiliteit betere uitkomsten geven dan blind een protocol voorlezen!",
    "example": "Aanvoelen dat je cliënt vandaag eerst ruimte voor verdriet nodig heeft in plaats van direct door te rammen met een CGT-werkblad."
  },
  {
    "term": "Cost-benefit analysis",
    "aliases": [
      "cost benefit analysis",
      "kosten-batenanalyse"
    ],
    "session": 4,
    "chapterId": "phil-8",
    "definition": "Kwantiatieve afweging van \"opbrengst per euro\" — past bij *utilitarianism* en *statistical thinking*, maar botst soms met het belang van de unieke patiënt (Berg).",
    "friendlyExplanation": "Een **cost-benefit analysis** (kosten-batenanalyse) rekent uit hoeveel \"opbrengst\" (bijv. minder symptomen) je krijgt per euro. Heel logisch vanuit beleid en *utilitarianism*, maar Berg waarschuwt dat het soms botst met wat *één unieke patiënt* nodig heeft!",
    "example": "Online zelfhulptherapie is lekker goedkoop per cliënt, maar helpt niet elke patiënt met complexe problemen even goed."
  },
  {
    "term": "Definitions of practice",
    "aliases": [
      "communities of practice"
    ],
    "session": 4,
    "chapterId": "phil-7",
    "definition": "Een praktijk (*community of practice*) is een gedeeld repertoire van acties, routines, discoursen, tools, verhalen en normen van een beroepsgroep.",
    "friendlyExplanation": "Op de Sessie 4-slides wordt een **practice** (*community of practice*) helder omschreven als het gedeelde repertoire van acties, routines, discoursen, tools, verhalen en normen van een beroepsgroep. Zo zie je hoe therapie of HR een echte *gemeenschap met gedeelde gewoonten* is!",
    "example": "Denk aan intervisie, DSM-jargon (*\"affect regulation\"*), gestandaardiseerde tests, EMDR-protocollen of 360°-feedbacksessies."
  },
  {
    "term": "Ergodicity",
    "aliases": [
      "ergodiciteit",
      "ergodic fallacy"
    ],
    "session": 4,
    "chapterId": "phil-8",
    "definition": "De aanname dat het gemiddelde patroon over een groep gelijk is aan het patroon binnen één persoon over tijd (vereist *homogeneity* & *stationarity*; vaak *onwaar* in psychologie — S4 én S5!).",
    "friendlyExplanation": "Een van de allerbelangrijkste begrippen van **Sessie 4 én Sessie 5**! **Ergodicity** is de aanname dat *het gemiddelde patroon over een groep mensen* precies hetzelfde is als *het patroon binnen één persoon over tijd*. Bij mensen gaat dat bijna nooit op — dus pas op met groepsgemiddelden plakken op één cliënt!",
    "example": "Dat 20% van hoogscoorders in een *steekproef* paniekaanvallen krijgt, zegt nog lang niet precies wat er *binnen Sanne* over tijd gebeurt!"
  },
  {
    "term": "Evidence-based medicine & its five foundational ideas",
    "aliases": [
      "evidence-based medicine",
      "EBM"
    ],
    "session": 4,
    "chapterId": "phil-7",
    "definition": "Sackett (1997) + 5 pijlers: (1) beste bewijs stuurt keuze, (2) klinisch probleem bepaalt type bewijs, (3) epidemiologische/biostatistische blik, (4) alleen nuttig als toegepast, (5) continu evalueren.",
    "friendlyExplanation": "Volgens Sackett (1997) is **EBM** het zorgvuldig gebruiken van het beste huidige bewijs voor individuele patiënten. De **5 pijlers**: (1) beslis op basis van beste bewijs, (2) het klinische probleem bepaalt het type bewijs, (3) epidemiologische/biostatistische blik, (4) alleen nuttig als daadwerkelijk toegepast, en (5) prestaties steeds blijven evalueren.",
    "example": "Goldenberg vindt die intentie geweldig — maar waarschuwt tegen het positivistische geloof dat \"beste bewijs\" altijd neutraal en waardevrij is!"
  },
  {
    "term": "Evidence-based practice",
    "aliases": [
      "EBPP",
      "EBP"
    ],
    "session": 4,
    "chapterId": "phil-7",
    "definition": "Het toepassen van wetenschappelijk bewijs binnen de psychologische praktijk (bij de APA als *tripartite model* met *clinical expertise* en *patient characteristics*).",
    "friendlyExplanation": "**Evidence-based practice (EBP / EBPP)** is de vertaling van EBM naar de psychologie. Op papier heel mooi in balans (*tripartite model*), maar in de praktijk domineert het wetenschappelijk bewijs (RCT’s) vaak over klinische expertise en de unieke cliënt.",
    "example": "Onthoud oefenvraag Q1: volgens het APA-rapport draait EBPP om de integratie van **research, practitioners, and clients**!"
  },
  {
    "term": "Goldenberg: EBP increases subjectivity, not objectivity",
    "aliases": [
      "increases subjectivity, not objectivity",
      "increases subjectivity"
    ],
    "session": 4,
    "chapterId": "phil-7",
    "definition": "Door de eigen *situatedness* en waarden te ontkennen (Lorraine Code / Haraway’s *modest witness*), verbergt EBM de subjectiviteit van een kleine machtige groep onder de schijn van objectiviteit!",
    "friendlyExplanation": "Wat een scherpe stelling van **Goldenberg (2006)**! Je zou denken dat \"volg gewoon de data\" ons *objectiever* maakt. Maar via Lorraine Code en Donna Haraway (*modest witness*) laat ze zien: als je doet alsof de keuzes en waarden van een kleine machtige groep \"neutraal\" zijn, **verberg** je subjectiviteit juist in plaats van haar weg te nemen!",
    "example": "Grote medische trials bestonden historisch in de VS voor **85%** en in Canada voor **95%** uit mannen — en werden toch gepresenteerd als \"objectieve kennis voor iedereen\"!"
  },
  {
    "term": "Neutrality & universality",
    "aliases": [
      "neutrality",
      "universality"
    ],
    "session": 4,
    "chapterId": "phil-7",
    "definition": "Het (betwiste) positivistische ideaal dat wetenschappelijk bewijs waardevrij en universeel geldig is voor iedereen, los van context of onderzoeker.",
    "friendlyExplanation": "Het oude positivistische droombeeld dat wetenschappelijk bewijs volledig **neutraal** (waardevrij, los van de onderzoeker) en **universeel** (geldig voor elk mens overal) is. Post-positivisten en feministen laten zien dat kennis altijd *gesitueerd* is.",
    "example": "Zelfs een \"perfecte\" RCT in één ziekenhuis werkt in een ander land of zorgsysteem soms heel anders (*1995 Lancet streptokinase trial*)."
  },
  {
    "term": "Patient characteristics",
    "session": 4,
    "chapterId": "phil-8",
    "definition": "Derde poot van het APA-model: cultuur, waarden en voorkeuren van de cliënt — volgens Willemsen een *doel op zich*, niet slechts een truc voor hogere slagingskans!",
    "friendlyExplanation": "De derde poot van het APA *tripartite model*: de cultuur, waarden, identiteit en voorkeuren van de cliënt. **Let op oefenvraag Q5!** De APA verdedigt dit *instrumenteel* (\"dan slaagt de therapie vaker\"), terwijl Willemsen vindt dat respect voor de cliënt een **ethisch doel op zich** (*end in itself*) hoort te zijn!",
    "example": "Een vrouw in rouw die haar verdriet *niet* kwijt wil omdat het betekenisvol voelt, vraagt om respect — niet om \"efficiënt symptomen wegpoetsen\"."
  },
  {
    "term": "Person-centered vs. thinking in cases",
    "aliases": [
      "person-centered"
    ],
    "session": 4,
    "chapterId": "phil-8",
    "definition": "*Person-centered* / feministische kritiek benadrukt de geleefde relatie met de hele mens; *thinking in cases* construeert een uniek narratief via abductie en ervaring.",
    "friendlyExplanation": "Beide verzetten zich tegen het platreduceren van mensen tot een getalletje! De **person-centered** (en feministische) blik focust sterk op de menselijke relatie en geleefde ervaring. **Thinking in cases** (Willemsen) beschrijft de cliënt als uniek geval via een *narratief*, ervaring en abductie.",
    "example": "Mooi motto uit de slides: *\"It is important to know the person who has the disorder in addition to knowing the disorder the person has.\"*"
  },
  {
    "term": "Phenomenology",
    "aliases": [
      "fenomenologie"
    ],
    "session": 4,
    "chapterId": "phil-7",
    "definition": "Toombs (1993): ziekte niet enkel als defect van een lichaamsmachine (*cure*), maar als geleefde verstoring van iemands wereld en betekenis (*care*).",
    "friendlyExplanation": "**Phenomenology** (fenomenologie) neemt de *geleefde ervaring* van de mens zelf heel serieus! Via **S. Kay Toombs** (over Multiple Sclerosis) laat Goldenberg zien dat een dokter ziekte vaak als een kapotte machine bekijkt (*cure*), terwijl de patiënt het ervaart als een breuk in hoe ze in de wereld leeft (*care*).",
    "example": "Twee mensen met precies dezelfde MS-scan kunnen hun ziekte totaal verschillend beleven — en juist dát vraagt om *care* en begrip."
  },
  {
    "term": "Phronesis",
    "session": 4,
    "chapterId": "phil-8",
    "definition": "Aristoteles’ *praktische wijsheid*: het ethisch en contextgevoelig oordelen wat in *déze unieke situatie* het juiste is.",
    "friendlyExplanation": "Een van de mooiste Griekse woorden uit het hele vak: **phronesis** is *praktische wijsheid*! Het betekent in een ingewikkelde, unieke situatie — waar geen enkel handboek een kant-en-klaar antwoord heeft — toch ethisch, gevoelig en verstandig oordelen.",
    "example": "Weten *wanneer* je even stil moet zijn in een gesprek en wanneer je juist een confronterende vraag mag stellen: pure *phronesis*!"
  },
  {
    "term": "Post-positivist critique",
    "session": 4,
    "chapterId": "phil-7",
    "definition": "Kritiek (tegenover logisch empirisme) dat *evidence ≠ neutral facts*: bewijs vereist altijd interpretatie, waardenafweging en context.",
    "friendlyExplanation": "De **post-positivist critique** (Goldenberg) legt uit dat *evidence ≠ neutral facts*: zelfs keiharde cijfers vereisen interpretatie, achtergrondtheorieën en keuzes. Je moet dus niet stoppen met onderzoek — maar wel eerlijk blijven over de menselijke keuzes in je bewijs!",
    "example": "In plaats van *\"de data bewijzen dit\"* zeg je: *\"gegeven deze definities en context ondersteunen de data vooral deze interpretatie.\"*"
  },
  {
    "term": "Post-positivist philosophy of science",
    "session": 4,
    "chapterId": "phil-7",
    "definition": "Wetenschapsfilosofie na Quine en Kuhn: kennis is sociaal gesitueerd, theoriegeladen en onderbepaald door data.",
    "friendlyExplanation": "De moderne wetenschapsfilosofie *ná* Quine en Kuhn: ze erkent dat observaties **theory-laden** zijn, dat data theorieën **underdetermineren** (*Duhem–Quine*), en dat kennis wordt gemaakt door echte mensen in specifieke sociale contexten.",
    "example": "Direct lijntje terug naar Sessie 1: *Quine’s Web of Belief* is precies waar deze hele stroming op rust!"
  },
  {
    "term": "Scientism",
    "session": 4,
    "chapterId": "phil-7",
    "definition": "Het geloof dat *alleen* wetenschap geldige kennis geeft en dat ethische/culturele/persoonlijke vragen door wetenschappelijke feiten moeten worden beslist.",
    "friendlyExplanation": "**Scientism** is *doorschieten* in vertrouwen op de wetenschap: geloven dat **alleen** natuurwetenschap geldige kennis oplevert, en dat alle ethische, culturele of filosofische vragen eigenlijk ook wetenschappelijk moeten worden opgelost. (Let op: wetenschap waarderen is géén scientism!)",
    "example": "Zeggen *\"we hoeven niet over waarden in de zorg te discussiëren, laat de statistiek maar beslissen wat goed is\"* = klassiek **scientism** (*depoliticization*)."
  },
  {
    "term": "Sensitivity vs. rigidity",
    "aliases": [
      "rigidity",
      "sensitivity"
    ],
    "session": 4,
    "chapterId": "phil-8",
    "definition": "Onderzoek toont dat *flexibele, sensitieve* afstemming (tact, timing, pacing) betere therapie-uitkomsten geeft dan *rigide* protocollen volgen.",
    "friendlyExplanation": "Een mooie praktische conclusie van Sessie 4-slides: een therapeut die met **sensitivity** (flexibiliteit, tact, timing, afstemming) een aanpak gebruikt, bereikt betere resultaten dan iemand die **rigide** en letterlijk elk zinnetje uit een behandelmanual voorleest.",
    "example": "Een handleiding is een *routekaart*, geen strak keurslijf — je past je tempo en woorden aan op de mens tegenover je."
  },
  {
    "term": "Statistical thinking",
    "session": 4,
    "chapterId": "phil-8",
    "definition": "Epistemische stijl waarin de cliënt wordt gezien als lid van een populatie en verschillen worden gekwantificeerd op groepsniveau.",
    "friendlyExplanation": "De eerste epistemische stijl bij Willemsen: je bekijkt een cliënt als *lid van een populatie*, met nadruk op gemiddelden, kansen en kwantificeerbare verschillen. Heel krachtig op groepsniveau — maar blind voor wat een uniek individu bijzonder maakt!",
    "example": "*\"20% van mensen die boven gemiddeld scoren op X krijgt paniekaanvallen\"* is typisch *statistical thinking*."
  },
  {
    "term": "Styles of thinking",
    "aliases": [
      "epistemic styles"
    ],
    "session": 4,
    "chapterId": "phil-8",
    "definition": "De twee manieren van klinisch redeneren bij Willemsen: *statistical thinking* (populatie/gemiddelden) vs. *thinking in cases* (uniek narratief).",
    "friendlyExplanation": "Willemsen onderscheidt twee **styles of thinking** (*epistemic styles*) in de klinische praktijk: **statistical thinking** (populatie & getallen) vs. **thinking in cases** (uniek verhaal & narratief). Een goede psycholoog beheerst ze allebei en weet wanneer welke past!",
    "example": "Je gebruikt *statistical thinking* om wetenschappelijk bewijs te wegen, en *thinking in cases* om de mens voor je echt te leren kennen."
  },
  {
    "term": "Theory-ladenness & underdetermination",
    "aliases": [
      "theory-ladenness",
      "underdetermination",
      "theory-laden"
    ],
    "session": 4,
    "chapterId": "phil-7",
    "definition": "*Theory-ladenness*: observatie wordt gekleurd door bestaande theorieën. *Underdetermination* (Duhem–Quine): dezelfde data ondersteunen meerdere verklaringen.",
    "friendlyExplanation": "Twee gouden bouwstenen van post-positivisme: **theory-ladenness** betekent dat wat je al gelooft/weet mee kleurt *wat* je ziet. **Underdetermination** (*Duhem–Quine*) betekent dat precies dezelfde berg data altijd *meerdere* verklaringen toelaat.",
    "example": "Een hogere score op een stress-schaal kan betekenen \"meer angst\" óf \"beter bewustzijn van gevoelens\" — de data alleen beslissen dat niet!"
  },
  {
    "term": "Thinking in cases",
    "session": 4,
    "chapterId": "phil-8",
    "definition": "Epistemische stijl waarin de patiënt een uniek individu is, diagnose een *narratief* is, en men redeneert via abductie, ervaring en *phronesis*.",
    "friendlyExplanation": "De tweede epistemische stijl bij Willemsen: je kijkt naar de cliënt als **uniek individu** en ziet de diagnose als een **narratief** (verhaal). Je gebruikt *abductie*, je repertoire aan eerdere gevallen (*analogical learning*) en *phronesis*.",
    "example": "Denk aan de 32-jarige vrouw na haar scheiding: een ervaren clinicus verbindt haar verlies, identiteit en eerdere ervaring met CGT tot één passend verhaal."
  },
  {
    "term": "Tripartite model",
    "aliases": [
      "APA tripartite model"
    ],
    "session": 4,
    "chapterId": "phil-8",
    "definition": "APA-definitie van EBPP als integratie van: (1) *best available research*, (2) *clinical expertise*, en (3) *patient characteristics, culture & preferences*.",
    "friendlyExplanation": "De driepoot waarmee de APA **Evidence-Based Practice in Psychology (EBPP)** definieert: **(1)** beste wetenschappelijke bewijs, **(2)** klinische expertise, en **(3)** kenmerken, cultuur & voorkeuren van de patiënt. Willemsen’s kritiek: in de praktijk helt de driepoot veel te veel over naar poot (1)!",
    "example": "Onthoud gewoon: **Research + Practitioners + Clients** (letterlijk oefenvraag Q1!)."
  },
  {
    "term": "Uniqueness, complexity, & value conflicts in practice",
    "aliases": [
      "value conflicts"
    ],
    "session": 4,
    "chapterId": "phil-8",
    "definition": "Statistische modellen reduceren unieke cliënten tot groepslidmaatschap en vereenvoudigen complexe waardenconflicten tot één uitkomstmaat.",
    "friendlyExplanation": "Waarom is de echte praktijk zo lastig voor simpele statistiek? Omdat elke cliënt **uniek** is, problemen **complex** verweven zijn, en er voortdurend **value conflicts** spelen (bijv. symptoomreductie vs. trouw blijven aan betekenisvol verdriet!).",
    "example": "Statistiek reduceert die rijke complexiteit vaak tot één enkele getalscore (zoals alleen de BDI-totaalscore)."
  },
  {
    "term": "Utilitarianism",
    "aliases": [
      "utilitarisme"
    ],
    "session": 4,
    "chapterId": "phil-8",
    "definition": "Ethisch kader (\"grootste geluk voor het grootste aantal\") dat volgens Berg stilzwijgend schuilt onder *cost-benefit analyses* in EBPP.",
    "friendlyExplanation": "**Utilitarianism** is de ethische theorie die zegt: de beste handeling is degene die leidt tot *\"het grootste geluk voor het grootste aantal mensen\"*. Berg (via Willemsen) waarschuwt dat dit stilzwijgend onder EBPP en *cost-benefit analyses* schuilt — en soms oneerlijk uitpakt voor de individuele cliënt!",
    "example": "Een snelle goedkope behandeling die gemiddeld veel mensen helpt, kan precies de kwetsbare cliënt met een zeldzaam probleem laten vallen."
  },
  {
    "term": "Hermeneutics & hermeneutic problem of measurement",
    "aliases": [
      "hermeneutics",
      "hermeneutic problem",
      "hermeneutische"
    ],
    "session": 5,
    "chapterId": "phil-8",
    "definition": "Zelfrapportage vereist altijd *interpretatie* (*\"numbers are words too\"*, Truijens): een gestandaardiseerd formulier verwijdert die interpretatie niet.",
    "friendlyExplanation": "**Hermeneutics** is de kunst van het *interpreteren* van betekenis. Truijens’ beroemde zin ***\"numbers are words too\"*** legt het **hermeneutic problem** perfect uit: zelfs een net 1–5 vragenlijstvakje moet door een mens gelezen, begrepen en ingevuld worden vanuit haar eigen leven!",
    "example": "Voor de ene cliënt betekent een \"3\" op *hopeloosheid* \"het valt vandaag wel mee\", voor de ander \"ik voel me al maanden leeg\"."
  },
  {
    "term": "Measurement Reactivity",
    "aliases": [
      "reactiviteit"
    ],
    "session": 5,
    "chapterId": "phil-8",
    "definition": "Het verschijnsel dat gekwantificeerde metingen zelf actief ingrijpen in de beleving en het behandeleffect van de deelnemer.",
    "friendlyExplanation": "Als je een thermometer in heet water steekt, verandert hij het water nauwelijks. Maar bij mensen wel! **Measurement reactivity** betekent dat *het meten zelf* (vragenlijsten invullen) de gedachten, gevoelens en zelfs de uitkomst van therapie actief **verandert**!",
    "example": "Elke week invullen *\"hoe somber ben je van 1–10?\"* kan een cliënt juist bewuster maken van somberheid — of hoop geven door daling!"
  },
  {
    "term": "Performativity & subjectification",
    "aliases": [
      "measurement as performativity",
      "performativity"
    ],
    "session": 5,
    "chapterId": "phil-8",
    "definition": "Vragenlijsten en scores *vormen* mee hoe cliënten zichzelf ervaren en beschrijven (overlappend met Sessie 3!).",
    "friendlyExplanation": "Een prachtige brug tussen Sessie 3 en Sessie 5! Scores en vragenlijsten beschrijven niet alleen wie jij bent, ze **doen** iets (*performativity*) en nodigen je uit om jezelf voortaan als \"een 24 op de depressieschaal\" te zien (*subjectification*).",
    "example": "Denk aan de casus *John* in Truijens et al. (2021): de meting raakte zelf verweven met hoe hij over zijn herstel nadacht."
  },
  {
    "term": "Treatment effect vs. measurement effect",
    "aliases": [
      "treatment effect",
      "measurement effect"
    ],
    "session": 5,
    "chapterId": "phil-8",
    "definition": "In therapie-onderzoek kan een scoreverandering komen door de echte therapie (*treatment effect*) óf door het invullen van de vragenlijst zelf (*measurement effect* — Truijens).",
    "friendlyExplanation": "Als een cliënt op een vragenlijst daalt van 28 naar 14, juicht een onderzoeker vaak: *\"Wat een geweldig **treatment effect**!\"* Maar Truijens vraagt heel scherp: *hoeveel daarvan komt eigenlijk door het **measurement effect** (het steeds opnieuw invullen zelf)?*",
    "example": "Zonder aandacht voor *reactivity* raken het effect van de therapie en het effect van de vragenlijst onontwarbaar door elkaar!"
  },
  {
    "term": "Individual vs. data-set level",
    "aliases": [
      "data-set level",
      "dataset level"
    ],
    "session": 5,
    "chapterId": "phil-8",
    "definition": "Validiteitsproblemen ontstaan al op *individueel niveau* (Amy, June, John); als je ze pas op *dataset-niveau* bekijkt, zijn ze onzichtbaar verdwenen!",
    "friendlyExplanation": "Het is een enorm verschil of je naar **één mens** kijkt (**individual level**) of naar één grote Excel-tabel (**data-set level**). Validiteitsproblemen zoals bij *Amy, June en John* gebeuren op *individueel niveau* — zodra alles in de dataset staat, zie je ze niet meer terug!",
    "example": "Als een score \"normaal\" oogt in SPSS/JASP, betekent dat nog niet dat hij bij die ene cliënt werkelijk betekende wat jij dacht."
  },
  {
    "term": "Aggregation & power analyses",
    "aliases": [
      "aggregation",
      "power analyses",
      "power analysis"
    ],
    "session": 5,
    "chapterId": "phil-8",
    "definition": "Onderzoekers voegen individuele scores samen (*aggregation*) en vertrouwen op *power analyses* in de hoop dat grote steekproeven individuele verschillen \"uitmiddelen\".",
    "friendlyExplanation": "Onderzoekers voegen heel veel losse individuele scores samen (**aggregation**) en berekenen via **power analyses** hoe groot de steekproef moet zijn. De stille hoop is dat grote aantallen individuele verschillen \"uitmiddelen\" — maar **systematische hermeneutische misverstanden** verdwijnen niet zomaar door een grotere $N$!",
    "example": "Als 200 mensen een vage vraag allemaal op hun eigen manier interpreteren, maakt $N = 2000$ die data niet ineens helderder!"
  },
  {
    "term": "(Truijens) Validity of Data & Measurement validity",
    "aliases": [
      "validity of data",
      "measurement validity"
    ],
    "session": 5,
    "chapterId": "phil-8",
    "definition": "*Measurement validity* (goede psychometrie van het instrument) garandeert nog géén *validity of data* (dat de verzamelde scores echt betekenen wat de onderzoeker denkt!).",
    "friendlyExplanation": "Een klassieke tentamenvalkuil! **Measurement validity** gaat over het *instrument zelf* (goede psychometrie, hoge betrouwbaarheid). **Validity of data** gaat over de *echte antwoorden* die echte mensen geven. Truijens’ boodschap: *validated measure ≠ valid data!*",
    "example": "De BDI is wereldwijd gevalideerd (*measurement validity*), maar bij *Amy, June en John* klopten de verzamelde scores toch niet met hun beleving (*validity of data*)!"
  },
  {
    "term": "Measurement as performativity",
    "session": 5,
    "chapterId": "phil-8",
    "definition": "Truijens’ kernpunt: meten is geen passieve foto maken, maar een actieve handeling die mede vormgeeft wat zij meet.",
    "friendlyExplanation": "Truijens trekt de lijn uit Sessie 3 door naar psychometrie: meten is geen passieve spiegel die even stiekem kijkt, maar een **actieve, performatieve ingreep** die het psychologische proces mede vormgeeft.",
    "example": "Een vragenlijst invullen over *eenzaamheid* kan iemand pas voor het eerst echt laten voelen hoe eenzaam hij eigenlijk is."
  },
  {
    "term": "Standardized data formats & data generation",
    "aliases": [
      "standardized data format",
      "data format",
      "data generation"
    ],
    "session": 5,
    "chapterId": "phil-9",
    "definition": "Uher’s oneliner: *\"A questionnaire standardizes **data format**, not **data generation**\"* — dezelfde vakjes, totaal verschillende innerlijke denkprocessen!",
    "friendlyExplanation": "Onthoud deze briljante slide-oneliner van **Uher (2023)**: *\"A questionnaire standardizes **data format**, not **data generation**!\"* Alle deelnemers krijgen precies dezelfde 1–5 vakjes (*format*), maar wat er in hun hoofd gebeurt terwijl ze kiezen (*generation*), is totaal verschillend!",
    "example": "Iedereen vinkt een nette `4` aan — maar de één doet dat uit gewoonte, de ander na lang piekeren, en de derde vergeleek zichzelf met gisteren."
  },
  {
    "term": "Measurement vs. scientific measurement",
    "aliases": [
      "scientific measurement"
    ],
    "session": 5,
    "chapterId": "phil-10",
    "definition": "*Broad measurement*: getallen toekennen volgens regels. *Scientific measurement*: numerieke representatie die een *echte kwantitatieve structuur* in de wereld weerspiegelt.",
    "friendlyExplanation": "Heel handig onderscheid van Sessie 5! **Broad measurement** = getallen toekennen aan fenomenen volgens regels (dat lukt bijna altijd). **Scientific measurement** (sterkere eis!) = de getallen moeten een *echte kwantitatieve structuur in de wereld* weerspiegelen!",
    "example": "Rugnummers op voetbalshirts zijn regels voor getallen, maar géén *scientific measurement* — nummer 10 is niet \"twee keer zoveel voetballer\" als nummer 5!"
  },
  {
    "term": "Broad arguments of the measurement authors",
    "aliases": [
      "Broad arguments"
    ],
    "session": 5,
    "chapterId": "phil-10",
    "definition": "Overzicht: **Uher** (moeilijk door vage constructen), **Trendler** (onmogelijk zonder manipulatie), **M&B** (potentieel mogelijk; triangulatie), **Eronen** (*soft measurement*), **Truijens** (hermeneutiek & reactiviteit).",
    "friendlyExplanation": "Jouw perfecte spiekbriefje van de 5 stemmen in Sessie 5: **Uher** (*moeilijk* door vage constructen & reïficatie), **Trendler** (*onmogelijk* zonder manipulatie), **M&B** (*potentieel mogelijk*, al is triangulatie lastig), **Eronen** (*soft/use-specific measurement* wél mogelijk), **Truijens** (*hermeneutiek & reactivity*)!",
    "example": "Op het tentamen zijn vergelijkingsvragen tussen precies deze 5 auteurs superpopulair — ken ieders kernzin in één oogopslag!"
  },
  {
    "term": "Constructs, concepts, referents, indicators, measurement",
    "aliases": [
      "constructs",
      "referents",
      "indicators"
    ],
    "session": 5,
    "chapterId": "phil-9",
    "definition": "Uher’s keten: *concepts* (mentale ideeën) → *constructs* (multi-referentiële abstracties) → *referents* (echte fenomenen) → *indicator* (gekozen *by fiat*) → *measurement* (kwantificatie).",
    "friendlyExplanation": "De nette keten van Uher (2023): **(1) Concept** (mentaal idee) → **(2) Construct** (abstract, multi-referentieel systeem) → **(3) Referents** (echte gedragingen/gevoelens/gedachten) → **(4) Indicator** (één kwaliteit gekozen *by fiat*) → **(5) Measurement** (kwantificeren van die ene kwaliteit).",
    "example": "Bij *weer* zijn regen, wind en temperatuur de losse **referents**; één somscore \"weer = 27\" voelt direct gek!"
  },
  {
    "term": "Fundamental Postulate and all corollaries (Kelly)",
    "aliases": [
      "Fundamental Postulate",
      "11 corollaries",
      "corollary",
      "corollaries"
    ],
    "session": 5,
    "chapterId": "phil-9",
    "definition": "Kelly’s (1955) *Fundamental Postulate*: onze psychische processen worden gekanaliseerd door hoe we gebeurtenissen *anticiperen* — uitgewerkt in **11 corollaries** (Construction t/m Sociability).",
    "friendlyExplanation": "George Kelly (1955) zette al 70 jaar geleden dé mooiste constructtheorie neer! Zijn **Fundamental Postulate**: *onze psychische processen worden gekanaliseerd door hoe we op gebeurtenissen anticiperen*. Daaronder hangen **11 corollaries**: *Construction, Experience, Dichotomy, Choice, Organization, Range, Modulation, Fragmentation, Individuality, Communality, Sociability*.",
    "example": "Zelfs een alledaags mens handelt als *man-the-scientist*: voorspellingen testen, bijstellen en je verplaatsen in anderen (*Sociability*)!"
  },
  {
    "term": "Cardinal error in psychology & Uher’s conflations",
    "aliases": [
      "cardinal error",
      "signifier–meaning conflation",
      "signifier–referent conflation",
      "construct–referent conflation",
      "indicator–construct conflation"
    ],
    "session": 5,
    "chapterId": "phil-9",
    "definition": "*Cardinal error*: psyche vs. psychologie verwarren. De **4 conflations**: *signifier–meaning*, *signifier–referent*, *construct–referent*, en *indicator–construct*.",
    "friendlyExplanation": "**The cardinal error in psychology** (Uher): het verwarren van de **psyche** (echte verschijnselen) met **psychologie** (onze abstracte concepten/modellen). Daaruit komen **4 conflations**: *(1) signifier–meaning*, *(2) signifier–referent*, *(3) construct–referent*, en *(4) indicator–construct*!",
    "example": "*\"Intelligentie zit in iemands hoofd\"* = **construct–referent conflation**. *\"Mentale flexibiliteit is intelligentie\"* = **indicator–construct conflation**."
  },
  {
    "term": "Constructification, Reification, Objectification, Entification",
    "aliases": [
      "constructification",
      "entification"
    ],
    "session": 5,
    "chapterId": "phil-9",
    "definition": "Verwante fouten waarbij een abstract idee of proces wordt behandeld alsof het een zelfstandig, tastbaar \"ding\" (*res* / entiteit) in de wereld is.",
    "friendlyExplanation": "Vier familieleden van dezelfde denkval! Ze beschrijven allemaal hoe we een veranderlijk, abstract idee of proces behandelen alsof het een **vast, tastbaar, zelfstandig ding (*res*/entiteit)** in de echte wereld is — waardoor we er soms zelfs *cirkelredeneringen* mee maken (*\"hij doet angstig omdat hij angst heeft\"*).",
    "example": "Ezelsbruggetje: *reification* (*res* = ding) en *entification* (*entiteit*) = \"een idee stiekem een lichaam geven\"!"
  },
  {
    "term": "Axiom",
    "aliases": [
      "axioms"
    ],
    "session": 5,
    "chapterId": "phil-10",
    "definition": "Een basisaanname (*spelregel*) waarop een formeel of meetsysteem rust en waarmee bewijzen mogelijk worden.",
    "friendlyExplanation": "Een **axiom** is een fundamentele basisaanname (*spelregel*) waarop een heel wiskundig of meetsysteem rust. Zonder axioma’s kun je geen bewijzen of consistente schalen bouwen.",
    "example": "In de meettheorie is **Hölder’s Axiom** zo’n basis-spelregel voor gelijkheid (`=`) en ordening (`>`, `<`)."
  },
  {
    "term": "HHA and HA (full)",
    "aliases": [
      "Half Hölder's Axiom",
      "Half Hölder’s Axiom",
      "Hölder's Axiom",
      "Hölder’s Axiom",
      "HHA"
    ],
    "session": 5,
    "chapterId": "phil-10",
    "definition": "*HHA*: voor elke `a, b` geldt `a = b` of `a ≠ b`. *Volledige HA*: én als `a ≠ b`, dan is één altijd groter dan de ander (`a > b` of `a < b`). Nodig voor equivalentieklassen en kwantitatieve ordening!",
    "friendlyExplanation": "Twee nauw verwante eisen uit Trendler / Markus & Borsboom! **Half Hölder’s Axiom (HHA)**: voor elke twee groottes `a` en `b` geldt `a = b` óf `a ≠ b`. **Volledige Hölder’s Axiom (HA)**: én als `a ≠ b`, dan moet één altijd echt groter zijn dan de ander (`a > b` óf `a < b`)!",
    "example": "Zonder **HHA** kun je geen *equivalentieklassen* vormen; zonder **HA** kun je dingen niet consistent *ordenen* op een schaal!"
  },
  {
    "term": "Trendler’s argument",
    "aliases": [
      "Trendler's argument",
      "Trendler"
    ],
    "session": 5,
    "chapterId": "phil-10",
    "definition": "7-stappenargument (temperatuur-analogie): omdat psychologische eigenschappen niet onafhankelijk manipuleerbaar zijn, kunnen we HHA niet empirisch toetsen → meten onmogelijk.",
    "friendlyExplanation": "Trendler (2009) redeneert in 7 stappen via een **temperatuur-analogie**: een thermometer kun je ijken door twee voorwerpen *zonder thermometer* even warm te maken (*manipulatie*). Omdat we psychologische eigenschappen niet zo precies kunnen manipuleren om **HHA** te bewijzen, is psychologisch meten volgens hem *onmogelijk*!",
    "example": "Markus & Borsboom (2011) vinden dat *te streng*: meetbaar zijn ≠ al kunnen *bewijzen* dat het meetbaar is!"
  },
  {
    "term": "Tautology",
    "aliases": [
      "tautologie",
      "tautological"
    ],
    "session": 5,
    "chapterId": "phil-10",
    "definition": "Een uitspraak die puur logisch altijd waar is (M&B’s dilemma: als HHA tautologisch is, heeft het *geen* empirisch bewijs nodig!).",
    "friendlyExplanation": "Een **tautology** is een uitspraak die puur door logica *altijd* waar is — je hebt er dus helemaal geen empirisch bewijs voor nodig! Precies dat gebruiken Markus & Borsboom om Trendler vast te zetten: *als HHA tautologisch is, hoef je het niet empirisch te bewijzen!*",
    "example": "*\"Het regent vandaag of het regent vandaag niet\"* is een klassieke **tautology** — altijd waar, nul experiment voor nodig."
  },
  {
    "term": "Triangulation",
    "aliases": [
      "triangulatie"
    ],
    "session": 5,
    "chapterId": "phil-10",
    "definition": "M&B’s alternatief voor manipulatie: meerdere metingen op dezelfde eigenschap richten. *Docentkritiek:* vereist onafhankelijkheid in **mechanism, theory & methodology**!",
    "friendlyExplanation": "Markus & Borsboom’s slimme alternatief voor manipulatie: meet dezelfde eigenschap vanaf **meerdere kanten** met verschillende instrumenten (**triangulation**). **Cruciale docentkritiek (Sessie 5):** dat werkt alleen als die metingen onafhankelijk zijn in **mechanism, theory én methodology**!",
    "example": "Een depressievragenlijst \"valideren\" met *nóg* een depressievragenlijst is géén echte triangulatie!"
  },
  {
    "term": "Interventionist causality",
    "aliases": [
      "interventionist"
    ],
    "session": 5,
    "chapterId": "phil-10",
    "definition": "Woodward’s causale idee: X veroorzaakt Y als gericht ingrijpen op X (onder ideale omstandigheden) leidt tot verandering in Y.",
    "friendlyExplanation": "Het causale idee van James Woodward (gebruikt door **Eronen, 2025**): X veroorzaakt Y precies wanneer *gericht ingrijpen* op X (terwijl andere factoren gelijk blijven) een betrouwbare verandering in Y geeft.",
    "example": "Een barometer *correleert* met storm, maar als je de wijzer met je vinger draait verandert het weer niet — dus geen causale relatie van wijzer → storm!"
  },
  {
    "term": "Minimal Causal Criterion vs. RTM",
    "aliases": [
      "minimal causal criterion",
      "minimal causal condition",
      "representational theory of measurement",
      "RTM"
    ],
    "session": 5,
    "chapterId": "phil-10",
    "definition": "*RTM* slaat causaliteit vaak over; Eronen’s *minimal causal criterion* eist dat het gemeten fenomeen causaal bijdraagt aan de meting (*noodzakelijk*, niet voldoende).",
    "friendlyExplanation": "De klassieke **Representational Theory of Measurement (RTM)** kijkt vooral naar wiskundige relaties en slaat causaliteit vaak over. Eronen’s **Minimal Causal Criterion** voegt een bescheiden maar essentiële eis toe: het gemeten fenomeen moet *causaal bijdragen* aan de meetuitslag!",
    "example": "Een *noodzakelijke* minimumeis — dus minder streng dan Borsboom et al. (2004), want voor echt *hard measurement* heb je misschien ook kwantitatieve structuur nodig."
  },
  {
    "term": "Latent variable models (essentialism)",
    "aliases": [
      "latent variable models",
      "latent variable model"
    ],
    "session": 5,
    "chapterId": "phil-10",
    "definition": "Factor- en latente-variabelenmodellen spiegelen vaak een essentialistisch beeld (verborgen oorzaak → indicatoren), terwijl dezelfde data ook bij een *mutualism*-netwerk passen!",
    "friendlyExplanation": "Eronen waarschuwt dat klassieke **latent variable models** (zoals factoranalyse voor de *g-factor*) een essentialistisch wereldbeeld kunnen voeden — alsof er één verborgen \"ding\" onder de scores zit. Het lastige: *precies dezelfde correlaties* passen vaak ook bij een *mutualism-netwerk*!",
    "example": "Statistische fit bewijst dus niet automatisch welke **ontologie** er onder de data ligt (factor vs. netwerk!)."
  },
  {
    "term": "Necessary vs. sufficient conditions",
    "aliases": [
      "necessary vs. sufficient",
      "noodzakelijk",
      "voldoende"
    ],
    "session": 5,
    "chapterId": "phil-10",
    "definition": "*Necessary*: onmisbare voorwaarde (zonder X geen Y). *Sufficient*: genoeg om Y te garanderen. Eronen’s causale criterium is *noodzakelijk, maar niet voldoende*.",
    "friendlyExplanation": "Superbelangrijk logisch duo! **Necessary** (noodzakelijk) = zonder X géén Y. **Sufficient** (voldoende) = als X er is, dan *gegarandeerd* Y! Eronen’s causale criterium is **noodzakelijk, maar niet voldoende** voor volwaardig meten.",
    "example": "Zuurstof is **necessary** voor vuur (zonder zuurstof geen vuur), maar niet **sufficient** (je hebt ook een vonk en brandstof nodig!)."
  },
  {
    "term": "Conceptual Unclarity",
    "aliases": [
      "conceptual ambiguity"
    ],
    "session": 5,
    "chapterId": "phil-10",
    "definition": "Eronen’s eerste obstakel: we hebben vaak een vage of dubbelzinnige conceptualisering van wat we proberen te meten.",
    "friendlyExplanation": "Het eerste grote obstakel uit Eronen (2025): in de psychologie hebben we heel vaak een vage of dubbelzinnige omschrijving van *wat* we precies willen meten. Zolang je concept troebel is, helpt geen enkel geavanceerd statistisch model!",
    "example": "Wat valt er precies wel en niet onder *\"veerkracht\"*, *\"concentratie\"* of *\"burnout\"*? Daar zit vaak al enorme ruis."
  },
  {
    "term": "Causal Complexity",
    "session": 5,
    "chapterId": "phil-10",
    "definition": "Eronen’s tweede obstakel: we begrijpen slecht *hoe* psychologische reacties causaal ontstaan (denk aan *fractionation*!).",
    "friendlyExplanation": "Het tweede grote obstakel uit Eronen (2025): psychologische verschijnselen ontstaan via ingewikkelde, wisselwerkende oorzaken — én één symptoomlabel verhult soms totaal verschillende processen (**fractionation**!).",
    "example": "*\"Impaired concentration\"* kan bestaan uit een *mental blank*, *intrusive thoughts* of *drifting off* — drie compleet verschillende causale fenomenen!"
  },
  {
    "term": "Hard vs. soft measurement",
    "aliases": [
      "hard measurement",
      "soft measurement"
    ],
    "session": 5,
    "chapterId": "phil-10",
    "definition": "*Hard measurement*: bewezen strikte kwantitatieve structuur (natuurkunde). *Soft measurement*: bescheiden, *use-specific* en contextgebonden meting (Eronen, 2025).",
    "friendlyExplanation": "Eronen’s realistische, hoopvolle conclusie! **Hard measurement** (zoals een kwikthermometer met bewezen strikte kwantitatieve structuur) is in de psychologie vaak nog niet haalbaar. **Soft measurement** — bescheiden, contextspecifieke, *use-specific* metingen — is dat wél, mits eerlijk onderbouwd met **argument-based validity** (Kane)!",
    "example": "Geef niet op omdat je geen fysieke liniaal hebt, maar wees gewoon *eerlijk en bescheiden* over waarvoor je meting bedoeld is!"
  }
];
