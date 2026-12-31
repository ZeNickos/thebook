// Personality Psychology (PSBA1-12) — Hoofdstukken 16 t/m 20 (Domein V vervolg & Domein VI: Aanpassing & Synthese)
// 1-op-1 met Larsen & Buss (2025, 4th ed.) Chapters 16–20 + College 2 (cross-cultureel) & College 7 (Adjustment).
// Warme, geduldige, verhalende docent-proza ("lieve docent vanaf 0") met exacte tweetalige NL/EN begrippen.

export const persPsyChaptersPart4 = [
  // =========================================================================
  // HOOFDSTUK 16 — Larsen & Buss Chapter 16 (Sekse, Gender & Persoonlijkheid)
  // =========================================================================
  {
    id: 'pers-16',
    number: 16,
    title: 'H16: Sekse, Gender en Persoonlijkheid',
    subtitle: 'Domein V · Effectgrootte d, Hyde vs. Eagly, Schmitt paradox, Tabel 16.2-tekenvalkuil, jaloezie & Bem/Spence',
    estimatedMinutes: 70,
    sourceRefs: [
      'Larsen & Buss (2025) — Chapter 16: Sex Differences and Gender',
    ],
    summary:
      'Verschillen mannen en vrouwen nou echt zoveel als populaire boeken ons willen laten geloven? In **Hoofdstuk 16** (*grotendeels boekstudie!*) laten we alle borrelpraat achter ons en kijken we met een kalme, wetenschappelijke bril naar de cijfers. Eerst scheiden we **sekseverschillen, gender en genderstereotypen**, en leren we lezen wat een **effectgrootte (*d*)** écht zegt over **overlap** (*zelfs bij $d = 2{,}00$ overlappen twee klokcurven nog volop!*). Daarna zetten we de drie grote verklaringen naast elkaar (**socialisatie/sociale roltheorie, hormonen en evolutie**), bespreken we de verrassende **paradox van Schmitt et al. (2008)**, lopen we langs de **Big Five, 16PF, agressie, basisemoties (*met de beruchte Tabel 16.2-tekenvalkuil!*), `people–things` (`d = 0.93`), depressie/rumineren en jaloezie (*double-shot* weerlegd!)**, en sluiten we af bij **Bem, Spence en stereotiepe subtypen**.',
    intuition:
      'Onthoud één prachtige gouden zin voor dit hele hoofdstuk: **de verschillen *binnen* de seksen zijn op bijna alle persoonlijkheidstrekken véél groter dan de verschillen *tussen* de seksen!** Zelfs als mannen gemiddeld wat verder een bal gooien ($d = 1{,}98$), zijn er talloze vrouwen die verder gooien dan de gemiddelde man. Een gemiddeld verschil voorspelt dus *nooit* wie er straks tegenover jou zit!',
    keyTakeaways: [
      '**Minimalisten (Hyde, *gender similarities hypothesis*)** vs. **Maximalisten (Eagly, *social role theory*)**: gebruik altijd Cohens ***d*-statistiek** (±0,20 klein, ±0,50 middel, ±0,80 groot) en let op de *overlap*!',
      '**Social role paradox (Schmitt et al., 2008; 55 culturen):** sekseverschillen in de Big Five zijn **het grootst** in *egalitaire, welvarende landen* (zoals Nederland!) — precies het omgekeerde van wat de sociale roltheorie voorspelde!',
      '**Tabel 16.2-tekenvalkuil!** In Tabel 16.1 betekent `+d` meestal *mannen hoger*, maar in **Tabel 16.2 (Brebner, 2003)** betekent **`+d` juist *vrouwen hoger*!** Check dus altijd het teken!',
      'Grootste interesseverschil: **people–things (`d = 0.93`)** (Su et al., 2009). **Jaloezie:** de *double-shot*-hypothese werd door **Buss et al. (1999)** overtuigend weerlegd (mannen 63% seksueel erger vs. vrouwen 87% emotioneel erger!).',
    ],
    visuals: [
      {
        id: 'perspsy-social-adjustment',
        caption: 'Sociaal-cultureel overzicht inclusief sekse/gender (Tabel 16.2-waarschuwing, people–things) en cultuur (H17).',
      },
    ],
    sections: [
      {
        heading: '16.1 Begrippen, effectgrootte (d) en minimalisten vs. maximalisten',
        body:
          'Voordat we ook maar één getal bekijken, moeten drie termen kristalhelder uit elkaar blijven: **sekseverschillen** (*sex differences*: gemiddelde verschillen zonder oordeel over de oorzaak), **gender** (sociale interpretaties van man- of vrouw-zijn door de tijd heen) en **genderstereotypen** (overtuigingen over hoe mannen en vrouwen verschillen of *zouden moeten* verschillen). Historisch testte de psychologie vóór 1973 vaak alleen mannen; het keerpunt kwam met Maccoby & Jacklin (1974) en de opkomst van de **meta-analyse** en Cohens **effectgrootte (*d*-statistiek)**: het verschil tussen twee groepsgemiddelden gemeten in standaarddeviaties (±0,20 klein, ±0,50 middelgroot, ±0,80 groot). Cognitief zijn mannen en vrouwen vrijwel gelijk (cijfers $d = -0{,}04$, verbaal $-0{,}11$, wiskunde $+0{,}15$), met een groter verschil op *ruimtelijke rotatie* ($d = 0{,}73$) en *een bal gooien* ($d = 1{,}98$).\n\nUit diezelfde data ontstonden twee wetenschappelijke kampen. **Minimalisten** zoals **Janet Hyde (2005)** benadrukken met haar **gender-gelijkenishypothese** (*gender similarities hypothesis*) dat de meeste verschillen klein zijn met enorme overlap. **Maximalisten** zoals **Alice Eagly (1995)** stellen dat echte, consistente verschillen niet mogen worden weggestopt uit politieke angst — en dat zelfs een klein verschil over een heel mensenleven grote gevolgen kan stapelen.',
      },
      {
        heading: '16.2 Drie verklaringen: socialisatie, hormonen en evolutie (+ Schmitt paradox!)',
        body:
          'Waarom bestaan die verschillen? De drie grote theorieën sluiten elkaar niet uit, maar werken op verschillende niveaus: *socialisatie* en *hormonen* zijn **proximale paden** (*hoe* verschillen ontstaan), terwijl *evolutie* de **ultieme** vraag (*waarom*) beantwoordt.\n\nDe **socialisatie- en sociale roltheorie** wijst op opvoeding, speelgoed, **Bandura’s modelleren** en **daughter guarding** (meisjes worden wereldwijd dichter bij huis gehouden en strenger bewaakt!). In een *event-sampling*-studie (Moskowitz et al., 1994) gedroegen zowel mannen als vrouwen zich dominant als *baas* en onderdanig als *werknemer*. En Bleidorn et al. (2013; 62 landen) zagen dat landen met vroegere volwassen rollen vroeger persoonlijkheidsrijping vertonen. **Maar let op de enorme tegenwind uit Schmitt et al. (2008; 55 culturen):** zij vonden dat sekseverschillen in de Big Five juist **het grootst** zijn in egalitaire, welvarende landen (zoals Nederland en Zweden) — niet het kleinst (*social role paradox*!).\n\nDe **hormonale benadering** wijst op zowel prenatale blootstelling (**CAH / congenitale bijnierhyperplasie**: meisjes met hogere prenatale androgenen tonen mannelijker speelgedrag en ruimtelijke vaardigheden!) als circulerend **testosteron** (na de puberteit bij mannen ruim 10× hoger dan bij vrouwen). *Cruciale nuance:* **de relatie is bidirectioneel!** Niet alleen stuurt testosteron gedrag, maar *statusstijging, competitie en zelfs dat jouw favoriete voetbalteam wint* doen je testosteron ook stijgen!\n\nDe **evolutionaire psychologie** tot slot verklaart dat seksen vooral verschillen waar hun adaptieve problemen uiteenliepen (verplichte ouderlijke investering vs. vaderschapsonzekerheid). Let op **effectieve polygynie**: omdat mannen een hoger voortplantingsplafond hebben is hun variatie in voortplantingssucces groter, wat de fellere intraseksuele competitie en fysieke agressie helpt verklaren (mannen plegen wereldwijd ~90% van alle moorden en sterven gemiddeld ~7 jaar eerder!).',
      },
      {
        heading: '16.3 Big Five, 16PF, Tabel 16.2-tekenvalkuil, people–things, depressie & jaloezie',
        body:
          'Wat laten de harde empirische cijfers zien van kindertijd tot volwassenheid? Bij **kinderen** (3–13 jaar, Else-Quest et al., 2006) scoren meisjes hoger op *inhibitoire controle* ($d = -0{,}41$) en *perceptuele gevoeligheid* ($d = -0{,}38$), en jongens hoger op *surgency* ($d = 0{,}38$). In de **Big Five** (Feingold 1994; McCrae 2005; Schmitt 2008) liggen de grootste verschillen bij **Emotionele Stabiliteit / Neuroticisme** (vrouwen hoger op N/angst: $d \approx -0{,}40$ tot $-0{,}49$), **Vriendelijkheid** (vrouwen hoger, vooral *zachtaardigheid / tender-mindedness*: $d = -0{,}97$!) en het facet **assertiviteit** (mannen hoger: $d = +0{,}50$). *Consciëntieusheid* en *Openheid* zijn bijna gelijk. In smallere schalen zoals de **16PF** tekenen die contrasten zich nog iets scherper af.\n\n**STOP — grote tentamenwaarschuwing bij Brebner (2003), Tabel 16.2!** In **Tabel 16.1** (Feingold) betekent een *positieve* `d` dat *mannen* hoger scoren. In **Tabel 16.2** (basisemoties in 41 landen) is de **codering omgekeerd**: daar betekent een **positieve `d`** juist dat **vrouwen** hoger scoren! Vrouwen scoren daar iets hoger op zowel positieve emoties (genegenheid, vreugde, tevredenheid) als negatieve (angst, verdriet, iets woede) — en het stereotype dat vrouwen schuldbewuster zijn klopt *niet* (*ns*!).\n\nKijk daarna naar vier topdomeinen buiten de Big Five. Ten eerste is de **people–things dimensie** een van de aller-grootste bekende psychologische sekseverschillen: **`d = 0,93`** in een meta-analyse van een half miljoen mensen (Su et al., 2009)! Ten tweede stijgt het **globaal zelfbeeld** iets ten gunste van mannen ($d = 0{,}21$, piekt op 15–18 jaar bij $d = 0{,}33$ en verdwijnt bij 60+!). Ten derde hebben vrouwen na de puberteit 1,5–3× vaker een **depressie**, mede aangejaagd door **rumineren** (*piekeren zonder oplossing*, Nolen-Hoeksema!) en lichaamsontevredenheid. Ten vierde toonde **jaloezie-onderzoek** dat mannen sterker reageren op *seksuele ontrouw* en vrouwen sterker op *emotionele ontrouw* (ook fysiologisch!). De **double-shot-hypothese** (*DeSteno & Salovey*: dat mannen denken dat seks = liefde en vrouwen andersom) werd door **Buss et al. (1999)** scherp getest toen *beide* ontrouwen tegelijk gebeurden: **63% van de mannen** vond het seksuele erger (vs. 13% vrouwen), en **87% van de vrouwen** vond het emotionele erger (vs. 37% mannen)!',
      },
      {
        heading: '16.4 Mannelijkheid, vrouwelijkheid, Bem/Spence en genderstereotypen',
        body:
          'Vroeger dachten psychologen dat mannelijkheid en vrouwelijkheid één bipolaire lijn waren. In de jaren ’70 stelden **Sandra Bem** (*BSRI*) en **Janet Spence** (*PAQ*) dat het twee onafhankelijke assen zijn — met **androgynie** (hoog op beide!) als ideaal. Na stevige methodologische kritiek pasten beiden hun model aan! **Spence (1999)** verduidelijkte dat haar schalen **instrumentaliteit** (taakgericht, onafhankelijk) en **expressiviteit** (zorgzaam, emotioneel) meten in plaats van "genderrollen". En **Bem** verlegde het ideaal naar **gender-aschematisch zijn**: gender überhaupt niet als filter gebruiken om informatie te verwerken!\n\nTot slot bestaan **genderstereotypen** uit drie onderdelen (*cognitief, affectief, gedragsmatig*). Wereldwijd (30 landen; Williams & Best) worden mannen als **instrumenteel** gezien en vrouwen als **communaal** — en mensen ordenen dat in **subtypen** (zoals bij vrouwen de *Madonna–hoer dichotomie* en de carrièrevrouw, en in Nederland zelfs *kakker/tutje*!). Hoewel stereotypen soms ruwweg de richting van gemiddelde verschillen raken, *overschatten* mensen hun grootte — en ze kosten echte kansen, gezondheid en geld (Ellemers, 2018)!',
      },
    ],
    formulas: [],
    lectureHighlights: [
      {
        lectureRef: 'Hoofdstuk 16 · Zelfstudie boek',
        title: 'Geen los college — let dus extra goed op deze 3 valkuilen uit het boek!',
        intro: 'Hoofdstuk 16 is pure **75% boekstof**. Neem deze drie snelle controles mee de tentamenzaal in:',
        points: [
          '**Tabel 16.2-tekenvalkuil:** controleer *altijd* in de kolomkop welke sekse `+d` krijgt (bij Feingold meestal mannen; bij Brebner juist vrouwen!).',
          '**Overlap-check:** zelfs bij een kolossaal verschil van **`d = 2,00`** overlappen beide verdelingen nog flink — zeg dus nooit iets definitiefs over één individu!',
          '**Schmitt paradox (55 culturen):** sekseverschillen zijn het *grootst* in egalitaire landen, niet het kleinst.',
        ],
        examTip: 'Onthoud het verschil tussen **Spence** (*instrumentaliteit vs. expressiviteit*) en **Bem** (*gender-aschematisch* zijn als ideaal)!',
      },
    ],
    psychologyExample: {
      title: 'Waarom een vriendin verder gooit dan jij — zelfs bij d = 1,98',
      scenario:
        'Een journalist kopt: *"Wetenschap bewijst dat mannen altijd beter zijn in gooien ($d = 1{,}98$) en techniek (`people–things`, $d = 0{,}93$)."*',
      interpretation:
        'Een statistisch opgeleide psychologiestudent ziet meteen wat hier fout gaat! Een ***d*-waarde** is een *groepsgemiddelde* gedeeld door de spreiding. Zelfs bij $d = 0{,}93$ of $d = 1{,}98$ **overlappen de twee klokcurven nog aanzienlijk**. Er zijn dus talloze vrouwen met een sterke dingoriëntatie of enorme werpkracht — de uitspraak "altijd" is klinkklare onzin!',
      spssOrOutputTip: 'Check bij elke vraag over *testosteron*: *bidirectioneel*! Status en overwinningen verhogen testosteron óók!',
    },
    commonPitfalls: [
      '**Het teken in Tabel 16.2 (Brebner) verkeerd lezen:** positieve `d` betekent daar *vrouwen* hoger (omgekeerd van Tabel 16.1!).',
      '**Denken dat egalitaire landen sekseverschillen uitwissen:** Schmitt et al. (2008) vonden juist *grotere* verschillen.',
      '**Rumineren vergeten als kernfactor bij het depressieverschil:** vrouwen piekeren vaker zonder oplossingen (*Nolen-Hoeksema*).',
      '**De oude *double-shot*-hypothese voor jaloezie nog als waar aannemen:** Buss et al. (1999) ontkrachtten die toen *beide* ontrouwen tegelijk werden vergeleken.',
    ],
    selfChecks: [
      {
        question: 'Noem het verschil tussen *sex differences*, *gender* en *gender stereotypes*.',
        answer: '**Sex differences** = gemiddelde verschillen zonder oorzakelijk oordeel. **Gender** = sociale interpretaties van man-/vrouw-zijn. **Gender stereotypes** = overtuigingen over hoe mannen/vrouwen verschillen of *zouden moeten* verschillen.',
      },
      {
        question: 'Hoe weerlegden Buss et al. (1999) de *double-shot*-hypothese bij jaloezie?',
        answer: 'Door deelnemers te laten kiezen welk aspect erger was wanneer *beide* ontrouwen tegelijk hadden plaatsgevonden: **63% van de mannen** koos seksueel als ergste (vs. 13% vrouwen), terwijl **87% van de vrouwen** emotioneel koos (vs. 37% mannen)!',
      },
    ],
  },

  // =========================================================================
  // HOOFDSTUK 17 — Larsen & Buss Chapter 17 + College 2 (Cross-cultureel)
  // =========================================================================
  {
    id: 'pers-17',
    number: 17,
    title: 'H17: Cultuur en Persoonlijkheid',
    subtitle: 'Domein V · WEIRD (96%/12%), evoked vs. transmitted culture, eercultuur, I–C kritiek, meetinvariantie & etic/emic',
    estimatedMinutes: 65,
    sourceRefs: [
      'Larsen & Buss (2025) — Chapter 17: Culture and Personality',
      'College 2 (Dick Barelds) — Etic vs. Emic, ACE (2010), Hindi & Swahili',
    ],
    summary:
      'Als je bijna al je proefpersonen werft op westerse universiteiten, hoe weet je dan wat *menselijk* is en wat gewoon *Nederlands of Amerikaans* is? In **Hoofdstuk 17** (prachtig gekoppeld aan het cross-culturele deel van **College 2**!) duiken we vol in het **WEIRD-probleem** (**96%** van de deelnemers uit slechts **12%** van de wereldbevolking!). Je leert de **drie grote benaderingen van cultuur**: **opgeroepen cultuur** (*evoked culture*: ecologie!), **overgedragen cultuur** (*transmitted culture*: aangeleerde normen zoals *Janteloven*) en **culturele universalia** (*Ekman* & *display rules*). Daarna bekijken we **Markus & Kitayama** (*independent* vs. *interdependent self*), **Triandis**, **holistisch vs. analytisch denken**, de **scherpe kritiek op Individualisme–Collectivisme**, **meetinvariantie** (*measurement invariance*) én waarom **nationale karakterstereotypen** bij echte metingen gewoon **niet kloppen**!',
    intuition:
      'Stel je een cultuur voor als een **voortdurende dans** tussen universele menselijke aanleg en lokale omstandigheden — nooit als een stijf stempel! Neem onze eigen zweetklieren: ieder mens heeft ze (*universeel*). Maar aan de evenaar zweten mensen veel meer dan op IJsland (*omgevingsverschil*). Precies zo werkt **opgeroepen cultuur (*evoked culture*)**: gedeeld potentieel dat door de lokale ecologie wordt wakker gemaakt!',
    keyTakeaways: [
      '**WEIRD-bias:** **96%** van de proefpersonen in toptijdschriften komt uit **12%** van de wereldbevolking (*Western, Educated, Industrialized, Rich, Democratic*).',
      '**Evoked culture** (geactiveerd door ecologie: *pathogenen, hoge voedselvariantie, eercultuur vs. waardigheid/gezicht*) ≠ **transmitted culture** (doorgegeven waarden, bijv. *Janteloven* en voedseltaboes!).',
      '**Individualisme–Collectivisme kritiek (verplichte tentamenstof!):** te simplistisch, kleine/tegenstrijdige effecten (*Oyserman 2002; Takano & Osaka*: Japanners soms juist individualistischer!), en *contextafhankelijk*!',
      '**Etic vs. Emic & meetinvariantie:** *Etic* (westerse NEO opleggen) vs. *Emic/lexicaal* (Hindi 3 *gunas*, Swahili 6 factoren, **ACE 2010**!). **Nationale karakterstereotypen** (*"Engelsen zijn koel"*) bleken **onwaar**!',
    ],
    visuals: [
      {
        id: 'perspsy-social-adjustment',
        caption: 'Cultuur (WEIRD 96%/12%, evoked vs. transmitted) naast relaties (H15), gender (H16) en aanpassing (H18–H19).',
      },
    ],
    sections: [
      {
        heading: '17.1 Het WEIRD-probleem, evoked culture (pathogenen, delen & eercultuur) en transmitted culture',
        body:
          'Hoofdstuk 17 opent met het dramatische contrast tussen de oorlogszuchtige laagland-**Yanomamö** (*unokai*) en de vreedzame hoogland-Yanomamö. Onthoud meteen dat het label "cultuur" slechts een *beschrijving* is, geen verklaring — en dat we decennialang te veel hebben geleund op **WEIRD**-steekproeven (**96%** van de deelnemers uit slechts **12%** van de wereldbevolking!). Daarom moeten we drie benaderingen scherp uit elkaar houden.\n\nDe eerste is **opgeroepen cultuur (*evoked culture*)**: alle mensen bezitten een universeel mechanisme, maar lokale ecologische verschillen activeren het anders! Drie prachtige voorbeelden om te onthouden: (1) het **gedragsimmuunsysteem** (hoge *pathogeendruk* → lagere Openheid en meer collectivisme/conformiteit tegen besmetting!); (2) **hoge variantie in voedsel** (bij de Aché slaagt slechts 60% van de jachten, dus vlees wordt gedeeld met de hele stam, terwijl verzameld voedsel met lage variantie binnen het gezin blijft — net als de egalitaire *!Kung San* vs. de hamsterende *Gana San*!); en (3) **eerculturen (*cultures of honour*)** (versus *dignity* en *face*-culturen!), ontstaan in **veehouderij-economieën** waar vee in één nacht gestolen kon worden. In het Amerikaanse Zuiden leidde een belediging in het lab (*Nisbett & Cohen, 1996*) tot hogere testosteronstijgingen en meer agressie — en in een Nederlands-Turks onderzoek (van Osch et al., 2013) draaide het vooral om *familie-eer*!\n\nDe tweede benadering is **overgedragen cultuur (*transmitted culture*)**: ideeën, waarden, moraal, voedseltaboes en rouwrituelen die in één geest ontstonden en via sociale interactie worden doorgegeven. Prachtig voorbeeld: **Shweder (1990)** liet zien hoe Brahman-hindoes en Amerikanen totaal anders oordelen over rundvlees eten of vis voor een weduwe — al zijn ze het er wel over eens dat een ziekenhuis dat een arme gewonde weigert zwaar fout zit!',
      },
      {
        heading: '17.2 Zelfbeeld (Markus & Kitayama), I–C kritiek & zelfverheffing (*Janteloven*)',
        body:
          '**Markus en Kitayama (1991)** onderscheidden twee culturele taken: **onafhankelijkheid (*independence / agency*)** (uniek zelf, persoonlijke controle — dominant in het Westen) en **onderlinge afhankelijkheid (*interdependence / communion*)** (verbonden zelf, relatieharmonie — dominant in Oost-Azië), nauw verwant aan **Triandis’** *individualisme* vs. *collectivisme*. Op de **Twenty Statements Test (TST)** (20× *"Ik ben…"* invullen) beschrijven Amerikanen zichzelf abstract (*"ik ben slim"*), terwijl Chinezen en Japanners sociale rollen en context noemen (*"ik ben een dochter"*): maar liefst **84%** van de Japanners noemde zich "gewoon" (vs. 18% Amerikanen), en **96%** van de Amerikanen noemde zich "speciaal"! Ook denkstijlen verschillen: **holistisch** (relaties en context, zoals alle vissen in een aquarium) vs. **analytisch** (losse objecten en regels).\n\n**Verplichte tentamenkritiek op Individualisme–Collectivisme!** Laat je niet verleiden tot een simpel "Oost vs. West"-verhaaltje. Critici (*Matsumoto, Fiske, Oyserman 2002, Takano & Osaka 2018*) laten zien dat het model veel te zwaar leunt op alleen de VS en Japan, context negeert (Europeanen zijn individualistisch op werk maar collectivistisch in het gezin!), en verrassend kleine/tegenstrijdige effecten geeft (in 11 studies waren Japanners zelfs *individualistischer*!). Ook bij **zelfverheffing (*self-enhancement*)** is er een beroemde uitzondering binnen individualisme: **Denen** doen er veel minder aan door **Janteloven** (*"denk niet dat je beter bent dan een ander"* — vergelijkbaar met ons eigen *"kop niet boven het maaiveld"*!).',
      },
      {
        heading: '17.3 Meetinvariantie, universalia, Ekman’s display rules & etic vs. emic',
        body:
          'Mag je landgemiddelden voor de Big Five (*aggregate personality*) zomaar vergelijken? Nee! Eerst moet je **meetinvariantie (*measurement invariance*)** aantonen — bewijzen dat de vragenlijst in beide talen echt precies hetzelfde concept meet op dezelfde schaal — én oppassen voor responsstijlen en het **reference-group effect** (jezelf vergelijken met je buren in plaats van met de wereld!). Bovendien zit de overgrote meerderheid van de variatie *binnen* culturen, niet *tussen* landen (denk ook aan **sociale klasse** en **historisch tijdperk**!).\n\nBij de derde benadering, **culturele universalia** (**Donald Brown** inventariseerde honderden universele menselijke trekken en gewoonten; **Derek Freeman** weerlegde Margaret Meads radicaal cultuurrelativistische beeld van Samoa!), schittert **Paul Ekman**: zes/zeven basisemoties worden wereldwijd herkend — *maar* **uitingsregels (*display rules*)** verschillen! In Ekmans gruwelfilmstudie toonden Japanse en Amerikaanse studenten *alleen* precies dezelfde walging; zodra er een onderzoeker in de kamer zat, **glimlachten de Japanners** om hun walging te maskeren. *(Let wel op de kritische nuance: Trobriand-eilanders lazen het westerse "angstgezicht" als agressieve dreiging!)*\n\nTot slot toont de structuur van persoonlijkheid precies het verschil tussen **etic** (*"transport and test"*: vertaal de westerse NEO-PI-R — repliceert in 50+ culturen, maar faalde bij de ongeletterde *Tsimane* in Bolivia!) en **emic / lexicaal** (begin in het woordenboek van de cultuur zelf — zie **inheemse termen** zoals het Japanse *amae*!). Inheems onderzoek ontdekte o.a. *Honesty-Humility*, de **3 Hindi *gunas*** (*Rajasic, Sattvic, Tamasic*), de **6 Swahili-factoren** (*Wema, Unafiki…*), en toonde in **De Raad et al. (2010)** dat alleen **ACE** echt in 14 talen repliceert! En een heerlijke uitsmijter: **nationale karakterstereotypen** (*"Engelsen zijn gereserveerd"*, *"Italianen zijn extravert"*) correleren **totaal niet** met echte metingen!',
      },
    ],
    formulas: [],
    lectureHighlights: [
      {
        lectureRef: 'College 2 (cross-cultureel) & College 6 (sociale klasse)',
        title: 'Hoe de colleges H17 verder aanscherpen',
        intro: 'Combineer deze college-ankers altijd met de boekstof uit H17:',
        points: [
          '**Etic (FFM opleggen)** vs. **Emic (inheems, bijv. Swahili & Hindi)** — plus **ACE (De Raad et al., 2010)** als de enige drie echt universeel repliceerbare factoren uit 14 talen.',
          '**5e factor per taal (College 2):** Hongaars = *honest/humane/altruistic*; Italiaans = *rebellious/progressive*; Duits = *intelligent/talented*.',
          '**Kühnen et al. (2024, College 6):** niet alleen landen, ook **sociale klasse** vormt een cultuur (*working class* is sterker *interdependent*!).',
        ],
        examTip: 'Onthoud dat de tegenstelling **Oost vs. West** een versimpeling is: noem altijd **WEIRD (96%/12%)**, **meetinvariantie** en de **I–C kritiek**!',
      },
    ],
    psychologyExample: {
      title: 'Waarom "Japanners scoren lager op walging bij een onderzoeker" misleidend is',
      scenario:
        'Tijdens een filmclip vol gore beelden meten onderzoekers in Tokio minder gefronste gezichten dan in Chicago zodra de professor in de kamer blijft zitten.',
      interpretation:
        'In **Ekmans klassieke experiment (1973)** toonden de Japanse en Amerikaanse studenten *exact dezelfde* walging toen ze **alleen** waren! Zodra een autoriteit erbij zat, pasten de Japanners hun **culturele uitingsregels (*display rules*)** aan door te glimlachen. De *ervaring* was universeel; de *publieke expressie* was cultureel gestuurd!',
      spssOrOutputTip: 'Check bij *evoked vs. transmitted*: geactiveerd door **ecologie / ziekten / veehouderij** = *evoked*; doorgegeven via **opvoeding / traditie** = *transmitted*!',
    },
    commonPitfalls: [
      '**Denken dat "Oost = altijd collectivistisch, West = altijd individualistisch":** Oyserman (2002) en Takano & Osaka (2018) prikten die zwart-witmythe door!',
      '**Etic en emic omdraaien:** *etic* = van buitenaf opleggen (*transport & test*); *emic* = van binnenuit in die taal ontdekken.',
      '**Nationale karakterstereotypen voor waar aannemen:** Terracciano et al. (2005) bewezen dat ze *niet* overeenkomen met echte persoonlijkheidsscores.',
      '**Vergeten dat ook Denen *laag* op zelfverheffing scoren:** door **Janteloven** (een beroemde uitzondering binnen individualisme!).',
    ],
    selfChecks: [
      {
        question: 'Welke twee ingrediënten zijn altijd nodig voor *evoked culture* (opgeroepen cultuur)?',
        answer: '(1) Een **universeel onderliggend mechanisme** dat ieder mens bezit, en (2) **lokale omgevingsverschillen** (ecologie) die dat mechanisme in de ene groep sterker activeren dan in de andere.',
      },
      {
        question: 'Waarom mag je ruwe Big Five-gemiddelden tussen twee landen niet zomaar rechtstreeks vergelijken?',
        answer: 'Vanwege vertaalproblemen, verschillende responsstijlen, het **reference-group effect** en het gevaar van ontbrekende **meetinvariantie** (*measurement invariance*).',
      },
    ],
  },

  // =========================================================================
  // HOOFDSTUK 18 — Larsen & Buss Chapter 18 + College 7 (Stress & Gezondheid)
  // =========================================================================
  {
    id: 'pers-18',
    number: 18,
    title: 'H18: Stress, Coping, Aanpassing en Gezondheid',
    subtitle: 'Domein VI · 5–8 ziektemodellen, stress bucket, Selye, Lazarus, coping-match, Type A/C/D & 2025/2026 FFM-updates (C7)',
    estimatedMinutes: 75,
    sourceRefs: [
      'Larsen & Buss (2025) — Chapter 18: Stress, Coping, Adjustment, and Health',
      'College 7 (Dick Barelds) — Adjustment Domain: Stress, Coping & Health (77 slides)',
    ],
    summary:
      'Welkom in het zesde en laatste domein: **Domein VI (*Aanpassing / Adjustment*)**! In **Hoofdstuk 18** en het eerste deel van **College 7** zie je hoe ongelofelijk tastbaar persoonlijkheidspsychologie wordt: jouw trekken hangen aantoonbaar samen met stress, ziekte, herstel en zelfs **hoe oud je wordt**! We lopen rustig langs **alle acht persoonlijkheid–ziektemodellen** (met extra nadruk op de **5 hoofdmodellen uit College 7**!), de beroemde **`stress bucket`** (*stressemmer*), **Selye’s GAS, Yerkes–Dodson en hormesis**, **Holmes & Rahe vs. daily hassles (`LIVES 2023`)**, **Lazarus’ primaire en secundaire beoordeling**, **coping-match**, **optimisme & veerkracht (`≥70%`!)**, **Pennebaker**, de **ondergang van Type A/C/D** (alleen **vijandigheid** telt!), de **neurotische cascade**, **HiTOP**, de drie monumentale levensloopstudies (*Dunedin, Hawaii, Terman*), én de gloednieuwe **2025/2026 FFM–gezondheidsupdates** uit College 7!',
    intuition:
      'Denk even aan de prachtige **`stress bucket` (*stressemmer*)** uit College 7! Stressvolle gebeurtenissen gieten water in jouw emmer. Persoonlijke kwetsbaarheden (zoals hoog Neuroticisme of aanleg) bepalen hoe groot jouw emmer is — want *"alleen veel stress is niet voldoende"*! En **coping** is het kraantje onderaan waarmee je water weer laat weglopen. Pas als er sneller water in stroomt dan eruit loopt, overstroomt de emmer!',
    keyTakeaways: [
      'De **5 hoofdmodellen uit College 7** (*plus spectrum, state & scar in H18!*): **interactional** (coping modereert), **transactional** (*appraisal* + blootstelling + coping!), **health behavior** (leefstijl), **predisposition** (3e variabele!) en **illness behavior** (interpretatie van normale lichaamssignalen!).',
      '**Lazarus:** stress ontstaat alleen bij **primary appraisal = JA** (bedreigend) **ÉN secondary appraisal = NEE** (ik kan het niet aan)! **Coping-match:** *probleemgericht* = controleerbaar; *emotiegericht* = oncontroleerbaar; *vermijding* = alleen kortdurend!',
      '**Type A / C / D:** alleen **vijandigheid (*hostility*, BDHI)** voorspelt hart- en vaatziekten betrouwbaar! Type D is bij continue meting grotendeels overbodig naast de Big Five.',
      '**2025/2026 FFM–gezondheid (College 7):** **N+** = ↑ CHD, ↑ dementie, ↑ soa’s, ↑ mortaliteit. **C+** = ↓ ontsteking, ↓ diabetes type 2, ↓ dementie, ↓ COVID-19, ↓ mortaliteit. **Extraversie-paradox:** **↑ weerstand tegen verkoudheid** (Cohen 2003), maar indicaties voor **↑ COVID-19**!',
    ],
    visuals: [
      {
        id: 'perspsy-social-adjustment',
        caption: 'De Stress Bucket, de 5 gezondheidsmodellen, coping-match en DSM-5-TR Clusters A, B en C (H19).',
      },
    ],
    sections: [
      {
        heading: '18.1 Alle acht modellen tussen persoonlijkheid en ziekte',
        body:
          'In rijke landen zijn niet meer microben, maar **leefstijl en chronische stress** de grootste doodsoorzaken. Onthoud dat deze acht modellen elkaar **niet uitsluiten** — ze kunnen tegelijk waar zijn voor verschillende trekken en ziekten! Pak ze elk op één glashelder trefwoord beet:\n\nDe eerste drie zijn stress- en gedragsgemedieerd. In het **interactionele model** (*interactional*) veroorzaakt een externe stressor ziekte, maar *modereert* persoonlijkheid het effect via **coping**. Het **transactionele model** (*transactional*) gaat een realistische stap verder: persoonlijkheid beïnvloedt *drie* dingen — (1) blootstelling aan stressvolle gebeurtenissen (hoog-neurotische mensen maken tot **3× zoveel** stressvolle events mee!), (2) **appraisal** (hoe je het interpreteert!) en (3) coping. Het **gezondheidsgedragmodel** (*health behaviour*) loopt via **leefstijl** (roken, slaap, sport, therapietrouw — vooral lage Consciëntieusheid is hier risicovol!).\n\nDaarnaast ken je vijf klinische/causale modellen: het **predispositiemodel** (*predisposition* — een **derde onbekende variabele**, zoals genen of aanleg, veroorzaakt *beide*!); het **spectrummodel** (persoonlijkheid en stoornis liggen op één continuüm, de basis van *HiTOP*); het **ziektegedragmodel** (*illness behaviour* — gaat *niet* over echte koorts, maar over hoeveel aandacht en ziekte-uitleg je geeft aan normale lichaamssignalen!); het **toestandsmodel** (*state model* — een depressie duwt N tijdelijk omhoog, maar na 3–18 mnd keert het terug!); en het **littekenmodel** (*scar model* — een zware depressie kan wél een blijvend spoor nalaten, zoals structureel lagere C en lager zelfbeeld!).',
      },
      {
        heading: '18.2 Stress (Selye, Yerkes–Dodson, hormesis), events vs. hassles & Lazarus',
        body:
          'Bij langdurige stress beschreef **Hans Selye** het **algemeen adaptatiesyndroom (GAS)** in drie fasen: *alarm* (shock + counter-shock), *weerstand* (energie op hoog tempo opbranden, immuunsysteem onderdrukt) en *uitputting*. (*Nuance:* Selye’s oorspronkelijke claim dat *elke* stressor precies dezelfde lichamelijke reactie geeft is weerlegd!) De **Yerkes–Dodson wet** laat zien dat prestaties pieken bij *matige* stress, en **hormesis** noemt die gezonde lage dosis de *hormetic zone*.\n\n**Grote levensgebeurtenissen** (*Holmes & Rahe, 1967*: dood van partner **100**, scheiding **73**, huwelijk **50**, ontslag **47**, vakantie **13**) voorspellen echte ziekte — in **Cohens neusdruppelstudie (1997)** werden gestreste vrijwilligers vaker verkouden na directe blootstelling aan het virus! Maar **dagelijkse beslommeringen (*daily hassles*, `LIVES 2023` in College 7!)** hebben door hun herhaling cumulatief vaak nog *grotere* gevolgen voor de gezondheid (zelfs bij vluchtelingen zwaarder dan oorlogstrauma!). En vergeet **Lazarus & Folkmans appraisal** niet: stress ontstaat *alleen* wanneer **primary appraisal = JA** (bedreiging voor mijn doelen) **ÉN secondary appraisal = NEE** (ik heb niet genoeg middelen/coping).',
      },
      {
        heading: '18.3 Coping-match, optimisme, veerkracht (≥70%) en Pennebaker',
        body:
          'Uit **College 7** komt de kristalheldere **coping-match-regel**: gebruik **probleemgerichte coping** bij *controleerbare* stressoren, **emotiegerichte coping** bij *oncontroleerbare* stressoren, en weet dat **vermijdingsgerichte coping** alleen *kortdurend* spanning verlaagt (op lange termijn maakt het de boel erger!). *(College 7 toonde ook een 7-item Nederlandse copingschaal: laag 7–9, gemiddeld 10–13, hoog 14–15, zeer hoog >15.)*\n\n**Optimisme** kent drie hoofdvarianten (College 7): *dispositioneel optimisme* (**Scheier & Carver**), *self-efficacy* (**Bandura**) en *onrealistisch optimisme* (**Weinstein, 1980** — kan je blind maken voor echte risico’s!). In de positieve psychologie liet **Barbara Fredrickson** (*broaden-and-build*) zien dat positieve emoties onze aandacht verbreden en hartslag sneller doen herstellen na stress. En heerlijk hoopvol: **veerkracht is de norm!** Minimaal **70%** van de mensen herstelt opmerkelijk goed na zware tegenslag of trauma (**Bonanno**). Bij **geheimen en emotieregulatie** bewijzen **Gross & Levenson** dat chronisch *onderdrukken* het sympathische systeem juist extra belast — terwijl **James Pennebakers schrijfparadigma** (~200 studies!) toont dat gevoelens en trauma’s opschrijven of delen (met *inzichtwoorden*!) zorgt voor snellere wondgenezing, minder artsbezoek en betere gezondheid!',
      },
      {
        heading: '18.4 Type A/C/D, de neurotische cascade, levensloopstudies & 2025/2026 updates',
        body:
          'Media zijn gek op hokjes, maar de wetenschap prikt **Type A, C en D** rustig door! Van **Type A** (*prestatiemotivatie, tijdsdruk, vijandigheid*) voorspelt *alleen* **vijandigheid (*hostility*, gemeten met de BDHI in College 7!)** betrouwbaar hart- en vaatziekten — hard werken zelf is niet dodelijk! **Type C** (*cancer-prone*) en **Type D** (*distressed*: negatieve affectiviteit + sociale inhibitie) sneuvelen in grote studies omdat continue Big Five-scores nauwkeuriger zijn.\n\nIn de mentale gezondheid verklaart de **neurotische cascade** (Suls & Martin) in zeven stappen waarom hoog **Neuroticisme** (goed voor ~**80%** van alle GGZ-kosten in NL!) zo vaak tot depressie en angst leidt: hogere reactiviteit, meer stressvolle events, negatieve interpretaties, *mood spill-over*, piekeren, lagere emotionele granulariteit en *contaminatiesequenties* in het levensverhaal! En let op **HiTOP** (dimensioneel alternatief voor de DSM-5, waar voor depressie alleen al **227** symptoomcombinaties bestaan!) plus de drie grote levensloopstudies: **Dunedin** (temperament op 3 jr voorspelde op 35 jr maar liefst 81% van de veroordelingen en 54% van de sigaretten!), **Hawaii** (40 jr follow-up) en **Terman** (*IQ 151*, langste studie ooit). En hoopvol slot: **Roberts et al. (2017; 207 studies)** bewezen dat therapie Neuroticisme echt verlaagt en Extraversie verhoogt (**`d = 0,30–0,40`**)!',
      },
    ],
    formulas: [],
    lectureHighlights: [
      {
        lectureRef: 'College 7 · Dick Barelds — Adjustment Domain (77 slides)',
        title: 'Verse 2025/2026 FFM–gezondheidsupdates & exacte collegepunten',
        intro: 'Deze nieuwe meta-analyses en metaforen uit College 7 zijn splinternieuw (**25% collegestof**!):',
        points: [
          '**Stress bucket (*stressemmer*):** drie elementen — *stress, coping en kwetsbaarheden* ("alleen veel stress is niet voldoende").',
          '**Neuroticisme:** slechtere subjectieve gezondheid, seksuele disfuncties, ↑ hartziekte, ↑ **dementie**, meer **soa’s**, ↑ mortaliteit (*McGeehan 2026; Aschwanden 2021; Allen & Walter 2018*).',
          '**Consciëntieusheid:** lagere systemische ontsteking, ↓ diabetes type 2, ↓ **dementie**, ↓ **COVID-19**-indicaties, ↓ mortaliteit (*Jokela 2025; McGeehan 2026*).',
          '**Extraversie-paradox:** **↑ weerstand tegen verkoudheid** (*Cohen et al., 2003*), **en tegelijk** indicaties voor **↑ COVID-19** & risicovoller seksueel gedrag!',
          '**Holmes & Rahe exacte top:** dood partner **100**, scheiding **73**, scheiding tafel/bed **65**, dood familielid **63**, huwelijk **50**, ontslag **47**.',
        ],
        examTip: 'Weet **de volledige attributieregel** uit College 7: bij *slechte* gebeurtenissen = optimist *extern, instabiel, specifiek*; bij *goede* gebeurtenissen = precies omgekeerd!',
      },
    ],
    psychologyExample: {
      title: 'Eén ziekte, vijf verschillende brillen (tentamengoud!)',
      scenario:
        'Een hoog-neurotische werknemer krijgt na een drukke periode hartkloppingen en meldt zich ziek.',
      interpretation:
        'Kijk hoe mooi alle **5 College 7-modellen** hetzelfde feit anders uitleggen: **Interactional** (zijn zwakke coping versterkte de stressreactie); **Transactional** (hij *zag* de werkdruk als bedreigend en onoplosbaar: *primair JA & secundair NEE!*); **Health behavior** (hij rookte en sliep slecht door de stress); **Predisposition** (een *derde genetische variabele* veroorzaakte zowel N als hartproblemen); **Illness behavior** (zijn angst maakte hem hyperalert op normale hartslagen!).',
      spssOrOutputTip: 'Oefen precies dit één keer voor *roken* of *depressie* — dan kan geen enkele open vraag over de gezondheidsmodellen jou meer verrassen!',
    },
    commonPitfalls: [
      '**Heel Type A gevaarlijk noemen:** alleen **vijandigheid (*hostility*)** voorspelt hart- en vaatziekten betrouwbaar!',
      '**De Extraversie-paradox missen:** betere afweer tegen *verkoudheidsvirus* (Cohen 2003), maar *hoger* risico op **COVID-19** door meer sociaal contact!',
      '**Predisposition en transactional verwarren:** *predisposition* = **derde variabele** veroorzaakt beide; *transactional* = **appraisal** + blootstelling + coping.',
      '**Denken dat veerkracht zeldzaam is:** Bonanno bewees dat **≥70%** van de mensen veerkrachtig herstelt!',
    ],
    selfChecks: [
      {
        question: 'Wanneer ervaart iemand volgens het *transactionele model* (Lazarus & Folkman) daadwerkelijk stress?',
        answer: 'Wanneer **primary appraisal = JA** (ik zie het als een bedreiging) **ÉN secondary appraisal = NEE** (ik denk dat mijn middelen/coping tekortschieten)!',
      },
      {
        question: 'Noem het verschil tussen het *state model* en het *scar model* bij een zware depressie.',
        answer: 'Bij het **state model** keert de persoonlijkheidsscore na herstel (3–18 mnd) weer terug naar de oude basislijn (zoals meestal bij Neuroticisme). Bij het **scar model** blijft er na herstel een blijvend spoor achter (zoals structureel lagere Consciëntieusheid of zelfbeeld).',
      },
    ],
  },

  // =========================================================================
  // HOOFDSTUK 19 — Larsen & Buss Chapter 19 + College 7 (PD's & DSM-5-TR)
  // =========================================================================
  {
    id: 'pers-19',
    number: 19,
    title: 'H19: Persoonlijkheidsstoornissen',
    subtitle: 'Domein VI · 5 definities abnormaal, Clusters A/B/C, BPD 256 combinaties, 3 grote verschillen & schematherapie (C7)',
    estimatedMinutes: 80,
    sourceRefs: [
      'Larsen & Buss (2025) — Chapter 19: Disorders of Personality',
      'College 7 (Dick Barelds) — Abnormale Psychologie, DSM-5-TR & Categorisch vs. Dimensioneel',
    ],
    summary:
      'In **Hoofdstuk 19** en het tweede deel van **College 7** kijken we naar wat er gebeurt wanneer normale persoonlijkheidstrekken **extreem, star en schadelijk** worden: **persoonlijkheidsstoornissen (*personality disorders*, PD’s)**. Eerst leggen we rustig uit wat "abnormaal" überhaupt betekent (**5 definities** + een fascinerend stukje geschiedenis van **Narrenturm 1784** en **Benjamin Rush** tot **Kraepelin & syfilis**!), en hoe **DSM-5-TR, ICD-11 (*anankasia!*), AMPD en HiTOP** verschillen. Daarna wandelen we met warme helderheid door **alle 10 persoonlijkheidsstoornissen in Clusters A, B en C**, inclusief de **exacte 256 combinaties van Borderline**, de **ASPD-leeftijdsgrenzen (15 jaar)** en de **drie beroemde differentiële examenvragen** (**Schizoïde vs. Ontwijkend**, **OCPD vs. OCD**, **ASPD vs. Psychopathie**)! We sluiten af met **categorisch vs. dimensioneel** (*Haslam’s 3 uitzonderingen!*), de **Dark Triad / *age–crime curve*** en **Youngs Schematherapie**.',
    intuition:
      'Een persoonlijkheidsstoornis is meestal *geen* buitenaards wezen dat ineens iemands hoofd binnenvalt — het zijn vaak **normale menselijke bouwstenen** (ordelijkheid, gevoeligheid, zelfvertrouwen, voorzichtigheid) die te ver zijn opengedraaid en hun flexibiliteit kwijt zijn geraakt. Bovendien ervaren veel mensen hun stoornis als **egosyntoon**: het voelt als *"zo ben ik nou eenmaal"*, niet als een vreemde griep die je wilt kwijtraken!',
    keyTakeaways: [
      'Prevalentie in **College 7**: **5–10%** (boek: 11–13%; zeer hoog in **tbs-settings**!), hoge comorbiditeit en duidelijke sekseverschillen (ASPD vooral mannen). *Diagnose liever pas vanaf **18 jaar**!*',
      '**Borderline PD (BPD):** ≥5 van 9 criteria → precies **256 mogelijke combinaties** (**Johansen et al., 2004** — *corrigeert het getal "245" in je oude `.docx`!*). **ASPD:** criterium A **sinds 15 jr**, criterium B gedragsstoornis **vóór 15 jr**!',
      '**3 gouden differentiële paren:** (1) **Schizoïde** (geen behoefte) vs. **Ontwijkend** (wil wél contact, vreest afwijzing); (2) **OCPD** (*egosyntoon*) vs. **OCD** (*egodystoon*); (3) **ASPD** (gedrag) vs. **Psychopathie** (+ kille emotionele kern!).',
      '**Haslam et al. (2012):** bijna alle stoornissen zijn **dimensioneel** — drie uitzonderingen neigen naar categoriaal: *schizotypisch, middelenmisbruik en autisme*!',
    ],
    visuals: [
      {
        id: 'perspsy-social-adjustment',
        caption: 'DSM-5-TR Clusters A (vreemd), B (dramatisch — BPD 256!) en C (angstig) naast stress & cultuur.',
      },
    ],
    sections: [
      {
        heading: '19.1 Wat is "abnormaal"? Geschiedenis en de 4 classificatiesystemen',
        body:
          'Er bestaat geen absolute kosmische grens tussen "normaal" en "abnormaal" — context is alles (juichen met een geschminkt gezicht om 7 uur ’s ochtends is vreemd, behalve na het winnen van het EK!). **College 7** noemt **vijf definities van abnormaal**: *statistisch zeldzaam* (buiten de middelste 96%: 2%/96%/2%), *schending van sociale normen* (tijd-/cultuurgebonden — denk aan homoseksualiteit vroeger!), *persoonlijk lijden*, *disfunctioneren / handicap* en *onverwachte reactie*. Historisch liet College 7 zien hoe we van demonologie en heksenjachten via de **Narrenturm (Wenen, 1784)** en **Benjamin Rush** (bloedsomlooptheorie → draaistoel en aderlaten!) bij **Emil Kraepelins medische ziektemodel** kwamen (definitief bewezen door *syfilis / general paresis*!).\n\nEen **persoonlijkheidsstoornis** is volgens de DSM-5-TR een duurzaam, alomtegenwoordig en star patroon dat lijden of beperkingen veroorzaakt (6 algemene criteria; liever niet vóór je 18e diagnosticeren!). Vier systemen ordenen ze: (1) **DSM-5-TR** (polythetisch: 10 stoornissen in 3 clusters); (2) **ICD-11** (WHO, Europa: 2+ jaar, ernst mild/matig/ernstig, zes domeinen incl. ***anankasia*** = dwangmatigheid!); (3) **AMPD** (hybride Sectie III: *Criterium A* zelf-/interpersoonlijk functioneren + *Criterium B* 25 pathologische facetten langs de Big Five + 6 types); en (4) **HiTOP** (zuiver dimensioneel continuüm!).',
      },
      {
        heading: '19.2 Alle 10 stoornissen in Clusters A, B en C (+ 3 gouden onderscheiden!)',
        body:
          '**Cluster A — het vreemde / excentrieke cluster:** **Schizoïde PD** betekent *passieve onthechting*: geen intrinsieke behoefte aan vriendschap of intimiteit, vlakke expressie (*géén* sociale angst!). **Schizotypische PD** voelt juist acuut sociaal ongemak dat *niet* wegzakt bij kennismaking (door achterdocht!), plus magisch denken en vreemde waarnemingen (genetisch verwant aan schizofrenie). **Paranoïde PD** ziet overal opzettelijke dreiging, koestert wrok en kent soms *pathologische jaloezie* (en roept door vijandigheid agressie op!).\n\n**Cluster B — het dramatische / emotionele cluster:** **Antisociale PD (ASPD)** staat voor chronische minachting van normen en rechten van anderen (**criterium A: ≥3 van 7 sinds 15 jaar; criterium B: gedragsstoornis vóór 15 jaar!**). Let op het beroemde onderscheid met **psychopathie** (Cleckley; Hare’s *PCL*): ASPD kijkt vooral naar observeerbaar crimineel gedrag (*Factor 2*), terwijl **psychopathie** daar de emotionele/interpersoonlijke kern (*Factor 1*: oppervlakkige charme, egocentrisme, kil gebrek aan empathie en berouw — zie Chris Patricks *eye-blink startle* zonder angstreactie!) bovenop legt. **Borderline PD (BPD)** (denk aan de casus Amy Winehouse of Anakin Skywalker!) draait om extreme instabiliteit in relaties (idealiseren ↔ devalueren), emoties, identiteit, verlatingsangst en zelfbeschadiging. **≥5 van 9 criteria** levert exact **256 mogelijke combinaties** (*Johansen et al., 2004*!). **Histrionische (theatrale) PD** kenmerkt zich door overdreven aandachtzoeken,suggestibiliteit en theatrale emoties. En **Narcistische PD** belichaamt de **narcistische paradox**: hoge maar *extreem fragiele* zelfwaardering die bij kritiek in woede uitbarst!\n\n**Cluster C — het angstige / bezorgde cluster** (de **neurotische paradox**: vermijding lost *kort* angst op, maar maakt het probleem *lang* veel groter!). **Ontwijkende/Vermijdende PD** is *actieve onthechting*: verlangt juist *wél* naar relaties, maar durft niet uit angst voor afwijzing — het klassieke contrast met **Schizoïde PD**! **Afhankelijke PD** zoekt extreme verzorging en mijdt elk conflict (zie ook Bekker & van Assen’s *autonomie-verbondenheid*, ACS-30: *SA, SO, CMNS*!). En **Obsessief-compulsieve PD (OCPD)** is doorgeschoten consciëntieusheid en perfectionisme: **egosyntoon** (voelt als *"mijn stijl"*), in scherp contrast met **OCD** (de angststoornis met ongewenste dwanggedachten en -rituelen, **egodystoon**!).',
      },
      {
        heading: '19.3 Categorisch vs. dimensioneel, Dark Triad & Youngs Schematherapie',
        body:
          'Waarom willen persoonlijkheidspsychologen af van de oude DSM-hokjes? **College 7** vat **vijf grote problemen** van de categoriale aanpak samen: arbitraire afkappunten, verschillende combinaties voor *dezelfde* diagnose (zoals 256 BPD-profielen!), geen ernstmaat, gigantische comorbiditeit (15–50%!) en het past niet bij een normale verdeling. In een megameta-analyse (**Haslam et al., 2012; >533.000 deelnemers**) bleken bijna alle stoornissen **dimensioneel** — met slechts **drie uitzonderingen** die sterker *categoriaal* leken: **schizotypische PD, middelenmisbruik en autisme**!\n\nTwee prachtige toepassingen sluiten H19 af. Ten eerste de **Dark Triad** (*Machiavellianisme, narcisme, psychopathie*): duistere trekken en criminaliteit pieken in de late adolescentie/vroege twintiger jaren en zakken daarna scherp (**age–crime curve**; *Moffitt*: *adolescence-limited* vs. *life-course-persistent*!). Ten tweede ontwikkelde **Jeffrey Young** de immens populaire **Schematherapie** voor therapieresistente PD’s: **18 vroege maladaptieve schema’s** verdeeld over **5 domeinen** (*onverbondenheid/afwijzing, verzwakte autonomie, verzwakte grenzen, gerichtheid op anderen, overmatige waakzaamheid*), die elk worden beantwoord met één van **drie copingstijlen**: **overgave (*surrender*)**, **vermijding (*avoidance*)** of **overcompensatie (*overcompensation*)**!',
      },
    ],
    formulas: [],
    lectureHighlights: [
      {
        lectureRef: 'College 7 · Dick Barelds — Psychopathologie & DSM-5-TR (77 slides)',
        title: 'Exacte getallen & historische highlights uit College 7',
        intro: 'Onthoud deze exacte details voor het 25%-collegedeel:',
        points: [
          '**Geschiedenis:** **Narrenturm (Wenen, 1784)**, **Benjamin Rush** (bloedsomloop → draaistoel/aderlaten) en **Emil Kraepelin** (medisch model bewezen door **syfilis**!).',
          '**Prevalentie:** **5–10%**, hoge comorbiditeit en extra hoog in **tbs-settings**; duidelijke sekseverschillen (vooral antisociaal!).',
          '**ASPD leeftijdsgrenzen:** Criterium A (≥3 van 7) **sinds 15 jaar**; Criterium B (*conduct disorder*) **vóór 15 jaar**.',
          '**BPD combinaties:** ≥5 van 9 criteria = precies **256 mogelijke combinaties** (*Johansen et al., 2004*)!',
        ],
        examTip: 'Trap niet in de oude `.docx`-typfout *"245"*: $\\binom{9}{5}+\\binom{9}{6}+\\binom{9}{7}+\\binom{9}{8}+\\binom{9}{9} = 126+84+36+9+1 = \\mathbf{256}$!',
      },
    ],
    psychologyExample: {
      title: 'Drie keer "eenzaam of perfectionistisch" — maar steeds een ander vakje!',
      scenario:
        'Mark mijdt feestjes en is zielsgelukkig alleen met zijn postzegels. Sara mijdt feestjes maar huilt van eenzaamheid uit angst uitgelachen te worden. Peter mist feestjes omdat hij tot diep in de nacht perfect lijstjes moet bijwerken en dat volkomen logisch vindt.',
      interpretation:
        'Mark past bij **Schizoïde PD** (Cluster A — *passieve onthechting*). Sara past bij **Ontwijkende PD** (Cluster C — *actieve onthechting*). Peter past bij **OCPD** (Cluster C — **egosyntoon** perfectionisme, geen ongewenste dwangrituelen zoals bij *OCD*!).',
      spssOrOutputTip: 'Check bij **Youngs copingstijlen**: *meegaan in het schema* = **overgave**, *weglopen* = **vermijding**, *keihard het omgekeerde doen* = **overcompensatie**!',
    },
    commonPitfalls: [
      '**245 vs. 256 BPD-combinaties:** het exacte aantal (wiskundig én Johansen et al. 2004) is **256**!',
      '**Schizoïde en ontwijkend door elkaar halen:** let op het *verlangen* naar contact (*schizoïde* = nee; *ontwijkend* = ja, maar te bang!).',
      '**OCPD en OCD gelijkstellen:** *OCPD* = karakterstijl, **egosyntoon**; *OCD* = angststoornis met dwangrituelen, **egodystoon**!',
      '**Vergeten dat bijna alle PD’s dimensioneel zijn (Haslam 2012):** uitzonderingen = *schizotypisch, middelenmisbruik en autisme*.',
    ],
    selfChecks: [
      {
        question: 'Wat is de *narcistische paradox* én wat is de *neurotische paradox*?',
        answer: '**Narcistische paradox**: hoge zelfwaardering die tegelijk extreem kwetsbaar/fragiel is bij kritiek. **Neurotische paradox**: vermijding verlaagt angst op *korte* termijn, maar versterkt het probleem op *lange* termijn.',
      },
      {
        question: 'Wat is het verschil tussen ASPD en psychopathie?',
        answer: '**ASPD** focust vooral op observeerbaar antisociaal/crimineel gedrag (sinds 15 jaar; gedragsstoornis vóór 15 jaar). **Psychopathie** legt de nadruk op de emotionele/interpersoonlijke kern (*Factor 1*: kilheid, gebrek aan empathie en berouw, oppervlakkige charme).',
      },
    ],
  },

  // =========================================================================
  // HOOFDSTUK 20 — Larsen & Buss Chapter 20 (Synthese & Toekomst)
  // =========================================================================
  {
    id: 'pers-20',
    number: 20,
    title: 'H20: Synthese & Toekomst van de Persoonlijkheidspsychologie',
    subtitle: 'Domein VI · Grote integratie over alle 6 domeinen, replicatie (87%!) & strategie voor open integratievragen',
    estimatedMinutes: 55,
    sourceRefs: [
      'Larsen & Buss (2025) — Chapter 20: Summary and Future Directions',
    ],
    summary:
      'Haal even diep en trots adem — je bent bij **Hoofdstuk 20**, het allerlaatste hoofdstuk van heel Larsen & Buss! Denk niet dat dit een saai napraatje is: docenten gebruiken **Hoofdstuk 20** dolgraag voor **open integratievragen (SA)** waarin ze toetsen of jij de *verbanden tussen de zes domeinen* echt doorziet! We blikken eerst geruststellend terug op de wetenschappelijke kracht van het vakgebied (**Christopher Soto’s 2019 replicatiestudie**: **87%** van 78 studies gerepliceerd!) en de verschuiving van *grote theorieën* naar *mini-theorieën*. Daarna binden we alle **zes kennisdomeinen** aan elkaar — langs *personality computing, genetic nurture, missing heritability, ANT, evoked culture als brug cultuur×evolutie, de WEIRD-kritiek (96%/12%), en geboortecohortstudies* — zodat jij straks met rust, overzicht en zelfvertrouwen de tentamenzaal binnenloopt.',
    intuition:
      'Aan het begin van Hoofdstuk 1 gebruikten we de parabel van de blinde mannen en de olifant. Na negentien hoofdstukken heb je alle zes de stukken van die olifant gevoeld! Nu doe je twee stappen naar achteren en zie je eindelijk het **hele dier**: hoe biologie, innerlijke drijfveren, gedachten, cultuur en aanpassing voortdurend op elkaar inwerken als één levend, ademend geheel.',
    keyTakeaways: [
      '**Replicatiekracht (Soto, 2019):** van 78 Big Five–levensuitkomststudies repliceerde **87%** significant in de juiste richting (gemiddeld **77%** van de oorspronkelijke effectgrootte) — een heel geruststellend resultaat!',
      'De **zes domeinen zijn complementair**, niet in oorlog: de spannendste doorbraken gebeuren op de **grenzen tussen domeinen** (bijv. *approach/avoidance* in brein, ontwikkeling, cultuur én pathologie!).',
      'Vier favoriete **open integratievragen** uit H20: (1) waarom liep moleculaire genetica vast op **missing heritability**? (2) hoe slaat **evoked culture** een brug tussen cultuur en evolutie? (3) wat betekent **WEIRD (96%/12%)** voor de universaliteit van de Big Five? en (4) hoe helpen *nuances* en *if… then…* voorbij oude trek-hokjes?',
      'Je bent helemaal klaar om te oefenen: combineer de **12 open vragen (SA)** en **45 driekeuzevragen (MC)** onder **Opgaven & Quiz** met de **Concept Map**!',
    ],
    visuals: [
      {
        id: 'perspsy-six-domains',
        caption: 'De grote cirkel rond: alle 6 domeinen van Larsen & Buss (2025) samen in één complementair geheel.',
        linkedLab: 'concept-map',
      },
    ],
    sections: [
      {
        heading: '20.1 Waar het vakgebied nu staat: van grote theorieën naar sterke replicatie',
        body:
          'Charles Carver merkte ooit mooi op dat de menselijke persoonlijkheid *"te groot is voor één persoon om te begrijpen"*. Daarom werkt ons vak net als de geneeskunde in zes gespecialiseerde **kennisdomeinen**. De afgelopen honderd jaar bewoog de psychologie weg van de alomvattende *grote theorieën* (zoals Freud die alles herleidde tot seks en agressie) richting scherpere **mini-theorieën** (zelfwaardering, veerkracht, narratieve identiteit). En na de onrust van de replicatiecrisis bracht **Christopher Soto (2019)** ontzettend goed nieuws: in een vooraf geregistreerde replicatie van **78** studies naar de Big Five en levensuitkomsten bleek maar liefst **87%** opnieuw significant in de juiste richting, met gemiddeld **77%** van de oorspronkelijke effectgrootte!',
      },
      {
        heading: '20.2 De zes domeinen vooruit: de beste brugconcepten op een rij',
        body:
          'Kijk even hoe mooi elk domein in de 21e eeuw doorontwikkelt — en steeds de hand reikt naar de andere domeinen:\n\nIn het **Dispositionele Domein** verschuift de aandacht van vijf te grove hokjes naar **facetten, aspecten en nuances** (*microtrekken*), naar **Mischels `if… then…`-profielen**, naar het koppelen van *tussen-persoonsverschillen* met *binnen-persoonsdynamiek* (Fleeson), en naar **personality computing** (digitale voetafdrukken en sensoren die minder gevoelig zijn voor *faking*!). In het **Biologische Domein** (*belichaamde geesten* — *let op*: biologisch is niet "echter" of fundamenteler dan andere domeinen!) draait het om Panksepps **Affective Neuroscience Theory (ANT)**, **BAS/BIS** (*approach & avoidance*), **~50% erfelijkheid**, **genetic nurture** (hoe genen van ouders hun *opvoeding* kleuren!), de paradox van **missing heritability** (geen enkel gen verklaart een trek in z’n eentje — duizenden varianten met minieme effecten!) en **evolutionaire mismatch**.\n\nIn het **Intrapsychische Domein** groeit de brug naar moderne hechting, onbewuste motieven (*nAch, nPow, nInt*) en automatische informatieverwerking (*priming*). In het **Cognitief-Ervaringsgerichte Domein** staan narratieve identiteit, de *computermetafoor* (we reconstrueren actief!), doelen/projecten, emotionele intelligentie en emoties centraal. In het **Sociale & Culturele Domein** werkt **evoked culture** als het mooiste verbindingsstuk tussen **cultuur en evolutie** (gedeeld menselijk potentieel dat door hoge mobiliteit individualisme en door verwantennetwerken collectivisme oproept!) — steeds met de scherpe **WEIRD-waarschuwing (96% data / 12% wereldbevolking!)** in het achterhoofd. En in het **Aanpassingsdomein** brengen **longitudinale geboortecohortstudies**, positieve emoties en de **dimensionele trekbenadering van persoonlijkheidsstoornissen** alles samen.',
      },
      {
        heading: '20.3 Doorbraken op de grenzen — jouw recept voor open integratievragen',
        body:
          'De mooiste les van het hele vak is dus één enkel woord: **complementair**. Dat we geëvolueerde mechanismen hebben, betekent niet dat psychoanalyse onzin is; dat trekken ~40–50% erfelijk zijn, betekent niet dat je niet kunt groeien of veranderen! Een prachtig bestaand voorbeeld van integratie is **benaderings- en vermijdingsmotivatie (*approach and avoidance motivation*)**, dat inmiddels tegelijk wordt onderzocht in het brein (*BAS/BIS*, EEG-alfa), in de ontwikkeling, tussen culturen én in de psychopathologie.\n\nAls je op het tentamen een grote **open integratievraag** krijgt (bijvoorbeeld *"Leg aan de hand van twee domeinen uit waarom X gebeurt"*), volg dan heel rustig dit driestapsrecept: (1) benoem expliciet de **twee of meer domeinen** en de bijbehorende kernbegrippen; (2) laat zien hoe ze **elkaar aanvullen** in plaats van uitsluiten (bijv. *proximaal* vs. *ultiem*, of *aanleg* vs. *ecologie*); en (3) voeg één **methodologische nuance** toe (*correlatie ≠ causaliteit*, *WEIRD*, *missing heritability* of *meetfout/ergodiciteit*). Daarmee laat je meteen zien dat je als een echte academische psycholoog denkt!\n\n**Twee schoolvoorbeelden voor open integratievragen:**\n- **Erfelijkheid vs. therapie:** *"Als Neuroticisme ~40–50% erfelijk is, heeft therapie dan nog wel zin?"* **Zeker!** Erfelijkheid ($h^2$) meet variatie in een *groep*, niet of een individu vastzit (denk aan gen×omgeving en actieve `rGE`). Bovendien bewezen **Roberts et al. (2017)** in 207 studies dat psychotherapie Neuroticisme echt blijvend verlaagt (**`d = 0,30–0,40`**)!\n- **De eercultuur-casus (`Nisbett & Cohen, 1996`):** Waarom leidt een openbare belediging in een **eercultuur** (zoals het zuiden van de VS) vaker tot een agressieve reactie? Koppel *ultieme/ecologische factoren* (**evoked culture**: kwetsbare veestapel zonder sterke politie maakt een reputatie van taaiheid nuttig) aan *proximale/sociale factoren* (**transmitted culture**: opvoeding, normen, testosteronpiek na belediging, sekse- en statusdruk) — én vergeet nooit de cruciale individuele nuance van grote **overlap en binnen-persoonsvariatie** (niet ieder individu in een eercultuur reageert agressief!).',
        calloutTitle: 'Even stilstaan en trots zijn!',
        calloutBody:
          'Je hebt nu **alle twintig hoofdstukken van Larsen & Buss (2025)** én **alle zeven colleges** volledig, rustig en stap voor stap doorlopen. Dat is een *reusachtige* prestatie! Haal straks even thee of water, klik door naar **Opgaven & Quiz** en test jezelf zonder druk op de 12 open vragen (SA) en 400 driekeuzevragen (MC, 20 per hoofdstuk — of een willekeurige proeftoets van 60!). Jij kunt dit!',
      },
    ],
    formulas: [],
    lectureHighlights: [
      {
        lectureRef: 'Hoofdstuk 20 · Grote integratie (boek + alle 7 colleges)',
        title: 'Laatste checklist richting 18 januari / 5 april',
        intro: 'Onthoud dat H20 geen apart college heeft, maar juist dient om **alles samen te knopen**:',
        points: [
          'Combineer **75% boek** (alle 20 hoofdstukken, incl. H9–H10 & H16–H17 zonder los college) met **25% college** (C1 Galenus/Zuckerman, C2 Big Eight/ACE, C3 NIP/COTAN/Smf/DTP, C4 Dijkstra relaties, C5 IQ/ergodiciteit, C6 Buss 1986/Metzinger, C7 2025–2026 FFM–gezondheid & BPD 256).',
          'Vergeet het echte tentamenformat niet: **~40 3-optie MC + ~10 open SA**, geen deeltentamen, geslaagd bij **34/50**!',
        ],
        examTip: 'Leg bij een integratievraag altijd eerst **de brug tussen twee domeinen** uit (*evoked culture*, *missing heritability*, *WEIRD*, of *approach/avoidance*) — dat scoort direct de bonuspunten!',
      },
    ],
    psychologyExample: {
      title: 'Hoe één vraag alle zes domeinen verbindt: "Waarom is iemand chronisch eenzaam?"',
      scenario:
        'Stel je voor dat een open integratievraag vraagt om *chronische eenzaamheid* vanuit meerdere domeinen te verklaren.',
      interpretation:
        'Kijk hoe moeiteloos je alle zes domeinen kunt verbinden: *Dispositioneel* (hoog N, laag E), *Biologisch* (sociale pijn activeert **dACC**; **Steve Cole 2007** vond veranderde **genexpressie** bij subjectieve eenzaamheid!), *Intrapsychisch* (onveilige *objectrelaties* / gefrustreerde *nIntimacy*), *Cognitief* (pessimistische attributies en *negatieve schema’s*), *Sociaal-cultureel* (**evocatie**: terugtrekking lokt afstand uit; plus individualistische vs. collectivistische context), en *Aanpassing* (chronische stress belast het immuunsysteem en verhoogt depressierisico!).',
      spssOrOutputTip: 'Gebruik deze manier van denken bij *elke* open casus: kies 2–3 scherpe domeinen en benoem exact één sterke studie of nuance per domein.',
    },
    commonPitfalls: [
      '**Het Biologische Domein als "belangrijker of fundamenteler" zien:** H20 benadrukt uitdrukkelijk dat biologie zowel *oorzaak* als *gevolg* kan zijn (bijv. hartziekte door vijandigheid!).',
      '**Vergeten waarom *missing heritability* geen mislukking is:** het laat juist zien dat duizenden kleine genvarianten complex samenwerken (*geen* simpel "één gen = één trek").',
      '**De WEIRD-kritiek alleen in H17 parkeren:** hij is óók een topargument bij **Big Five-universaliteit** en **personality computing** in H20!',
    ],
    selfChecks: [
      {
        question: 'Leg in twee zinnen uit waarom *evoked culture* een prachtige brug slaat tussen evolutiepsychologie en culturele psychologie.',
        answer: 'Alle mensen delen hetzelfde **evolutionaire potentieel** (bijv. voor zowel individualisme als collectivisme), terwijl de lokale **ecologie** (mobiliteit, ziektedruk, voedselvariantie) bepaalt welke strategie wordt geactiveerd. Zo versterken evolutie en cultuur elkaar in plaats van elkaar tegen te spreken!',
      },
      {
        question: 'Welke twee cijfers uit Christopher Soto’s (2019) replicatiestudie laten zien dat de Big Five-literatuur opmerkelijk robuust is?',
        answer: 'Van 78 eerder gepubliceerde studies repliceerde **87%** significant in de verwachte richting, met effectgroottes gemiddeld **77%** zo sterk als in de oorspronkelijke studies!',
      },
    ],
  },
];
