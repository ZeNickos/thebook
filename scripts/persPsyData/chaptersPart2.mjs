// Personality Psychology (PSBA1-12) — Hoofdstukken 6 t/m 10 (Domein II: Biologisch & Domein III: Intrapsychisch)
// 1-op-1 met Larsen & Buss (2025, 4th ed.) Chapters 6–10 + College 1 (biologisch) & College 6 (Actor/Agent/Author brug).
// Warme, geduldige, verhalende docent-proza ("lieve docent vanaf 0") met exacte tweetalige NL/EN begrippen.

export const persPsyChaptersPart2 = [
  // =========================================================================
  // HOOFDSTUK 6 — Larsen & Buss Chapter 6 (Genetica & Persoonlijkheid)
  // =========================================================================
  {
    id: 'pers-6',
    number: 6,
    title: 'H6: Genetica en Persoonlijkheid',
    subtitle: 'Domein II · h², de 4 misverstanden, 5 methoden, GWAS, missing heritability, G×E & rGE',
    estimatedMinutes: 65,
    sourceRefs: [
      'Larsen & Buss (2025) — Chapter 6: Genetics and Personality',
      'College 2 — Korte erfelijkheidsverwijzing (Big Five/FFM ~40–50%)',
    ],
    summary:
      'Welkom in het **Biologische Domein**! We trappen af met een van de meest besproken — en helaas ook vaakst verkeerd begrepen — hoofdstukken van de psychologie: **gedragsgenetica** (*behavioural genetics*). Misschien denk je bij "erfelijk" meteen aan iets wat onveranderlijk vastzit, zoals de kleur van je ogen. In dit hoofdstuk haal ik die zorg graag rustig voor je weg! Je leert niet alleen hoe ons DNA werkt, maar vooral wat de formule $$h^2 = 2(r_{MZ} - r_{DZ})$$ écht betekent — en we ontmaskeren samen de **vier fatale misverstanden** waar tentamenvragen dol op zijn. Daarna lopen we langs alle **vijf kwantitatieve methoden**, de opvallende ontdekking dat **gedeelde omgeving bijna nul** doet voor persoonlijkheid, de zoektocht naar losse genen (**kandidaatgenen, GWAS en *missing heritability***) en de drie prachtige manieren waarop genen en omgeving voortdurend met elkaar dansen (**G×E, rGE en genexpressie**).',
    intuition:
      'Stel je één gebakken appeltaart voor. Als iemand je vraagt: *"Komt de smaak van déze taart nou voor 60% door het meel of voor 40% door de suiker?"*, dan voel je meteen dat dat een rare vraag is — zonder meel én zonder suiker was het geen taart! Bij één individu is het precies zo: genen en omgeving zijn onlosmakelijk verweven. Pas als je **honderd verschillende taarten** proeft, kun je nagaan of de *verschillen* in zoetheid vooral komen doordat de bakkers verschillende hoeveelheden suiker gebruikten. Dát is precies wat erfelijkheid ($h^2$) meet: verschillen binnen een *groep*, nooit het recept van één enkel mens!',
    keyTakeaways: [
      '**Erfelijkheid ($h^2$)** is een *groepsstatistiek* over variantie — nooit een percentage voor één individu, nooit voor altijd vast, en een hoge $h^2$ betekent *niet* dat een trek onveranderbaar is!',
      'Via Falconers formule $$h^2 = 2(r_{MZ} - r_{DZ})$$ ligt de erfelijkheid van de **Big Five** grofweg tussen **30% en 50%**; **gedeelde opvoedingsomgeving ≈ 0%** (uitzonderingen: religie, attitudes, vader-kindhechting 59%).',
      'Kandidaatgenen (`DRD4`, `SLC6A4`) bleken nauwelijks repliceerbaar; **GWAS** vindt duizenden minuscule SNP-effecten (*p* extreem streng!), wat leidt tot het raadsel van **missing heritability**.',
      'Genen en omgeving werken samen via **G×E-interactie**, **3 typen rGE** (*passief, reactief/evocatief, actief*) en **genexpressie** (eenzaamheidsstudie van Steve Cole, 2007!).',
    ],
    visuals: [
      {
        id: 'perspsy-biology-arousal',
        caption: 'Het biologische domein compleet: erfelijkheidsformule h², G×E/rGE en de grote fysiologische theorieën uit H7.',
      },
    ],
    sections: [
      {
        heading: '6.1 De basis van het DNA en waarom gedragsgenetica gevoelig ligt',
        body:
          'Hoofdstuk 6 opent met het beroemde verhaal van de **Jim-tweeling** (Jim Springer en Jim Lewis): eeneiige tweelingen die bij hun geboorte gescheiden werden, elkaar op hun 39e weer ontmoetten en verbijsterende overeenkomsten deelden — dezelfde rookgewoonte, nagelbijten, zelfs echtgenotes met dezelfde namen. Eén enkele casus bewijst wetenschappelijk natuurlijk niets (toeval bestaat ook!), maar ze zet de grote vraag meteen scherp op tafel: *hoe groot is de rol van genen, en hoe groot die van de omgeving?*\n\nEven rustig de biologische basis. Ons **genoom** (*genome*) bestaat uit ruim **3,1 tot 3,2 miljard basenparen** (A–T en G–C) verdeeld over **23 paar chromosomen** (46 in totaal; het 23e paar bepaalt XX of XY, met het *SRY-gen* op het kleine Y-chromosoom). Dankzij **recombinatie** erft ieder kind een unieke husseling van grootouderlijk DNA. Een **gen** codeert voor eiwitten (we hebben er ongeveer 19.000–25.000) en verschillende varianten van hetzelfde gen heten **allelen** (*alleles*). Toen het **Human Genome Project** in 2003 klaar was, kwamen er twee verrassende inzichten: we hebben niet veel meer genen dan een muis of worm, maar onze **genexpressie** is veel flexibeler — en maar ~**2%** van ons DNA codeert rechtstreeks voor eiwitten, terwijl de overige ~**98%** (vroeger onterecht "junk DNA" genoemd) juist de regulatie en structuur aanstuurt.\n\nDat gedragsgenetica historisch beladen is (eugenetica, angst voor "designer babies" of geen eigen verantwoordelijkheid meer), is volkomen begrijpelijk. Toch benadrukken moderne onderzoekers het tegenovergestelde: persoonlijkheid wordt gestuurd door **honderden tot duizenden genen samen** met de omgeving. Kennis van aanleg ontneemt ons dus geen vrijheid — het helpt vaak juist om zinloze schuldgevoelens (bijvoorbeeld bij ouders van een druk kind) te verminderen.',
      },
      {
        heading: '6.2 Wat erfelijkheid (h²) wél en absoluut níét betekent',
        body:
          'Stop heel even extra aandachtig bij dit stukje, want dit is de allerbekendste tentamenvalkuil van Hoofdstuk 6! **Erfelijkheid** (*heritability*, $h^2$) is het aandeel van de *waargenomen verschillen* (**fenotypische variantie**) in een groep dat statistisch kan worden toegeschreven aan *genetische verschillen* (**genotypische variantie**). In het allersimpelste model is het overgebleven deel de **omgevingsinvloed** (*environmentality*).\n\nLaat je op het tentamen nooit vangen door een van de **vier fatale misvattingen**. Ten eerste geldt $h^2$ **nooit voor één individu**: beweren dat "jouw extraversie voor 45% door je genen komt" is net zo onzinnig als bij die ene appeltaart. Ten tweede is $h^2$ **niet constant of onveranderlijk**: het is altijd een momentopname van één populatie in één omgeving. Zodra iedereen in een land *precies* dezelfde gezonde voeding krijgt (omgevingsvariatie zakt naar nul), schiet de erfelijkheid van lengte zelfs omhoog richting 100% — puur omdat alleen genen nog verschillen veroorzaken! En andersom: dankzij betere voeding groeiden Europeanen in één eeuw gemiddeld **10 centimeter** zonder genetische selectie, ondanks een erfelijkheid van **90%**! Hoge erfelijkheid sluit verandering door de omgeving dus absoluut *niet* uit. Ten derde is $h^2$ **geen exact getal** (meetfouten en steekproeffouten vervormen de schatting). En ten vierde is het **geen validiteitscriterium**: aantonen dat iets erfelijk is vertelt nog niet *hoe* het biologisch werkt.',
      },
      {
        heading: '6.3 De vijf kwantitatieve methoden en hun verborgen aannames',
        body:
          'In **kwantitatieve genetische methoden** lezen onderzoekers nog geen DNA uit, maar leiden zij erfelijkheid slim af uit biologische verwantschap. **Selectief fokken** (*selective breeding*, zoals Labradors of agressieve hondenrassen) levert direct experimenteel bewijs, maar is bij mensen natuurlijk ethisch uitgesloten. **Familiestudies** vergelijken ouders en kinderen (50% gedeelde genen), maar genen en gedeelde gezinsomgeving zitten daar hopeloos door elkaar (*confounded*).\n\nDe bekendste oplossing is de **tweelingstudie** (*twin study*), die **eeneiige / monozygote tweelingen (MZ)** (~100% gedeelde genen) vergelijkt met **twee-eiige / dizygote tweelingen (DZ)** (~50% *segregating genes*). Met Falconers formule $$h^2 = 2(r_{MZ} - r_{DZ})$$ schat je de erfelijkheid. Let op de cruciale aanname hierachter: de **Equal Environments Assumption (EEA)** — de aanname dat MZ-tweelingen niet functioneel gelijker worden behandeld (voor een bepaalde trek) dan DZ-tweelingen. Slim getest via *foutief gelabelde tweelingen* (ouders dachten dat MZ-kinderen DZ waren of omgekeerd): de EEA houdt verrassend goed stand! En een grote Nederlandse stamboomstudie (Schwabe et al., 2016/2017; 900.000 kinderen) bewees dat tweelingstudies effecten niet overschatten.\n\nDaarnaast omzeilen **adoptiestudies** die hele EEA door geadopteerde kinderen te vergelijken met biologische ouders (50% genen, geen omgeving) en adoptieouders (0% genen, wél omgeving) — al moeten onderzoekers daar wel letten op **selectieve plaatsing** (*selective placement*, als adoptiebureaus kinderen per ongeluk bij vergelijkbare ouders plaatsen, wat in de praktijk meevalt) en de *assumption of representativeness*. Tot slot zijn **gescheiden opgegroeide MZ-tweelingen** (*twins reared apart*, zoals de beroemde *Minnesota Twin Study*) het krachtigste design, omdat hun correlatie meteen een directe schatting van $h^2$ is — maar ze zijn heel zeldzaam.\n\nWat komt er nu uit al die studies? Voor de **Big Five** en de meeste brede trekken ligt $h^2$ rond de **30% tot 50%** (in een meta-analyse van Vukasović & Bratko 2015 gemiddeld iets hoger in tweelingstudies dan in adoptie-/familiestudies). Verrassend genoeg zijn zelfs *attitudes* zoals traditionalisme (~50%), beroepsvoorkeuren (30–57%), beginnen met roken en de neiging om te trouwen of te scheiden deels erfelijk! Denk aan **Loehlins cafetaria-analogie**: je erft natuurlijk geen politieke mening in je DNA, maar cultuur zet het buffet neer en jouw genetische aanleg kleurt mede wat jij van dat menu kiest! Bij **religiositeit** zie je een prachtig leeftijdseffect: heel laag erfelijk in de adolescentie (als je meegaat met je ouders), maar veel sterker erfelijk rond je 33e zodra je zelf vrijer kiest.',
      },
      {
        heading: '6.4 Moleculaire genetica: kandidaatgenen, GWAS en missing heritability',
        body:
          'Nu kijken we *echt* in het DNA. De vroege **kandidaatgen-associatiestudies** (vanaf 1996) richtten zich steeds op één veelbelovend gen — vooral het **DRD4-gen** (dopaminereceptor op chromosoom 11) bij *novelty seeking* en het serotoninetransportergen **SLC6A4** bij Neuroticisme. De gedachte klonk prachtig (het 7R-allel van DRD4 kwam vaker voor bij nomaden), maar het effect bleek piepklein en zakte in grote replicaties bijna helemaal in elkaar.\n\nDaarom schakelde het veld over op **genoomwijde associatiestudies (GWAS)**: in één klap honderdduizenden kleine DNA-variaties (**SNPs**) scannen! Omdat je zo ontzettend veel toetsen tegelijk doet (*multiple testing problem* / kans op vals-positieven), ligt de vereiste $p$-waarde extreem streng, waardoor reusachtige steekproeven nodig zijn. In het *Genetics of Personality Consortium* (de Moor et al., 2015) dook voor Neuroticisme één signaal op nabij **MAGI1** (en alle SNPs samen verklaarden ~15%); voor Extraversie werd geen enkele losse uitschieter gevonden (5% verklaard). Zelfs als je duizenden minuscule effectjes optelt in een **polygene risicoscore**, blijft die nog veel te zwak voor individuele voorspellingen. En precies dát gat — tweelingstudies vinden 30–50% erfelijkheid, GWAS vangt maar een klein deel terug — heet het grote raadsel van de **ontbrekende of verborgen erfelijkheid (*missing / hidden heritability*)**!',
      },
      {
        heading: '6.5 Gedeelde omgeving ≈ 0% — en hoe genen en omgeving echt dansen',
        body:
          'Een van de meest verbluffende bevindingen in heel Larsen & Buss betreft het verschil tussen **gedeelde omgeving** (*shared environment*: zelfde ouders, zelfde huis, zelfde boekenkast) en **niet-gedeelde omgeving** (*non-shared environment*: eigen vriendengroep, andere behandeling, een ongelukje, unieke gebeurtenissen). Voor de meeste persoonlijkheidstrekken correleert een geadopteerd broertje met zijn adoptiezusje in hetzelfde gezin rond de **nul**! Met andere woorden: het zijn vooral de *unieke, niet-gedeelde ervaringen* die broers en zussen verschillend maken. Onthoud wel de **belangrijke uitzonderingen** waar gedeelde omgeving wél duidelijk meetelt: attitudes, religie, politieke voorkeur, verbale intelligentie, roken/drinken en — een heerlijk detail! — **hechting tussen baby en vader (59% gedeelde omgeving)** (Bakermans-Kranenburg et al., 2004).\n\nEn tot slot moeten we stoppen met denken in "genen *of* omgeving", want ze grijpen op **drie slimme manieren** in elkaar. Bij **genotype-omgevingsinteractie (`G×E`)** reageren verschillende genotypen *anders* op precies dezelfde omgeving: in een lawaaierige kamer stort de concentratie van introverten in terwijl extraverten lekker werken (zie ook de beroemde maar later fel bediscussieerde *MAOA × mishandeling*-studie van Caspi et al., 2003!). Bij **genotype-omgevingscorrelatie (`rGE`)** komen verschillende genotypen juist in *andere omgevingen* terecht — op drie manieren: **passief** (ouders geven genen én boekenkast door), **reactief/evocatief** (een knuffelige baby roept meer knuffels op) en **actief** (*niche-picking*: een sensatiezoeker kiest zelf voor parachutespringen!). En bij **omgevingsmodulatie van genexpressie** kan de ervaring letterlijk veranderen welke genen "aan" of "uit" staan! **Steve Cole et al. (2007)** vonden bij mensen die zich *subjectief* heel eenzaam voelden **209 verschillen in genexpressie**: verhoogde ontstekingsgenen en zwakkere virusafweer — ongeacht hoe groot hun netwerk op papier was!',
        calloutTitle: 'David Hume’s waarschuwing aan het einde van H6',
        calloutBody:
          'Vergeet de kloof tussen **is** (*feiten*) en **ought** (*waarden*) niet! Wetenschap onderzoekt *wat er is*, terwijl onze maatschappelijke waarden bepalen *hoe we daarmee omgaan*. Dat een trek deels erfelijk is, rechtvaardigt dus nooit discriminatie — en maakt verandering of hulp niet zinloos.',
      },
    ],
    formulas: [
      {
        label: 'Falconer-formule voor erfelijkheid (tweelingstudies, H6)',
        latex: 'h^2 = 2 \\times (r_{MZ} - r_{DZ})',
        explanation: 'Omdat MZ-tweelingen 100% en DZ-tweelingen gemiddeld 50% van hun variabele genen delen, verdubbel je het correlatieverschil. Voorbeeld: $r_{MZ} = 0{,}50$, $r_{DZ} = 0{,}30 \\Rightarrow h^2 = 0{,}40$.',
      },
    ],
    lectureHighlights: [
      {
        lectureRef: 'College 2 (korte verwijzing naar erfelijkheid)',
        title: 'Hoe H6 aansluit op de colleges',
        intro: 'Hoofdstuk 6 is vooral **boekstudie** (er is geen volledig los college alleen over genetica), maar **College 2** bevestigt direct het kerngetal:',
        points: [
          'De erfelijkheid van de **Big Five / FFM** wordt in College 2 samengevat op **~40–50%** (in lijn met het boek: **30–50%**).',
          'Die erfelijke basis verklaart mede waarom biologische modellen (zoals Eysenck, Gray en Zuckerman in **College 1** en **H7**) zo goed aansluiten op de trekken!',
        ],
        examTip: 'Op het tentamen wordt vaak getoetst of je **G×E-interactie** (zelfde omgeving, ander effect!) scherp kunt onderscheiden van **rGE** (ander genotype, andere omgeving!).',
      },
    ],
    psychologyExample: {
      title: 'Waarom de lengteparadox de hele erfelijkheidsles samenvat',
      scenario:
        'In Europa is de erfelijkheid van lichaamslengte rond de 90%. Toch zijn Europeanen de afgelopen eeuw gemiddeld ongeveer 10 centimeter langer geworden.',
      interpretation:
        'Klinkt dat als een tegenspraak? Helemaal niet! Die 90% zegt alleen dat *de verschillen tussen Europeanen onderling* nu sterk met genen samenhangen — juist omdat bijna iedereen goede voeding krijgt. Wanneer de voeding over een hele eeuw voor *iedereen* verbetert, schuift het hele groepsgemiddelde omhoog zonder dat de genen veranderen. Precies daarom is **$h^2$ nooit een maximum voor omgevingsinvloed**!',
      spssOrOutputTip: 'Check bij **rGE** altijd het werkwoord: *gekregen van ouders* = passief, *uitgelokt bij anderen* = reactief/evocatief, *zelf uitgekozen* = actief.',
    },
    commonPitfalls: [
      '**Erfelijkheid toepassen op één persoon:** $h^2 = 0{,}45$ betekent *nooit* dat "45% van jouw karakter genetisch is".',
      '**G×E en reactieve rGE door elkaar halen:** bij *G×E* reageren twee genotypes verschillend op *dezelfde* omgeving; bij *reactieve rGE* lokt het genotype een *andere reactie/omgeving* uit bij anderen!',
      '**Vergeten waarom adoptiestudies zo waardevol zijn:** zij omzeilen de **Equal Environments Assumption** (EEA) van tweelingstudies — maar moeten oppassen voor *selectieve plaatsing*.',
      '**Denken dat een eenzaamheidsgevoel geen biologisch spoor achterlaat:** Cole et al. (2007) toonden aan dat juist *subjectieve* eenzaamheid de **genexpressie** van immuuncellen verandert.',
    ],
    selfChecks: [
      {
        question: 'Waarom vonden GWAS-studies maar een klein stukje terug van de 40–50% erfelijkheid uit tweelingstudies (*missing heritability*)?',
        answer: 'Persoonlijkheid wordt beïnvloed door **duizenden genvarianten met elk een piepklein effect** (plus mogelijk zeldzame familiespecifieke varianten), en door de extreem strenge $p$-waarde-drempel tegen vals-positieven vallen die kleine effectjes vaak buiten beeld.',
      },
      {
        question: 'Noem drie domeinen waarbij de *gedeelde* gezinsomgeving wél duidelijk meetelt.',
        answer: 'Bijvoorbeeld **religieuze overtuigingen**, **politieke attitudes**, **verbale intelligentie**, **roken/drinken**, en **baby–vaderhechting (59% gedeelde omgeving)**.',
      },
    ],
  },

  // =========================================================================
  // HOOFDSTUK 7 — Larsen & Buss Chapter 7 + College 1 (Biologische modellen)
  // =========================================================================
  {
    id: 'pers-7',
    number: 7,
    title: 'H7: Fysiologische Benaderingen van Persoonlijkheid',
    subtitle: 'Domein II · Hersenletsel, fMRI, Eysenck ARAS, Gray BIS/BAS, Zuckerman MAO−, Cloninger, chronotype & EEG-alfa (C1)',
    estimatedMinutes: 80,
    sourceRefs: [
      'Larsen & Buss (2025) — Chapter 7: Physiological Approaches to Personality',
      'College 1 (Dick Barelds) — Eysenck, Gray, Zuckerman 19-item NL-normen & Galenus-synthese',
    ],
    summary:
      'Dit is een van de allerbelangrijkste (én leukste!) hoofdstukken van het hele vak, omdat het **Hoofdstuk 7** en de biologische kern van **College 1** samenbrengt. We beginnen heel menselijk bij twee beroemde neurologische casussen — **Elliot** en **Phineas Gage** — om te voelen hoe nauw lichaam en persoonlijkheid verweven zijn. Daarna leer je welke fysiologische meetmethoden er bestaan (huidgeleiding, hartslag/HRV/RSA, EEG, fMRI, hormonen en de kritische noot van **Vul et al., 2009**!). Het hart van dit hoofdstuk wordt gevormd door **zes grote biologische theorieën**: vier over *reactiviteit* (**Eysenck ARAS**, **Gray BIS/BAS**, **Zuckerman sensatiezucht & MAO−**, **Cloninger’s neurotransmitters**) en twee die *niet* om reactiviteit draaien (**ochtend-/avondtypes** en **frontale EEG-asymmetrie met alfagolven**). We sluiten messcherp af met het verschil tussen een **correlaat** en een **substraat**.',
    intuition:
      'Zie de vier reactiviteitstheorieën niet als vier ruziënde kampen, maar als vier verschillende **zoomniveaus** op hetzelfde brein! **Eysenck** kijkt vanuit de helikopter naar het algemene waaksysteem in de hersenstam (ARAS). **Gray** zoomt iets in op twee specifieke leer- en emotiesystemen: het gaspedaal (BAS) en de rem (BIS). **Zuckerman** zoomt door naar de microscopische spleet tussen twee neuronen (de synaps en het opruimenzym MAO). En **Cloninger** kijkt rechtstreeks naar de chemische boodschappers zelf: dopamine, serotonine en norepinefrine!',
    keyTakeaways: [
      'De **theoretische brug** loopt in vijf stappen: omgevingsconditie → persoonlijkheidstrek → psychologische respons → fysiologische indicator → gedragsrespons; fysiologische maten omzeilen *subjectieve reactiviteit*.',
      '**Eysenck (herziening 1985!):** introverten en extraverten verschillen **niet** in rustniveau, maar in **arousability** bij matige stimulatie (**Russell Geen 1984**: 72 dB vs. 55 dB; 9,1 vs. 5,8 pogingen!).',
      '**Gray (RST):** **BAS** = gaspedaal / beloning / impulsiviteit (≈ E); **BIS** = rem / straf / angst (≈ N). Impulsieven leren slecht van straf, wél van beloning!',
      '**Zuckerman:** hoge sensatiezucht = **LAAG MAO** (minder biochemische rem! ~60% erfelijk; College 1 NL-norm 17–19 = zeer hoog). **EEG-alfa** is een **omgekeerde indicator**: *minder* alfa links = *méér* linker activatie (positief/BAS)!',
    ],
    visuals: [
      {
        id: 'perspsy-biology-arousal',
        caption: 'De vier zoomniveaus (Eysenck, Gray, Zuckerman, Cloninger), Galenus × EEG-asymmetrie en de Falconer-erfelijkheidsformule.',
      },
    ],
    sections: [
      {
        heading: '7.1 Hersenletsel, de theoretische brug en fysiologische meetmethoden',
        body:
          'Niets laat de band tussen brein en persoonlijkheid scherper zien dan neurologisch letsel. In de beroemde **casus Elliot** (Damasio, 1994) bleven het IQ, geheugen en taal van een succesvolle zakenman na een tumoroperatie aan de prefrontale cortex volledig intact. Toch verloor hij zijn baan, zijn spaargeld en zijn huwelijk, omdat hij zonder *emotionele signalen* geen prioriteiten meer kon stellen: hij voelde geen sterke emoties meer, en zonder emotioneel kompas werd zijn superieure verstand stuurloos. En iedereen kent **Phineas Gage** (Harlow, 1869), door wiens schedel in 1848 een ijzeren staaf schoot. De populaire mythe maakt hem een verloren monster, maar onthoud de **historische herziening (Macmillan, 2000)**: dankzij wilskracht en een heldere dagstructuur herstelde Gage psychosociaal opvallend goed! Bij traumatisch hersenletsel is de meest voorkomende blijvende verandering een verminderd vermogen om *impulsen te remmen*.\n\nOnderzoekers bouwen altijd een **vijfstaps theoretische brug**: *specifieke omgeving* (luidruchtig feest) → *trek* (introversie) → *psychologische respons* (overstimulatie) → *fysiologische indicator* (verhoogde hartslag) → *gedragsrespons* (vermijding). Waarom meten we direct in het lichaam? Omdat zelfrapportage lijdt onder **subjectieve reactiviteit** (mensen weten niet precies wat ze voelen, zijn niet altijd eerlijk en schalen zoals "pijnscore 3" betekenen voor iedereen iets anders). De belangrijkste technieken zijn:\n- **Elektrodermale activiteit (huidgeleiding):** aangestuurd door het *sympathische zenuwstelsel* (*fight-or-flight*); hangt het meest consistent samen met angst en neuroticisme.\n- **Cardiovasculaire maten:** bloeddruk (systolisch/diastolisch), hartslag, **HRV** (verlaagd bij depressie), **RSA** (stijgt bij parasympathische rust) en **cardiale reactiviteit** (samenhangend met Type A en vooral *vijandigheid*).\n- **Hersenactiviteit:** **EEG** (*evoked potential*-techniek bij prikkels), **PET** en **fMRI** (Canli 2001, DeYoung 2010 — bijv. Extraversie ↔ mediale orbitofrontale cortex, Consciëntieusheid ↔ laterale prefrontale cortex — en Berger 2018 over humor). *Kritische waarschuwing:* **Vul et al. (2009)** toonden aan dat extreem hoge vroege fMRI-correlaties deels ontstonden door statistische fouten!\n- **Biochemie:** antilichamen in speeksel, **testosteron** (dominantie, agressie, risico), **cortisol** (stress; ochtendcortisol correleert positief met extraversie) en **MAO**.',
      },
      {
        heading: '7.2 Reactiviteit 1 & 2: Eysenck (ARAS & Geen 1984) en Gray (RST)',
        body:
          '**Hans Eysenck** (1967) zocht de bron van extraversie–introversie niet in "gezelligheid", maar in de behoefte aan **prikkeling** via het **ARAS** (*ascending reticular activating system* in de hersenstam), gekoppeld aan **Donald Hebbs optimale opwindingsniveau**. Eerst dacht Eysenck dat introverten al in *diepe rust* een hoger arousalniveau hadden. Maar decennia aan onderzoek dwongen tot een **cruciale herziening (Eysenck & Eysenck, 1985)**: in volledige rust is er **géén verschil**! Het echte verschil zit in **opwindbaarheid / reactiviteit (*arousability*)** bij matige stimulatie — introverten reageren dan sneller en heftiger, en raken dus eerder overprikkeld.\n\nHet absolute parade-experiment hierbij is **Russell Geen (1984)** — leer deze rustig in detail! Hij liet 30 hoog-extraverten en 30 hoog-introverten een moeilijke leertaak doen met willekeurige ruis via een koptelefoon in drie condities: *choice* (zelf volume kiezen), *assigned-same* (volume van een gelijke) en *assigned-other* (volume van de andere groep). Extraverten kozen gemiddeld **72 dB**, introverten **55 dB**. Onder hun *eigen* of *same* niveau was er géén verschil in hartslag of huidgeleiding! Maar in de verkeerde conditie schoot de arousal van introverten bij 72 dB omhoog — en ze presteerden daar het slechtst (**9,1 pogingen nodig** tegenover **5,8** bij hun eigen 55 dB!), terwijl extraverten juist bij 72 dB schitterden (**5,4** vs. **7,3** bij 55 dB). *(In **College 1** zie je ook de andere twee PEN-pijlers: **N** = activeringsdrempel sympathisch/limbisch stelsel; **P** = verhoogd testosteron!)*\n\n**Jeffrey Gray’s Reinforcement Sensitivity Theory (RST)** herschreef Eysenck in twee gescheiden neurale leersystemen. Het **gedragsactivatiesysteem (BAS)** is het *gaspedaal*: gevoelig voor **beloningssignalen**, stuurt toenadering en drijft **impulsiviteit** (hersenstructuur in College 1: *medial forebrain bundle & lateral hypothalamus*). Het **gedragsinhibitie-systeem (BIS)** is de *rem*: gevoelig voor **straf, onzekerheid en nieuwheid**, stopt gedrag en drijft **angst** (*septohippocampal system*). Oorspronkelijk draaide Gray zijn assen 30 graden, maar na debat (*o.a. Pickering 1999*) ligt **BIS** nu vrijwel direct op **Neuroticisme** en **BAS** vrijwel direct op **Extraversie**. MacAndrew & Steele bevestigden de validiteit (angstpatiënten = hoog BIS; risiconemende sekswerkers = laag BIS). En de praktische les voor elk tentamen is ijzersterk: mensen met een sterk BAS en zwak BIS (impulsieve studenten, delinquenten, verslaafden) leren **slecht van straf, maar uitstekend van beloning**!',
      },
      {
        heading: '7.3 Reactiviteit 3 & 4: Zuckerman (MAO−!) en Cloninger’s 3 neurotransmitters',
        body:
          '**Marvin Zuckerman** ontdekte **sensatiezucht** (*sensation seeking*) vanuit vroege **sensorische deprivatie**-studies (waarin studenten urenlang in een donkere, stille kamer lagen en uiteindelijk liever naar een dodelijk saai beursbericht luisterden dan niets te horen — bewijs voor Hebbs optimale arousalniveau!). Zijn *Sensation-Seeking Scale* telt **vier subschalen**: *Thrill and adventure seeking*, *Experience seeking*, *Disinhibition* en *Boredom susceptibility*. In het boek zie je er ook de Nederlandse casus **Subaru vs. Holland Casino** bij (verduistering €23 miljoen), **pathologische gokstoornis** (PGD) en de **Iowa Gambling Task**: zowel impulsieve sensatiezoekers als patiënten met prefrontale schade blijven risicovolle stapels kiezen die op lange termijn netto verlies geven!\n\nLet nu heel scherp op Zuckermans *latere biochemische omslag* (1991/1994): hoge sensatiezoekers hebben consistent **LAAG MAO** (*monoamine-oxidase*), het enzym in de synaps dat neurotransmitters na overdracht weer afbreekt! MAO werkt als een **biochemische rem** — minder MAO betekent minder synaptische remming en dus minder controle over impulsen. In deze latere theorie komt sensatiezucht dus niet voort uit het "opzoeken van optimale arousal", maar uit een tekort aan rem!\n\n**Robert Cloninger** zoomde nog één stap dieper in en koppelde persoonlijkheid in zijn **tridimensionale model** rechtstreeks aan drie neurotransmitters. **Nieuwheidszoekend gedrag (*novelty seeking*)** verbindt hij aan **laag dopamine** (en het `DRD4`-gen — een meta-analyse bevestigde een betrouwbare maar kleine link; denk ook aan sociale media-likes die hetzelfde circuit kapen!). **Schadevermijding (*harm avoidance*)** koppelt hij aan **serotonine** (denk aan SSRI’s en de beroemde **Ultimatum Game van Crockett et al., 2008**: proefpersonen met verlaagd serotonine door een tryptofaan-arm dieet reageerden significant agressiever op oneerlijke aanbiedingen! *Nuance:* zeer laag 5-HIAA hoort bij depressie, terwijl bij acute stress serotonine juist tijdelijk stijgt). **Beloningsafhankelijkheid (*reward dependence*)** ten slotte verbindt hij aan **laag norepinefrine/noradrenaline**, wat mensen extreem volhardend maakt.',
      },
      {
        heading: '7.4 Niet-reactiviteit: ochtend-/avondtypes en frontale EEG-asymmetrie',
        body:
          'Niet alle biologie draait om prikkelbaarheid! De eerste niet-reactiviteitstrek is **ochtend- en avondtype** (*morningness–eveningness*, Horne & Ostberg): ben je een **leeuwerik** (*lark*) of een **uil** (*owl*)? In een **temporal-isolation design** (zonder klokken of daglicht — de toestand van **vrij lopen / *free running***) blijkt dat ieders interne **circadiaanse ritme** kan variëren van 16 tot zelfs 50 uur! Iemand met een *korter* ritme bereikt zijn lichaamstemperatuur- en alertheidspiek vroeger (ochtendtype, piekt het best tussen 08:00 en 11:00 uur); iemand met een *langer* ritme piekt later (avondtype, 17:00 tot 23:00 uur, en past zich **beter** aan ploegendiensten en jetlag aan!). Cafeïne helpt avondtypes het meest ’s ochtends en ochtendtypes ’s avonds.\n\nDe tweede is **frontale hersenasymmetrie en affectieve stijl** (Richard Davidson). Hier zit een klassieke **tentamenvalkuil**: onderzoekers meten asymmetrie met EEG via de **alfagolf** (8–12 Hz). Omdat alfa juist optreedt als je *calm, ontspannen en slaperig* bent, is het een **omgekeerde indicator** (*inverse indicator*)! **Minder alfa links** betekent dus **méér linker frontale activatie**, en dat hangt samen met **positieve emoties en toenadering (BAS)**! **Minder alfa rechts** betekent **méér rechter activatie**, passend bij **negatieve emoties en vermijding (BIS)**. Dit is al bij 10 maanden oude baby’s aangetoond (Fox & Davidson, 1986: zoete vs. bittere smaak!). En het allermooiste slotakkoord van H7: het brein is **plastisch**! **Davidson en Kabat-Zinn (2003)** gaven 25 gestreste biotech-werknemers **8 weken mindfulness-meditatie**; zij schoven significant naar *linkszijdige* frontale asymmetrie, voelden minder stress en maakten zelfs **meer antilichamen** aan na een griepprik!\n\nOnthoud helemaal aan het eind het scherpe methodologische onderscheid: een lichamelijke maat als **correlaat** hangt alleen *samen* met een trek; als **fysiologisch substraat** vormt de biologie het onderliggende *fundament* dat de trek mede voortbrengt.',
      },
    ],
    formulas: [],
    lectureHighlights: [
      {
        lectureRef: 'College 1 · Dick Barelds — PEN, RST, Zuckerman & Galenus-synthese',
        title: 'Zuckerman 19-item NL-normen & waar Sensatiezucht landt!',
        intro: 'Deze exacte normen en kruisverbanden staan **uitsluitend in College 1**:',
        points: [
          '**Zuckerman 19-item vragenlijst (NL-normen):** zeer laag **0–5**, laag **6–8**, gemiddeld **9–13**, hoog **14–16**, zeer hoog **17–19**. *(Let op: items **13 & 16** worden omgekeerd gescoord!)* Sensatiezucht is ongeveer **60% erfelijk**; mannen en jongeren scoren hoger.',
          '**Plaatsing van Sensatiezucht (tentamenvalkuil!):** **Eysenck** plaatst sensatiezucht onder **P (Psychoticism)**; het geïntegreerde collegekwadrant verbindt impulsiviteit/SS (items 10 & 17) echter aan **BAS + N+E+ (Cholerisch temperament)**.',
          '**PEN-biologie in College 1:** E = **RAS** (*arousability*, géén rustverschil!); N = **sympathisch/limbisch stelsel** (lage drempel); P = **verhoogd testosteron**.',
        ],
        examTip: 'Controleer bij elke vraag over **MAO** meteen de richting: hoge sensatiezucht = **LAAG MAO** (minder afbraak = minder rem)!',
      },
    ],
    psychologyExample: {
      title: 'Twee studenten, één luidruchtige leeszaal (Russell Geen, 1984)',
      scenario:
        'Tijdens de tentamenweek zit een hoog-introverte student te blokken naast twee extraverte huisgenoten die de radio op standje 72 dB hebben gezet.',
      interpretation:
        'Volgens **Eysencks herziene arousaltheorie** (1985) gaat het niet om "niet van mensen houden": bij die 72 dB schiet de corticale *arousal* van de introvert ver boven zijn **optimale niveau** (in Geen 1984 zakte het leerresultaat van **5,8 naar 9,1 pogingen**!). De extraverten blijven bij datzelfde geluid juist heerlijk alert (**5,4 pogingen**). Oplossing: geef ieder zijn eigen optimale prikkeldosis!',
      spssOrOutputTip: 'Vraagt een casus om *begeleiding van een impulsieve leerling*? Kies **beloning (BAS)**, niet straf (BIS)!',
    },
    commonPitfalls: [
      '**Eysencks oude en herziene theorie verwarren:** sinds 1985 zit het verschil niet in *basis-arousal in rust*, maar in **arousability** bij matige stimulatie!',
      '**MAO-richting omdraaien:** hoge sensatiezucht = **LAAG MAO** (te weinig biochemische rem), *niet* hoog MAO!',
      '**EEG-alfagolven letterlijk lezen:** alfa = ontspanning, dus een **omgekeerde indicator**. *Minder* alfa links = *méér* linker activatie!',
      '**Phineas Gage als onherstelbaar beschouwen:** Macmillan (2000) liet zien dat hij sociaal opvallend goed herstelde.',
    ],
    selfChecks: [
      {
        question: 'Wat is het verschil tussen een fysiologisch *correlaat* en een fysiologisch *substraat*?',
        answer: 'Een **correlaat** hangt louter samen met een trek (zonder causale claim), terwijl een **substraat** het onderliggende biologische fundament vormt dat de trek mede veroorzaakt.',
      },
      {
        question: 'Welke hersenhelft (frontaal) wordt sterker actief bij positieve emoties/BAS, en zie je daar dan *meer* of *minder* EEG-alfagolven?',
        answer: 'De **linker** frontale cortex — en daar zie je dan **minder** alfagolven (omdat alfa een omgekeerde indicator is!).',
      },
    ],
  },

  // =========================================================================
  // HOOFDSTUK 8 — Larsen & Buss Chapter 8 (Evolutionaire Perspectieven)
  // =========================================================================
  {
    id: 'pers-8',
    number: 8,
    title: 'H8: Evolutionaire Perspectieven op Persoonlijkheid',
    subtitle: 'Domein II · 3 motoren, adaptaties/bijproducten/ruis, social pain, LHT, Clark & Hatfield & 4 ID-routes',
    estimatedMinutes: 65,
    sourceRefs: [
      'Larsen & Buss (2025) — Chapter 8: Evolutionary Perspectives on Personality',
    ],
    summary:
      'Dit hoofdstuk is pure **boekstudie** (er is geen apart college over evolutiepsychologie, op een korte brug naar partnervoorkeuren bij Dijkstra na) — dus laten we het samen heel rustig en volledig doornemen! Waarom voelt sociale afwijzing *letterlijk* als fysieke pijn? Waarom helpen mensen hun broer of zus eerder dan een vreemde uit een brandend huis? En hoe kunnen zowel verlegen als brutale mensen evolutionair blijven bestaan? In **Hoofdstuk 8** leer je eerst de **drie motoren van evolutie**, de **drie producten** (*adaptations, by-products, noise*) en de **drie premissen** (plus hoe je evolutionaire claims *wel degelijk* toetst!). Daarna reizen we door **alle drie de niveaus van Kluckhohn & Murray**: menselijke natuur (**erbij horen, altruïsme, Ekman vs. Barrett**), sekseverschillen (**Clark & Hatfield vs. Clark 1990** en **Life History Theory**), en individuele verschillen (**vier routes**!).',
    intuition:
      'Denk even aan een oude huissleutel die je nog steeds bij je draagt. Hij werd ooit gesmeed om één specifiek slot te openen — dat is een **adaptatie**. Toevallig kun je er ook een plakbandje op een doos mee doorsnijden, maar daar is hij niet voor gemaakt — dat is een **bijproduct**. En de kleine krasjes aan de zijkant maken niets uit voor hoe hij werkt — dat is **evolutionaire ruis**. Precies zo kijkt de evolutionaire psychologie naar onze geest: sommige reacties zijn fijn afgestelde oplossingen voor oeroude overlevings- en voortplantingsproblemen!',
    keyTakeaways: [
      'De **drie motoren** zijn *natuurlijke selectie*, *seksuele selectie* (*intraseksueel* & *interseksueel*) en *inclusieve fitheid* (**Hamilton, 1964**: eigen kinderen + gewogen verwanten).',
      'De **drie producten** zijn **adaptations** (*special design*), **by-products** (vereisen altijd dat je de *onderliggende adaptatie* noemt!) en **evolutionary noise**.',
      '**Niveau 1:** *social pain* deelt de **dACC** met fysieke pijn; **Burnstein** bevestigt verwantschap × reproductieve waarde; bij emoties staat **Ekman** (universeel) tegenover **Lisa Feldman Barrett** (*constructed emotion*!).',
      '**Niveau 2 & 3:** **Clark & Hatfield (1989)** vs. **Clark (1990)** (veiligheid tilde "ja" bij vrouwen slechts van 0% naar 5%!). **Life History Theory** (traag vs. snel). Vier bronnen van individuele verschillen: *omgevingstriggers, reactief erfelijk, frequentie-afhankelijk* en *balancerende selectie*.',
    ],
    visuals: [
      {
        id: 'perspsy-biology-arousal',
        caption: 'Evolutie vormt samen met genetica (H6) en fysiologie (H7) het complete Biologische Domein.',
      },
    ],
    sections: [
      {
        heading: '8.1 Drie motoren, misvattingen, drie producten en wetenschappelijk toetsen',
        body:
          'Alle levende mensen stammen af van voorouders die slaagden in overleven en voortplanten. Ons verhaal kent **drie evolutionaire motoren**. **Natuurlijke selectie** (Darwin, 1859) werkt via erfelijkheid, variatie en differentieel reproductief succes tegen vijandige krachten van de natuur (honger, ziekten, roofdieren). **Seksuele selectie** verklaart opvallende kenmerken (zoals de pauwenstaart) via **intraseksuele competitie** (twee vechtende herten) en **interseksuele selectie** (partnerkeuze). En **inclusieve fitheid** (**Hamilton, 1964**) telt naast je eigen kinderen ook het voortplantingssucces van genetische verwanten mee, gewogen naar verwantschap (met een zus deel je 50% genen!).\n\nTrap op het tentamen niet in de drie beroemde misvattingen: evolutie heeft **geen doel of eindontwerp**, de mens stamt **niet** af van moderne chimpansees (we delen een voorouder ~6 mln jaar geleden), en *survival of the fittest* gaat niet over "de sterkste bruut", maar over hoe goed je *past* bij je omgeving. Evolutie laat elk generatie slechts **drie producten** door: **adaptaties** (met *special design*: efficiënt, precies, betrouwbaar — zoals het immuunsysteem), **bijproducten** (neveneffecten zoals warmte van een gloeilamp of skateboarden dankzij tweevoetigheid; *noem altijd de onderliggende adaptatie!*) en **evolutionaire ruis** (neutrale variaties zoals het texturen van glas).\n\nDe evolutionaire psychologie rust op **drie premissen**: **domeinspecificiteit** (elk probleem vraagt een eigen oplossing — smaakvoorkeuren helpen niet bij partnerkeuze!), **veelvoudigheid** (*numerousness*: honderden gespecialiseerde mechanismen) en **functionaliteit**. En ze is géén verzameling "just-so stories"! Via **Buss’ toetsingshiërarchie** (algemene evolutietheorie → *middle-level theories* zoals ouderlijke investering → specifieke hypothesen → toetsbare voorspellingen) kun je zowel *deductief* als *inductief* testen — kijk maar naar de *mate deprivation hypothesis* (dat onsuccesvolle mannen vaker seksuele agressie zouden plegen), die door empirisch onderzoek keihard werd **weerlegd**!',
      },
      {
        heading: '8.2 Niveau 1: erbij horen, sociale pijn, altruïsme en emoties',
        body:
          'Op het niveau van de **menselijke natuur** waren we in kleine oergroepen van 50 tot 150 mensen (Dunbar) volkomen afhankelijk van elkaar. Buitensluiting (*ostracism*) stond bijna gelijk aan een doodvonnis. Volgens Baumeister & Tice is **sociale angst** dan ook een adaptatie om te voorkomen dat de groep je eruit gooit, en fungeert **zelfwaardering als sociometer** (een innerlijk metertje voor hoeveel je erbij hoort!). Het mooiste bewijs komt uit de **sociale-pijntheorie**: afwijzing doet *letterlijk* pijn omdat zij de **dorsal anterior cingulate cortex (dACC)** activeert — dezelfde hersenregio als fysieke pijn!\n\nBij **altruïsme** leverde inclusieve fitheid een ijzersterke voorspelling die **Burnstein, Crandall & Kitayama (1994)** testten met het *brandende-gebouw-experiment* (VS en Japan): in levensgevaar hielpen mensen het liefst broers/zussen (50%), dan neefjes/nichtjes (25%), dan achterneven (12,5%) en dan vreemden (0%) — én liever jongeren dan ouderen (hogere *reproductieve waarde*!). Bij alledaagse hulp (een boodschap doen) draaide dat leeftijdsverhaal om en kregen 75-jarigen vaker hulp! Ook bij **emoties** zie je een boeiend debat. **Paul Ekman** toonde zeven universeel herkende gezichtsuitdrukkingen aan (zelfs bij de geïsoleerde Fore in Nieuw-Guinea). Maar **Lisa Feldman Barrett (2015/2017)** zette daar haar **theory of constructed emotion** tegenover: emoties zijn *geen* vaste aangeboren hersenprogramma’s, maar voorspellingen en constructies die jouw brein op basis van leergeschiedenis en cultuur vormt! (En Jack et al. / Yuki et al. lieten zien dat Amerikanen op de mond letten, maar Japanners op de ogen!)',
      },
      {
        heading: '8.3 Niveau 2: sekseverschillen, veiligheid & Life History Theory (LHT)',
        body:
          'Evolutionaire psychologie voorspelt dat mannen en vrouwen *gelijk* zijn waar ze dezelfde problemen tegenkwamen, en vooral *verschillen* waar hun adaptieve problemen uiteenliepen: vrouwen dragen de zware verplichte **ouderlijke investering** (zwangerschap, borstvoeding), terwijl mannen door interne bevruchting **vaderschapsonzekerheid** kenden. Over 37 culturen (Buss, 1989) waardeerden vrouwen financiële vooruitzichten, ambitie en betrouwbaarheid iets hoger, en mannen fysieke aantrekkelijkheid (vruchtbaarheidssignalen).\n\nEen klassiek experiment dat je zeker moet kennen is **Clark & Hatfield (1989)**: een aantrekkelijke onbekende op de campus vroeg studenten (1) op date te gaan, (2) mee naar het appartement, of (3) seks te hebben. Vrouwen antwoordden **56% / 6% / 0%**; mannen **50% / 69% / 75%**! Toen critici zeiden *"vrouwen zijn gewoon banger voor gevaar!"*, testte **Russell Clark (1990)** precies die **veiligheidskritiek**: een goede vriend stond garant voor de betrouwbaarheid van de vreemde. Voor een *date* schoot de vrouwen-ja omhoog naar **90%** (mannen 96%) — maar voor *seks* bleef het sekseverschil reusachtig: **5% bij vrouwen tegenover 50% bij mannen** (en geen enkele vrouw noemde veiligheid als hoofdreden!).\n\nPrachtig maatschappelijk toepasbaar is de **Life History Theory (LHT)** (*traag-naar-snel continuüm*): organismen verdelen beperkte energie tussen *somatische inspanning* (groei, kennis, gezondheid) en *reproductieve inspanning*. In een **veilige, voorspelbare omgeving** ontstaat een **trage strategie** (langere jeugd, studie, uitstel van bevrediging, hoge investering per kind). In een **harde, onvoorspelbare omgeving** ontstaat een **snelle strategie** (snellere rijping, directe bevrediging, waakzaamheid — maar óók *hidden talents*, zoals beter switchen tussen taken!).',
      },
      {
        heading: '8.4 Niveau 3: vier routes voor individuele verschillen & vijf beperkingen',
        body:
          'Hoe kunnen erfelijke persoonlijkheidsverschillen blijven bestaan als selectie normaal juist de "beste" variant overhoudt? Buss en Penke onderscheiden **vier evolutionaire bronnen** — een favoriete open tentamenvraag!\n1. **Omgevingstriggers op universele mechanismen** (net als *eelt* op je handen): iedereen heeft het mechanisme, maar verschillen hangen af van hoeveel druk je omgeving geeft (zoals het *gedragsimmuunsysteem* bij hoge ziektedruk).\n2. **Reactief erfelijk (*reactively heritable*):** een trek loont alleen als ze past bij een *andere* erfelijke eigenschap — zoals agressie bij een grote, gespierde bouw, of extraversie bij fysieke aantrekkelijkheid.\n3. **Frequentie-afhankelijke selectie:** het succes van een strategie hangt af van hoe *zeldzaam* ze is! Wordt een "valsspelersstrategie" zoals **psychopathie** te algemeen, dan worden anderen slimmer in bedrog opsporen en daalt het succes vanzelf (idem bij *beperkte* vs. *onbeperkte* vrouwelijke paringsstrategieën!).\n4. **Balancerende selectie (*balancing selection*):** verschillende niveaus van een trek zijn voordelig in *verschillende tijden of omgevingen* (bijv. voorzichtig in overvloed, risicovol bij schaarste — een bekende verklaring voor variatie in de Big Five!).\n\nTot slot geeft **Confer et al. (2010)** eerlijk **vijf wetenschappelijke beperkingen**: we hebben *geen tijdmachine* (al zien we oude aanwijzingen, zoals makkelijker angst leren voor spinnen dan voor auto’s), we kennen nog *oppervlakkige mechanismedetails*, er bestaat *evolutionaire mismatch* (steentijdbrein in een miljoenenstad), er zijn vaak *concurrerende hypothesen*, en slordige claims dreigen *onfalsifieerbaar* ("just-so stories") te worden.',
      },
    ],
    formulas: [],
    lectureHighlights: [
      {
        lectureRef: 'Hoofdstuk 8 · Zelfstudie boek (+ korte brug naar College 4)',
        title: 'Hoe zit H8 in de verdeling boek vs. college?',
        intro: 'Eerlijk en overzichtelijk: over **Hoofdstuk 8** is er geen apart eigen hoofddocent-college — dit is dus voornamelijk **75% boekstof**! Alleen de mate-preferences raken kort aan het gastcollege van **Dr. Pieternel Dijkstra (College 4)**.',
        points: [
          'Zorg dat je de **vier routes van individuele verschillen** moeiteloos kunt uitleggen met één scherp voorbeeld per route.',
          'Ken zowel **Ekman** (7 universele emoties) als de moderne tegenhanger **Barrett** (*theory of constructed emotion*).',
          'Ken bij **Clark & Hatfield (1989)** ook de nuancering van **Clark (1990)** over veiligheid (0% → 5%, vs. mannen 50%).',
        ],
        examTip: 'Vraagt een open vraag naar een *by-product*? Vergeet dan **nooit** expliciet de *onderliggende adaptatie* erbij te noemen (zoals tweevoetigheid bij skateboarden)!',
      },
    ],
    psychologyExample: {
      title: 'Waarom een "snelle" levensstrategie soms ook slimme talenten heeft',
      scenario:
        'Een jongere die opgroeit in een onvoorspelbare wijk met weinig zekerheid maakt vaker impulsieve keuzes en focust minder op doelen over tien jaar, maar reageert razendsnel op veranderende situaties.',
      interpretation:
        'Vanuit **Life History Theory (LHT)** is dit geen domheid maar een begrijpelijke *aanpassing* aan een harde, onzekere omgeving (**snelle strategie**): directe kansen grijpen loont daar meer dan lang wachten. Bovendien wijzen Frankenhuis en Ellis op **hidden talents** — zoals sterker *task-switching* en alerter waarnemen van dreiging!',
      spssOrOutputTip: 'Check bij *frequentie-afhankelijk* vs. *balancerend*: gaat de fitness op en neer door **hoeveel anderen het doen** (frequentie) of door **tijd/plaats/omgeving** (balancerend)?',
    },
    commonPitfalls: [
      '**Evolutie zien als "doelgericht ontwerp":** het is puur toeval en selectie zonder eindplan; het woord *design* is metaforisch.',
      '**Bijproduct zonder onderliggende adaptatie noemen:** een bijproducthypothese werkt alleen als je zegt *waarvan* het een bijproduct is!',
      '**Reactief erfelijk verwarren met omgevingstriggers:** bij *reactief erfelijk* hangt de trek af van een *andere erfelijke eigenschap* (bijv. spiermassa → agressie).',
      '**Denken dat de veiligheidskritiek Clark & Hatfield volledig ontkrachtte:** bij seks ging het bij vrouwen slechts van 0% naar **5%** (vs. mannen 50%)!',
    ],
    selfChecks: [
      {
        question: 'Waarom activeert sociale uitsluiting de *dorsal anterior cingulate cortex* (dACC)?',
        answer: 'Volgens de **sociale-pijntheorie** deelt sociale afwijzing hersencircuits met fysieke pijn, omdat buitensluiting uit een groep voor onze voorouders letterlijk levensgevaarlijk was.',
      },
      {
        question: 'Wat is het kernverschil tussen Ekman en Lisa Feldman Barrett over emoties?',
        answer: '**Ekman** ziet emoties als universele, aangeboren basisprogramma’s. **Barrett** (*theory of constructed emotion*) stelt dat emoties geen vaste hersenmodules zijn, maar door het brein geconstrueerde voorspellingen gevormd door leren en cultuur.',
      },
    ],
  },

  // =========================================================================
  // HOOFDSTUK 9 — Larsen & Buss Chapter 9 + College 6 (Actor/Agent/Author brug)
  // =========================================================================
  {
    id: 'pers-9',
    number: 9,
    title: 'H9: Psychoanalytische & Neo-Analytische Benaderingen',
    subtitle: 'Domein III · Freud (Id/Ego/Superego, afweer, Weinberger), ego depletion, Erikson, Marcia & Klein',
    estimatedMinutes: 70,
    sourceRefs: [
      'Larsen & Buss (2025) — Chapter 9: Psychoanalytic and Neo-Analytic Approaches',
      'College 6 (Bertus Jeronimus) — Actor/Agent/Author × Freud (korte brug)',
    ],
    summary:
      'Welkom in het **Intrapsychische Domein**! Ook **Hoofdstuk 9** is bijna helemaal **boekstudie** (er is alleen één prachtige korte brug in **College 6**, waar Dr. Jeronimus Freuds *Id, Ego, Superego* koppelt aan *Actor, Agent, Author*!). We kijken rustig en eerlijk naar **Sigmund Freud**: hij is misschien wel de invloedrijkste denker die ooit over de verborgen binnenwereld schreef — en tegelijk een schoolvoorbeeld van waarom **toetsbaarheid** zo belangrijk is. We lopen stap voor stap langs zijn *hydraulische energiemodel*, het *topografisch* en *structureel model*, het moderne onderzoek naar **ego depletion** (inclusief **Dang 2021**!), de **drie angsten**, alle **zes afweermechanismen** (met Weinberger’s opmerkelijke *repressors*!), de *psychoseksuele fasen* en de moderne therapie-uitkomsten. Daarna schakelen we door naar de **neo-analytische beweging**: Bornsteins vertalingen, *motivated vs. cognitive unconscious*, **Erikson’s acht levensfasen**, **Marcia’s identiteitsstatussen** en **Melanie Kleins objectrelatietheorie**.',
    intuition:
      'Stel je een huis voor met een enorme, afgesloten kelder vol oude dozen en tikkende waterleidingen. Boven in de woonkamer zit het bewustzijn, netjes opgeruimd en redelijk. Freud geloofde dat onze echte drijfveren vaak beneden in die kelder drukken en pompen — als een **hydraulisch leidingsysteem** onder hoge spanning. Zelfs al vinden moderne psychologen veel van zijn specifieke verhalen (zoals penisnijd) achterhaald en ontoetsbaar, je herkent zijn *grote intuïtie* nog overal: mensen doen soms dingen om redenen die ze zelf niet helemaal doorhebben!',
    keyTakeaways: [
      'Freuds **structureel model** (**Id** = lustprincipe, **Ego** = realiteitsprincipe, **Superego** = geweten/moraal) verving zijn **topografisch model** (*conscious, preconscious, unconscious*).',
      '**Ego depletion** (Baumeister, radijsjes/koekjes) vond in een grootschalige replicatie over 12 locaties (**Dang et al., 2021**) een **klein maar significant effect** — geen enorme kracht!',
      'Drie angsten (*objectief, neurotisch, moreel*) en zes afweermechanismen (*verdringing, ontkenning, verplaatsing, rationalisatie, projectie, sublimatie*); **Weinberger’s *repressors*** hebben weinig *subjectieve* stress maar de hoogste *fysiologische* arousal en dempen al tijdens het **coderen**!',
      'Neo-analytisch: **motivated vs. cognitive unconscious**; **Erikson** (8 psychosociale fasen over de *hele* levensloop); **Marcia** (4 statussen via exploratie × commitment); **Melanie Klein** (objectrelaties → moderne hechting!).',
    ],
    visuals: [
      {
        id: 'perspsy-intrapsychic-motives',
        caption: 'Id, Ego & Superego (gekoppeld aan Actor / Agent / Author uit College 6), Erikson & Marcia en de motivatietradities uit H10.',
      },
    ],
    sections: [
      {
        heading: '9.1 Freud, het hydraulisch systeem, de ijsberg en ego-uitputting',
        body:
          'Hoofdstuk 9 opent met de aangrijpende **casus Ross Cheit**, bij wie een 25 jaar verdwenen herinnering aan misbruik terugkeerde (en later bewezen werd) — meteen de grote vraag of *verdrongen herinneringen* echt bestaan. **Sigmund Freud** (1856–1939), opgeleid als neuroloog, stelde zich de geest voor als een **gesloten hydraulisch systeem** met een vaste voorraad **psychische energie** afkomstig uit twee oerdriften: de **levensdrift (*libido*)** en de **doodsdrift (*thanatos*, agressie)**. Het klinkt beeldend, maar op een tentamen moet je direct de wetenschappelijke zwakte kunnen noemen: deze energiemetafoor is **niet toetsbaar en niet falsifieerbaar**!\n\nIn zijn **topografisch model** (de bekende ijsberg) scheidde Freud het *bewuste* (topje), het *voorbewuste* (gemakkelijk op te roepen) en het enorme *onbewuste* (actief buitengehouden pijnlijke/verboden inhouden). Samen met **psychisch determinisme** ("niets gebeurt per ongeluk — zelfs een verspreking niet!") verklaarde hij het dagelijks leven. Later verving hij dit door het **structureel model**, dat je kunt zien als drie loodgieters rond een leidingsysteem onder druk: het **Id** (aangeboren, *lustprincipe* — draait alle kranen meteen open!), het **Ego** (ontstaat rond jaar 2–3, *realiteitsprincipe* — leidt de druk slim om!) en het **Superego** (rond jaar 5, *geweten* — wil alle kranen dichthouden!).\n\nRoy Baumeister toetste een moderne versie van dat beperkte energiesysteem via **ego-uitputting (*ego depletion*)**: in het klassieke **radijsjes- en koekjesexperiment (1998)** gaven mensen die koekjes moesten weerstaan sneller op bij een onoplosbare puzzel. Hoewel definities vaag bleven en de discussie heftig was, vond een grote replicatie over 12 locaties (**Dang et al., 2021**) uiteindelijk een **klein maar significant effect** — zelfcontrole werkt dus mogelijk een beetje als een spier die tijdelijk moe wordt en weer herstelt door rust, humor of het idee dat wilskracht niet zomaar opraakt.',
      },
      {
        heading: '9.2 Drie angsten, zes afweermechanismen en Weinberger’s verdringers',
        body:
          'Wanneer het Ego klemraakt tussen Id, Superego en de buitenwereld, klinkt een alarmsignaal: **angst**. Freud onderscheidde **objectieve angst** (echt extern gevaar), **neurotische angst** (vrees dat een verboden Id-impuls de controle overneemt) en **morele angst** (schuld vanuit een streng Superego). Om die angst te dempen schakelt het Ego onbewust **afweermechanismen** in (let op het verschil met *coping*: coping richt zich op *externe* stressoren, afweer treedt op als interne angst de kop opsteekt!).\n\nZorg dat je deze zes met eigen voorbeelden feilloos herkent. **Verdringing (*repression*)** houdt pijnlijke herinneringen actief buiten het bewustzijn. **Ontkenning (*denial*)** weigert simpele feiten onder ogen te zien. **Verplaatsing (*displacement*)** leidt woede of verlangen om naar een veiliger doelwit (boos op je baas, thuis tegen de kat schreeuwen). **Rationalisatie** verzint een netjes klinkend excuus ("het lag aan die waardeloze docent"). **Projectie (*projection*)** schrijft jouw eigen onacceptabele gevoel onbewust aan *iemand anders* toe (modern zusje: het *vals-consensuseffect*!). En **sublimatie (*sublimation*)** is de gezondste: ruwe energie omzetten in iets maatschappelijk waardevols, zoals hard boksen of kunst maken.\n\nHeel interessant is het empirische onderzoek van **Weinberger et al. (1979)** naar **verdringers (*repressors*)** (laag op gerapporteerde angst, hoog op defensiviteit). Zij *zeggen* heel kalm te zijn, maar laten juist de **hoogste fysiologische arousal** (hartslag, huidgeleiding) zien — met een mogelijk hoger risico op hart- en vaatziekten! En dagboekonderzoek onthulde *wanneer* verdringing gebeurt: al **tijdens de gebeurtenis zelf (bij het coderen / *encoding*)**! Verdringers dempen de emotionele reactie meteen, waardoor de herinnering minder diep wordt opgeslagen. Onthoud tot slot Freuds prachtige vuistregel: afweer wordt pas een stoornis als ze je vermogen tot **liefhebben en werken** ondermijnt.',
      },
      {
        heading: '9.3 Psychoseksuele fasen, therapie en kritische evaluatie',
        body:
          'Freuds **psychoseksuele fasentheorie** beschreef vijf fasen waarin onopgeloste conflicten een **fixatie** kunnen geven: *oraal* (0–18 mnd, spenen → afhankelijkheid), *anaal* (18 mnd–3 jr, zindelijkheid → slordigheid vs. rigiditeit), *fallisch* (3–5 jr, **Oedipuscomplex** bij jongens en Freuds fel bekritiseerde **penisnijd/Electracomplex** bij meisjes — *Karen Horney* wees er terecht op dat het over *sociale macht* ging, niet anatomie!), *latentie* (6 jr–puberteit) en *genitaal*. Als therapie gebruikt psychoanalyse *vrije associatie*, *droomanalyse* (*manifeste* vs. *latente* inhoud) en projectieve technieken (**Rorschach/Exner**, waarbij Exner de betrouwbaarheid van ongeveer de helft van de variabelen verbeterde — al blijft hij zeer omstreden in rechtszaken!). Tijdens het proces treden **weerstand** (*resistance*: onbewuste sabotage als iets pijnlijk dichtbij komt) en **overdracht** (*transference*: oude gevoelens voor ouders projecteren op de therapeut!) op.\n\nWerkt het ook? Verrassend genoeg toonden recente meta-analyses (**Steinert et al., 2017**; Driessen et al., 2017) dat kortere **psychodynamische therapie** bij depressie en sociale angst vaak **even effectief** is als CGT (let wel op *allegiance*-bias van onderzoekers!). Toch blijven de vier klassieke bezwaren tegen Freud recht overeind: niet toetsbaar/falsifieerbaar, gebaseerd op een smalle steekproef zonder ruwe data, overmatige nadruk op seksualiteit en het onjuiste idee dat ontwikkeling stopt rond je vijfde, én een negatief, seksistisch mensbeeld.',
      },
      {
        heading: '9.4 De neo-analytische beweging: Bornstein, Erikson, Marcia en Klein',
        body:
          'Zoals Drew Westen droog opmerkte: *"Freud stierf in 1939 en is sindsdien nogal traag geweest met het bijwerken van zijn theorie."* De **neo-analytische beweging** hield de aandacht voor het onbewuste en vroege relaties, maar verving seksuele driften door **relaties, groei en moderne cognitie**. **Bornstein (2005)** vertaalde oude termen knap naar vandaag: *unconscious memory* → *impliciet geheugen* (Schacter), *repression* → *cognitieve vermijding* (Beck), *preconscious* → *preaandachtige verwerking* (Treisman) en *ego* → *centrale uitvoerder* (Baddeley)! En maak een vlijmscherp onderscheid tussen Freuds **gemotiveerde onbewuste** (een kolkende ketel vol verdrongen impulsen) en het moderne **cognitieve onbewuste** (een rustig, efficiënt automatisch systeem zoals typen of *priming* — let op: *subliminale zelfhulptapes* werken níét!).\n\nIn de **egopsychologie** zette **Erik Erikson** het ego weer in het zonnetje met **acht psychosociale ontwikkelingsfasen** over het *hele* leven (*Trust vs. Mistrust* tot *Integrity vs. Despair*), en bedacht hij het begrip **identiteitscrisis**. **James Marcia** verfijnde die adolescentiefase (*Identity vs. Role Confusion*) met vier statussen op basis van *exploratie* × *commitment*: **Diffusion** (geen exploratie, geen keuze), **Foreclosure** (wél keuze, zonder zelf te verkennen — waarden van ouders overnemen!), **Moratorium** (volop actief verkennen, nog geen definitieve keuze) en **Achievement** (verkend én bewust gekozen!). En **Melanie Klein** verlegde de hele aandacht naar de **objectrelatietheorie**: vroege verzorgers worden geïnternaliseerd als onbewuste *mentale objecten* die als blauwdruk dienen voor latere relaties — de rechtstreekse voorloper van de moderne **hechtingstheorie** (*attachment theory*)!',
      },
    ],
    formulas: [],
    lectureHighlights: [
      {
        lectureRef: 'College 6 · Bertus Jeronimus (korte brug naar Freud)',
        title: 'Triade Actor–Agent–Author × Freud',
        intro: 'Hoofdstuk 9 is grotendeels zelfstudie uit het boek, maar College 6 maakte deze prachtige, makkelijk te onthouden koppeling met McAdams:',
        points: [
          '**Actor** komt overeen met Freuds **Id** (libido, seksualiteit, agressie, directe impulsen).',
          '**Agent** komt overeen met Freuds **Ego** (realiteit, doelen, plannen, waarden).',
          '**Author** komt overeen met Freuds **Superego** (moraal, verhalen en het levensverhaal / *narrative identity*).',
          'En de gouden samenvatting van het **social maturity principle** + Freud blijft: **Love & Work** (*liefhebben en werken*).',
        ],
        examTip: 'Weet het verschil tussen **motivated unconscious** (Freud) en **cognitive unconscious** (modern automatisch systeem) — en dat **Weinberger’s repressors** al bij *encoding* dempen!',
      },
    ],
    psychologyExample: {
      title: 'De "superkalme" student die toch een hoge hartslag heeft',
      scenario:
        'Bij een spannende presentatie zegt Thomas heel ontspannen: *"Ik ben helemaal niet zenuwachtig, ik voel echt niks!"* — maar de sensoren meten een torenhoge hartslag en huidgeleiding.',
      interpretation:
        'Thomas past precies bij **Weinberger’s *repressors*** (laag op zelfgerapporteerde angst, hoog op defensiviteit). Zij onderdrukken hun emotionele reactie al *tijdens het ervaren/coderen* — waardoor ze zichzelf kalm vinden, maar hun lichaam toch de volle stressprijs betaalt.',
      spssOrOutputTip: 'Check bij **Marcia** altijd twee losse ja/nee-vragen: *heeft deze persoon geëxploreerd?* en *heeft deze persoon een commitment gemaakt?*',
    },
    commonPitfalls: [
      '**Projectie en displacement omdraaien:** *projectie* = jouw gevoel bij een *ander* neerleggen ("hij is boos op mij!"); *displacement* = jouw emotie afreageren op een *veiliger doelwit*.',
      '**Denken dat ego depletion een gigantisch, waterdicht effect is:** Dang et al. (2021) vonden slechts een **klein** effect, met stevig methodologisch debat.',
      '**Erikson verwarren met Freud:** Freud liet ontwikkeling grotendeels stoppen rond het 5e–6e jaar; **Erikson** liet haar doorgaan over de **hele levensloop** (8 psychosociale fasen).',
      '**Vergeten dat coping ≠ afweer:** *coping* richt zich op externe stressoren; *afweermechanismen* beschermen het Ego tegen *interne* angst.',
    ],
    selfChecks: [
      {
        question: 'Welke twee criteria gebruikte Freud om te bepalen of afweermechanismen echt problematisch/pathologisch zijn?',
        answer: 'Wanneer ze (1) je vermogen om te **werken / productief te zijn** of (2) je vermogen om **liefdevolle relaties** te onderhouden ondermijnen (*liefhebben en werken*).',
      },
      {
        question: 'Vertaal drie klassieke Freud-termen volgens Bornstein (2005) naar moderne cognitieve begrippen.',
        answer: 'Bijvoorbeeld: *unconscious memory* → **impliciet geheugen** (Schacter); *repression* → **cognitieve vermijding** (Beck); *ego* → **centrale uitvoerder** (Baddeley).',
      },
    ],
  },

  // =========================================================================
  // HOOFDSTUK 10 — Larsen & Buss Chapter 10 (Motieven & Humanistische Traditie)
  // =========================================================================
  {
    id: 'pers-10',
    number: 10,
    title: 'H10: Motieven, Behoeften & Humanisme',
    subtitle: 'Domein III · Murray (alpha/beta press), TAT vs. vragenlijst, Big Three, SDT, Maslow, Flow & Carl Rogers',
    estimatedMinutes: 65,
    sourceRefs: [
      'Larsen & Buss (2025) — Chapter 10: Motives and Personality & The Humanistic Tradition',
    ],
    summary:
      'Net als Hoofdstuk 9 is ook **Hoofdstuk 10** echte **boekstudie** (geen apart hoofddocent-college!) — en het is eerlijk gezegd een van de warmste en meest inspirerende hoofdstukken van het hele boek! We schakelen van *"hoe zit iemand in elkaar?"* naar *"waarom doet iemand wat hij doet?"*. Eerst ontmoet je **Henry Murray** (behoeften, *alpha* vs. *beta press*, en de **TAT**), waarna **David McClelland** ons een van de beroemdste ontdekkingen in de motivatiepsychologie laat zien: **impliciete en expliciete motieven** meten *twee heel verschillende systemen* en correleren bijna nul! Vervolgens verkennen we de **Self-Determination Theory (SDT)**, de **Grote Drie** (*nAch, nPow, nInt*), **Maslows piramide** (inclusief de belangrijke nuance dat je niet 100% per trede hoeft te vullen!), **Csikszentmihalyi’s Flow** en tot slot **Carl Rogers** met *unconditional positive regard* en empathie.',
    intuition:
      'Denk even aan tennislegende **Roger Federer** (de openingscasus van H10): hij speelde niet alleen om bekers te winnen (*need for achievement*), maar na het overlijden van zijn jeugdcoach Peter Carter vooral om zijn volledige talent niet te verspillen (*self-actualization*). Motieven geven richting en brandstof aan gedrag — en je kunt ze zowel zien als een *tekort* dat je wilt opheffen (*deficiency motive*) als een verlangen om helemaal tot bloei te komen (*growth motive*)!',
    keyTakeaways: [
      '**Murray:** *alpha press* = objectieve werkelijkheid; *beta press* = subjectieve beleving. Mensen zoeken *spanningsreductie*, niet per se spanningsloosheid (denk aan achtbanen!).',
      '**McClelland:** **impliciete motieven** (TAT; onbewust, voorspellen *spontane langetermijntrends*) correleren bijna **nul** met **expliciete motieven** (vragenlijsten; voorspellen *bewuste kortetermijnkeuzes*).',
      '**De Grote Drie:** **nAch** (kiest *gematigde* uitdaging, minder cortisolstress bij negatieve feedback!), **nPow** (geremde macht → *power stress* & zwakker immuunsysteem!) en **nInt** (niet gelijk aan extraversie!).',
      '**SDT & Humanisme:** **SDT** (autonomie, competentie, verbondenheid); **Maslow** (*niet* 100% strikt volgordelijk!); **Flow** (vaardigheid ≈ uitdaging); **Carl Rogers** (*UPR*, *conditions of worth*, 3 kerncondities; *affectieve* vs. *cognitieve* empathie!).',
    ],
    visuals: [
      {
        id: 'perspsy-intrapsychic-motives',
        caption: 'Overzicht van het Intrapsychische Domein: motieven (Big Three, TAT vs. vragenlijst), SDT, Maslow en Carl Rogers.',
      },
    ],
    sections: [
      {
        heading: '10.1 Henry Murray: behoeften, alpha vs. beta press en de TAT',
        body:
          'Waar Freud motivatie vooral zag als het kwijtraken van nare driften, legde **Henry Murray (1938)** de basis voor het moderne onderzoek naar **motieven** (*interne toestanden die gedrag opwekken, voeden en richting geven*). Murray onderscheidde lichamelijke (*viscerogene*) en psychologische (*psychogene*) behoeften — denk aan prestatie, dominantie, affiliatie en autonomie. Een heerlijk scherp detail: volgens Murray is het **proces van spanningsreductie** plezierig, *niet* de volledig spanningsloze toestand (precies daarom stappen we vrijwillig in een achtbaan of kijken we een enge film!).\n\nVoor je tentamen moet je vooral Murray’s twee soorten omgevingsdruk (**press**) uit elkaar kunnen houden. **Alpha press** is de *objectieve* werkelijkheid zoals die er buiten staat. **Beta press** is hoe *jij* die situatie subjectief ervaart en invult. Een vreemdeling die glimlacht is als *alpha press* voor iedereen hetzelfde — maar iemand met een hoge behoefte aan verbondenheid ziet er een warme uitnodiging in (*beta press*), terwijl iemand met een lage behoefte misschien een spottende grijns ziet! Op dat principe — **apperceptie**, oftewel ambigue dingen invullen vanuit je eigen behoeften — bouwden **Christiana Morgan en Henry Murray** de **TAT** (*Thematic Apperception Test*), waarbij mensen verhalen schrijven bij zwart-witafbeeldingen. Modernere varianten zoals de **MMG** (*Multi-Motive Grid*) combineren beelden met stellingen en meten handig zowel de *toenaderingskant* (hoop op succes) als de *vermijdingskant* (faalangst!).',
      },
      {
        heading: '10.2 McClellands grote ontdekking: impliciet vs. expliciet & de Grote Drie',
        body:
          'Toen onderzoekers ontdekten dat TAT-scores en vragenlijsten voor "hetzelfde" motief **bijna nul** met elkaar correleerden (meta-analyse Köllner & Schultheiss, 2014!), leek dat een ramp. Maar **David McClelland (1985)** kwam met een briljante verklaring: ze meten **twee totaal verschillende motivatiesystemen**! **Impliciete motieven** (gemeten met de TAT/PSE) zijn onbewuste, aangeleerde affectieve voorkeuren die het best **spontane langetermijntrends** voorspellen — zoals ondernemerschap, loopbaanklim en aantal publicaties. **Expliciete / zelf-toegeschreven motieven** (gemeten met vragenlijsten) zijn bewuste doelen en waarden die vooral **specifieke kortetermijnkeuzes** voorspellen, zoals inzet bij een taak wanneer iemand erom vraagt.\n\nDaarna moet je de **Grote Drie motieven (*Big Three*)** elk op hun subtiele tentamendetail kennen. De eerste is **behoefte aan prestatie (*nAchievement / nAch*)**: mensen met hoge *nAch* kiezen *niet* de allermoeilijkste of makkelijkste taak, maar een **gematigde uitdaging**, nemen graag zelf verantwoordelijkheid en smullen van feedback — opvallend genoeg vertonen ze zelfs een **lagere cortisol-stressreactie** bij negatieve feedback, omdat ze die zien als bruikbare meetinformatie! De tweede is **behoefte aan macht (*nPower / nPow*)**: impact en invloed hebben. Als hoge *nPow* wordt geblokkeerd ontstaat **machtsstress (*power stress*)**, wat het immuunsysteem drukt en 20 jaar later zelfs hoge bloeddruk voorspelt! *(Nuance: zodra mensen meer eigen autonomie krijgen, zakt hun nPower vaak — macht draait vaak om controle over het eigen lot!)* De derde is **behoefte aan intimiteit (*nIntimacy / nInt*, Dan McAdams)**: een warme voorkeur voor diepe één-op-ééngesprekken. Haal haar **nooit** door elkaar met *extraversie* — een introvert kan een torenhoge *nIntimacy* hebben!',
      },
      {
        heading: '10.3 Self-Determination Theory (SDT): drie psychologische voedingsstoffen',
        body:
          'De **Self-Determination Theory (SDT)** van **Deci en Ryan** slaat een prachtige brug tussen innerlijke behoeften en de sociale omgeving. Ze ziet een psychologische behoefte letterlijk als een **voedingsstof** die je nodig hebt om te floreren. De *basic needs theory* noemt er precies drie universele: **autonomie** (zelf aan het stuur zitten en kiezen in lijn met je waarden), **competentie** (je effectief voelen en merken dat je iets aankan) en **verbondenheid (*relatedness*)** (je echt gezien en verbonden voelen met anderen). Een heel sprekende vuurproef was de eenjarige **Mars-simulatie** op Hawaï (Goemaere et al., 2019): zodra de bemanning of vluchtleiding een *autonomie-ondersteunende* (niet controlerende) stijl gebruikte, stegen motivatie, geluk en prestaties terwijl de stress daalde! (In Hoofdstuk 19 zie je hoe chronisch gefrustreerde behoeften zelfs terugkomen in persoonlijkheidsproblematiek.)',
      },
      {
        heading: '10.4 De humanistische traditie: Maslow, Flow en Carl Rogers',
        body:
          'De **humanistische traditie** brak bewust met het donkere driftbeeld van Freud en zette bewustzijn, vrije wil, verantwoordelijkheid en een optimistisch mensbeeld centraal. Zij scheidt **tekortmotieven** (*deficiency motives*: een gat opvullen) van **groeimotieven** (*growth-based motives*: helemaal worden wie je in aanleg kunt zijn).\n\n**Abraham Maslow** rangschikte vijf lagen van onder naar boven: *fysiologisch, veiligheid, erbij horen, waardering* en **zelfactualisatie**. Onthoud nu **twee cruciale tentamennuances**! Ten eerste hoef je een lagere laag **niet voor 100%** te vervullen voordat een hogere opkomt (Maslow gaf zelf afnemende percentages zoals 85% / 70% / 50% / 40% / 10%). Ten tweede zijn lagere behoeften *prepotent* (dringender bij acuut tekort), terwijl zelfactualisatie subtiel en kwetsbaar is (al schatte Maslow ~1% groeigericht, met 15 kenmerken zoals realiteitszin, piekervaringen en humor niet ten koste van anderen). Dicht daarbij staat **Csikszentmihalyi’s Flow**: helemaal opgaan in een taak zonder tijdsbesef, zodra er (1) balans is tussen uitdaging en vaardigheid, (2) een helder doel en (3) directe feedback.\n\n**Carl Rogers** onderzocht ten slotte hoe een kind kan opgroeien tot een *fully functioning person*. Wanneer ouders liefde koppelen aan strenge voorwaarden (**conditions of worth**), verliest het kind contact met zijn eigen gevoel en gaat leven voor goedkeuring. De remedie is **onvoorwaardelijke positieve waardering (*unconditional positive regard / UPR*)** — en onthoud: dat betekent *niet* dat je geen grenzen mag stellen! Je keurt zo nodig het *gedrag* af, nooit de *persoon*. In zijn cliëntgerichte therapie draait alles om **drie kernvoorwaarden**: *oprechte acceptatie / echtheid*, *UPR* en *empathisch begrip*. Mooi modern wetenschappelijk detail aan het eind van H10: we onderscheiden **affectieve empathie** (de emotie meevoelen; erfelijkheid ~48%) van **cognitieve empathie** (rationeel het perspectief snappen; ~28%) — en empathie is gelukkig **trainbaar**!',
      },
    ],
    formulas: [],
    lectureHighlights: [
      {
        lectureRef: 'Hoofdstuk 10 · Zelfstudie boek',
        title: 'Geen apart college — wél favoriete boekstof!',
        intro: 'Net als H8 en H9 heeft **Hoofdstuk 10** geen los eigen college, dus alle punten komen direct uit Larsen & Buss. Focus extra op deze drie contrasten:',
        points: [
          '**Impliciet (TAT) vs. expliciet (vragenlijst):** correlatie ≈ **0**; impliciet voorspelt *spontane langetermijntrends*, expliciet *bewuste kortetermijnkeuzes*.',
          '**De Grote Drie details:** *nAch* = **gematigde** uitdaging (niet maximaal!); *nPow* = geremde macht geeft *power stress*; *nInt* ≠ extraversie.',
          '**Humanisme nuances:** Maslow = *niet* 100% per trede eerst; Rogers’ *UPR* = wel grenzen stellen aan *gedrag*, nooit de *persoon* afwijzen.',
        ],
        examTip: 'Haal **alpha press** (*objectief*) en **beta press** (*subjectieve beleving*) nooit door elkaar — simpele tip: **A** = alle feiten, **B** = beleving!',
      },
    ],
    psychologyExample: {
      title: 'Twee studenten, één "hoge prestatiemotivatie" — toch heel ander gedrag',
      scenario:
        'Anouk scoort hoog op een vragenlijst voor prestatiemotivatie (*explicit nAch*). Bram scoort laag op de vragenlijst, maar schrijft op de TAT spontaan verhalen vol meesterschap en uitdaging (*implicit nAch*).',
      interpretation:
        'Volgens **McClelland** is dit totaal geen meetfout! Anouk kiest bewust voor een prestigieuze taak wanneer ze daar een duidelijk doel of cijfer voor ziet. Bram kiest daarentegen uit zichzelf jarenlang voor uitdagende projecten van *gematigde* moeilijkheid, en ervaart bij opbouwende negatieve feedback zelfs *minder* stress dan anderen!',
      spssOrOutputTip: 'Check bij *empathie*: de emotie **meevoelen** = *affectief* (~48% erfelijk); iemands perspectief **snappen** = *cognitief* (~28% erfelijk).',
    },
    commonPitfalls: [
      '**Denken dat hoge nAch de aller-moeilijkste opdrachten kiest:** nee — een **gematigde uitdaging** waar je eigen inzet het verschil maakt!',
      '**Need for Intimacy gelijkstellen aan Extraversie:** een rustige introvert die houdt van diepe één-op-ééngesprekken scoort hoog op *nIntimacy*!',
      '**Maslow als een rigide trappenhuis lezen:** meerdere lagen spelen tegelijk, en een lagere laag hoeft niet 100% vol te zijn.',
      '**UPR verwarren met alles goedkeuren:** je accepteert onvoorwaardelijk de *persoon*, ook als je schadelijk *gedrag* begrenst.',
    ],
    selfChecks: [
      {
        question: 'Noem de drie basisbehoeften van de Self-Determination Theory (SDT) en wat er gebeurt als ze gefrustreerd raken.',
        answer: '**Autonomie** (geeft gevoel van dwang), **Competentie** (geeft minderwaardigheid of herstelpogingen) en **Verbondenheid** (geeft eenzaamheid en vervreemding).',
      },
      {
        question: 'Welke drie voorwaarden zijn samen nodig om *Flow* (Csikszentmihalyi) te ervaren?',
        answer: '(1) Balans tussen **vaardigheid en uitdaging**, (2) een **helder doel**, en (3) **directe feedback**.',
      },
    ],
  },
];
