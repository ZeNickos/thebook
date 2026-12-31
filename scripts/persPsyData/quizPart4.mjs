// Personality Psychology (PSBA1-12) — Quiz Part 4 (Hoofdstukken 16 t/m 20)
// EXACT 20 vragen per hoofdstuk = 100 vragen totaal, elk met EXACT 3 opties & 3 rijke optionExplanations.
// Alle bestaande vragen uit practiceData.mjs (ppq-38 t/m ppq-45) zijn behouden en verrijkt.

export const persPsyQuizPart4 = [
  // =========================================================================
  // HOOFDSTUK 16 — Sekse, Gender en Persoonlijkheid (20 vragen: 7 / 7 / 6)
  // =========================================================================
  {
    id: 'ppq-38',
    chapterId: 'pers-16',
    question: 'Wat vonden **Schmitt et al. (2008)** in 55 culturen over sekseverschillen in de Big Five?',
    options: [
      'Ze zijn het kleinst in gendergelijke landen zoals Nederland',
      'Ze zijn juist *groter* in gendergelijke landen (*social role paradox*)',
      'Er bestaan nergens sekseverschillen'
    ],
    correctIndex: 1,
    optionExplanations: [
      'Precies dat voorspelde de klassieke sociale roltheorie (Eagly), maar Schmitt et al. (2008) vonden in 55 culturen juist het *omgekeerde* patroon in landen als Nederland en Zweden.',
      'Helemaal juist! Deze verrassende bevinding heet de **social role paradox**: in welvarende, egalitaire landen zijn de gemiddelde sekseverschillen in de Big Five het grootst.',
      'Dat klopt niet: over alle 55 culturen heen vonden Schmitt et al. consistente gemiddelde sekseverschillen, vooral bij Neuroticisme en Vriendelijkheid.'
    ],
    explanation: 'De **social role paradox**: in vrijere, gendergelijke landen drukken mensen persoonlijkheidsverschillen juist sterker uit — het omgekeerde van wat de sociale roltheorie voorspelde.'
  },
  {
    id: 'pp-ch16-02',
    chapterId: 'pers-16',
    question: 'Een onderzoeker schrijft: *"De overtuiging dat vrouwen empathischer zouden moeten zijn dan mannen."* Welk begrip uit H16 beschrijft deze uitspraak het best?',
    options: [
      'Genderstereotypen',
      'Sekseverschillen (*sex differences*)',
      'Gender'
    ],
    correctIndex: 0,
    optionExplanations: [
      'Precies goed! **Genderstereotypen** zijn overtuigingen over hoe mannen en vrouwen verschillen of *zouden moeten* verschillen (prescriptief én descriptief).',
      '**Sekseverschillen** verwijzen naar gemeten gemiddelde verschillen tussen mannen en vrouwen zonder normatief oordeel over hoe iemand *zou moeten* zijn.',
      '**Gender** verwijst naar de bredere sociale interpretaties van man- of vrouw-zijn door de tijd heen, niet specifiek naar normatieve overtuigingen over eigenschappen.'
    ],
    explanation: 'Houd deze drie termen uit H16 scherp uit elkaar: *sex differences* = gemiddelde verschillen; *gender* = sociale interpretaties; *gender stereotypes* = overtuigingen over hoe seksen zijn of *moeten* zijn.'
  },
  {
    id: 'pp-ch16-03',
    chapterId: 'pers-16',
    question: 'Bij het gooien van een bal vinden onderzoekers een enorm sekseverschil van $d = 1{,}98$. Een journalist kopt: *"Elke man gooit verder dan elke vrouw."* Wat is hier statistisch mis?',
    options: [
      'Een *d*-waarde kan in de psychologie nooit groter zijn dan $1{,}00$',
      'Bij $d = 1{,}98$ is er een negatief effect, dus gooien vrouwen gemiddeld verder',
      'Zelfs bij een effectgrootte rond $d = 2{,}00$ overlappen beide klokcurven nog aanzienlijk'
    ],
    correctIndex: 2,
    optionExplanations: [
      'Dat klopt niet: Cohens *d* is het verschil tussen twee groepsgemiddelden in standaarddeviaties en kan prima groter dan $1{,}00$ zijn (zoals $d = 1{,}98$ bij gooien).',
      'Onjuist: een *positieve* $d$-waarde wijst in dit voorbeeld op een hoger gemiddelde voor mannen; de fout van de journalist zit niet in het teken maar in het woord *"elke"*.',
      'Precies! Een $d$-waarde beschrijft *groepsgemiddelden* gedeeld door de spreiding. Zelfs bij $d \\approx 2{,}00$ overlappen de verdelingen nog flink en bestaan er talloze vrouwen die verder gooien dan de gemiddelde man.'
    ],
    explanation: 'Gouden regel uit H16: de verschillen *binnen* de seksen zijn bijna altijd groter dan *tussen* de seksen — een gemiddeld verschil voorspelt nooit één individu.'
  },
  {
    id: 'pp-ch16-04',
    chapterId: 'pers-16',
    question: 'Wat is het kernverschil tussen **minimalisten (Janet Hyde)** en **maximalisten (Alice Eagly)** in het sekseverschillendebat?',
    options: [
      'Minimalisten benadrukken dat de meeste verschillen klein zijn met grote overlap; maximalisten vinden dat echte verschillen niet weggestopt moeten worden en zich kunnen opstapelen',
      'Minimalisten menen dat alle sekseverschillen genetisch zijn; maximalisten menen dat alles door opvoeding komt',
      'Minimalisten weigeren meta-analyses te gebruiken; maximalisten vertrouwen uitsluitend op kwalitatieve interviews'
    ],
    correctIndex: 0,
    optionExplanations: [
      'Helemaal raak! Hyde’s **gender similarities hypothesis** (2005) benadrukt kleine *d*-waarden en grote overlap, terwijl Eagly (1995) waarschuwt dat ook kleinere consistente verschillen over een mensenleven grote gevolgen kunnen stapelen.',
      'Dat verwart het grootte-debat met het nature–nurture-debat: juist Eagly is de grondlegger van de *sociale roltheorie*, niet iemand die alles genetisch verklaart.',
      'Beide kampen kijken juist naar *dezelfde* meta-analyses met Cohens *d*, maar verschillen in hoe zij de grootte en maatschappelijke betekenis ervan interpreteren.'
    ],
    explanation: 'Hyde (minimalist, *gender similarities hypothesis*) en Eagly (maximalist, *social role theory*) analyseren dezelfde *d*-waarden, maar wegen overlap versus opstapelende effecten anders.'
  },
  {
    id: 'pp-ch16-05',
    chapterId: 'pers-16',
    question: 'Op welke cognitieve taak wordt volgens H16 een relatief **groot** sekseverschil gevonden ten opzichte van schoolcijfers ($d = -0{,}04$) en wiskunde ($d = +0{,}15$)?',
    options: [
      'Verbale vaardigheid ($d = -0{,}85$)',
      'Ruimtelijke rotatie ($d = 0{,}73$)',
      'Algemene intelligentie ($d = 0{,}90$)'
    ],
    correctIndex: 1,
    optionExplanations: [
      'Het verbale verschil is volgens H16 juist heel klein ($d = -0{,}11$), niet groot ($-0{,}85$).',
      'Klopt precies! Op **ruimtelijke rotatie** (*spatial rotation*) vinden meta-analyses een substantieel verschil van $d = 0{,}73$, terwijl cijfers ($-0{,}04$), verbaal ($-0{,}11$) en wiskunde ($+0{,}15$) erg klein zijn.',
      'Op algemene cognitieve vermogens verschillen mannen en vrouwen vrijwel niet; $d = 0{,}90$ ligt eerder in de buurt van het interesseverschil *people–things* ($d = 0{,}93$).'
    ],
    explanation: 'Cognitief zijn mannen en vrouwen vrijwel gelijk (cijfers $-0{,}04$, verbaal $-0{,}11$, wiskunde $+0{,}15$); de duidelijkste uitzondering is *ruimtelijke rotatie* ($d = 0{,}73$).'
  },
  {
    id: 'pp-ch16-06',
    chapterId: 'pers-16',
    question: 'Hoe verhouden **socialisatie**, **hormonen** en **evolutie** zich tot elkaar als verklaringen voor sekseverschillen?',
    options: [
      'Ze sluiten elkaar volledig uit: als evolutie klopt, kunnen hormonen en socialisatie geen rol spelen',
      'Evolutie is een proximale verklaring (*hoe*), terwijl opvoeding en testosteron ultieme verklaringen zijn (*waarom*)',
      'Socialisatie en hormonen zijn proximale paden (*hoe* verschillen ontstaan), terwijl evolutie de ultieme vraag (*waarom*) beantwoordt'
    ],
    correctIndex: 2,
    optionExplanations: [
      'Dat is een klassieke valkuil! In de persoonlijkheidspsychologie werken de drie verklaringen op verschillende analyseniveaus en vullen elkaar juist aan.',
      'Precies omgedraaid! *Ultiem* betekent het evolutionaire waarom in de menselijke geschiedenis; *proximaal* betekent het directe mechanisme binnen een individu (hormonen, leren, rollen).',
      'Uitstekend! De drie niveaus sluiten elkaar niet uit: *socialisatie* en *hormonen* beschrijven het directe **hoe** (proximaal), en *evolutie* beschrijft het diepere **waarom** (ultiem).'
    ],
    explanation: 'Let bij tentamenvragen altijd op het onderscheid **proximaal** (*hoe*: hormonen, opvoeding, sociale rollen) versus **ultiem** (*waarom*: evolutionaire adaptieve problemen).'
  },
  {
    id: 'pp-ch16-07',
    chapterId: 'pers-16',
    question: 'In de *event-sampling*-studie van **Moskowitz et al. (1994)** hielden werkende mannen en vrouwen hun sociale gedrag bij. Wat bleek?',
    options: [
      'Zowel mannen als vrouwen gedroegen zich dominant als *baas* en onderdanig als *werknemer*',
      'Mannen waren zelfs als ondergeschikte dominanter dan vrouwelijke leidinggevenden',
      'Vrouwen toonden alleen dominant gedrag buiten werktijd in de privésfeer'
    ],
    correctIndex: 0,
    optionExplanations: [
      'Helemaal juist! Het gedrag hing sterk af van de **sociale rol**: in de baas-rol waren beide seksen dominant, en in de werknemersrol beide onderdanig — precies in lijn met de sociale roltheorie.',
      'Dat spreekt de kernbevinding van Moskowitz et al. (1994) tegen: de hiërarchische rol bepaalde het dominante of onderdanige gedrag sterker dan sekse alleen.',
      'Integendeel: op het werk bepaalden status en functierol het gedrag van zowel mannen als vrouwen in dezelfde richting.'
    ],
    explanation: '**Moskowitz et al. (1994)** is hét empirische paradepaardje van de *sociale roltheorie*: de sociale rol (baas vs. werknemer) stuurde dominantie bij beide seksen.'
  },
  {
    id: 'pp-ch16-08',
    chapterId: 'pers-16',
    question: 'Wat vonden **Bleidorn et al. (2013)** in hun onderzoek in 62 landen naar persoonlijkheidsrijping en volwassen rollen?',
    options: [
      'Persoonlijkheidsrijping verloopt in alle landen op exact dezelfde kalenderleeftijd, los van cultuur',
      'In landen waar jongeren eerder volwassen rollen op zich nemen, treedt persoonlijkheidsrijping ook eerder op',
      'Alleen *daughter guarding* bij jongens versnelde de emotionele rijping'
    ],
    correctIndex: 1,
    optionExplanations: [
      'Juist het tegendeel: het tempo van rijping verschilde tussen landen afhankelijk van de timing van maatschappelijke rollen.',
      'Precies goed! **Bleidorn et al. (2013)** ondersteunen zo het effect van sociale rollen (*social investment*): vroegere volwassen rollen gaan samen met vroegere persoonlijkheidsrijping.',
      '*Daughter guarding* gaat over het wereldwijd strenger bewaken en dichter bij huis houden van **meisjes**, niet over het versnellen van rijping bij jongens.'
    ],
    explanation: 'Socialisatie uit zich zowel in opvoeding (*daughter guarding* bij meisjes, modelleren van Bandura) als in het tempo van volwassen rollen (**Bleidorn et al., 2013**).'
  },
  {
    id: 'pp-ch16-09',
    chapterId: 'pers-16',
    question: 'Na de winst van een belangrijk toernooi blijkt het testosteronniveau van de supporters in het stadion flink gestegen. Welke conclusie uit H16 past hierbij?',
    options: [
      'Testosteron werkt uitsluitend prenataal en verandert na de puberteit niet meer',
      'Alleen mensen met genetisch hoog testosteron kiezen ervoor om sportwedstrijden te bezoeken',
      'De relatie tussen testosteron en gedrag is *bidirectioneel*: ook statusstijging en winnen doen testosteron stijgen'
    ],
    correctIndex: 2,
    optionExplanations: [
      'Onjuist: naast *prenatale* effecten (zoals bij CAH) fluctueert *circulerend* testosteron dagelijks in reactie op sociale situaties.',
      'Dat mist het echte mechanisme uit het hoofdstuk: het testosteron steeg *in reactie op de overwinning*, niet enkel door selectie vooraf.',
      'Helemaal raak! Testosteron stuurt niet alleen competitief gedrag aan — **statusstijging, competitie en zelfs dat jouw favoriete team wint** verhogen testosteron óók.'
    ],
    explanation: 'Cruciale tentamennuance bij hormonen: de relatie testosteron ↔ gedrag is **bidirectioneel** (oorzaak én reactie op status/competitie).'
  },
  {
    id: 'pp-ch16-10',
    chapterId: 'pers-16',
    question: 'Waarom is onderzoek naar meisjes met **congenitale bijnierhyperplasie (CAH)** zo informatief voor de hormonale benadering?',
    options: [
      'Hun hogere *prenatale* blootstelling aan androgenen hangt samen met mannelijker speelgedrag en ruimtelijke vaardigheden',
      'Het bewijst dat opvoeding en speelgoedkeuze überhaupt geen invloed hebben op kinderen',
      'Het toont aan dat meisjes na de puberteit 10× meer testosteron produceren dan jongens'
    ],
    correctIndex: 0,
    optionExplanations: [
      'Precies! CAH vormt een natuurlijk experiment naar prenatale hormonen: verhoogde androgenen vóór de geboorte gaan samen met gemiddeld mannelijker spelvoorkeuren en ruimtelijke vaardigheden.',
      'Te absoluut gesteld: prenatale androgenen vormen een biologische factor, maar sociale verwachtingen en opvoeding spelen tegelijkertijd mee.',
      'Precies omgedraaid: na de puberteit hebben **mannen** ruim 10× meer circulerend testosteron dan vrouwen.'
    ],
    explanation: '**CAH** (congenitale bijnierhyperplasie) laat zien dat prenatale blootstelling aan androgenen gedrag en cognitieve voorkeuren gemiddeld richting het mannelijke profiel kan verschuiven.'
  },
  {
    id: 'pp-ch16-11',
    chapterId: 'pers-16',
    question: 'Wat bedoelt de evolutionaire psychologie met **effectieve polygynie** bij het verklaren van sekseverschillen in risicogedrag en agressie?',
    options: [
      'Vrouwen hebben een veel grotere variatie in voortplantingssucces dan mannen',
      'Doordat mannen een hoger voortplantingsplafond hebben, is hun variatie in voortplantingssucces groter, wat fellere intraseksuele competitie bevordert',
      'Mannen en vrouwen kennen in alle diersoorten precies dezelfde verplichte ouderlijke investering'
    ],
    correctIndex: 1,
    optionExplanations: [
      'Dat is precies omgedraaid: omdat zwangerschap en zorg voor vrouwen een hogere minimale investering vragen, is hun maximale aantal nakomelingen beperkter en hun variatie juist *kleiner*.',
      'Helemaal juist! Sommige mannen krijgen veel nakomelingen en anderen geen — die grotere variatie drijft risicogedrag en fysieke competitie aan (mannen plegen ~90% van alle moorden en sterven ~7 jaar eerder).',
      'Volgens Trivers en de evolutionaire psychologie verschilt de *verplichte ouderlijke investering* juist sterk tussen de seksen (naast vaderschapsonzekerheid bij mannen).'
    ],
    explanation: '**Effectieve polygynie** verklaart vanuit ultiem perspectief waarom mannen gemiddeld sterker inzetten op statuscompetitie en risicovolle agressie.'
  },
  {
    id: 'pp-ch16-12',
    chapterId: 'pers-16',
    question: 'Wat liet de meta-analyse van **Else-Quest et al. (2006)** zien over temperamentverschillen bij kinderen van 3 tot 13 jaar?',
    options: [
      'Jongens scoorden hoger op inhibitoire controle en meisjes hoger op *surgency*',
      'Er waren tussen 3 en 13 jaar nog geen enkele meetbare temperamentverschillen',
      'Meisjes scoorden hoger op inhibitoire controle ($d = -0{,}41$) en perceptuele gevoeligheid ($d = -0{,}38$); jongens hoger op *surgency* ($d = 0{,}38$)'
    ],
    correctIndex: 2,
    optionExplanations: [
      'Precies de richtingen omgedraaid! *Surgency* (energieke activiteit/extraversie) ligt iets hoger bij jongens, terwijl remming en gevoeligheid hoger liggen bij meisjes.',
      'Dat klopt niet: al op de basisschoolleeftijd vonden Else-Quest et al. kleine tot middelgrote consistente temperamentverschillen.',
      'Helemaal exact! Met de codering mannen positief, vrouwen negatief: inhibitoire controle ($d = -0{,}41$), perceptuele gevoeligheid ($d = -0{,}38$) en *surgency* ($d = +0{,}38$).'
    ],
    explanation: 'Al bij kinderen (3–13 jaar, **Else-Quest et al., 2006**) zie je vroege temperamentverschillen in zelfcontrole/gevoeligheid (meisjes hoger) en *surgency* (jongens hoger).'
  },
  {
    id: 'pp-ch16-13',
    chapterId: 'pers-16',
    question: 'Op welk specifiek **facet** van de Big Five vinden Feingold (1994), McCrae (2005) en Schmitt (2008) een uitzonderlijk groot sekseverschil ten gunste van vrouwen?',
    options: [
      'Zachtaardigheid (*tender-mindedness*, $d = -0{,}97$)',
      'Assertiviteit ($d = -0{,}50$)',
      'Consciëntieusheid als totaaldomein ($d = -0{,}88$)'
    ],
    correctIndex: 0,
    optionExplanations: [
      'Spot on! Binnen Vriendelijkheid (*Agreeableness*) scoren vrouwen op **zachtaardigheid (*tender-mindedness*)** opvallend veel hoger ($d = -0{,}97$).',
      'Let op het teken en de richting! Op het facet **assertiviteit** scoren juist **mannen** gemiddeld hoger ($d = +0{,}50$).',
      'Op de brede domeinen *Consciëntieusheid* en *Openheid* zijn mannen en vrouwen gemiddeld juist bijna gelijk.'
    ],
    explanation: 'In de Big Five scoren vrouwen duidelijk hoger op Neuroticisme/angst ($d \\approx -0{,}40$ tot $-0{,}49$) en *tender-mindedness* ($d = -0{,}97$); mannen hoger op assertiviteit ($d = +0{,}50$).'
  },
  {
    id: 'pp-ch16-14',
    chapterId: 'pers-16',
    question: '**Tentamenvalkuil!** In **Tabel 16.2 (Brebner, 2003; basisemoties in 41 landen)** staat bij genegenheid en verdriet een **positieve $d$-waarde**. Wat betekent `+d` in díe specifieke tabel?',
    options: [
      'Dat mannen hoger scoren, precies zoals in Tabel 16.1 (Feingold)',
      'Dat *vrouwen* hoger scoren — de codering is in Tabel 16.2 omgekeerd!',
      'Dat het verschil statistisch niet significant (*ns*) is'
    ],
    correctIndex: 1,
    optionExplanations: [
      'Aha, precies de beruchte tekenvalkuil uit H16! In Tabel 16.1 (Feingold) staat `+d` meestal voor mannen hoger, maar Brebner (2003) draait dat teken om.',
      'Fantastisch opgelet! In **Tabel 16.2** betekent **`+d` dat vrouwen hoger scoren** — zowel op positieve (genegenheid, vreugde, tevredenheid) als negatieve emoties (angst, verdriet, iets woede).',
      'Niet-significantie wordt met *ns* aangegeven (zoals bij het stereotype over schuldgevoel, dat inderdaad niet klopte!), niet met een positief teken.'
    ],
    explanation: 'Check bij elke tabel in H16 **altijd** de kolomkop voor het teken! Tabel 16.1: `+d` = mannen hoger. **Tabel 16.2 (Brebner, 2003): `+d` = vrouwen hoger** (en schuldgevoel = *ns*!).'
  },
  {
    id: 'pp-ch16-15',
    chapterId: 'pers-16',
    question: 'Waarom komen gemiddelde sekseverschillen in de **16PF** vaak iets scherper naar voren dan in de vijf brede Big Five-domeinen?',
    options: [
      'Omdat de 16PF uitsluitend fysiologische hormoonspiegels meet',
      'Omdat de 16PF alleen bij mannen in één land is afgenomen',
      'Omdat smallere schalen tegengestelde facetten binnen één breed domein *niet* tegen elkaar uitmiddelen'
    ],
    correctIndex: 2,
    optionExplanations: [
      'De 16PF is gewoon een zelfrapportagevragenlijst voor persoonlijkheidstrekken, geen medische hormoontest.',
      'Onjuist: de 16PF wordt breed internationaal bij zowel mannen als vrouwen toegepast om nauwkeurige trekprofielen te vergelijken.',
      'Precies! Als mannen hoger scoren op één facet (zoals assertiviteit) en vrouwen op een ander facet binnen hetzelfde domein, dempt het domeingemiddelde dat contrast — smallere schalen maken het weer zichtbaar.'
    ],
    explanation: 'Net zoals bij facetten in de Big Five tekenen sekseverschillen zich in smallere schalen (zoals de **16PF**) scherper af dan in grove domeinscores.'
  },
  {
    id: 'pp-ch16-16',
    chapterId: 'pers-16',
    question: 'De meta-analyse van **Su et al. (2009)** bij ongeveer een half miljoen mensen vond $d = 0{,}93$ op de **people–things dimensie**. Wat houdt deze bevinding in?',
    options: [
      'Mannen hebben gemiddeld sterkere interesse in *dingen* en vrouwen in *mensen* — één van de grootste psychologische sekseverschillen',
      'Vrouwen hebben gemiddeld meer interesse in mechaniek en mannen meer in zorgberoepen',
      'Het is een klein effect dat nauwelijks merkbaar is in studiekeuzes'
    ],
    correctIndex: 0,
    optionExplanations: [
      'Klopt helemaal! **$d = 0{,}93$** is een groot effect volgens Cohens normen (±0,80) en behoort tot de aller-grootste bekende psychologische sekseverschillen (nog altijd met overlap!).',
      'Dat keert de empirische richting om: de *people*-kant ligt gemiddeld hoger bij vrouwen en de *things*-kant gemiddeld hoger bij mannen.',
      'Met Cohens norm (±0,20 klein, ±0,50 middel, ±0,80 groot) is $d = 0{,}93$ nadrukkelijk een **groot** effect — het is een belangrijke verklaring voor verschillen in studie- en beroepsvoorkeuren.'
    ],
    explanation: 'Onthoud voor het tentamen: **`people–things` (`d = 0,93`, Su et al., 2009)** is hét klassieke grote interesseverschil tussen mannen en vrouwen.'
  },
  {
    id: 'pp-ch16-17',
    chapterId: 'pers-16',
    question: 'Vrouwen ervaren na de puberteit 1,5 tot 3× vaker een **depressie** dan mannen. Welke cognitieve emotieregulatiestijl (**Nolen-Hoeksema**) draagt hier sterk aan bij?',
    options: [
      'Probleemgerichte coping gericht op snelle actie',
      'Rumineren (herhaaldelijk piekeren zonder tot een oplossing te komen)',
      'Globaal zelfbeeld dat bij vrouwen boven de 60 jaar plots instort'
    ],
    correctIndex: 1,
    optionExplanations: [
      'Probleemgerichte coping is doorgaans adaptief bij controleerbare stressoren en vormt juist *geen* kernfactor voor het hogere depressierisico.',
      'Precies! **Rumineren** (*piekeren zonder oplossing*, Nolen-Hoeksema) versterkt samen met lichaamsontevredenheid het grotere depressierisico bij vrouwen na de puberteit.',
      'Dat klopt niet met de zelfbeelddata: het kleine voordeel voor mannen ($d = 0{,}21$) piekt rond 15–18 jaar ($d = 0{,}33$) en *verdwijnt* juist bij 60+!'
    ],
    explanation: 'Na de puberteit stijgt depressie bij vrouwen mede door **rumineren** (*Nolen-Hoeksema*) en lichaamsontevredenheid. Het sekseverschil in globaal zelfbeeld verdwijnt juist bij 60+.'
  },
  {
    id: 'pp-ch16-18',
    chapterId: 'pers-16',
    question: 'Hoe weerlegden **Buss et al. (1999)** de **double-shot-hypothese** (*DeSteno & Salovey*) over sekseverschillen in jaloezie?',
    options: [
      'Ze lieten zien dat jaloezie in geen enkele cultuur fysiologische reacties oproept',
      'Ze vroegen uitsluitend naar financiële ontrouw, waarna alle verschillen verdwenen',
      'Ze lieten kiezen wat erger was toen *beide* ontrouwen tegelijk gebeurden: 63% van de mannen koos seksueel erger vs. 87% van de vrouwen emotioneel erger'
    ],
    correctIndex: 2,
    optionExplanations: [
      'Integendeel: ook fysiologische metingen bevestigen het sekseverschil in reacties op seksuele versus emotionele ontrouw.',
      'Dat was niet de opzet: ze hielden de dubbele implicatie juist constant door beide ontrouwen expliciet *tegelijk* te laten plaatsvinden.',
      'Uitstekend! De *double-shot*-hypothese stelde dat mannen denken dat seks = liefde en vrouwen andersom. Toen beide tegelijk gebeurden, bleef het verschil keihard staan: **63% mannen seksueel** (vs. 13% vrouwen) en **87% vrouwen emotioneel** (vs. 37% mannen)!'
    ],
    explanation: '**Buss et al. (1999)** ontkrachtten de *double-shot*-hypothese door beide vormen van ontrouw gelijktijdig voor te leggen — de sekseverschillen bleven overtuigend overeind.'
  },
  {
    id: 'pp-ch16-19',
    chapterId: 'pers-16',
    question: 'Na stevige methodologische kritiek op het oorspronkelijke androgynie-ideaal pasten zowel **Janet Spence (PAQ)** als **Sandra Bem (BSRI)** hun model aan. Welk verschil klopt?',
    options: [
      'Spence verduidelijkte dat haar schalen *instrumentaliteit* en *expressiviteit* meten; Bem stelde *gender-aschematisch* zijn als ideaal',
      'Spence schafte het onderscheid tussen twee assen af en keerde terug naar één bipolaire lijn',
      'Bem concludeerde dat mensen die gender als belangrijkste denkfilter gebruiken het gezondst zijn'
    ],
    correctIndex: 0,
    optionExplanations: [
      'Helemaal raak! **Spence (1999)** benadrukte twee persoonlijkheidsstijlen (*instrumentaliteit* vs. *expressiviteit* i.p.v. brede "genderrollen"); **Bem** verlegde het ideaal naar **gender-aschematisch** zijn.',
      'Niet waar: beide onderzoeksters hielden vast aan het idee dat taakgerichte en zorgzame eigenschappen onafhankelijke dimensies zijn.',
      'Precies omgedraaid! **Gender-aschematisch** betekent juist dat je gender *niet* als automatisch filter gebruikt om informatie te verwerken.'
    ],
    explanation: 'Klassiek tentamenonderscheid: **Spence (1999)** = *instrumentaliteit* vs. *expressiviteit*; **Bem** = *gender-aschematisch* zijn als ideaal.'
  },
  {
    id: 'pp-ch16-20',
    chapterId: 'pers-16',
    question: 'Welke uitspraak vat het onderzoek naar **genderstereotypen** (Williams & Best; Ellemers, 2018) het best samen?',
    options: [
      'Stereotypen zijn per land volledig willekeurig en hebben geen invloed op echte levenskansen',
      'Wereldwijd zien mensen mannen als instrumenteel en vrouwen als communaal; stereotypen overschatten gemiddelde verschillen en kosten echte kansen, gezondheid en geld',
      'Stereotypen hebben slechts één component (affectief) en bevatten nooit subtypen zoals de carrièrevrouw'
    ],
    correctIndex: 1,
    optionExplanations: [
      'Dat klopt niet: **Williams & Best** vonden over 30 landen een opvallend consistent patroon, en **Ellemers (2018)** laat zien dat stereotypen reële schade aan kansen, gezondheid en inkomen veroorzaken.',
      'Precies! Hoewel stereotypen soms ruwweg de richting van gemiddelde verschillen raken, *overschatten* mensen hun grootte — en ze zijn geordend in subtypen (zoals de *Madonna–hoer dichotomie* en *kakker/tutje* in NL).',
      'Onjuist: genderstereotypen bestaan uit **drie** onderdelen (*cognitief, affectief en gedragsmatig*) en werken veelvuldig met subtypen.'
    ],
    explanation: 'Genderstereotypen (*cognitief, affectief, gedragsmatig*) verbinden mannen aan **instrumenteel** en vrouwen aan **communaal** (30 landen), overdrijven het echte verschil en kosten echte kansen (Ellemers, 2018).'
  },

  // =========================================================================
  // HOOFDSTUK 17 — Cultuur en Persoonlijkheid (20 vragen: 7 / 7 / 6)
  // =========================================================================
  {
    id: 'ppq-39',
    chapterId: 'pers-17',
    question: 'Welk percentage van de proefpersonen in topbladen komt uit **WEIRD**-populaties — en welk deel van de wereldbevolking is dat?',
    options: [
      '50% uit 25%',
      '96% uit 12%',
      '70% uit 40%'
    ],
    correctIndex: 1,
    optionExplanations: [
      'Dit onderschat de scheefheid enorm: de dominantie van westerse, hoogopgeleide studentensteekproeven is in toptijdschriften veel extremer dan 50% uit 25%.',
      'Helemaal exact! **96%** van de proefpersonen in toptijdschriften komt uit slechts **12%** van de wereldbevolking (*Western, Educated, Industrialized, Rich, Democratic*).',
      'Hoewel dit al scheef zou zijn, liggen de echte cijfers uit Henrich et al. (H17 & H20) op een veel dramatischer 96% uit 12%.'
    ],
    explanation: '**96%** van de proefpersonen komt uit slechts **12%** van de wereldbevolking (**WEIRD-bias**, H17 & H20) — daarom moeten we voorzichtig zijn met claims over "de mens"!'
  },
  {
    id: 'ppq-40',
    chapterId: 'pers-17',
    question: 'Een cultuur waarin hoge mobiliteit en weinig verwanten *individualisme* activeren is een voorbeeld van:',
    options: [
      'Evoked culture',
      'Transmitted culture',
      'Etic measurement bias'
    ],
    correctIndex: 0,
    optionExplanations: [
      'Precies goed! **Evoked culture** (opgeroepen cultuur) ontstaat wanneer een universeel menselijk mechanisme door de lokale *ecologie* (hier: mobiliteit en verwantenstructuur) wordt geactiveerd.',
      '**Transmitted culture** gaat over ideeën, taboes en tradities die in iemands geest ontstonden en via *sociale overdracht/opvoeding* worden doorgegeven — niet direct opgeroepen door ecologie.',
      'Dat is een methodologisch meetprobleem bij vertaalde vragenlijsten, geen cultureel ontstaansmechanisme voor individualisme.'
    ],
    explanation: '**Evoked culture**: een gedeeld menselijk potentieel dat door de lokale *ecologie* wordt geactiveerd (denk aan zweetklieren bij hitte, pathogeendruk of voedselvariantie)!'
  },
  {
    id: 'pp-ch17-03',
    chapterId: 'pers-17',
    question: 'Het boek opent H17 met het contrast tussen oorlogszuchtige laagland-**Yanomamö** (*unokai*) en vreedzame hoogland-Yanomamö. Waarom waarschuwen auteurs dat "cultuur" slechts een *beschrijving* is?',
    options: [
      'Omdat er binnen één volk helemaal geen verschillen in gedrag mogen bestaan',
      'Omdat het woord "cultuur" bewijst dat biologie geen enkele rol speelt bij agressie',
      'Omdat het labelen van een groep nog niet verklaart *welk* mechanisme (ecologie, geschiedenis of normen) het verschil veroorzaakt'
    ],
    correctIndex: 2,
    optionExplanations: [
      'Juist het contrast tussen de laagland- en hoogland-Yanomamö laat zien dat er zelfs binnen één volk grote verschillen bestaan.',
      'Het boek verwerpt zo’n zwart-wit tegenstelling: cultuur en evolutionaire mechanismen werken juist samen (*evoked culture*).',
      'Precies! Zeggen *"dat komt door hun cultuur"* vervangt de vraag door een etiket. Je moet altijd verder graven naar *evoked*, *transmitted* of universele mechanismen.'
    ],
    explanation: 'Belangrijke academische reflex uit H17: **"cultuur" is een beschrijving, geen verklaring** — benoem altijd het onderliggende proces (ecologie, overdracht of universalia).'
  },
  {
    id: 'pp-ch17-04',
    chapterId: 'pers-17',
    question: 'In regio’s met een historisch **hoge pathogeendruk** (veel infectieziekten) scoren mensen gemiddeld lager op Openheid en sterker op collectivisme/conformiteit. Welk mechanisme illustreert dit?',
    options: [
      'Het *gedragsimmuunsysteem* als vorm van opgeroepen cultuur (*evoked culture*)',
      'Het *reference-group effect* bij het invullen van vragenlijsten',
      'Westerse zelfverheffing (*self-enhancement*) toegepast op gezondheid'
    ],
    correctIndex: 0,
    optionExplanations: [
      'Helemaal raak! Het **gedragsimmuunsysteem** wordt door hoge ziektedruk geactiveerd: voorzichtigheid tegenover vreemden en sterke groepsnormen verkleinen de kans op besmetting.',
      'Het *reference-group effect* is een meetbias waarbij je jezelf vergelijkt met je directe buren, niet de ecologische oorzaak achter lagere Openheid bij pathogeendruk.',
      'Zelfverheffing gaat over een rooskleurig zelfbeeld; dit mechanisme beschermt tegen echte fysieke besmettingsrisico’s.'
    ],
    explanation: 'Een van de drie topvoorbeelden van **evoked culture**: hoge *pathogeendruk* activeert het **gedragsimmuunsysteem** (↓ Openheid, ↑ conformiteit/collectivisme).'
  },
  {
    id: 'pp-ch17-05',
    chapterId: 'pers-17',
    question: 'Bij de Aché slaagt slechts 60% van de jachten, en daarom wordt vlees gedeeld met de hele stam, terwijl verzameld voedsel binnen het gezin blijft. Waarom is dit zo’n goed voorbeeld van **evoked culture**?',
    options: [
      'Omdat alleen westerse samenlevingen voedsel delen wanneer er schaarste heerst',
      'Omdat *hoge variantie* in voedselopbrengst wereldwijd delen oproept als sociale verzekering (net als bij de egalitaire *!Kung San* vs. *Gana San*)',
      'Omdat het bewijst dat voedselvoorkeuren uitsluitend willekeurige religieuze taboes zijn'
    ],
    correctIndex: 1,
    optionExplanations: [
      'Integendeel: dit fenomeen werd juist aangetoond bij niet-westerse jager-verzamelaars zoals de Aché en de !Kung San.',
      'Precies goed! Hoge *variantie* (vandaag geluk, morgen honger) roept breed delen op als risicospreiding; lage *variantie* (verzameld voedsel of opslag bij de Gana San) houdt voedsel binnen het gezin.',
      'Religieuze voedseltaboes zijn voorbeelden van *transmitted culture*; bij de Aché volgt het delingspatroon direct de ecologische *variantie* in opbrengst.'
    ],
    explanation: 'Tweede topvoorbeeld van **evoked culture**: **hoge voedselvariantie** activeert stambreed delen (Aché, *!Kung San*), lage variantie houdt het binnen het gezin (*Gana San*).'
  },
  {
    id: 'pp-ch17-06',
    chapterId: 'pers-17',
    question: 'Een student uit het Amerikaanse Zuiden wordt in het lab van **Nisbett & Cohen (1996)** tegen de schouder gebotst en uitgescholden. Wat vonden zij in vergelijking met noordelijke studenten?',
    options: [
      'Zuidelijke studenten glimlachten beleefd weg en hadden een lagere hartslag door *display rules*',
      'Er was geen verschil na de belediging; het verschil bestond alleen vooraf in rust',
      'Zuidelijke studenten vertoonden hogere testosteronstijgingen en meer agressie door de **eercultuur** (*culture of honour*)'
    ],
    correctIndex: 2,
    optionExplanations: [
      'Het wegmaskeren van negatieve emoties met een glimlach hoort bij *Ekmans display rules* in Japan, niet bij het Amerikaanse eercultuur-experiment.',
      'Dat klopt niet: vóór de belediging waren beide groepen kalm en gelijk; pas de *belediging* triggerde de fysiologische en gedragsmatige reactie.',
      'Exact! **Eerculturen** ontstonden in veehouderij-economieën waar bezit in één nacht gestolen kon worden en je reputatie je beschermde (in NL-Turks onderzoek van **van Osch et al., 2013** draaide het vooral om *familie-eer*!).'
    ],
    explanation: 'Derde topvoorbeeld van **evoked culture**: **eerculturen** (*vs. dignity & face*) reageren sterker fysiologisch en agressief op beledigingen (**Nisbett & Cohen, 1996**).'
  },
  {
    id: 'pp-ch17-07',
    chapterId: 'pers-17',
    question: 'In de studie van **Shweder (1990)** beoordelen Brahman-hindoes en Amerikanen totaal verschillend of een weduwe vis mag eten, maar ze zijn het erover eens dat een ziekenhuis dat een arme gewonde weigert fout zit. Wat illustreert het *verschil* over de weduwe?',
    options: [
      'Overgedragen cultuur (*transmitted culture*) — aangeleerde morele regels en voedseltaboes',
      'Het *gedragsimmuunsysteem* door een plotselinge epidemie',
      'Een fout in de vertaling van de NEO-PI-R (*etic bias*)'
    ],
    correctIndex: 0,
    optionExplanations: [
      'Helemaal raak! Voedseltaboes en rituele rouwregels (zoals rundvlees eten of vis voor een weduwe) worden via sociale interactie van generatie op generatie doorgegeven: **transmitted culture**.',
      'Hoewel sommige taboes *indirect* hygiëne kunnen raken, gebruikt H17 Shweder (1990) specifiek als schoolvoorbeeld van *overgedragen* morele ideeën versus universele schade.',
      'Shweder nam morele dilemma-interviews af en geen NEO-PI-R persoonlijkheidsvragenlijst.'
    ],
    explanation: '**Shweder (1990)** toont tegelijk culturele *overdracht* (*transmitted culture*: voedseltaboes/rouwregels) én een *universele* morele kern (schade door een gewonde weigeren).'
  },
  {
    id: 'pp-ch17-08',
    chapterId: 'pers-17',
    question: 'Op de **Twenty Statements Test (TST)** noemde **84% van de Japanners** zichzelf *"gewoon"*, terwijl **96% van de Amerikanen** zichzelf *"speciaal"* noemde. Welke theorie past hier direct bij?',
    options: [
      'De *gender similarities hypothesis* van Janet Hyde',
      'Markus & Kitayama’s (1991) onderscheid tussen *independent (agency)* en *interdependent (communion)* self',
      'De Raad et al.’s (2010) lexicale drie-factorenstructuur ACE'
    ],
    correctIndex: 1,
    optionExplanations: [
      'Hyde gaat over *sekseverschillen* en overlap tussen mannen en vrouwen (H16), niet over culturele zelfbeelden op de TST.',
      'Precies! In het Westen overheerst het **onafhankelijke zelf** (uniek, abstract: *"ik ben slim"*); in Oost-Azië vaker het **onderling afhankelijke zelf** (rollen/harmonie: *"ik ben een dochter"*).',
      'ACE gaat over welke drie lexicale persoonlijkheidsfactoren in 14 talen repliceerden, niet over de open zelfbeschrijvingstaak TST.'
    ],
    explanation: '**Markus & Kitayama (1991)** verbinden zelfbeeld aan culturele taak: *independence/agency* (uniek zelf) vs. *interdependence/communion* (verbonden zelf).'
  },
  {
    id: 'pp-ch17-09',
    chapterId: 'pers-17',
    question: 'Een onderzoeker toont een animatie van een aquarium. Proefpersoon A focust op de éne grote felgekleurde vis vooraan; Proefpersoon B benoemt direct de relatie tussen alle vissen, planten en stroming. Welk contrast zie je hier?',
    options: [
      '*Self-enhancement* versus *faking good*',
      '*Etic* denken versus *emic* denken',
      '*Analytisch* denken versus *holistisch* denken'
    ],
    correctIndex: 2,
    optionExplanations: [
      'Dit zijn responsstijlen in zelfrapportagevragenlijsten (College 3), niet de waarnemings- en denkstijlen bij een aquariumscène.',
      '*Etic* en *emic* zijn *onderzoeksstrategieën* in cross-cultureel persoonlijkheidsonderzoek, geen cognitieve aandachtsstijlen van deelnemers.',
      'Helemaal goed! **Analytisch denken** (Proefpersoon A) zoomt in op losse objecten en regels; **holistisch denken** (Proefpersoon B) let op het hele veld, context en onderlinge relaties.'
    ],
    explanation: 'Klassiek contrast uit H17: **analytisch** (losse objecten & regels) vs. **holistisch** denken (alle vissen en relaties in het aquarium).'
  },
  {
    id: 'pp-ch17-10',
    chapterId: 'pers-17',
    question: 'Wat is de kern van de **verplichte tentamenkritiek** op **Individualisme–Collectivisme (I–C)** (*Oyserman, 2002; Takano & Osaka, 2018; Matsumoto; Fiske*)?',
    options: [
      'Het model is te simplistisch, leunt te veel op VS vs. Japan, negeert context en leverde kleine of zelfs omgekeerde effecten op',
      'I–C meet in werkelijkheid precies hetzelfde als intelligentie (IQ)',
      'In alle 55 onderzochte studies bleken Japanners zonder uitzondering collectivistischer dan Amerikanen'
    ],
    correctIndex: 0,
    optionExplanations: [
      'Exact! Critici tonen aan dat Europeanen bijv. individualistisch kunnen zijn op het werk maar collectivistisch in het gezin — en in 11 studies waren Japanners zelfs *individualistischer*!',
      'I–C beschrijft culturele zelf- en relatieoriëntatie, geen cognitief vermogen zoals IQ.',
      'Het tegendeel is waar: **Takano & Osaka (2018)** vonden juist 11 studies waarin Japanners *individualistischer* scoorden dan Amerikanen!'
    ],
    explanation: 'Trap op het tentamen nooit in een simpel "Oost = collectivistisch, West = individualistisch"-verhaal: noem altijd **Oyserman (2002)**, **Takano & Osaka (2018)** en *contextafhankelijkheid*!'
  },
  {
    id: 'pp-ch17-11',
    chapterId: 'pers-17',
    question: 'Denen leven in een zeer individualistisch land, maar scoren toch opvallend laag op **zelfverheffing (*self-enhancement*)**. Welk cultureel principe verklaart deze beroemde uitzondering?',
    options: [
      'Het *amae*-principe uit de Japanse gehechtheid',
      '***Janteloven*** (*"denk niet dat je beter bent dan een ander"* — vergelijkbaar met ons maaiveld)',
      'De *social role paradox* van Schmitt et al. (2008)'
    ],
    correctIndex: 1,
    optionExplanations: [
      '*Amae* is een inheems Japans begrip dat een soort liefdevolle afhankelijkheid/vertrouwen beschrijft, geen Scandinavische bescheidenheidsnorm.',
      'Helemaal raak! ***Janteloven*** (*wet van Jante*) is hét schoolvoorbeeld van een overgedragen norm die zelfverheffing afremt zelfs binnen een individualistisch land.',
      'De *social role paradox* gaat over *grotere* Big Five-sekseverschillen in egalitaire landen (H16), niet over lage zelfverheffing in Denemarken.'
    ],
    explanation: 'Onthoud deze heerlijke tentamenuitzondering: **Denemarken** is individualistisch, maar door ***Janteloven*** (overgedragen cultuur!) doen Denen nauwelijks aan *self-enhancement*.'
  },
  {
    id: 'pp-ch17-12',
    chapterId: 'pers-17',
    question: 'Voordat je gemiddelde Big Five-scores (*aggregate personality*) van Nederland en Brazilië mag vergelijken, moet je eerst **meetinvariantie (*measurement invariance*)** aantonen. Wat betekent dat?',
    options: [
      'Dat in beide landen precies evenveel mannen als vrouwen meedoen',
      'Dat beide landen gemiddeld exact dezelfde score van 50 op alle trekken halen',
      'Dat de vragenlijst in beide talen écht precies hetzelfde concept op dezelfde schaal meet'
    ],
    correctIndex: 2,
    optionExplanations: [
      'Gelijke sekseverdeling is prettig voor vergelijkbaarheid, maar is *niet* de definitie van psychometrische meetinvariantie.',
      'Als beide landen verplicht gelijk zouden scoren, zou cross-cultureel vergelijken zinloos zijn! Het gaat om de *schaalbetekenis*, niet om gelijke gemiddelden.',
      'Precies! Zonder bewezen **meetinvariantie** weet je niet of een scoreverschil een écht persoonlijkheidsverschil is of een verschil in taalbetekenis of interpretatie.'
    ],
    explanation: 'Zonder **meetinvariantie** zijn ruwe landgemiddelden appels met peren — je moet eerst aantonen dat je in beide talen hetzelfde construct op dezelfde manier meet.'
  },
  {
    id: 'pp-ch17-13',
    chapterId: 'pers-17',
    question: 'Een zeer zorgvuldige Japanse student geeft zichzelf op een vragenlijst maar een 3 voor stiptheid, omdat *iedereen in haar omgeving* nóg stipter is. Welk effect vertekent deze landgemiddelden?',
    options: [
      'Het *reference-group effect*',
      'De *neurotische cascade*',
      'Het *state model*'
    ],
    correctIndex: 0,
    optionExplanations: [
      'Spot on! Bij het **reference-group effect** vergelijken mensen zichzelf niet met de wereldbevolking, maar met hun eigen buren/omgeving — waardoor echte landverschillen worden gedempt of zelfs omgedraaid.',
      'De *neurotische cascade* (H18) beschrijft hoe hoog Neuroticisme via zeven stappen tot depressie en angst leidt.',
      'Het *state model* (H18) stelt dat een depressie Neuroticisme tijdelijk omhoogduwt en daarna weer herstelt.'
    ],
    explanation: 'Let bij cross-culturele zelfrapportage op vertaalproblemen, responsstijlen, gebrek aan meetinvariantie én het **reference-group effect**.'
  },
  {
    id: 'pp-ch17-14',
    chapterId: 'pers-17',
    question: 'Welke twee namen worden in H17 genoemd bij het debat over **culturele universalia** tegenover radicaal cultuurrelativisme?',
    options: [
      'Sigmund Freud en Karen Horney',
      'Donald Brown (universalia) en Derek Freeman (weerlegging van Margaret Meads cultuurrelativisme)',
      'Hans Selye en Richard Lazarus'
    ],
    correctIndex: 1,
    optionExplanations: [
      'Freud en Horney horen bij het intrapsychische domein (H9), niet bij het antropologische universalia-debat rond Samoa.',
      'Helemaal juist! **Donald Brown** inventariseerde honderden culturele universalia, en **Derek Freeman** weerlegde Margaret Meads extreem relativistische beeld van Samoa.',
      'Selye (GAS) en Lazarus (appraisal) zijn de twee pijlers van het stress- en copingonderzoek in H18.'
    ],
    explanation: 'Bij de derde cultuurbenadering (**culturele universalia**) staan **Donald Brown** en **Derek Freeman** (weerlegging van Mead) naast **Paul Ekman**.'
  },
  {
    id: 'pp-ch17-15',
    chapterId: 'pers-17',
    question: 'In **Paul Ekmans (1973)** gruwelfilmexperiment toonden Japanse en Amerikaanse studenten *alleen* exact dezelfde walging, maar mét een onderzoeker in de kamer glimlachten de Japanners. Wat is de juiste nuance?',
    options: [
      'Japanners voelen biologisch geen walging en ervaren alleen positieve emoties',
      'Emotie-uitdrukkingen zijn 100% aangeleerd zonder universele basis',
      'De innerlijke ervaring was universeel, maar **display rules** (uitingsregels) stuurden de publieke expressie — al lazen *Trobriand-eilanders* het westerse angstgezicht als dreiging!'
    ],
    correctIndex: 2,
    optionExplanations: [
      'Integendeel: toen ze alleen waren, lieten de Japanse studenten *precies dezelfde* walging zien als de Amerikaanse studenten.',
      'Dat spreekt de conditie *"alleen"* tegen, waarin de gezichtsuitdrukkingen juist identiek waren.',
      'Uitstekend én met de exacte kritische kanttekening uit H17: universele basisemoties worden gemoduleerd door **display rules**, en het blijft oppassen bij interpretaties zoals bij de **Trobriand-eilanders**!'
    ],
    explanation: '**Ekman (1973)**: universele emoties (*ervaring*) vs. culturele **display rules** (*expressie*). Voeg op het tentamen altijd de **Trobriand-nuance** toe!'
  },
  {
    id: 'pp-ch17-16',
    chapterId: 'pers-17',
    question: 'Een onderzoeker vertaalt de westerse NEO-PI-R letterlijk en neemt hem af bij de ongeletterde **Tsimane** in Bolivia — waar de vijf factoren *niet* goed repliceerden. Welke benadering gebruikte deze onderzoeker?',
    options: [
      'De **etic**-benadering (*transport and test*)',
      'De **emic**-benadering (lexicaal/inheems)',
      'De *Big Eight*-methode van De Raad & Barelds'
    ],
    correctIndex: 0,
    optionExplanations: [
      'Precies goed! **Etic** (*transport and test*) legt een westerse vragenlijst van buitenaf op — die werkt vaak goed in 50+ geletterde culturen, maar liep vast bij de Tsimane in Bolivia.',
      '**Emic** doet juist het omgekeerde: beginnen in de taal en begrippen van de cultuur zelf (zoals het Japanse *amae*!).',
      'De Big Eight (College 2) is een *emic*/lexicale studie binnen de Nederlandse taal inclusief werkwoorden en zelfstandig naamwoorden.'
    ],
    explanation: 'Ezelbruggetje: **et**ic = van buitenaf **et**ransporteren (*transport and test*); **em**ic = van binnenuit (**e**igen **m**oederstaal, zoals *amae*, Swahili of Hindi).'
  },
  {
    id: 'pp-ch17-17',
    chapterId: 'pers-17',
    question: 'Welke inheemse (**emic**) persoonlijkheidsstructuren werden in **College 2** besproken naast de westerse Big Five?',
    options: [
      'Alleen Extraversie en Neuroticisme (Eysencks model) in het Mandarijn',
      'De **3 Hindi *gunas*** (*Rajasic, Sattvic, Tamasic*) en de **6 Swahili-factoren** (*Wema, Unafiki…*)',
      'De 4 temperamenten van Galenus als universele uitkomst van alle Aziatische talen'
    ],
    correctIndex: 1,
    optionExplanations: [
      'Eysencks model is een westers biologisch model, geen *emic* structuur uit inheemse lexicale studies.',
      'Helemaal raak! College 2 toonde hoe *emic* onderzoek o.a. de **3 Hindi *gunas***, de **6 Swahili-factoren** én unieke 5e factoren opleverde (Hongaars: *honest/humane/altruistic*; Italiaans: *rebellious/progressive*; Duits: *intelligent/talented*).',
      'Galenus’ vier humoren horen bij de antieke westerse geschiedenis (College 1), niet bij modern lexicaal *emic* onderzoek.'
    ],
    explanation: 'Inheems (*emic*) onderzoek (College 2) vindt echte lokale rijkdom: **3 Hindi *gunas***, **6 Swahili-factoren**, *Honesty-Humility* en taal-specifieke 5e factoren!'
  },
  {
    id: 'pp-ch17-18',
    chapterId: 'pers-17',
    question: 'Wanneer **De Raad et al. (2010, College 2)** lexicale persoonlijkheidsstructuren in **14 talen** vergeleken, welke factoren bleken echt universeel repliceerbaar?',
    options: [
      'Alle vijf factoren van de NEO-PI-R inclusief Openness',
      'Alleen Neuroticisme en Openness (NO)',
      'Alleen **ACE** (*Agreeableness, Conscientiousness, Extraversion*)'
    ],
    correctIndex: 2,
    optionExplanations: [
      'Openness en Neuroticisme haalden de strenge cross-culturele replicatietoets over alle 14 talen juist *niet* betrouwbaar!',
      'Dat zijn precies twee factoren die *buiten* het stabiele drie-factorencore vielen.',
      'Top! **De Raad et al. (2010)** concludeerden dat alleen **ACE** (*Agreeableness, Conscientiousness, Extraversion*) betrouwbaar in alle 14 talen repliceert.'
    ],
    explanation: 'Vaste college-anker (**College 2**): cross-cultureel in 14 talen repliceert niet de hele Big Five, maar alleen de stevige kern **ACE**!'
  },
  {
    id: 'pp-ch17-19',
    chapterId: 'pers-17',
    question: 'Mensen zijn ervan overtuigd dat Engelsen gereserveerd zijn en Italianen enorm extravert. Wat vonden **Terracciano et al. (2005)** toen ze die **nationale karakterstereotypen** vergeleken met echte metingen?',
    options: [
      'Nationale karakterstereotypen correleren totaal *niet* met echte persoonlijkheidsmetingen',
      'Ze klopten bijna perfect ($r \\approx 0{,}85$) zodra je voor taal vertaalde',
      'Ze klopten uitsluitend voor Europese landen en niet voor Aziatische landen'
    ],
    correctIndex: 0,
    optionExplanations: [
      'Precies! Een heerlijke wetenschappelijke uitsmijter uit H17: wat mensen *denken* over het karakter van een volk blijkt bij echte meting gewoon onwaar.',
      'Niet waar: de correlatie tussen stereotypen en echte gemiddelde trekscores lag rond nul.',
      'Ook binnen Europa faalden de populaire stereotypen over "koele Britten" en "uitbundige Italianen".'
    ],
    explanation: '**Terracciano et al. (2005)**: nationale karakterstereotypen zijn *ongegrond* — ze hangen niet samen met echte gemeten persoonlijkheidsverschillen tussen landen!'
  },
  {
    id: 'pp-ch17-20',
    chapterId: 'pers-17',
    question: 'Wat benadrukt **Kühnen et al. (2024, College 6)** over cultuur binnen één land?',
    options: [
      'Alleen landsgrenzen bepalen cultuur; binnen een land denkt iedereen hetzelfde',
      'Ook **sociale klasse** vormt een cultuur: mensen uit de *working class* zijn gemiddeld sterker *interdependent*',
      'Hoge sociale klasse leidt altijd tot minder zelfvertrouwen en meer afhankelijkheid van anderen'
    ],
    correctIndex: 1,
    optionExplanations: [
      'Integendeel: de overgrote meerderheid van de persoonlijkheidsvariatie zit *binnen* culturen en landen, niet ertussen!',
      'Uitstekend college-anker! Net als landen (en historisch tijdperk) vormt ook **sociale klasse** een culturele context, waarbij *working class* sterker gericht is op onderlinge afhankelijkheid (*interdependence*).',
      'Dat keert de bevinding om: hogere sociale klasse gaat gemiddeld juist vaker samen met meer ervaren persoonlijke controle en *independence*.'
    ],
    explanation: 'Vergeet **College 6 (Kühnen et al., 2024)** niet: cultuur zit óók *binnen* één land — denk aan **sociale klasse** (*working class* = sterker *interdependent*) en historisch tijdperk!'
  },

  // =========================================================================
  // HOOFDSTUK 18 — Stress, Coping, Aanpassing en Gezondheid (20 vragen: 7 / 7 / 6)
  // =========================================================================
  {
    id: 'ppq-41',
    chapterId: 'pers-18',
    question: 'In welk van de 5 gezondheidsmodellen uit **College 7** speelt **appraisal** (primair = JA & secundair = NEE) de hoofdrol?',
    options: [
      'Predisposition model',
      'Transactional model',
      'Illness behavior model'
    ],
    correctIndex: 1,
    optionExplanations: [
      'Het **predisposition model** draait om een *derde onbekende variabele* (zoals genetische aanleg) die zowel de persoonlijkheidstrek als de ziekte veroorzaakt.',
      'Helemaal raak! In het **transactionele model** (Lazarus) beïnvloedt persoonlijkheid drie dingen: blootstelling aan stressvolle events, **appraisal** (primair JA & secundair NEE!) en coping.',
      'Het **illness behavior model** gaat niet over echte bedreigingsevaluatie van events, maar over hoe mensen normale lichaamssignalen interpreteren en als ziekte labelen.'
    ],
    explanation: 'Het **transactionele model** (Lazarus) draait om **appraisal** (bedreiging vs. draagkracht), blootstelling (hoog N tot 3× zoveel events!) en coping.'
  },
  {
    id: 'ppq-42',
    chapterId: 'pers-18',
    question: 'Welke **coping-match** is volgens College 7 het meest effectief bij een *oncontroleerbare* stressor (zoals rouw)?',
    options: [
      'Probleemgericht',
      'Emotiegericht',
      'Vermijdingsgericht (voor altijd)'
    ],
    correctIndex: 1,
    optionExplanations: [
      '**Probleemgerichte coping** werkt het best bij *controleerbare* stressoren (zoals een deadline). Bij rouw kun je de situatie niet "oplossen".',
      'Precies goed! Bij een *oncontroleerbare* stressor helpt **emotiegerichte coping** het beste om de pijn te verwerken en betekenis te geven.',
      '**Vermijdingsgerichte coping** verlaagt spanning alleen heel *kortdurend*; op de lange termijn houdt het het probleem juist in stand of maakt het erger.'
    ],
    explanation: 'De gouden **coping-match-regel** (College 7): *probleemgericht* = controleerbaar; *emotiegericht* = oncontroleerbaar; *vermijding* = alleen kortdurend!'
  },
  {
    id: 'ppq-43',
    chapterId: 'pers-18',
    question: 'Wat is de verrassende **Extraversie-paradox** in de nieuwere gezondheidsstudies van **College 7**?',
    options: [
      'Hogere weerstand tegen verkoudheid (Cohen 2003), maar indicaties voor hoger COVID-19-risico',
      'Lagere weerstand tegen verkoudheid en lager COVID-19-risico',
      'Extraversie heeft geen enkel verband met gezondheid'
    ],
    correctIndex: 0,
    optionExplanations: [
      'Spot on! Extraverten hadden een betere afweer tegen een verkoudheidsvirus (*Cohen et al., 2003*), **maar** door meer sociaal contact ook indicaties voor ↑ COVID-19 en risicovoller seksueel gedrag.',
      'Dat keert beide richtingen van de College 7-bevinding precies om!',
      'Extraversie hangt wel degelijk samen met specifieke gezondheidsuitkomsten — juist die *tegenstrijdige* richting maakt het een paradox.'
    ],
    explanation: 'Topaccent uit **College 7**: de **Extraversie-paradox** — ↑ weerstand tegen verkoudheid (*Cohen, 2003*), maar indicaties voor ↑ COVID-19 door meer sociaal contact!'
  },
  {
    id: 'pp-ch18-04',
    chapterId: 'pers-18',
    question: 'Twee collega’s krijgen exact dezelfde zware reorganisatie voor hun kiezen. De één blijft gezond door goede coping; de ander wordt ziek. Welk model uit College 7 beschrijft dat *persoonlijkheid het effect van een externe stressor modereert*?',
    options: [
      'Health behavior model',
      'Predisposition model',
      'Interactional model'
    ],
    correctIndex: 2,
    optionExplanations: [
      'Het **health behavior model** loopt via *leefstijlgedrag* (roken, slaap, sport, therapietrouw), niet via moderatie van een stressreactie.',
      'Het **predisposition model** stelt dat een *derde variabele* (bijv. genen) zowel persoonlijkheid als ziekte veroorzaakt — er is daar geen moderatie door coping.',
      'Precies! In het **interactionele model** staat de externe stressor vast, maar *modereert* persoonlijkheid (via copingstijl) of iemand er ziek van wordt.'
    ],
    explanation: 'Onthoud het onderscheid: **interactional** = coping *modereert* een externe stressor; **transactional** = persoonlijkheid beïnvloedt blootstelling + *appraisal* + coping!'
  },
  {
    id: 'pp-ch18-05',
    chapterId: 'pers-18',
    question: 'Een zeer laag-consciëntieuze man rookt veel, slaat sporten over en vergeet steeds zijn medicatie, waardoor hij diabetes type 2 ontwikkelt. Welk model past hier het directst?',
    options: [
      'Health behavior model (gezondheidsgedragmodel)',
      'Illness behavior model (ziektegedragmodel)',
      'State model (toestandsmodel)'
    ],
    correctIndex: 0,
    optionExplanations: [
      'Helemaal raak! Het **health behavior model** verklaart hoe persoonlijkheid (vooral lage Consciëntieusheid) via *leefstijl en therapietrouw* ziekte en sterfte beïnvloedt.',
      'Bij *illness behavior* is er vaak geen echte organische ziekte nodig: iemand is overgevoelig voor en bezorgd over normale lichaamssignalen.',
      'Het *state model* draait de pijl om: een ziekte (zoals depressie) duwt een trekscore tijdelijk omhoog.'
    ],
    explanation: 'De link **Consciëntieusheid ↔ leefstijl ↔ gezondheid** (roken, slaap, bewegen, therapietrouw) is hét klassieke schoolvoorbeeld van het **health behavior model**.'
  },
  {
    id: 'pp-ch18-06',
    chapterId: 'pers-18',
    question: 'Piet voelt een onschuldig steekje in zijn borst en belt direct in paniek de huisarts. Een andere theorie stelt dat een *derde genetische variabele* zowel zijn hoge Neuroticisme als echte hartproblemen veroorzaakt. Welke twee modellen staan hier tegenover elkaar?',
    options: [
      'Transactional model en scar model',
      'Interactional model en spectrum model',
      'Illness behavior model (Piet) en predisposition model (derde variabele)'
    ],
    correctIndex: 2,
    optionExplanations: [
      'Geen van beide focust op een *derde genetische variabele* of op het hyperalert interpreteren van onschuldige lichaamssignalen.',
      'Het *spectrum model* stelt dat persoonlijkheid en stoornis op één continuüm liggen (basis van HiTOP), niet dat een derde variabele beide los veroorzaakt.',
      'Exact! **Illness behavior** = normale lichaamssignalen snel als ziekte interpreteren; **predisposition** = een **derde variabele** veroorzaakt zowel de trek als de ziekte!'
    ],
    explanation: 'Vaste tentamenvalkuil opgelost: *derde variabele* = **predisposition**; *normale lichaamssignalen ziek noemen* = **illness behavior**.'
  },
  {
    id: 'pp-ch18-07',
    chapterId: 'pers-18',
    question: 'Na een zware depressieve episode keert iemands Neuroticisme binnen 12 maanden terug naar de oude basislijn, maar blijft zijn zelfbeeld en Consciëntieusheid blijvend lager. Hoe noemen we deze twee effecten?',
    options: [
      'Neuroticisme toont het **state model**; zelfbeeld/Consciëntieusheid het **scar model**',
      'Beide zijn voorbeelden van het **spectrum model** (HiTOP)',
      'Neuroticisme toont het **scar model**; zelfbeeld het **state model**'
    ],
    correctIndex: 0,
    optionExplanations: [
      'Briljant! Bij het **state model** is de verandering tijdelijk (na 3–18 mnd terug op basislijn); bij het **scar model** laat de depressie een *blijvend litteken* achter.',
      'Het **spectrum model** ziet persoonlijkheid en stoornis als één doorlopend continuüm, zonder tijdelijke verschuiving of blijvend spoor na herstel.',
      'Precies omgedraaid! *State* = tijdelijke toestand; *scar* = blijvend litteken.'
    ],
    explanation: 'Naast de 5 College 7-modellen ken je uit H18 ook **spectrum** (continuüm), **state** (tijdelijk, 3–18 mnd) en **scar** (blijvend spoor)!'
  },
  {
    id: 'pp-ch18-08',
    chapterId: 'pers-18',
    question: 'Welke drie elementen zitten samen in de beroemde **`stress bucket` (*stressemmer*)** uit **College 7**?',
    options: [
      'Alarm, weerstand en uitputting',
      'Stress, coping en persoonlijke kwetsbaarheden (*"alleen veel stress is niet voldoende"*)',
      'Primaire beoordeling, secundaire beoordeling en *self-efficacy*'
    ],
    correctIndex: 1,
    optionExplanations: [
      'Dat zijn de drie fasen van **Selye’s GAS** (*algemeen adaptatiesyndroom*), niet de onderdelen van de stressemmer.',
      'Helemaal exact! Stress giet water in de emmer, kwetsbaarheden (zoals N of aanleg) bepalen de grootte van de emmer, en coping is het kraantje onderaan dat water afvoert!',
      'Dat verwijst naar *Lazarus & Folkman* gecombineerd met *Bandura*, niet naar de drie-elementenmetafoor van de stressemmer.'
    ],
    explanation: 'De **`stress bucket`** (*College 7*): pas als stress sneller binnenstroomt dan je *coping-kraantje* afvoert — gegeven jouw *kwetsbaarheden* — loopt de emmer over!'
  },
  {
    id: 'pp-ch18-09',
    chapterId: 'pers-18',
    question: 'Wat is de juiste volgorde van de drie fasen in **Hans Selye’s GAS** — én welke kritische nuance voegt H18 toe?',
    options: [
      'Weerstand → alarm → herstel; bewezen voor elke stressor',
      'Uitputting → alarm → weerstand; alleen geldig voor fysieke kou',
      'Alarm → weerstand → uitputting; Selye’s claim dat *elke* stressor exact dezelfde lichamelijke reactie geeft is weerlegd'
    ],
    correctIndex: 2,
    optionExplanations: [
      'Verkeerde volgorde en verkeerde nuance: *alarm* (shock + counter-shock) komt eerst, en de volkomen aspecifieke reactie op *elke* stressor is weerlegd.',
      'Uitputting is pas de *laatste* fase, nadat langdurige weerstand de reserves heeft opgebrand.',
      'Helemaal raak! **Alarm** → **weerstand** (immuunsysteem onderdrukt) → **uitputting**, met de nuance dat niet alle stressoren één identieke respons oproepen.'
    ],
    explanation: 'Onthoud **Selye’s GAS**: *alarm → weerstand → uitputting*, plus de nuance dat verschillende stressoren *niet* één identieke lichamelijke reactie geven.'
  },
  {
    id: 'pp-ch18-10',
    chapterId: 'pers-18',
    question: 'Een student presteert het scherpst bij *matige* tentamenspanning, terwijl nul spanning suf maakt en extreme paniek haar doet blokkeren. Welke twee verwante concepten passen hierbij?',
    options: [
      'De **Yerkes–Dodson wet** en **hormesis** (*hormetic zone*)',
      'De *neurotische cascade* en het *illness behavior model*',
      '*Broaden-and-build* en het *Pennebaker-effect*'
    ],
    correctIndex: 0,
    optionExplanations: [
      'Precies goed! **Yerkes–Dodson** beschrijft de omgekeerde U-curve (piek bij matige spanning), en **hormesis** noemt een lage/gezonde dosis stress de *hormetic zone*.',
      'De neurotische cascade en ziektegedrag beschrijven juist schadelijke klachtenspiraaltjes, geen helpende matige stressdosis.',
      '*Broaden-and-build* gaat over positieve emoties en *Pennebaker* over emotioneel schrijven — beide heel waardevol, maar niet de U-curve van prestatie en stress.'
    ],
    explanation: 'Niet alle stress is slecht: de **Yerkes–Dodson wet** en **hormesis** (*hormetic zone*) laten zien dat matige prikkels prestaties en weerbaarheid kunnen versterken.'
  },
  {
    id: 'pp-ch18-11',
    chapterId: 'pers-18',
    question: 'Welke gebeurtenissen staan op nummer 1, 2 en 3 van **Holmes & Rahe’s (1967)** schaal voor levensgebeurtenissen (*College 7*)?',
    options: [
      'Ontslag (100), huwelijk (73), vakantie (65)',
      'Dood van partner (100), scheiding (73), scheiding van tafel en bed (65)',
      'Dood van familielid (100), verhuizing (73), ruzie op werk (65)'
    ],
    correctIndex: 1,
    optionExplanations: [
      'Verkeerde punten en posities: huwelijk is **50**, ontslag **47**, en vakantie slechts **13**.',
      'Exact! De top 6 uit College 7: dood partner (**100**), scheiding (**73**), scheiding tafel/bed (**65**), dood familielid (**63**), huwelijk (**50**), ontslag (**47**).',
      'Dood familielid staat op plaats 4 met **63** punten, achter dood partner, scheiding en scheiding van tafel en bed.'
    ],
    explanation: 'Exacte **Holmes & Rahe (1967)**-punten uit College 7: 100 / 73 / 65 / 63 / 50 / 47. En in **Cohens neusdruppelstudie (1997)** werden gestreste mensen écht vaker verkouden!'
  },
  {
    id: 'pp-ch18-12',
    chapterId: 'pers-18',
    question: 'Wat benadrukt recent onderzoek naar **daily hassles (`LIVES 2023`, College 7)** in vergelijking met grote levensgebeurtenissen?',
    options: [
      'Dagelijkse irritaties zijn onschuldig en hebben geen meetbaar effect naast grote trauma’s',
      'Alleen fysieke ongevallen kunnen het immuunsysteem beïnvloeden',
      'Door hun herhaling hebben *daily hassles* cumulatief vaak nog *grotere* gevolgen voor de gezondheid (zelfs bij vluchtelingen soms zwaarder dan oorlogstrauma!)'
    ],
    correctIndex: 2,
    optionExplanations: [
      'Juist het omgekeerde! Door de voortdurende opstapeling voorspellen dagelijkse beslommeringen vaak sterker gezondheidsklachten dan eenmalige events.',
      'Psychologische stressoren — zoals voortdurende dagelijkse onzekerheid — beïnvloeden stress- en immuunsystemen aantoonbaar.',
      'Helemaal raak! College 7 lichtte **`LIVES 2023`** uit: aanhoudende *daily hassles* drukken cumulatief vaak zwaarder op de gezondheid dan grote gebeurtenissen uit het verleden.'
    ],
    explanation: 'Denk aan de druppel die de emmer doet overlopen: **`daily hassles` (`LIVES 2023`)** tellen elke dag op en kunnen zwaarder wegen dan eenmalige *life events*!'
  },
  {
    id: 'pp-ch18-13',
    chapterId: 'pers-18',
    question: 'Op de 7-item Nederlandse copingschaal uit **College 7** scoort iemand 16 punten en kiest hij bij angst vooral voor *afleiding en vermijding*. Wat kun je daarover zeggen?',
    options: [
      'Score >15 is *zeer hoog*, en vermijdingsgerichte coping helpt alleen *kortdurend* tegen spanning',
      'Score >15 is *laag*, en vermijding lost chronische angst blijvend op',
      'Alleen scores tussen 7 en 9 worden als *zeer hoog* geclassificeerd'
    ],
    correctIndex: 0,
    optionExplanations: [
      'Exact! De normen uit College 7 zijn: laag (7–9), gemiddeld (10–13), hoog (14–15) en **zeer hoog (>15)** — en vermijding werkt uitsluitend *kortdurend*!',
      'Precies omgedraaid: 7–9 is *laag*, en langdurige vermijding maakt angstproblemen juist erger (*neurotische paradox*!).',
      '7–9 is de laagste categorie op de 7-item copingschaal uit College 7, niet de hoogste.'
    ],
    explanation: 'College 7 copingschaal-ankers: **laag 7–9 · gemiddeld 10–13 · hoog 14–15 · zeer hoog >15**. Vermijding = korte verlichting, lange last!'
  },
  {
    id: 'pp-ch18-14',
    chapterId: 'pers-18',
    question: 'Een optimist zakt voor één tentamen, maar zegt: *"De toets was uitzonderlijk oneerlijk, dat gebeurt volgende keer niet en mijn andere vakken gaan goed."* Welke attributieregel (College 7) + optimisme-variant zie je?',
    options: [
      'Intern, stabiel, globaal — *onrealistisch optimisme* (Weinstein, 1980)',
      'Extern, instabiel, specifiek — optimistische attributiestijl bij een *slechte* gebeurtenis (naast dispositioneel optimisme & *self-efficacy*)',
      'Intern, stabiel, specifiek — *broaden-and-build* (Fredrickson)'
    ],
    correctIndex: 1,
    optionExplanations: [
      '*Intern, stabiel, globaal* bij een slechte gebeurtenis is juist de **pessimistische** attributiestijl! *Onrealistisch optimisme* (Weinstein) is denken dat risico’s jou minder treffen dan anderen.',
      'Fantastisch! Bij *slechte* gebeurtenissen attribueert een optimist **extern, instabiel en specifiek**; bij *goede* gebeurtenissen precies omgekeerd (intern, stabiel, globaal)!',
      'Ook hier staat *intern, stabiel* verkeerd voor een optimistische verklaring bij tegenslag; bovendien hoort *broaden-and-build* bij positieve emoties.'
    ],
    explanation: 'De 3 optimismevarianten (College 7): *dispositioneel* (**Scheier & Carver**), *self-efficacy* (**Bandura**) en *onrealistisch optimisme* (**Weinstein, 1980** — kan je blind maken voor risico’s!).'
  },
  {
    id: 'pp-ch18-15',
    chapterId: 'pers-18',
    question: 'Na ernstig verlies of trauma vraagt een bezorgde familie of *"de meeste mensen daar voorgoed aan ten onder gaan"*. Wat zegt het onderzoek van **Bonanno** (en **Fredrickson**)?',
    options: [
      'Ongeveer 80% ontwikkelt een chronische trauma- of angststoornis',
      'Alleen extraverte mensen kunnen zich na tegenslag ooit herstellen',
      'Veerkracht is de norm: minstens **70%** herstelt opmerkelijk goed — en positieve emoties helpen hartslag sneller herstellen (*broaden-and-build*)'
    ],
    correctIndex: 2,
    optionExplanations: [
      'Dat is een wijdverbreide misvatting die Bonanno juist overtuigend heeft weerlegd!',
      'Veerkracht is niet voorbehouden aan één enkel temperamenttype, maar komt bij de grote meerderheid van mensen voor.',
      'Wat een hoopvol anker: **Bonanno** bewees dat **≥70%** veerkrachtig herstelt, en **Barbara Fredrickson** liet zien dat positieve emoties aandacht verbreden en fysiologisch herstel versnellen!'
    ],
    explanation: 'Twee positieve pijlers in H18: **Bonanno** (*veerkracht is de norm: ≥70%!*) en **Fredrickson** (*broaden-and-build* → sneller cardiovasculair herstel).'
  },
  {
    id: 'pp-ch18-16',
    chapterId: 'pers-18',
    question: 'Welk contrast vonden **Gross & Levenson** enerzijds en **James Pennebakers schrijfparadigma** (~200 studies) anderzijds over het omgaan met heftige emoties en geheimen?',
    options: [
      'Chronisch *onderdrukken* belast het sympathische systeem extra; emoties opschrijven (met *inzichtwoorden*) leidt tot snellere wondgenezing en minder artsbezoek',
      'Chronisch onderdrukken verlaagt de hartslag en voorkomt stressklachten volledig',
      'Opschrijven van trauma’s helpt uitsluitend als je *geen enkele* emotie of betekenis benoemt'
    ],
    correctIndex: 0,
    optionExplanations: [
      'Helemaal raak! Geheimen en emoties *onderdrukken* kost fysiologische energie (**Gross & Levenson**); verwoorden met *inzichtwoorden* (**Pennebaker**) ondersteunt zelfs meetbare wondgenezing!',
      'Juist het omgekeerde: chronische emotionele suppressie verhoogt de sympathische belasting (zoals bloeddruk/hartslag) extra.',
      'Pennebakers onderzoek toont juist dat het gebruik van **inzicht- en oorzakelijke woorden** (*cognitive processing*) de sleutel is tot het gezondheidsvoordeel.'
    ],
    explanation: 'Bewaar deze tweeling voor het tentamen: **Gross & Levenson** (onderdrukken = ↑ sympathische belasting) vs. **Pennebaker** (schrijven met *inzichtwoorden* = ↑ gezondheid).'
  },
  {
    id: 'pp-ch18-17',
    chapterId: 'pers-18',
    question: '**Tentamenvalkuil!** Een workaholic werkt 60 uur per week met hoge prestatiemotivatie, maar is warm, geduldig en vriendelijk. Wat zegt modern onderzoek naar **Type A, C en D** over zijn risico op hartziekten?',
    options: [
      'Zijn harde werken maakt hem automatisch een *Type A*-risicopatiënt voor een hartinfarct',
      'Alleen **vijandigheid (*hostility*, gemeten met de BDHI in C7)** voorspelt hart- en vaatziekten betrouwbaar — niet hard werken zelf!',
      'Type C en Type D zijn veel sterker bewezen voorspellers dan de Big Five'
    ],
    correctIndex: 1,
    optionExplanations: [
      'Dat was de oude populaire mythe! Prestatiemotivatie en druk werken bleken op zichzelf *niet* dodelijk.',
      'Precies goed! Uit de hele Type A-triade blijft eigenlijk alleen **vijandigheid (*hostility*, BDHI)** overeind — en **Type C/D** sneuvelen bij continue meting grotendeels naast de Big Five.',
      'Juist het omgekeerde: **Type C** (*cancer-prone*) en **Type D** (*distressed*) blijken overbodig zodra je continu op de Big Five meet!'
    ],
    explanation: 'Prik de populaire hokjes door: bij **Type A** telt alleen **vijandigheid (*hostility*, BDHI)**; **Type C** en **Type D** voegen weinig toe bovenop de continue Big Five.'
  },
  {
    id: 'pp-ch18-18',
    chapterId: 'pers-18',
    question: 'Hoog **Neuroticisme** is goed voor ~80% van alle GGZ-kosten in Nederland. Hoe verklaart de **neurotische cascade (Suls & Martin)** dat verband?',
    options: [
      'Via één enkel gen dat zonder omgeving direct een depressie veroorzaakt',
      'Door overmatige extraversie en impulsiviteit tijdens het uitgaan',
      'Via zeven stappen: hogere reactiviteit, meer events, negatieve interpretaties, *mood spill-over*, piekeren, lage emotionele granulariteit en *contaminatiesequenties*'
    ],
    correctIndex: 2,
    optionExplanations: [
      'Integendeel: het is een *dynamisch psychologisch kettingproces* van reactiviteit, events, interpretatie en coping.',
      'Dat hoort niet bij de neurotische cascade — juist hoog **Neuroticisme** en negatief affect drijven die spiraal aan.',
      'Volledig raak! Al die zeven stappen stapelen zich op en voeden angst en depressie (waarbij **DSM-5** voor depressie alleen al **227** symptoomcombinaties kent — daarom groeit **HiTOP**!).'
    ],
    explanation: 'De **neurotische cascade (Suls & Martin)** toont in 7 concrete stappen hoe hoog N leidt tot angst en depressie. Onthoud ook: **227** DSM-5-combinaties voor depressie → *HiTOP*!'
  },
  {
    id: 'pp-ch18-19',
    chapterId: 'pers-18',
    question: 'Welke twee indrukwekkende bevindingen komen uit de **Dunedin-studie** en de therapie-meta-analyse van **Roberts et al. (2017; 207 studies)**?',
    options: [
      'Temperament op 3 jr voorspelde op 35 jr 81% van de veroordelingen & 54% van de sigaretten; therapie verlaagt N en verhoogt E (*d* = 0,30–0,40)',
      'Temperament op 3 jr had nul voorspellende waarde; therapie kan persoonlijkheidstrekken nooit veranderen',
      'Alleen de Terman-studie (IQ 151) vond ooit een verband tussen trekken en gezondheid'
    ],
    correctIndex: 0,
    optionExplanations: [
      'Helemaal exact! Naast de **Hawaii-studie** (40 jr) en **Terman** (*IQ 151*) bewijst Dunedin enorme voorspelbaarheid — én **Roberts et al. (2017)** geven hoop dat therapie echt werkt ($d = 0{,}30\\text{–}0{,}40$)!',
      'Beide delen van die uitspraak worden rechtstreeks weerlegd door Dunedin en Roberts et al. (2017).',
      'Zowel **Dunedin**, **Hawaii** als **Terman** (de langste levensloopstudie ooit) lieten sterke verbanden tussen persoonlijkheid en levensuitkomsten zien.'
    ],
    explanation: 'Persoonlijkheid *voorspelt* veel (**Dunedin**, Hawaii, Terman), maar staat *niet* in beton: **Roberts et al. (2017; 207 studies)** tonen echte therapie-effecten (**`d = 0,30–0,40`**)!'
  },
  {
    id: 'pp-ch18-20',
    chapterId: 'pers-18',
    question: 'Welke **2025/2026 FFM–gezondheidsupdates** uit **College 7** (*McGeehan 2026; Jokela 2025; Aschwanden 2021; Allen & Walter 2018*) kloppen precies?',
    options: [
      'Hoog N beschermt tegen dementie en soa’s; hoog C verhoogt systemische ontsteking en COVID-19',
      'Hoog **N** = ↑ CHD, ↑ dementie, ↑ soa’s, ↑ mortaliteit; hoog **C** = ↓ ontsteking, ↓ diabetes type 2, ↓ dementie, ↓ COVID-19, ↓ mortaliteit',
      'Alleen Openheid hangt in recente meta-analyses samen met mortaliteit en diabetes type 2'
    ],
    correctIndex: 1,
    optionExplanations: [
      'Dat keert zowel alle Neuroticisme- als alle Consciëntieusheid-bevindingen uit College 7 volledig om!',
      '100% scherp! **N+** gaat samen met slechtere subjectieve gezondheid, seksuele disfuncties, ↑ CHD, ↑ dementie, ↑ soa’s en ↑ sterfte; **C+** beschermt breed (↓ ontsteking, ↓ diabetes type 2, ↓ dementie, ↓ COVID-19, ↓ sterfte).',
      'Openheid staat in College 7 niet in die kernlijst van sterke mortaliteits- en ontstekingsvoorspellers; dat zijn juist **N** en **C** (en de Extraversie-paradox!).'
    ],
    explanation: 'Splinternieuwe **25%-collegestof (College 7, 2025/2026)**: **N+** = brede risicofactor (CHD, dementie, soa’s, mortaliteit); **C+** = brede beschermfactor (ontsteking, diabetes type 2, dementie, COVID-19, mortaliteit)!'
  },

  // =========================================================================
  // HOOFDSTUK 19 — Persoonlijkheidsstoornissen (20 vragen: 6 / 7 / 7)
  // =========================================================================
  {
    id: 'ppq-44',
    chapterId: 'pers-19',
    question: 'Welk verschil klopt tussen **Schizoïde PD** (Cluster A) en **Ontwijkende PD** (Cluster C)?',
    options: [
      'Schizoïde wil geen contact; ontwijkend wil wél contact maar vreest afwijzing',
      'Schizoïde hoort bij Cluster C; ontwijkend bij Cluster A',
      'Beide zijn volledig hetzelfde'
    ],
    correctIndex: 0,
    optionExplanations: [
      'Precies! **Schizoïde** is *passieve onthechting* (geen intrinsieke behoefte aan contact); **ontwijkend** is *actieve onthechting* (verlangt wél naar verbinding, maar is doodsbang voor afwijzing).',
      'De clusters staan hier omgedraaid: **Schizoïde** hoort bij **Cluster A** (vreemd/excentriek) en **Ontwijkend** bij **Cluster C** (angstig/bezorgd).',
      'Van buiten lijken beide personen alleen, maar hun innerlijke motivatie (geen behoefte vs. sterke angst voor afwijzing) verschilt fundamenteel.'
    ],
    explanation: 'Een van de **3 gouden differentiële vragen** uit H19: zowel schizoïde als ontwijkend zijn alleen — maar alleen *ontwijkend* verlangt naar nabijheid!'
  },
  {
    id: 'ppq-45',
    chapterId: 'pers-19',
    question: 'Hoeveel verschillende symptoomcombinaties zijn er mogelijk voor **Borderline PD (BPD)** (≥5 van 9 DSM-5-TR criteria, Johansen et al., 2004)?',
    options: [
      '45',
      '126',
      '256'
    ],
    correctIndex: 2,
    optionExplanations: [
      'Dit is veel te laag en rekent slechts een fractie van de mogelijke combinaties van 5 tot 9 criteria uit.',
      'Let op de valkuil: **126** is alleen $\\binom{9}{5}$ (*precies* 5 criteria), maar BPD is **≥5** — dus je moet 6, 7, 8 en 9 er ook bij optellen!',
      'Helemaal raak! $\\binom{9}{5}+\\binom{9}{6}+\\binom{9}{7}+\\binom{9}{8}+\\binom{9}{9} = 126+84+36+9+1 = \\mathbf{256}$ (Johansen et al., 2004 — *niet* 245!).'
    ],
    explanation: 'Exact getal (wiskundig én **Johansen et al., 2004**): **256** BPD-combinaties. Laat je niet foppen door de oude typfout "245"!'
  },
  {
    id: 'pp-ch19-03',
    chapterId: 'pers-19',
    question: 'Om 07:00 ’s ochtends uitbundig schreeuwen met een oranje geschminkt gezicht is meestal vreemd, *behalve* na het winnen van het EK. Welke van de **5 definities van abnormaal (College 7)** laat hier het belang van context zien?',
    options: [
      'Uitsluitend de genetische syfilistest van Kraepelin',
      'Schending van sociale normen en onverwachte reactie (naast statistisch zeldzaam [2%/96%/2%], persoonlijk lijden en disfunctioneren)',
      'De vaste regel dat elk gedrag dat vrolijk is automatisch normaal is'
    ],
    correctIndex: 1,
    optionExplanations: [
      'Kraepelins syfilisontdekking hoort bij de geschiedenis van het *medische ziektemodel*, niet bij contextuele normdefinities van abnormaal gedrag.',
      'Helemaal goed! College 7 somt alle **5 definities** op: *statistisch zeldzaam* (buiten middelste 96%), *schending sociale normen* (tijd-/cultuurgebonden!), *persoonlijk lijden*, *disfunctioneren/handicap* en *onverwachte reactie*.',
      'Vrolijkheid is niet automatisch normaal — denk aan een ongepaste manische episode of juichen tijdens een begrafenis.'
    ],
    explanation: 'Er bestaat geen kosmische grens tussen normaal en abnormaal: **College 7** gebruikt **5 criteria** waarbij tijd, cultuur en context altijd meetellen!'
  },
  {
    id: 'pp-ch19-04',
    chapterId: 'pers-19',
    question: 'Welke historische lijn uit **College 7** laat de overgang zien van oude krankzinnigenopvang naar het moderne **medische ziektemodel**?',
    options: [
      'Freud → Bandura → Soto (2019)',
      'Ekman (1973) → Buss (1986) → Haslam (2012)',
      '**Narrenturm** (Wenen, 1784) → **Benjamin Rush** (bloedsomloop/draaistoel) → **Emil Kraepelin** (bewezen door *syfilis*)'
    ],
    correctIndex: 2,
    optionExplanations: [
      'Dit is geen historische lijn van de psychiatrische ziekteleer, maar drie onderzoekers uit geheel verschillende deelgebieden.',
      'Deze onderzoekers gaan over respectievelijk emotie-expressie, verlegenheid en taxometrisch onderzoek naar dimensionaliteit.',
      'Exact de historische hoogtepunten uit College 7! De ontdekking dat *general paresis* door **syfilis** werd veroorzaakt gaf Kraepelins medische model de grote doorbraak.'
    ],
    explanation: 'Historische ankers uit **College 7**: *demonologie* → **Narrenturm (1784)** → **Benjamin Rush** (aderlaten/draaistoel) → **Kraepelin** (*syfilis* bewees het medische model).'
  },
  {
    id: 'pp-ch19-05',
    chapterId: 'pers-19',
    question: 'Waarom ervaren veel mensen met een persoonlijkheidsstoornis hun eigen patroon als **egosyntoon** — en vanaf welke leeftijd wordt een PD-diagnose bij voorkeur pas gesteld?',
    options: [
      'Egosyntoon betekent dat ze de klacht als een vreemde griep willen kwijtraken; diagnose vanaf 12 jaar',
      'Egosyntoon betekent dat het voelt als *"zo ben ik nou eenmaal"*; diagnose liever pas vanaf **18 jaar**',
      'Egosyntoon komt alleen voor bij OCD; diagnose bij voorkeur na het 40e levensjaar'
    ],
    correctIndex: 1,
    optionExplanations: [
      'Dat beschrijft *egodystoon* (zoals OCD!), en 12 jaar is te jong omdat persoonlijkheid in de adolescentie nog volop in ontwikkeling is.',
      'Precies! Een PD is een duurzaam, star patroon (prevalentie C7: **5–10%**, boek: 11–13%, zeer hoog in tbs) dat vaak verweven voelt met de identiteit — en daarom liever pas vanaf **18 jaar** wordt gediagnosticeerd.',
      'Juist *OCPD* is egosyntoon, terwijl *OCD* egodystoon is! En de DSM-5-TR richtlijn is bij voorkeur ≥18 jaar, niet ≥40 jaar.'
    ],
    explanation: 'Egosyntoon (*"mijn karakter"*) ≠ egodystoon (*"ongewenste indringer"*). Prevalentie C7: **5–10%** (extra hoog in **tbs**); liever pas diagnosticeren vanaf **18 jaar**!'
  },
  {
    id: 'pp-ch19-06',
    chapterId: 'pers-19',
    question: 'Welke van de **4 classificatiesystemen** gebruikt een ernstmaat (*mild/matig/ernstig*, 2+ jaar) én het unieke domein ***anankasia*** (dwangmatigheid)?',
    options: [
      'ICD-11 (WHO, Europa)',
      'DSM-5-TR (polythetische 10 stoornissen in 3 clusters)',
      'AMPD (hybride Sectie III met 25 facetten)'
    ],
    correctIndex: 0,
    optionExplanations: [
      'Helemaal raak! De Europese **ICD-11** vervangt de oude categorieën door een dimensionele ernstmaat (2+ jaar) met zes domeinen inclusief ***anankasia***!',
      'De **DSM-5-TR** hanteert in het hoofdgedeelte de bekende 10 polythetische stoornissen verdeeld over Clusters A, B en C.',
      'Het **AMPD** (DSM-5 Sectie III) is hybride: *Criterium A* (zelf-/interpersoonlijk functioneren) + *Criterium B* (25 pathologische facetten langs de Big Five) + 6 types.'
    ],
    explanation: 'De 4 systemen op een rij: **DSM-5-TR** (10/3 clusters) · **ICD-11** (ernst + ***anankasia***!) · **AMPD** (A+B hybride, 25 facetten) · **HiTOP** (zuiver dimensioneel).'
  },
  {
    id: 'pp-ch19-07',
    chapterId: 'pers-19',
    question: 'Een student gelooft dat verkeerslichten geheime boodschappen speciaal voor hem sturen, heeft vreemde waarnemingen en blijft ook na weken kennismaking gespannen en achterdochtig. Welke stoornis past hier?',
    options: [
      'Schizoïde PD',
      'Schizotypische PD',
      'Histrionische PD'
    ],
    correctIndex: 1,
    optionExplanations: [
      '**Schizoïde PD** kent geen magisch denken of vreemde waarnemingen, en geen acute sociale angst of achterdocht.',
      'Precies! **Schizotypische PD** (Cluster A) kenmerkt zich door magisch denken, vreemde waarnemingen en sociaal ongemak dat *niet* wegzakt bij kennismaking (genetisch verwant aan schizofrenie).',
      '**Histrionische PD** (Cluster B) draait om overdreven aandachtzoeken, suggestibiliteit en theatrale emoties — niet om magisch denken en achterdocht.'
    ],
    explanation: 'Cluster A (**vreemd/excentriek**): **Schizotypische PD** = magisch denken + vreemde waarnemingen + blijvende achterdochtige sociale spanning.'
  },
  {
    id: 'pp-ch19-08',
    chapterId: 'pers-19',
    question: 'Iemand ziet in onschuldige opmerkingen van collega’s steeds kwaadwillige sabotage, koestert jarenlang wrok, is extreem jaloers naar zijn partner en lokt door zijn vijandige toon zelf conflicten uit. Welke Cluster A-stoornis?',
    options: [
      'Afhankelijke PD',
      'Schizoïde PD',
      'Paranoïde PD'
    ],
    correctIndex: 2,
    optionExplanations: [
      '**Afhankelijke PD** (Cluster C) mijdt elk conflict uit angst om verlaten te worden — precies het omgekeerde van wrok en vijandigheid.',
      '**Schizoïde PD** is emotioneel vlak en onverschillig voor anderen; hij ziet doorgaans niet overal opzettelijke dreiging en saboteurs.',
      'Helemaal juist! **Paranoïde PD** ziet overal opzettelijke dreiging, koestert wrok, kent soms *pathologische jaloezie* en roept door vijandigheid agressie op (*selffulfilling prophecy*).'
    ],
    explanation: 'De drie **Cluster A**-stoornissen scherp: *Schizoïde* = onthecht/geen behoefte · *Schizotypisch* = magisch denken/vreemd · *Paranoïde* = dreiging/wrok/jaloezie.'
  },
  {
    id: 'pp-ch19-09',
    chapterId: 'pers-19',
    question: 'Mark heeft totaal geen behoefte aan vrienden en oogt emotioneel vlak. Lisa gelooft in telepathie en blijft bang bij anderen. Tom wantrouwt iedereen en is pathologisch jaloers. Wie hoort bij welk **Cluster A**-type?',
    options: [
      'Mark = Schizoïde · Lisa = Schizotypisch · Tom = Paranoïde',
      'Mark = Ontwijkend · Lisa = Paranoïde · Tom = Narcistisch',
      'Mark = Schizotypisch · Lisa = Schizoïde · Tom = Borderline'
    ],
    correctIndex: 0,
    optionExplanations: [
      '100% goed! Alle drie vallen binnen **Cluster A (vreemd/excentriek)**: passieve onthechting (Mark), magisch denken/ongemak (Lisa), achterdocht/wrok/jaloezie (Tom).',
      'Mark heeft *geen* verlangen naar contact (dus geen *ontwijkende* PD in Cluster C), en Tom vertoont achterdochtige wrok, geen opgeblazen maar fragiele zelfwaardering.',
      'Schizoïde en schizotypisch zijn hier verwisseld, en pathologische achterdocht/jaloezie past beter bij paranoïde dan bij borderline.'
    ],
    explanation: 'Een perfecte samenvatting van **Cluster A**: **Schizoïde** (vlak/geen behoefte), **Schizotypisch** (magisch/vreemd), **Paranoïde** (achterdocht/wrok).'
  },
  {
    id: 'pp-ch19-10',
    chapterId: 'pers-19',
    question: '**Tentamenvalkuil!** Wat zijn de exacte **leeftijdsgrenzen voor Antisociale PD (ASPD)** in de DSM-5-TR (*College 7*)?',
    options: [
      'Criterium A sinds 18 jaar; Criterium B (gedragsstoornis) na 18 jaar',
      'Criterium A (≥3 van 7) **sinds 15 jaar**; Criterium B (gedragsstoornis / *conduct disorder*) **vóór 15 jaar**!',
      'Beide criteria hoeven pas vanaf 21 jaar aanwezig te zijn'
    ],
    correctIndex: 1,
    optionExplanations: [
      'De diagnose zelf stel je liever pas vanaf **18 jaar**, maar de drempelleeftijd in *beide* criteria A en B is **15 jaar**!',
      'Helemaal raak! Onthoud **15 jaar** als het magische ASPD-getal uit College 7: ≥3 van 7 symptomen *sinds 15 jaar* + gedragsstoornis *vóór 15 jaar* (diagnose ≥18 jaar).',
      'De DSM-5-TR gebruikt hier niet 21 jaar, maar de grens van **15 jaar** voor zowel criterium A als criterium B.'
    ],
    explanation: 'Exact College 7-feit voor **ASPD**: diagnose vanaf **18 jr**; Criterium A **sinds 15 jr**; Criterium B (*conduct disorder*) **vóór 15 jr**!'
  },
  {
    id: 'pp-ch19-11',
    chapterId: 'pers-19',
    question: 'Welk verschil tussen **ASPD** en **psychopathie** (*Cleckley; Hare’s PCL; Chris Patrick*) is cruciaal voor het tentamen?',
    options: [
      'Psychopathie is een mildere vorm van sociale angst in Cluster C',
      'ASPD meet vooral empathie en charme; psychopathie kijkt uitsluitend naar diefstal en verkeersboetes',
      'ASPD focust op observeerbaar crimineel gedrag (*Factor 2*), terwijl psychopathie daar de **kille emotionele/interpersoonlijke kern** (*Factor 1*: weinig empathie/berouw, geen angst-*startle*) aan toevoegt'
    ],
    correctIndex: 2,
    optionExplanations: [
      'Psychopathie hoort bij antisociaal/duister gedrag en emotionele kilheid, absoluut niet bij de angstige Cluster C-stoornissen.',
      'Precies omgedraaid! **ASPD** legt sterk de nadruk op zichtbaar normoverschrijdend gedrag, terwijl **psychopathie** de emotionele/interpersoonlijke kern benadrukt.',
      'Uitstekend! Denk ook aan **Chris Patricks *eye-blink startle*-onderzoek**: bij psychopaten ontbreekt de normale angst-schrikreactie op nare plaatjes!'
    ],
    explanation: 'Tweede **gouden differentiële onderscheid**: **ASPD** = gedrag (*Factor 2*) vs. **Psychopathie** = gedrag **+** kille emotionele kern (*Factor 1*, zonder angst-*startle*)!'
  },
  {
    id: 'pp-ch19-12',
    chapterId: 'pers-19',
    question: 'Een cliënt wisselt pijlsnel tussen haar nieuwe partner op een voetstuk plaatsen en hem diep verachten, voelt intense verlatingsangst, weet niet wie ze zelf is en beschadigt zichzelf bij spanning. Welke Cluster B-stoornis?',
    options: [
      'Borderline PD (BPD)',
      'Paranoïde PD (PPD)',
      'Obsessief-compulsieve PD (OCPD)'
    ],
    correctIndex: 0,
    optionExplanations: [
      'Helemaal juist! Idealiseren ↔ devalueren, verlatingsangst, instabiele identiteit, emotionele stormen en zelfbeschadiging zijn kenmerken van **Borderline PD** (casussen uit H19: Amy Winehouse / Anakin Skywalker).',
      'Paranoïde PD draait om wantrouwen, wrok en vijandige dreigingsperceptie, niet om razendsnel idealiseren ↔ devalueren en identiteitsinstabiliteit.',
      'OCPD (Cluster C) kenmerkt zich juist door starre orde, controle en perfectionisme — het omgekeerde van extreme impulsieve instabiliteit.'
    ],
    explanation: '**Borderline PD (BPD, Cluster B)**: extreme instabiliteit in relaties, emoties, identiteit + verlatingsangst (≥5 van 9 = **256 combinaties**!).'
  },
  {
    id: 'pp-ch19-13',
    chapterId: 'pers-19',
    question: 'Wat is het kernverschil tussen **Histrionische (theatrale) PD** en de **narcistische paradox** bij **Narcistische PD** (beide Cluster B)?',
    options: [
      'Histrionisch draait om overdreven aandachtzoeken en suggestibiliteit; narcistisch draait om hoge maar *extreem fragiele* zelfwaardering die bij kritiek in woede uitbarst',
      'Histrionische PD is genetisch identiek aan schizofrenie; narcistische PD aan autisme',
      'Narcistische PD heeft de meest stabiele en onkwetsbare zelfwaardering van alle mensen'
    ],
    correctIndex: 0,
    optionExplanations: [
      'Precies! De **narcistische paradox** laat zien dat ogenschijnlijk torenhoog zelfvertrouwen in feite broos is en bij kritiek hevige woede of schaamte oproept (*Baumeister: bedreigd egotisme!*).',
      'Beide uitspraken zijn onjuist: het is *schizotypische PD* die genetisch verwant is aan schizofrenie, en narcisme is niet genetisch identiek aan autisme.',
      'Juist het tegendeel is de kern van de *narcistische paradox*: hoog, maar *extreem kwetsbaar*!'
    ],
    explanation: 'Houd Cluster B kristalhelder: *ASPD* (normschending) · *BPD* (instabiliteit/256) · *Histrionisch* (aandacht/theatraal) · *Narcistisch* (fragiele grootheid).'
  },
  {
    id: 'pp-ch19-14',
    chapterId: 'pers-19',
    question: 'Een cliënt kan geen enkel klein besluit zonder partner nemen, vermijdt elk conflict uit doodsangst om verlaten te worden en cijfert zichzelf helemaal weg. Welke stoornis — en welke Nederlandse vragenlijst koppelt H19 hieraan?',
    options: [
      'Schizoïde PD — de *PCL-R* van Hare',
      'Antisociale PD — de *BDHI*-vijandigheidslijst',
      'Afhankelijke PD — Bekker & van Assen’s **ACS-30** (*autonomie-verbondenheid*: SA, SO, CMNS)'
    ],
    correctIndex: 2,
    optionExplanations: [
      'Hare’s *PCL-R* meet psychopathie, en schizoïde mensen willen juist *alleen* zijn in plaats van wanhopig verzorging zoeken.',
      'De *BDHI* meet vijandigheid binnen het onderzoek naar Type A/hartziekten (College 7), niet afhankelijkheid in Cluster C.',
      'Helemaal raak! **Afhankelijke PD** (Cluster C) zoekt extreme verzorging en mijdt conflict — mooi gekoppeld aan de Nederlandse **ACS-30** (*SA, SO, CMNS*)!'
    ],
    explanation: 'Bij **Afhankelijke PD** (Cluster C) draait alles om extreme verzorgingsbehoefte en conflictmijding — mooi verbonden met **Bekker & van Assen (ACS-30)**.'
  },
  {
    id: 'pp-ch19-15',
    chapterId: 'pers-19',
    question: 'Pieter werkt ’s nachts eindeloos lijstjes bij en vindt dat zelf heel verstandig en efficiënt. Lisa wast 40× per dag haar handen tegen haar eigen wil en huilt ervan. Welke diagnoses passen?',
    options: [
      'Pieter = OCD (*egodystoon*); Lisa = OCPD (*egosyntoon*)',
      'Pieter = **OCPD** (*egosyntoon* perfectionisme); Lisa = **OCD** (*egodystone* dwangrituelen)',
      'Beiden hebben precies dezelfde Cluster C-persoonlijkheidsstoornis'
    ],
    correctIndex: 1,
    optionExplanations: [
      'Precies omgedraaid! Wie er *onder lijdt* en het kwijt wil is **egodystoon** (OCD); wie het *als goede eigen stijl ziet* is **egosyntoon** (OCPD).',
      'Fantastisch! Dit is het **derde gouden differentiële paar**: **OCPD** = doorgeschoten consciëntieusheid (*egosyntoon*); **OCD** = angststoornis met ongewenste dwanggedachten/-rituelen (*egodystoon*).',
      'Nee: **OCPD** is een persoonlijkheidsstoornis (Cluster C) zonder echte dwangrituelen, terwijl **OCD** een aparte angst-/dwangstoornis is.'
    ],
    explanation: 'Derde gouden contrast: **OCPD** = *egosyntoon* perfectionisme (zonder dwangrituelen) vs. **OCD** = *egodystone* ongewenste dwanggedachten en -handelingen!'
  },
  {
    id: 'pp-ch19-16',
    chapterId: 'pers-19',
    question: 'Wat bedoelt men in **Cluster C** (angstig/bezorgd) met de **neurotische paradox**?',
    options: [
      'Vermijding verlaagt angst op *korte* termijn, maar versterkt het probleem op *lange* termijn',
      'Mensen met Cluster C-stoornissen hebben nooit angst op korte of lange termijn',
      'Angst verdwijnt volledig zodra iemand zijn hele leven thuisblijft'
    ],
    correctIndex: 0,
    optionExplanations: [
      'Precies goed! Doordat weglopen direct opluchting geeft (*negatieve bekrachtiging*), blijft de persoon vermijden en leert hij nooit dat de gevreesde ramp meevalt — waardoor de angst op lange termijn groeit.',
      'Integendeel: Cluster C wordt juist gekenmerkt door hoge angst en bezorgdheid.',
      'Thuisblijven maakt de wereld alleen maar kleiner en enger — dat is nu precies de valkuil van de neurotische paradox!'
    ],
    explanation: 'Zet beide paradoxen uit H19 naast elkaar: **narcistische paradox** (hoog maar fragiel) vs. **neurotische paradox** (korte opluchting → groter langetermijnprobleem)!'
  },
  {
    id: 'pp-ch19-17',
    chapterId: 'pers-19',
    question: 'Waarom willen veel persoonlijkheidspsychologen weg van de **categoriale DSM-hokjes**? Welk rijtje vat de **5 problemen uit College 7** het best samen?',
    options: [
      'Te weinig diagnoses, te lage betrouwbaarheid bij IQ-tests en geen enkele comorbiditeit',
      'De DSM-5-TR meet uitsluitend genen en negeert zichtbaar gedrag volledig',
      'Arbitraire afkappunten, verschillende combinaties voor dezelfde diagnose, geen ernstmaat, hoge comorbiditeit (15–50%) en past niet bij een normale verdeling'
    ],
    correctIndex: 2,
    optionExplanations: [
      'Juist het omgekeerde! Er is *extreem hoge* comorbiditeit (15–50%!) omdat mensen vaak tegelijk over meerdere arbitraire grenzen heen vallen.',
      'De DSM-5-TR kijkt juist bijna uitsluitend naar symptoomcriteria en gedrag, niet naar directe genmetingen.',
      'Helemaal compleet! Alle vijf de bezwaren uit **College 7** verklaren waarom dimensionele modellen zoals **HiTOP** en **AMPD** zo sterk in opkomst zijn.'
    ],
    explanation: 'De **5 grote nadelen** van categoriale hokjes (**College 7**): arbitraire cut-offs · heterogeniteit (256 BPD!) · geen ernstmaat · comorbiditeit (15–50%) · normale verdeling.'
  },
  {
    id: 'pp-ch19-18',
    chapterId: 'pers-19',
    question: 'In de megameta-analyse van **Haslam et al. (2012; >533.000 deelnemers)** bleken bijna alle stoornissen *dimensioneel*. Welke **drie uitzonderingen** neigden sterker naar *categoriaal*?',
    options: [
      'Borderline PD, afhankelijke PD en depressie',
      '**Schizotypische PD, middelenmisbruik en autisme**',
      'Narcistische PD, OCPD en paranoïde PD'
    ],
    correctIndex: 1,
    optionExplanations: [
      'Borderline, afhankelijkheid en depressie blijken in taxometrisch onderzoek juist duidelijk *dimensioneel* (op een continuüm).',
      'Volledig exact! **Haslam et al. (2012)** vonden als enige drie duidelijkere categoriale uitzonderingen: *schizotypische PD, middelenmisbruik en autisme*.',
      'Ook narcisme, OCPD en paranoia liggen empirisch eerder op vloeiende continua dan in scherpe hokjes.'
    ],
    explanation: 'Gouden cijfer uit H19: **Haslam et al. (2012, >533.000 deelnemers)** — bijna alles = dimensioneel, **3 uitzonderingen**: *schizotypisch, middelenmisbruik & autisme*!'
  },
  {
    id: 'pp-ch19-19',
    chapterId: 'pers-19',
    question: 'Welke drie trekken vormen de **Dark Triad**, en hoe hangt criminaliteit samen met leeftijd (*age–crime curve*, Moffitt)?',
    options: [
      'Neuroticisme, Extraversie en Openheid; criminaliteit piekt rond 55 jaar',
      'Psychopathie, Schizotypie en Borderline; alleen vrouwen kennen een piek op 12 jaar',
      '**Machiavellianisme, narcisme en psychopathie**; piek in late adolescentie / vroege twintiger jaren, daarna scherpe daling (*adolescence-limited* vs. *life-course-persistent*)'
    ],
    correctIndex: 2,
    optionExplanations: [
      'Dat zijn drie Big Five-trekken (geen Dark Triad), en criminaliteit daalt op middelbare leeftijd juist sterk.',
      'Dat zijn drie klinische DSM-labels, niet de *Dark Triad* — en de age–crime curve piekt laat in de adolescentie/vroege twintiger jaren.',
      'Helemaal raak! Zowel duistere trekken als criminaliteit pieken jong en zakken daarna scherp weg, waarbij **Moffitt** *adolescence-limited* en *life-course-persistent* onderscheidt.'
    ],
    explanation: 'De **Dark Triad** = *Machiavellianisme, narcisme, psychopathie*. **Age–crime curve**: piek in late adolescentie/vroege 20’s (*adolescence-limited* vs. *life-course-persistent*).'
  },
  {
    id: 'pp-ch19-20',
    chapterId: 'pers-19',
    question: 'In **Jeffrey Youngs Schematherapie** (voor therapieresistente PD’s) hoort een man met het schema *"ik word verlaten"* die extra kil, dominant en afstandelijk doet zodat niemand hem kan kwetsen. Welke **copingstijl** gebruikt hij?',
    options: [
      'Overgave (*surrender*)',
      'Overcompensatie (*overcompensation*)',
      'Vermijding (*avoidance*)'
    ],
    correctIndex: 1,
    optionExplanations: [
      'Bij **overgave (*surrender*)** ga je passief *mee* in het schema (bijv. steeds partners kiezen die je inderdaad weer verlaten).',
      'Precies goed! **Overcompensatie (*overcompensation*)** betekent keihard het *omgekeerde* doen van het pijnlijke schema — dominant en kil lijken terwijl je je eigenlijk verlaten voelt.',
      'Bij **vermijding (*avoidance*)** trek je je terug of verdoof je gevoelens om het schema helemaal niet te hoeven voelen.'
    ],
    explanation: '**Youngs Schematherapie**: **18 schema’s in 5 domeinen** + **3 copingstijlen**: *overgave* (meegaan), *vermijding* (weglopen) en *overcompensatie* (het omgekeerde doen)!'
  },

  // =========================================================================
  // HOOFDSTUK 20 — Synthese & Toekomst (20 vragen: 7 / 7 / 6)
  // =========================================================================
  {
    id: 'pp-ch20-01',
    chapterId: 'pers-20',
    question: 'Na de replicatiecrisis voerde **Christopher Soto (2019)** een vooraf geregistreerde replicatie uit van **78 studies** naar Big Five en levensuitkomsten. Wat was het resultaat?',
    options: [
      'Slechts 28% repliceerde, wat aantoonde dat de Big Five waardeloos is',
      'Maar liefst **87%** repliceerde significant in de juiste richting (gemiddeld **77%** van de oorspronkelijke effectgrootte)',
      'Exact 100% repliceerde met tweemaal zo grote effectgroottes als oorspronkelijk'
    ],
    correctIndex: 1,
    optionExplanations: [
      'Integendeel! Soto’s replicatiestudie was juist opmerkelijk *geruststellend* nieuws voor de betrouwbaarheid van de persoonlijkheidspsychologie.',
      'Helemaal exact! **87%** van de 78 studies repliceerde in de verwachte richting en behield gemiddeld **77%** van de oorspronkelijke effectgrootte.',
      'Zo’n perfecte 100%-score met dubbele effectgroottes is onrealistisch; in echte wetenschap zijn effectgroottes bij preregistratie meestal iets kleiner (hier gemiddeld 77%).'
    ],
    explanation: 'Geruststellend slotcijfer uit H20 (**Soto, 2019**): **87%** replicatiepercentage (van 78 studies) en **77%** van de oorspronkelijke effectgrootte!'
  },
  {
    id: 'pp-ch20-02',
    chapterId: 'pers-20',
    question: 'Hoe ontwikkelde de persoonlijkheidspsychologie zich volgens H20 theoretisch over de afgelopen honderd jaar (*Charles Carver*)?',
    options: [
      'Van alomvattende *grote theorieën* (zoals Freud) richting scherpere, toetsbare **mini-theorieën**',
      'Van kleine specifieke theorieën naar één enkele wereldtheorie die alles verklaart',
      'Van wetenschappelijke metingen terug naar speculatieve filosofie zonder data'
    ],
    correctIndex: 0,
    optionExplanations: [
      'Precies! Omdat persoonlijkheid *"te groot is voor één persoon om te begrijpen"* (Carver), verschoven we van alomvattende grote theorieën naar scherpe **mini-theorieën** (veerkracht, zelfwaardering, narratieve identiteit).',
      'Dat keert de echte historische beweging precies om: de ambitie van één grote alomvattende theorie heeft plaatsgemaakt voor gespecialiseerde domeinen en mini-theorieën.',
      'Het vak werd juist empirischer, beter gerepliceerd en methodologisch sterker.'
    ],
    explanation: 'Historische trend in H20: weg van alomvattende *grand theories*, richting toetsbare **mini-theorieën** binnen zes samenwerkende domeinen.'
  },
  {
    id: 'pp-ch20-03',
    chapterId: 'pers-20',
    question: 'Wat leert de **parabel van de blinde mannen en de olifant** ons over de **zes kennisdomeinen** van Larsen & Buss?',
    options: [
      'Slechts één domein heeft gelijk; de andere vijf zijn achterhaald',
      'De zes domeinen mogen nooit met elkaar worden gecombineerd in één onderzoek',
      'De zes domeinen zijn **complementair** — de spannendste doorbraken ontstaan juist op de *grenzen* tussen domeinen'
    ],
    correctIndex: 2,
    optionExplanations: [
      'Dat is precies het misverstand waar de parabel voor waarschuwt: elk domein voelt een echt stuk van dezelfde complexe menselijke natuur!',
      'Juist het omgekeerde! Integratie *over* de grenzen heen (zoals *approach/avoidance*) levert de rijkste wetenschappelijke inzichten op.',
      'Helemaal raak! Na 19 hoofdstukken zet je twee stappen achteruit en zie je eindelijk de hele olifant als één samenwerkend geheel.'
    ],
    explanation: 'Hét sleutelwoord van heel Hoofdstuk 20 is **complementair**: de zes domeinen bestrijden elkaar niet, ze vullen elkaar aan!'
  },
  {
    id: 'pp-ch20-04',
    chapterId: 'pers-20',
    question: 'Welke verschuiving typeert de toekomst van het **Dispositionele Domein** volgens Hoofdstuk 20?',
    options: [
      'Van vijf grove hokjes naar **facetten, aspecten & nuances** (*microtrekken*), **`if… then…`-profielen** en koppeling tussen- vs. binnen-persoonsdynamiek (Fleeson)',
      'Het volledig afschaffen van facetten ten gunste van één algemene persoonlijkheidsscore',
      'Terugkeer naar uitsluitend het vier-humorenmodel van Galenus'
    ],
    correctIndex: 0,
    optionExplanations: [
      'Precies! Door *microtrekken*, **Mischels `if… then…`-signaturen** en **Fleesons** integratie van *traits* en *states* overbruggen we de kloof tussen stabiele profielen en dagelijkse variatie.',
      'Integendeel: juist fijnmazigere *facetten en nuances* voorspellen levensuitkomsten (zoals welzijn: 63% vs. 45%!) sterker dan alleen brede domeinen.',
      'Galenus is historisch fascinerend (College 1), maar geen onderzoeksprogramma van het moderne Dispositionele Domein.'
    ],
    explanation: 'Het **Dispositionele Domein** wordt steeds fijnmaziger: **facetten/nuances**, **Mischels `if… then…`** en **Fleesons** *within-person*-dynamiek!'
  },
  {
    id: 'pp-ch20-05',
    chapterId: 'pers-20',
    question: 'Steeds meer onderzoek gebruikt **personality computing** (digitale voetafdrukken en sensoren). Welke combinatie van voordeel en kritische kanttekening klopt?',
    options: [
      'Geheel immuun voor elke bias en vervangt direct alle psychometrische eisen',
      'Minder gevoelig voor bewuste *faking* in zelfrapportage, *maar* let scherp op **WEIRD**-bias, privacy en constructvaliditeit',
      'Alleen bruikbaar bij laboratoriumdieren en niet bij mensen'
    ],
    correctIndex: 1,
    optionExplanations: [
      'Dat is te optimistisch: ook algoritmes getraind op westerse gebruikersdata erven de **WEIRD-bias** en vereisen serieuze validatie.',
      'Uitstekend academisch antwoord! Digitale sporen omzeilen *faking good* deels, maar de klassieke eisen (validiteit, generaliseerbaarheid voorbij WEIRD, ethiek) blijven keihard gelden.',
      '*Personality computing* wordt juist volop toegepast op menselijk smartphone-, taal- en online gedrag.'
    ],
    explanation: '**Personality computing** biedt rijke, moeilijk te vervalsen data, maar ontslaat onderzoekers nooit van **WEIRD**-, privacy- en validiteitscontroles!'
  },
  {
    id: 'pp-ch20-06',
    chapterId: 'pers-20',
    question: '**Tentamenvalkuil!** Een student beweert in een open vraag: *"Het Biologische Domein is eigenlijk fundamenteler en ‘echter’ dan het Sociale of Cognitieve Domein, omdat alles in het brein zit."* Hoe corrigeert H20 dit?',
    options: [
      'De student heeft gelijk: sociale ervaringen kunnen het lichaam of de genexpressie nooit beïnvloeden',
      'Het Biologische Domein is juist volledig onbruikbaar omdat het nooit met gedrag samenhangt',
      'Biologie (*belichaamde geesten*) is **niet** "echter" of fundamenteler — het kan zowel **oorzaak** als **gevolg** zijn (bijv. eenzaamheid → genexpressie; vijandigheid → hartziekte!)'
    ],
    correctIndex: 2,
    optionExplanations: [
      'Dat is aantoonbaar onwaar: **Steve Cole (2007)** toonde veranderde *genexpressie* bij subjectieve eenzaamheid, en **vijandigheid** draagt bij aan hart- en vaatziekten!',
      'Ook dat slaat te ver door: het Biologische Domein levert juist cruciale inzichten over temperament, BAS/BIS, erfelijkheid en evolutionaire mismatch.',
      'Helemaal raak! H20 waarschuwt nadrukkelijk tegen reductionisme: de zes domeinen zijn gelijkwaardige, *bidirectioneel* verbonden perspectieven.'
    ],
    explanation: 'Kardinale H20-les: **biologie is niet "echter" of fundamenteler** — lichamelijke processen zijn evenzeer *gevolg* van ervaring, gedrag en cultuur als oorzaak!'
  },
  {
    id: 'pp-ch20-07',
    chapterId: 'pers-20',
    question: 'Tweelingstudies schatten de erfelijkheid van trekken op ~40–50%, maar losse genen verklaren in moleculair onderzoek maar een heel klein stukje (**missing heritability**). Waarom is dat *geen* mislukking?',
    options: [
      'Het laat zien dat niet één gen een trek bepaalt, maar **duizenden genvarianten met minieme effecten** complex samenwerken (plus *gen×omgeving*!)',
      'Het bewijst dat alle tweelingstudies wereldwijd vervalst waren',
      'Het betekent dat persoonlijkheid uitsluitend door de sterrenstand wordt bepaald'
    ],
    correctIndex: 0,
    optionExplanations: [
      'Precies goed! **Missing heritability** weerlegt het simpele *"één gen = één trek"*-idee en opent de deur naar polygene modellen en *genetic nurture*.',
      'Tweelingstudies blijven waardevolle schattingen van totale variatie; het gat komt door de enorme polygene complexiteit, niet door fraude.',
      'Dat heeft uiteraard niets met wetenschappelijke gedragsgenetica te maken.'
    ],
    explanation: 'Favoriete **open integratievraag uit H20**: *missing heritability* is geen fiasco, maar toont dat trekken extreem **polygeen** zijn (duizenden minuscule effecten)!'
  },
  {
    id: 'pp-ch20-08',
    chapterId: 'pers-20',
    question: 'Een ouder met genetische aanleg voor hoge Consciëntieusheid creëert thuis een rustige, georganiseerde studeerplek, waardoor ook een kind dat dát specifieke gen *niet* erfde beter presteert. Hoe heet dit H20-concept?',
    options: [
      'Evolutionaire mismatch',
      '**Genetic nurture**',
      'Affective Neuroscience Theory (ANT)'
    ],
    correctIndex: 1,
    optionExplanations: [
      '*Evolutionaire mismatch* beschrijft situaties waarin oude evolutionaire neigingen botsen met onze moderne omgeving (zoals suikerzucht in een supermarkt).',
      'Helemaal raak! Bij **genetic nurture** kleuren de *genen van ouders* de opvoedingsomgeving, waardoor ze via *omgeving* effect hebben op het kind.',
      'Panksepps *ANT* brengt primaire emotionele hersensystemen in kaart (zoals SEEKING, FEAR, PLAY), niet ouderlijke gen→omgeving-paden.'
    ],
    explanation: '**Genetic nurture** is een prachtige brug tussen biologie en opvoeding: ouderlijke genen beïnvloeden kinderen *ook via de omgeving die de ouders creëren*!'
  },
  {
    id: 'pp-ch20-09',
    chapterId: 'pers-20',
    question: 'Welke twee theoretische bruggen worden in H20 specifiek bij de toekomst van het **Biologische Domein** genoemd naast *genetic nurture* en *missing heritability*?',
    options: [
      'De 16PF en de Rorschach-inktvlekkentest',
      'Janteloven en de *Twenty Statements Test* (TST)',
      '**Panksepps Affective Neuroscience Theory (ANT)** en **evolutionaire mismatch**'
    ],
    correctIndex: 2,
    optionExplanations: [
      'Dat zijn oudere testinstrumenten (Dispositioneel/Intrapsychisch), geen moderne biologische integratietheorieën.',
      'Janteloven en de TST horen bij het Sociale & Culturele Domein (H17).',
      'Exact! Samen met *BAS/BIS* en ~50% erfelijkheid vormen **ANT** en **evolutionaire mismatch** de speerpunten van het Biologische Domein vooruit.'
    ],
    explanation: 'Kernwoorden van het moderne **Biologische Domein** (H20): **ANT** (Panksepp), **BAS/BIS**, **genetic nurture**, **missing heritability** en **evolutionaire mismatch**!'
  },
  {
    id: 'pp-ch20-10',
    chapterId: 'pers-20',
    question: 'Met welke moderne onderzoeksgebieden slaat het **Intrapsychische Domein** in H20 een krachtige brug?',
    options: [
      'Moderne hechting, onbewuste motieven (*nAch, nPow, nInt*) en automatische informatieverwerking (*priming*)',
      'Uitsluitend klassieke droomanalyse zonder empirische toetsing',
      'Alleen economische conjunctuurmodellen op landenniveau'
    ],
    correctIndex: 0,
    optionExplanations: [
      'Helemaal raak! Het moderne Intrapsychische Domein vervangt onbewijsbare speculatie door toetsbare bruggen naar *hechting*, *impliciete motieven* en *automatische verwerking*.',
      'De toekomst van dit domein draait juist om empirisch sterke koppelingen met cognitieve en sociale psychologie, niet om ontoetsbare speculatie.',
      'Macro-economische modellen behoren niet tot het psychologische Intrapsychische Domein.'
    ],
    explanation: 'Ook het **Intrapsychische Domein** groeit volop verder — via **hechting**, **impliciete motieven** (*nAch, nPow, nInt*) en **automatische verwerking** (*priming*)!'
  },
  {
    id: 'pp-ch20-11',
    chapterId: 'pers-20',
    question: 'In het **Cognitief-Ervaringsgerichte Domein** spreekt H20 over de *computermetafoor* van de menselijke geest. Wat betekent dat voor hoe wij herinneringen en ervaringen verwerken?',
    options: [
      'We slaan video’s altijd 100% letterlijk en foutloos op zonder eigen interpretatie',
      'We **reconstrueren actief** — via narratieve identiteit, doelen/projecten, emoties en emotionele intelligentie',
      'Mensen bezitten helemaal geen doelen of persoonlijke levensverhalen'
    ],
    correctIndex: 1,
    optionExplanations: [
      'Dat is precies *niet* wat de cognitief-ervaringsgerichte visie stelt: herinneringen en interpretaties worden gekleurd door schema’s en verhalen.',
      'Precies goed! Wij zijn geen passieve videorecorders, maar actieve informatieverwerkers en verhalenvertellers (*narratieve identiteit*, doelen, emotionele intelligentie).',
      'Persoonlijke projecten en narratieve identiteit vormen juist de hartslag van dit domein!'
    ],
    explanation: 'Het **Cognitief-Ervaringsgerichte Domein** vooruit: *actieve reconstructie*, **narratieve identiteit**, **doelen/projecten** en **emotionele intelligentie**.'
  },
  {
    id: 'pp-ch20-12',
    chapterId: 'pers-20',
    question: 'Welk concept uit H17 en H20 slaat volgens het boek de mooiste brug tussen **cultuur** en **evolutiepsychologie**?',
    options: [
      'De *double-shot*-hypothese voor jaloezie',
      'Het *state model* van depressie',
      '**Evoked culture** — gedeeld evolutionair potentieel × lokale ecologie (bv. hoge mobiliteit vs. verwantennetwerken)'
    ],
    correctIndex: 2,
    optionExplanations: [
      'De *double-shot*-hypothese was een alternatieve jaloezieverklaring die door Buss et al. (1999) werd weerlegd.',
      'Het *state model* (H18) verklaart tijdelijke verschuivingen in trekscores tijdens een depressie, niet de brug cultuur × evolutie.',
      'Spot on! **Evoked culture** bewijst dat evolutie en cultuur geen vijanden zijn: *evolutie* levert het universele potentieel; de lokale *ecologie* activeert welke strategie tot uiting komt!'
    ],
    explanation: 'Topantwoord voor een **open integratievraag**: **evoked culture** verbindt *ultieme* evolutionaire aanleg met *lokale* ecologie en culturele patronen!'
  },
  {
    id: 'pp-ch20-13',
    chapterId: 'pers-20',
    question: 'Waarom benadrukt Hoofdstuk 20 de **WEIRD-kritiek (96% data / 12% wereldbevolking)** opnieuw naast H17?',
    options: [
      'Omdat hij ook cruciaal is bij het beoordelen van **Big Five-universaliteit** en moderne methoden zoals **personality computing**',
      'Omdat 96% van alle psychologen inmiddels buiten het Westen woont',
      'Omdat westerse studenten helemaal niet representatief zijn voor *westerse* landen'
    ],
    correctIndex: 0,
    optionExplanations: [
      'Helemaal raak! Parkeer **WEIRD** dus niet alleen bij H17 — zet hem als sterke methodologische nuance in bij vrijwel elke algemene claim in H20!',
      'Dat klopt niet met de verhoudingen: juist 96% van de *onderzoeksdeelnemers* komt uit slechts 12% westerse, rijke, hoogopgeleide bevolkingen.',
      'Hoewel studenten inderdaad jong en hoogopgeleid zijn, gaat de beroemde 96%/12%-statistiek specifiek over het ontbreken van de *niet-westerse* meerderheid van de mensheid.'
    ],
    explanation: 'Tip voor het tentamen: de **WEIRD-nuance (96%/12%)** scoort zowel bij **cultuur (H17)** als bij **Big Five-universaliteit & computing (H20)**!'
  },
  {
    id: 'pp-ch20-14',
    chapterId: 'pers-20',
    question: 'Welke drie pijlers vormen in Hoofdstuk 20 de toekomst van het **Aanpassingsdomein** (*Adjustment*)?',
    options: [
      'Projectieve inktvlekken, categoriale DSM-hokjes en aderlaten',
      'Longitudinale **geboortecohortstudies**, positieve emoties en de **dimensionele trekbenadering** van persoonlijkheidsstoornissen',
      'Enkel kortdurende enquêtes zonder follow-up metingen'
    ],
    correctIndex: 1,
    optionExplanations: [
      'Dit zijn verouderde historische of bekritiseerde methoden, precies het tegenovergestelde van de toekomstvisie in H20.',
      'Helemaal juist! Denk aan studies zoals *Dunedin*, *broaden-and-build* en *HiTOP/AMPD* als alternatief voor starre categoriale hokjes.',
      'Juist *longitudinale* follow-up over decennia is nodig om oorzaak, gevolg, *state* en *scar* echt te ontwarren!'
    ],
    explanation: 'In het **Aanpassingsdomein** komt alles samen: **geboortecohortstudies** (zoals Dunedin), **positieve emoties** en **dimensionele PD-modellen**!'
  },
  {
    id: 'pp-ch20-15',
    chapterId: 'pers-20',
    question: 'Welk motiefsysteem noemt H20 als schoolvoorbeeld van **doorbraken op de grenzen**, omdat het tegelijk wordt bestudeerd in het brein (*BAS/BIS*, EEG-alfa), ontwikkeling, cultuur én psychopathologie?',
    options: [
      'Exclusief het orale ontwikkelingsstadium van Freud',
      'De vier temperamenten van Hippocrates/Galenus',
      '**Benaderings- en vermijdingsmotivatie (*approach and avoidance motivation*)**'
    ],
    correctIndex: 2,
    optionExplanations: [
      'Het orale stadium is een klassieke psychoanalytische fase zonder moderne brede integratie over EEG-alfa, cultuur en HiTOP.',
      'Galenus vormt de historische basis van ons vak, maar is niet het moderne overkoepelende mechanisme over alle domeinen heen.',
      'Spot on! **Approach/avoidance** verbindt *BAS/BIS & EEG-alfa* (biologisch), *temperament* (ontwikkeling), *zelfbeeld/normen* (cultuur) en *angst/impulsiviteit* (pathologie)!'
    ],
    explanation: 'Onthoud **approach & avoidance motivation** als hét pareltje van domeinoverstijgende integratie in Hoofdstuk 20!'
  },
  {
    id: 'pp-ch20-16',
    chapterId: 'pers-20',
    question: 'Stel je een open tentamenvraag voor over **chronische eenzaamheid**. Welke bevinding koppelt die *psychologische* ervaring verbluffend aan het **Biologische Domein**?',
    options: [
      'Sociale pijn activeert de **dACC**, en **Steve Cole (2007)** vond zelfs veranderde **genexpressie** bij subjectieve eenzaamheid',
      'Eenzaamheid veroorzaakt geen enkele meetbare hersen- of lichaamsreactie',
      'Alleen eenzaamheid bij mensen boven de 80 jaar heeft biologische correlaten'
    ],
    correctIndex: 0,
    optionExplanations: [
      'Wauw, topantwoord! **dACC** (fysieke én sociale pijn!) en **Steve Cole (2007)** (subjectieve eenzaamheid → veranderde genexpressie) bewijzen hoe diep geest en lichaam verweven zijn!',
      'Dat wordt rechtstreeks weerlegd door neuroimaging- (dACC) en genexpressieonderzoek (Cole, 2007).',
      'Biologische stress- en genexpressie-effecten van eenzaamheid gelden niet uitsluitend voor ouderen.'
    ],
    explanation: 'Prachtig **open-vraagvoorbeeld** uit H20: chronische eenzaamheid activeert de **dACC** én beïnvloedt **genexpressie** (**Steve Cole, 2007**).'
  },
  {
    id: 'pp-ch20-17',
    chapterId: 'pers-20',
    question: 'In dezelfde casus van **chronische eenzaamheid**: iemand trekt zich steeds terug, waardoor anderen ook afstand nemen. Welke **drie domeinbrillen** vullen hier elkaar aan?',
    options: [
      'Alleen het historische *Narrenturm*-model',
      '*Sociaal-cultureel* (**evocatie**: terugtrekking lokt afstand uit) + *Cognitief* (pessimistische attributies/schema’s) + *Dispositioneel* (hoog N, laag E)',
      'Uitsluitend de *double-shot*-hypothese voor seksuele jaloezie'
    ],
    correctIndex: 1,
    optionExplanations: [
      'De Narrenturm uit 1784 is historische achtergrond (College 7), geen verklaring van hedendaagse sociale evocatie.',
      'Exact! Door meerdere domeinen tegelijk in te zetten — hier sociaal (*evocatie*), cognitief (*schema’s/attributies*) en dispositioneel (*N+/E−*) — bouw je een ijzersterk open antwoord!',
      'De *double-shot*-hypothese gaat over jaloezie bij ontrouw (H16), niet over terugtrekking en eenzaamheid.'
    ],
    explanation: 'Oefen deze blik voor het echte tentamen: één casus → 2 à 3 domeinen → één scherp begrip of studie per domein!'
  },
  {
    id: 'pp-ch20-18',
    chapterId: 'pers-20',
    question: 'Welk **driestapsrecept** adviseert Hoofdstuk 20 voor grote **open integratievragen (SA)** op het tentamen PSBA1-12?',
    options: [
      '(1) Eén losse definitie noemen, (2) andere domeinen afkraken, (3) geen beperkingen noemen',
      '(1) Alleen eigen mening opschrijven, (2) alle auteurs weglaten, (3) één jaartal gokken',
      '(1) Twee+ domeinen en kernbegrippen benoemen, (2) laten zien hoe ze elkaar **aanvullen**, (3) één **methodologische nuance** toevoegen (*correlatie ≠ causaliteit*, *WEIRD*, *missing heritability*, *ergodiciteit*)'
    ],
    correctIndex: 2,
    optionExplanations: [
      'Dat mist zowel de integratie (bruggen tussen domeinen) als het academische kritisch denken (methodologische nuance).',
      'Op een universitair tentamen (10 SA-vragen!) scoor je juist op exacte concepten, studies en methodologische scherpte.',
      'Precies het recept uit H20! Daarmee laat je in korte tijd zien dat je de stof *integrerend én wetenschappelijk* beheerst.'
    ],
    explanation: 'Tentamengoud (**40 3-optie MC + 10 open SA, geslaagd bij 34/50**): bij elke open vraag → *domeinen benoemen* + *complementaire brug* + *methodologische nuance*!'
  },
  {
    id: 'pp-ch20-19',
    chapterId: 'pers-20',
    question: 'Een open vraag vraagt: *"Als Neuroticisme ~40–50% erfelijk is, heeft therapie bij een angstige student dan nog zin?"* Welk antwoord past het best bij H18 én H20?',
    options: [
      'Zeker! Erfelijkheid bepaalt geen vast lot: *biologisch* (aanleg) en *aanpassing/omgeving* vullen elkaar aan — **Roberts et al. (2017)** bewezen dat therapie N echt verlaagt (*d* = 0,30–0,40)',
      'Nee, een erfelijkheid van 50% betekent dat therapie bij precies de helft van de mensen volledig onmogelijk is',
      'Ja, omdat erfelijkheidscijfers alleen iets zeggen over hoe sterk iemands lichaamstaal is'
    ],
    correctIndex: 0,
    optionExplanations: [
      'Prachtig geïntegreerd antwoord! Het combineert *gedragsgenetica* (gemiddelde variatie, géén onveranderlijk lot!), *missing heritability/omgeving* en de harde therapie-uitkomst (**Roberts et al., 2017**).',
      'Een klassieke misvatting! *h² = 0,50* beschrijft *groepsvariatie* in een bepaalde populatie en omgeving — niet welk percentage van een individu "vaststaat".',
      'Erfelijkheid gaat over genetische variatie achter trekverschillen in een populatie, niet specifiek over lichaamstaal.'
    ],
    explanation: 'Eén van de mooiste integratielessen: **erfelijk ≠ onveranderlijk**! Combineer *h²* altijd met omgevingsplasticiteit en **Roberts et al. (2017)**!'
  },
  {
    id: 'pp-ch20-20',
    chapterId: 'pers-20',
    question: 'Een open vraag vraagt een integratieve verklaring voor agressief gedrag in een **eercultuur** na een openbare belediging. Welke redenering past het best in het H20-recept?',
    options: [
      'Verwerp zowel evolutie als cultuur en verklaar het gedrag uitsluitend met de Rorschach-test',
      'Koppel het *ultieme* evolutionaire motief (status/bescherming van bezit) aan *evoked culture* (veehouderij-ecologie, **Nisbett & Cohen, 1996**) en voeg als nuance toe dat *niet ieder individu* in een eercultuur zo reageert (*overlap/binnen-persoonsvariatie*)',
      'Stel dat iedere inwoner van een eercultuur genetisch agressiever is en negeer de ecologische context'
    ],
    correctIndex: 1,
    optionExplanations: [
      'De Rorschach heeft lage psychometrische waarde en werd ooit ontworpen voor *denkstoornissen* (College 5), niet voor eerculturen.',
      'Volledig volgens het boekje! (1) Domeinen benoemd (*biologisch/evolutionair + sociaal-cultureel*), (2) complementair verbonden (*ultiem × evoked ecology*), (3) scherpe nuance (*individuele overlap & variatie binnen culturen*)!',
      'Dat verwart een *ecologisch opgeroepen culturele strategie* met een foutieve genetische stereotypering van alle inwoners.'
    ],
    explanation: 'Met dit soort geïntegreerde antwoorden — *domeinen + brug (*evoked culture*) + nuance (overlap/WEIRD/correlatie ≠ causaliteit)* — loop je vol vertrouwen de tentamenzaal in!'
  }
];
