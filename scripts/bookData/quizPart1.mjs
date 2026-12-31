// Statistiek 2 — Quiz Part 1 (ch-0, ch-25, ch-27, ch-1, ch-2)
// Exact 20 questions per chapter (100 total), 4 options & 4 rich optionExplanations each.
export const stat2QuizPart1 = [
  // =========================================================================
  // CHAPTER 0 — 0. Opfrisser Statistiek 1 (College 0)  [20 questions: 5/5/5/5]
  // =========================================================================
  {
    id: 'q-47',
    chapterId: 'ch-0',
    question:
      'Een onderzoeker rapporteert een 95%-betrouwbaarheidsinterval $(4.3;\\; 8.9)$ voor $\\mu$. Beoordeel twee stellingen:\n1. De kans dat de vaste parameter $\\mu$ in $(4.3;\\; 8.9)$ ligt is precies 95%.\n2. De *margin of error* wordt **kleiner** als $n$ toeneemt en $C$ afneemt.',
    options: [
      'Stelling 1 is correct, stelling 2 is correct',
      'Stelling 1 is correct, stelling 2 is incorrect',
      'Stelling 1 is incorrect, stelling 2 is correct',
      'Stelling 1 is incorrect, stelling 2 is incorrect',
    ],
    correctIndex: 2,
    optionExplanations: [
      'Dit klopt niet omdat stelling 1 de klassieke frequentistische misvatting bevat: $\\mu$ is een vast, onbekend getal en geen toevalsvariabele waaraan je een kans kunt toekennen.',
      'Beide stellingen staan hier precies omgekeerd beoordeeld. Stelling 1 is juist onjuist (95% slaat op de methode op de lange duur) en stelling 2 klopt wél helemaal.',
      'Helemaal goed! In de frequentistische statistiek ligt $\\mu$ vast, dus je zegt dat 95% van herhaalde intervallen $\\mu$ bevat (stelling 1 is fout). Grotere $n$ verkleint de $SE$ en lagere $C$ verkleint $t^*$ of $z^*$, dus de foutmarge krimpt (stelling 2 is juist).',
      'Stelling 1 is inderdaad onjuist, maar stelling 2 klopt wel degelijk: via $\\text{ME} = t^* \\times s/\\sqrt{n}$ maakt zowel een kleinere $C$ (lagere $t^*$) als een grotere $n$ de foutmarge smaller.',
    ],
    explanation:
      'Stelling 1 is **incorrect**: 95% geldt op de lange duur voor de *methode* (95% van herhaalde intervallen bevat $\\mu$). Stelling 2 is **correct**: kleinere $C$ en grotere $n$ maken het BHI smaller.',
  },
  {
    id: 's2-ch0-01',
    chapterId: 'ch-0',
    question:
      'Wat is volgens College 0 het belangrijkste inhoudelijke verschil tussen **Statistiek 1B** en **Statistiek 2**?',
    options: [
      'In Statistiek 2 onderzoek je meer dan twee variabelen tegelijk en leer je omgaan met confounding',
      'In Statistiek 2 verdwijnen hypothesetoetsen en werk je alleen nog met beschrijvende grafieken',
      'In Statistiek 2 gebruik je uitsluitend de $\\chi^2$-toets om proporties te vergelijken',
      'In Statistiek 2 reken je altijd met een bekende populatie-SD $\\sigma$ in plaats van $s$',
    ],
    correctIndex: 0,
    optionExplanations: [
      'Precies! Waar Stats1B zich richtte op één of twee groepen of variabelen, stap je in Stats2 naar de echte psychologische praktijk met meerdere variabelen tegelijk en het corrigeren voor confounding (zoals leeftijd bij alcohol en sterfte).',
      'Nee, hypothesetoetsen blijven juist de rode draad in Statistiek 2 — je bouwt verder op hetzelfde toetssjabloon `(schatting − nulwaarde) / SE` voor regressie, correlatie en ANOVA.',
      'De $\\chi^2$-toets voor proporties was juist een kernonderwerp uit Statistiek 1B (en komt terug bij partiële tabellen), maar Statistiek 2 richt zich vooral op regressie, correlatie-inferentie, ANOVA en Bayesiaanse statistiek.',
      'In de echte psychologische praktijk is $\\sigma$ bijna nooit bekend; ook in Statistiek 2 werk je dus vrijwel altijd met de steekproefschatting $s$ (en daarom met $t$- en $F$-verdelingen).',
    ],
    explanation:
      'Statistiek 2 breidt de basis uit Stats1 uit naar **meer dan twee variabelen tegelijk** en **confounding**, met technieken zoals regressie, ANOVA en Bayesiaanse statistiek.',
  },
  {
    id: 's2-ch0-02',
    chapterId: 'ch-0',
    question:
      'Het aantal alcoholconsumpties per week in een populatie is **sterk rechtsscheef** verdeeld. Wat garandeert de **Centrale Limietstelling (CLT)** als je steeds aselecte steekproeven van $n = 100$ neemt?',
    options: [
      'De individuele scores in iedere steekproef van $n = 100$ worden vanzelf normaal verdeeld',
      'De steekproevenverdeling van het gemiddelde $\\bar{Y}$ is bij benadering normaal verdeeld rond $\\mu$',
      'De standaarddeviatie $s$ van elke steekproef daalt naar precies $0$',
      'De populatieverdeling zelf verandert door het meten in een symmetrische klokcurve',
    ],
    correctIndex: 1,
    optionExplanations: [
      'Dat is een klassieke vergissing: grotere steekproeven maken ruwe individuele scores niet normaler; een steekproef van $n = 100$ blijft de rechtsscheve vorm van de populatie weerspiegelen.',
      'Helemaal juist! De CLT zegt dat juist de verdeling van de *steekproefgemiddelden* $\\bar{Y}$ bij voldoende grote $n$ klokvormig wordt: $\\bar{Y} \\approx N(\\mu, \\sigma/\\sqrt{n})$, hoe scheef de populatie ook is.',
      'De steekproef-SD $s$ schat de populatiespreiding $\\sigma$ en blijft daar gewoon omheen hangen; alleen de *standaardfout* van het gemiddelde ($\\sigma/\\sqrt{n}$) krimpt als $n$ groeit.',
      'Een steekproef verandert natuurlijk niets aan de werkelijke populatie in de buitenwereld; de CLT gaat uitsluitend over het gedrag van het steekproefgemiddelde $\\bar{Y}$.',
    ],
    explanation:
      'De **CLT** beschermt ons bij scheve data: niet de ruwe scores, maar de **steekproefgemiddelden $\\bar{Y}$** benaderen bij grote $n$ een normale verdeling rond $\\mu$.',
  },
  {
    id: 's2-ch0-03',
    chapterId: 'ch-0',
    question:
      'In een populatie is $\\mu = 50$ en $\\sigma = 18$. Bij $n = 36$ is de standaardfout van $\\bar{Y}$ gelijk aan $3.0$. Welke steekproefgrootte $n$ heb je nodig om die standaardfout te halveren naar **$1.5$**?',
    options: ['$n = 54$', '$n = 72$', '$n = 108$', '$n = 144$'],
    correctIndex: 3,
    optionExplanations: [
      'Bij $n = 54$ krijg je $18 / \\sqrt{54} \\approx 2.45$, wat nog ruim boven $1.5$ ligt. Je moet door de wortel altijd méér dan verdubbelen.',
      'Veel studenten denken intuïtief dat $2\\times$ zo veel mensen de fout halveert, maar $18 / \\sqrt{72} \\approx 2.12$. Omdat $n$ onder een wortel staat, halveert de fout pas bij $4\\times$ zoveel data.',
      'Bij $n = 108$ is $18 / \\sqrt{108} \\approx 1.73$. Je zit in de buurt, maar om exact door 2 te delen heb je factor $2^2 = 4$ keer de oorspronkelijke $n$ nodig.',
      'Spot on! Via $SE = \\sigma / \\sqrt{n}$ geldt $1.5 = 18 / \\sqrt{n} \\Rightarrow \\sqrt{n} = 12 \\Rightarrow n = 144$. Een $4\\times$ grotere steekproef halveert de standaardfout precies.',
    ],
    explanation:
      'Omdat $SE = \\sigma/\\sqrt{n}$ bevat de noemer een wortel: om de $SE$ te **halveren**, moet je $n$ **verviervoudigen** ($36 \\times 4 = 144$).',
  },
  {
    id: 's2-ch0-04',
    chapterId: 'ch-0',
    question:
      'Welke omschrijving vat het **universele toetssjabloon** uit College 0 het beste samen?',
    options: [
      '$(\\text{geschat effect} - \\text{nulwaarde}) / \\text{standaardfout}$',
      '$(\\text{nulwaarde} + \\text{geschat effect}) \\times \\text{steekproefgrootte}$',
      '$\\text{standaarddeviatie} / (\\text{geschat effect} - \\text{nulwaarde})$',
      '$\\text{kritieke waarde} \\pm (\\text{geschat effect} \\times \\text{standaardfout})$',
    ],
    correctIndex: 0,
    optionExplanations: [
      'Precies! Elke hypothesetoets meet hoe ver jouw schatting afligt van de nulwaarde, uitgedrukt in stapjes van normale toevalsruis ($SE$). Alleen de verdeling ($z, t, F$) en de formule voor $SE$ wisselen per toets.',
      'Het optellen van schatting en nulwaarde geeft geen afstand tussen data en $H_0$, en vermenigvuldigen met $n$ is niet het recept van een toetsingsgrootheid.',
      'Hier staan teller en noemer op hun kop en wordt $SD$ gebruikt in plaats van de standaardfout $SE$. Een groter effect hoort juist een grotere toetsingsgrootheid op te leveren.',
      'Dit lijkt een verhaspelde versie van de BHI-formule. Een betrouwbaarheidsinterval is `schatting ± (kritieke waarde × SE)` — niet met de kritieke waarde vooraan.',
    ],
    explanation:
      'Achter bijna elke toets in Stats1 en Stats2 zit één simpel idee: **$( \\text{estimate} - \\text{null value} ) / SE$** — signaal gedeeld door ruis.',
  },
  {
    id: 's2-ch0-05',
    chapterId: 'ch-0',
    question:
      'Een onderzoeker vindt bij een tweezijdige toets $p = 0.02$. Wat is de **juiste interpretatie** van deze $p$-waarde?',
    options: [
      'De kans dat de nulhypothese $H_0$ waar is bedraagt precies $2\\%$',
      'De kans dat de alternatieve hypothese $H_a$ waar is bedraagt precies $98\\%$',
      'Als $H_0$ waar zou zijn, is de kans op een minstens zo extreem resultaat door puur toeval $2\\%$',
      'In $2\\%$ van de proefpersonen in de steekproef was er geen effect van de interventie',
    ],
    correctIndex: 2,
    optionExplanations: [
      'Dit is de bekendste denkfout rond $p$-waarden! Een frequentistische $p$-waarde berekent de kans op de *data* gegeven $H_0$, nooit de kans op $H_0$ zelf.',
      'Je mag $1 - p$ niet lezen als de kans dat jouw eigen hypothese $H_a$ klopt; $p$ zegt niets direct over de waarheidskans van $H_a$ (daarvoor heb je Bayesiaanse statistiek nodig).',
      'Helemaal correct! De $p$-waarde meet steeds hoe verrassend jouw gevonden resultaat (of nog extremer) is *onder de aanname dat $H_0$ klopt*.',
      'Een $p$-waarde is geen percentage proefpersonen uit je dataset, maar een voorwaardelijke kans over herhaalde steekproeven onder $H_0$.',
    ],
    explanation:
      'De **$p$-waarde** is altijd $P(\\text{minstens zo extreem resultaat} \\mid H_0\\text{ is waar})$ — nooit de kans dat $H_0$ of $H_a$ waar is.',
  },
  {
    id: 's2-ch0-06',
    chapterId: 'ch-0',
    question:
      'Wanneer gebruik je bij het toetsen van één steekproefgemiddelde tegen een normscore $\\mu_0$ een **$z$-toets** in plaats van een **$t$-toets**?',
    options: [
      'Alleen wanneer de populatiegemiddelde $\\mu$ bekend is',
      'Alleen wanneer de werkelijke populatiestandaarddeviatie $\\sigma$ bekend is',
      'Zodra de steekproef kleiner is dan $n = 30$',
      'Zodra de steekproef-SD $s$ groter is dan het gemiddelde $\\bar{y}$',
    ],
    correctIndex: 1,
    optionExplanations: [
      'Als het echte populatiegemiddelde $\\mu$ al bekend was, hoefde je er geen hypothesetoets meer op uit te voeren! Bij een toets ken je alleen een getoetste nulwaarde $\\mu_0$.',
      'Precies! De $z$-toets vereist dat je de echte populatie-SD $\\sigma$ kent. Omdat dat in de praktijk bijna nooit zo is, schat je haar met $s$ en gebruik je de $t$-toets met $df = n - 1$.',
      'Juist niet: bij een kleine steekproef met onbekende $\\sigma$ heb je *extra* onzekerheid over $s$ en zijn de dikkere staarten van de $t$-verdeling extra hard nodig.',
      'Of $s$ groter of kleiner is dan $\\bar{y}$ bepaalt niets over de keuze tussen $z$ en $t$; het gaat uitsluitend om of je $\\sigma$ echt kent of schat uit je steekproef.',
    ],
    explanation:
      'Gebruik **$z$** uitsluitend als $\\sigma$ bekend is; zodra je $\\sigma$ vervangt door de steekproef-SD $s$, gebruik je de **$t$-verdeling** met $df = n - 1$.',
  },
  {
    id: 's2-ch0-07',
    chapterId: 'ch-0',
    question:
      'Je toetst één gemiddelde tegen normscore $\\mu_0 = 50$ met $n = 25$, $\\bar{y} = 54$ en $s = 10$. Wat zijn de **$t$-waarde** en het aantal **vrijheidsgraden ($df$)**?',
    options: [
      '$t = 0.40$ met $df = 25$',
      '$t = 10.00$ met $df = 24$',
      '$t = 2.00$ met $df = 25$',
      '$t = 2.00$ met $df = 24$',
    ],
    correctIndex: 3,
    optionExplanations: [
      'Hier is gedeeld door de ruwe SD $s = 10$ in plaats van door de standaardfout $SE = s/\\sqrt{n} = 10/5 = 2$. Bovendien is $df$ bij één groep $n - 1 = 24$, niet $25$.',
      'Bij $t = 10.00$ is per ongeluk $n = 25$ zelf gebruikt in plaats van $\\sqrt{25} = 5$ in de formule $SE = s/\\sqrt{n}$. De teller $(54-50)=4$ klopt wel.',
      'Je $t$-waarde $2.00$ klopt helemaal ($4 / 2 = 2.00$), maar je bent vergeten dat we één vrijheidsgraad verliezen door het schatten van het gemiddelde: $df = 25 - 1 = 24$.',
      'Helemaal goed! Eerst $SE = 10 / \\sqrt{25} = 2.0$, dan $t = (54 - 50) / 2.0 = 2.00$. Omdat je één steekproefgemiddelde schat, geldt $df = n - 1 = 24$.',
    ],
    explanation:
      '$SE = 10 / \\sqrt{25} = 2$, dus $t = (54 - 50) / 2 = \\mathbf{2.00}$ bij $df = 25 - 1 = \\mathbf{24}$.',
  },
  {
    id: 's2-ch0-08',
    chapterId: 'ch-0',
    question:
      'Welke aanpassing maakt de **foutmarge (*margin of error*)** van een betrouwbaarheidsinterval juist **groter** in plaats van kleiner?',
    options: [
      'Het betrouwbaarheidsniveau verhogen van $90\\%$ naar $99\\%$',
      'De steekproefgrootte vergroten van $n = 50$ naar $n = 200$',
      'Minder meetruis creëren waardoor de spreiding $SD$ daalt',
      'De betrouwbaarheid verlagen van $95\\%$ naar $90\\%$',
    ],
    correctIndex: 0,
    optionExplanations: [
      'Exact! Wil je $99\\%$ zekerheid in plaats van $90\\%$, dan moet je een breder net uitgooien. De kritieke waarde ($t^*$ of $z^*$) wordt flink groter en dus groeit de foutmarge.',
      'Meer deelnemers leveren meer informatie op, waardoor $SE = s/\\sqrt{n}$ halveert bij $4\\times$ zoveel data en de foutmarge juist flink *kleiner* wordt.',
      'Een kleinere spreiding $SD$ betekent dat mensen dichter bij elkaar liggen en er minder ruis is, wat de $SE$ en de foutmarge juist *smaller* maakt.',
      'Een lager zekerheidsniveau ($90\\%$ i.p.v. $95\\%$) betekent dat je iets meer risico neemt, waardoor de kritieke waarde daalt en het interval juist *smaller* wordt.',
    ],
    explanation:
      'De drie knoppen voor een *smallere* foutmarge zijn $C\\downarrow$, $n\\uparrow$ en $SD\\downarrow$. **Hogere $C$ ($90\\% \\to 99\\%$)** maakt het interval dus juist **breder**.',
  },
  {
    id: 's2-ch0-09',
    chapterId: 'ch-0',
    question:
      'Een onderzoeker berekent een 95%-BHI voor $\\mu$ op basis van $n = 64$ studenten en vindt een foutmarge van $4.0$ punt. Zij herhaalt de studie bij $n = 256$ studenten (met dezelfde $s$ en $C$). Hoe groot is de nieuwe foutmarge ongeveer?',
    options: ['$4.0$ punt', '$2.0$ punt', '$1.0$ punt', '$0.5$ punt'],
    correctIndex: 1,
    optionExplanations: [
      'De foutmarge blijft niet gelijk: door $n$ te vergroten van $64$ naar $256$ krijg je veel minder onzekerheid over het gemiddelde, via de factor $1/\\sqrt{n}$.',
      'Helemaal juist! De steekproef wordt $256 / 64 = 4\\times$ zo groot. Omdat $n$ onder de wortel staat, daalt de $SE$ (en dus de foutmarge) met factor $\\sqrt{4} = 2$: van $4.0$ naar $2.0$ punt.',
      'Om de foutmarge door $4$ te delen (naar $1.0$), zou je $n$ met $4^2 = 16$ moeten vermenigvuldigen ($n = 1024$), niet slechts met $4$.',
      'Een daling naar $0.5$ punt zou een $8\\times$ kleinere foutmarge zijn, waarvoor je maar liefst $64 \\times 8^2 = 4096$ studenten nodig zou hebben.',
    ],
    explanation:
      'Bij $4\\times$ zo grote steekproef ($64 \\to 256$) krimpt de foutmarge met factor $\\sqrt{4} = 2$, dus ongeveer **$2.0$ punt** (op een piepklein verschil in $t^*$ na).',
  },
  {
    id: 's2-ch0-10',
    chapterId: 'ch-0',
    question:
      'Je leest het volgende 95%-betrouwbaarheidsinterval voor een gemiddelde: $(12.4;\\; 18.6)$. Welke zin is **frequentistisch correct**?',
    options: [
      '95% van alle individuele proefpersonen scoort tussen $12.4$ en $18.6$',
      'Met 95% kans valt het volgende steekproefgemiddelde tussen $12.4$ en $18.6$',
      'Als we dit onderzoek heel vaak opnieuw doen, bevat ongeveer 95% van de berekende intervallen de echte $\\mu$',
      'De kans is 95% dat de echte $\\mu$ van de populatie in het volgende onderzoek verandert naar $(12.4;\\; 18.6)$',
    ],
    correctIndex: 2,
    optionExplanations: [
      'Verwar een BHI voor het *gemiddelde* niet met een bereik van losse personen! Een interval voor $\\mu$ is veel smaller dan de spreiding van alle individuele scores (die schat je met $\\bar{y} \\pm 2s$).',
      'Een 95%-BHI gaat over de onbekende populatieparameter $\\mu$, niet over de precieze kans dat een volgend steekproefgemiddelde in precies dit interval landt.',
      'Perfect verwoord! In de klassieke (frequentistische) statistiek slaat de 95% altijd op het herhalingsgedrag van de *methode*, terwijl $\\mu$ één vast getal is.',
      'De echte populatieparameter $\\mu$ verandert niet wanneer jij een nieuw onderzoek doet; alleen de steekproeven en de daaruit berekende intervallen schommelen per keer.',
    ],
    explanation:
      'De juiste frequentistische BHI-taal benadrukt dat **ongeveer 95% van herhaald geconstrueerde intervallen** de vaste waarde $\\mu$ zou bevatten.',
  },
  {
    id: 's2-ch0-11',
    chapterId: 'ch-0',
    question:
      'In de toetskeuze-roadmap uit College 0: welke combinatie van toetsen hoort bij **regressie**?',
    options: [
      '$t$-toets voor het hele model; $F$-toets voor één individuele helling',
      '$z$-toets voor het hele model; $\\chi^2$-toets voor één individuele helling',
      '$F$-toets voor één individuele helling; Fisher’s $Z$ voor het intercept',
      '$F$-toets voor de hele model-fit; $t$-toets voor één specifieke helling of intercept',
    ],
    correctIndex: 3,
    optionExplanations: [
      'Hier zijn de twee toetsen precies omgedraaid! Een $t$-toets toetst steeds één parameter per keer, terwijl de $F$-toets het model als geheel evalueert.',
      'Een $z$-toets gebruik je alleen bij bekende $\\sigma$ (of bij Fisher’s $Z$), en een $\\chi^2$-toets hoort bij categorische tabellen — geen van beide is de standaardtoets voor lineaire regressie.',
      'Fisher’s $Z$ hoort bij correlatie-inferentie (specifiek $H_0: \\rho = \\rho_0$ met $\\rho_0 \\neq 0$ en BHI’s voor $\\rho$), niet bij het toetsen van een regressie-intercept.',
      'Helemaal juist! De omnibus **$F$-toets** kijkt of het regressiemodel als geheel beter voorspelt dan $\\bar{y}$; een **$t$-toets** kijkt naar één losse parameter ($b_j$ of $b_0$).',
    ],
    explanation:
      'Bij regressie in Stats2: **$F$-toets** voor de gezamenlijke model-fit, en **$t$-toets** voor losse hellingen of het intercept.',
  },
  {
    id: 's2-ch0-12',
    chapterId: 'ch-0',
    question:
      'Je wilt bij een correlatieonderzoek de hypothese **$H_0: \\rho = 0.40$** toetsen tegen $H_a: \\rho > 0.40$. Welke aanpak hoort hierbij volgens College 0?',
    options: [
      'Fisher’s $Z$-transformatie uitvoeren en een $z$-toets met de hand berekenen',
      'De gewone $t$-toets voor correlatie gebruiken met $df = n - 2$',
      'Een One-Way ANOVA $F$-toets met $I = 2$ groepen uitvoeren',
      'Een $\\chi^2$-toets op de twee variabelen uitvoeren',
    ],
    correctIndex: 0,
    optionExplanations: [
      'Exact! Zodra de nulwaarde $\\rho_0$ afwijkt van $0$, is de verdeling van $r$ scheef en moet je zowel $r$ als $0.40$ met de hand omrekenen via Fisher’s $Z$ naar een normale $z$-toets.',
      'De klassieke $t$-toets voor correlatie ($t = r\\sqrt{n-2}/\\sqrt{1-r^2}$) geldt *uitsluitend* als de nulwaarde exact $0$ is, niet voor $0.40$.',
      'Een One-Way ANOVA vergelijkt gemiddelden van categorische groepen en kan geen correlatie tegen $0.40$ toetsen.',
      'Een $\\chi^2$-toets onderzoekt verbanden tussen categorische variabelen in kruistabellen, niet een Pearson-correlatie $\\rho$ tegen $0.40$.',
    ],
    explanation:
      'Bij $H_0: \\rho = 0$ mag de **$t$-toets**; zodra **$\\rho_0 \\neq 0$** (zoals $0.40$) móét je overstappen op **Fisher’s $Z$ ($z$-toets)**.',
  },
  {
    id: 's2-ch0-13',
    chapterId: 'ch-0',
    question:
      'In **ANOVA** vergelijk je het gemiddelde van vier therapievormen. Welke toets gebruik je om (a) te kijken of *ergens* een verschil zit, en (b) een specifiek contrast tussen twee therapieën te toetsen?',
    options: [
      '(a) $t$-toets; (b) $F$-toets',
      '(a) $F$-toets; (b) $t$-toets',
      '(a) Fisher’s $Z$-toets; (b) $z$-toets',
      '(a) $z$-toets; (b) $\\chi^2$-toets',
    ],
    correctIndex: 1,
    optionExplanations: [
      'Omgedraaid! Je begint met de omnibus $F$-toets om te kijken of er überhaupt verschil tussen de groepsgemiddelden is, en gebruikt daarna een $t$-toets voor een gericht contrast.',
      'Klopt helemaal! De **$F$-toets** test de totale model-fit over alle vier groepen samen; een **$t$-toets** (met $df = DFE$ en eventueel Bonferroni) test specifieke paren of contrasten.',
      'Fisher’s $Z$-toets gebruik je voor correlatiecoëfficiënten $\\rho$, niet voor het vergelijken van groepsgemiddelden in een ANOVA.',
      'De $\\chi^2$-toets is bedoeld voor proporties en kruistabellen, niet voor contrasten tussen kwantitatieve groepsgemiddelden.',
    ],
    explanation:
      'Onthoud de ANOVA-roadmap: **omnibus = $F$-toets**, **specifiek paar of contrast = $t$-toets**.',
  },
  {
    id: 's2-ch0-14',
    chapterId: 'ch-0',
    question:
      'Je voert een **pooled two-sample $t$-test** uit met $n_1 = 18$ deelnemers in groep 1 en $n_2 = 24$ deelnemers in groep 2. Hoeveel vrijheidsgraden ($df$) heeft deze toets?',
    options: ['$df = 42$', '$df = 41$', '$df = 40$', '$df = 17$'],
    correctIndex: 2,
    optionExplanations: [
      'Bij $df = 42 = n_1 + n_2$ ben je vergeten dat je uit de data zowel $\\bar{y}_1$ als $\\bar{y}_2$ hebt moeten schatten.',
      'Een veelvoorkomende valkuil! $n_1 + n_2 - 1 = 41$ trekt maar één vrijheidsgraad af, maar bij twee groepen schat je *twee* gemiddelden.',
      'Helemaal goed! Voor de pooled $t$-test geldt $df = n_1 + n_2 - 2 = 18 + 24 - 2 = 40$ (één vrijheidsgraad kwijt per groepsgemiddelde).',
      '$17 = n_1 - 1$ hoort alleen bij de kleinste groep afzonderlijk (of als conservatieve benadering voor ongelijke varianties), niet bij de pooled $t$-test.',
    ],
    explanation:
      'Bij de **pooled two-sample $t$-test** schat je twee groepsgemiddelden, dus verlies je 2 vrijheidsgraden: $df = n_1 + n_2 - 2 = \\mathbf{40}$.',
  },
  {
    id: 's2-ch0-15',
    chapterId: 'ch-0',
    question:
      'Voor een pooled $t$-test heb je twee groepen: groep 1 ($n_1 = 12, s_1 = 4$) en groep 2 ($n_2 = 22, s_2 = 6$). Hoe groot is de **gepoolde standaarddeviatie $s_p$**?',
    options: ['$s_p = 4.65$', '$s_p = 5.00$', '$s_p = 5.20$', '$s_p = 5.40$'],
    correctIndex: 3,
    optionExplanations: [
      'Dit ligt te dicht bij groep 1 ($s_1 = 4$), terwijl groep 2 bijna twee keer zo groot is en dus juist veel zwaarder moet meetellen in de gepoolde spreiding.',
      '$5.00$ is het gewone ongewogen gemiddelde $(4+6)/2$. Dat mag alleen als $n_1 = n_2$; hier telt groep 2 zwaarder mee én middel je *varianties* ($s^2$), niet ruwe SD’s.',
      'Bij $5.20$ lijkt het gewogen op de ruwe SD’s in plaats van op de varianties $s_1^2 = 16$ en $s_2^2 = 36$. In $s_p$ kwadrateer je altijd eerst en neem je aan het eind de wortel.',
      'Knap gerekend! $s_p = \\sqrt{\\frac{(11)(16) + (21)(36)}{32}} = \\sqrt{\\frac{176 + 756}{32}} = \\sqrt{29.125} = \\mathbf{5.40}$. Omdat groep 2 groter is, ligt $s_p$ duidelijk boven $5.00$.',
    ],
    explanation:
      'Middel altijd de **varianties**, gewogen naar $(n_i - 1)$: $s_p = \\sqrt{\\frac{11 \\times 16 + 21 \\times 36}{12 + 22 - 2}} = \\mathbf{5.40}$.',
  },
  {
    id: 's2-ch0-16',
    chapterId: 'ch-0',
    question:
      'In een geheugentaak scoren twee onafhankelijke groepen ($n_1 = 16, n_2 = 16$): $\\bar{y}_1 = 14.2$, $\\bar{y}_2 = 11.0$, met $s_p = 4.0$. Bereken de **$t$-toetsingsgrootheid** voor $H_0: \\mu_1 = \\mu_2$.',
    options: ['$t = 2.26$', '$t = 0.80$', '$t = 1.60$', '$t = 3.20$'],
    correctIndex: 0,
    optionExplanations: [
      'Uitstekend! Eerst $SE = 4.0\\sqrt{1/16 + 1/16} = 4.0\\sqrt{0.125} = 1.4142$. Dan $t = (14.2 - 11.0) / 1.4142 = \\mathbf{2.26}$ (bij $df = 30$).',
      'Bij $0.80$ heb je $(14.2 - 11.0) = 3.2$ gedeeld door $s_p = 4.0$ zelf, zonder te vermenigvuldigen met $\\sqrt{1/n_1 + 1/n_2}$.',
      'Hier is $SE = 4.0 \\times 0.5 = 2.0$ gebruikt (alsof het $\\sqrt{1/16}$ per groep opgeteld was i.p.v. $\\sqrt{1/16 + 1/16}$). Vergeet niet de breuken eerst *onder* de wortel op te tellen!',
      '$3.20$ is alleen het ruwe gemiddeldeverschil ($14.2 - 11.0$) in de teller — je moet dat altijd nog delen door de standaardfout $SE$.',
    ],
    explanation:
      '$SE = 4.0\\sqrt{1/16 + 1/16} = 1.4142 \\Rightarrow t = (14.2 - 11.0)/1.4142 = \\mathbf{2.26}$ bij $df = 30$.',
  },
  {
    id: 's2-ch0-17',
    chapterId: 'ch-0',
    question:
      'In de College 0-casus Sesamstraat (`POSTLET`) scoren jongens ($n_1=115, \\bar{y}_1=26.39$) en meisjes ($n_2=125, \\bar{y}_2=26.98$) met $s_p = 13.30$, wat $t = -0.34$ ($df = 238$) oplevert. Wat concludeer je?',
    options: [
      'Jongens scoren significant lager omdat de $t$-waarde negatief is',
      'Het verschil van $-0.59$ punt is nog geen halve standaardfout; we hebben geen bewijs dat jongens en meisjes verschillen',
      'Het verschil is praktisch groot, maar we hadden meer vrijheidsgraden nodig dan $238$',
      'Omdat $n_1 \\neq n_2$ is de $t$-waarde ongeldig en mag je geen conclusie trekken',
    ],
    correctIndex: 1,
    optionExplanations: [
      'Een minteken vertelt alleen de richting (jongens iets lager dan meisjes in *deze* steekproef), maar zegt niets over significantie. Daarvoor kijk je naar $|t|$: $0.34$ is piepklein.',
      'Precies! Met $SE = 1.719$ is $-0.59$ punt slechts $-0.34$ standaardfout van $0$ verwijderd — volkomen gewoon toeval, dus we verwerpen $H_0$ zeker niet.',
      'Een verschil van $0.59$ punt bij een SD van $13.30$ is juist piepklein (bijna $0.04$ SD!), en $df = 238$ is een heerlijk grote steekproef.',
      'De pooled two-sample $t$-test werkt prima bij ongelijke groepsgroottes ($115$ vs. $125$); de weging $(n_i - 1)$ in $s_p$ corrigeert daar netjes voor.',
    ],
    explanation:
      'Een $t$-waarde van **$-0.34$** betekent dat het geobserveerde verschil prima door toeval te verklaren is — er is **geen bewijs** voor een verschil tussen jongens en meisjes.',
  },
  {
    id: 's2-ch0-18',
    chapterId: 'ch-0',
    question:
      'Welke uitspraak over de relatie tussen de **pooled two-sample $t$-test** en **One-Way ANOVA** bij precies $I = 2$ onafhankelijke groepen klopt?',
    options: [
      'Ze geven verschillende $p$-waarden omdat ANOVA geen gelijke spreiding aanneemt',
      'One-Way ANOVA vereist bij 2 groepen een veel grotere steekproef om significant te worden',
      'Beide geven exact dezelfde tweezijdige conclusie via $F = t^2$',
      'De $t$-test geeft altijd een kleinere $p$-waarde omdat $df$ groter is',
    ],
    correctIndex: 2,
    optionExplanations: [
      'Beide methoden gaan juist uit van dezelfde aanname van gelijke populatievarianties ($\\sigma_1 = \\sigma_2$), en schatten die gemeenschappelijke spreiding met dezelfde gepoolde $s_p$.',
      'Helemaal niet: bij precies twee groepen zijn de twee toetsen wiskundig identiek, dus hun power en vereiste steekproefgrootte zijn precies gelijk.',
      'Helemaal juist! Bij 2 groepen zijn de tweezijdige $p$-waarden identiek en geldt exact $F = t^2$ (met teller-$df = 1$ en noemer-$df = n_1 + n_2 - 2$).',
      'De vrijheidsgraden van de $t$-test ($n_1+n_2-2$) en van de foutterm in ANOVA ($DFE = N - 2$) zijn precies hetzelfde, dus de tweezijdige $p$-waarden zijn ook identiek.',
    ],
    explanation:
      'Bij precies 2 groepen is One-Way ANOVA exact gelijk aan de tweezijdige pooled $t$-test: **$F = t^2$** en dezelfde $p$-waarde.',
  },
  {
    id: 's2-ch0-19',
    chapterId: 'ch-0',
    question:
      'In College 0 wordt alvast vooruitgekeken naar **credible intervals** (Bayesiaanse statistiek, H14). Wat is het verschil met een klassiek **frequentistisch betrouwbaarheidsinterval**?',
    options: [
      'Een frequentistisch BHI mag je altijd lezen als kans op $\\mu$, een credible interval niet',
      'Een credible interval is altijd exact twee keer zo smal als een frequentistisch BHI',
      'Een frequentistisch BHI gebruikt altijd de normale $z$-verdeling, een credible interval altijd $F$',
      'Bij een Bayesiaans credible interval mag je wél rechtstreeks spreken over de kans dat $\\theta$ in het interval ligt',
    ],
    correctIndex: 3,
    optionExplanations: [
      'Precies omgekeerd! Bij het frequentistische BHI is $\\mu$ vast en mag je géén kansuitspraak over $\\mu$ doen; pas in de Bayesiaanse wereld (H14) krijgt de parameter $\\theta$ een kansverdeling.',
      'Hoe breed een credible interval is hangt af van zowel de data als de prior, niet van een vaste factor 2 ten opzichte van het frequentistische interval.',
      'Het onderscheid gaat over hoe je onzekerheid en kans interpreteert (parameter vast vs. parameter met een posterior-verdeling), niet over $z$ versus $F$.',
      'Helemaal goed! Omdat de Bayesiaanse statistiek jouw onzekerheid over $\\theta$ als een echte posterior-kansverdeling modelleert, mag je bij een 95%-credible interval wél zeggen dat $\\theta$ met 95% kans in dat bereik ligt.',
    ],
    explanation:
      'Bewaar dit mooie contrast: frequentistisch = herhalingskans van de **methode**; Bayesiaans (*credible interval*) = rechtstreekse **kans op $\\theta$**.',
  },

  // =========================================================================
  // CHAPTER 2.5 — 2.5 Valkuilen bij Correlatie & Regressie  [20: 5/5/5/5]
  // =========================================================================
  {
    id: 'q-34',
    chapterId: 'ch-25',
    question:
      'Target stores (1990–1993) geeft een bijna perfecte lijn ($r^2 = 0.9992$). Toch zit de voorspelling voor 2008 er ruim 460 winkels naast. Welk fenomeen verklaart dit?',
    options: [
      'Restricted-range problem',
      'Extrapolatie buiten het bereik van de verzamelde data',
      'Common response',
      'Multicollineariteit',
    ],
    correctIndex: 1,
    optionExplanations: [
      'Restricted range gaat over een te smal bereik van $x$ waardoor een echt verband juist *verborgen* blijft. Hier was $r^2$ al bijna $1$, dus daar ligt het probleem niet.',
      'Precies! Zelfs een schitterende $r^2 = 0.9992$ tussen 1990 en 1993 zegt niets over 15 jaar verderop. Voorspellen ver buiten je gemeten $x$-bereik (**extrapolatie**) is altijd riskant.',
      'Common response betekent dat een derde variabele $z$ zowel $x$ als $y$ aanstuurt; dat verklaart niet waarom een rechte trendlijn 15 jaar later flink afwijkt.',
      'Multicollineariteit komt pas voor bij *meerdere* voorspellers die sterk met elkaar samenhangen; hier is er maar één voorspeller (het jaartal).',
    ],
    explanation:
      'Zelfs met $r^2 = 0.9992$ zijn voorspellingen ver buiten het oorspronkelijke $x$-bereik (**extrapolatie**) onbetrouwbaar.',
  },
  {
    id: 'q-35',
    chapterId: 'ch-25',
    question:
      'Onderwijsuitgaven: $\\hat{y} = 1.38017 + 2.82654x$. Texas heeft $x = 28.7$ en $y = 95.30$. Wat is het residu voor Texas?',
    options: ['$-10.18$', '$-12.80$', '$+82.50$', '$+12.80$'],
    correctIndex: 3,
    optionExplanations: [
      '$-10.18$ is het residu voor *Californië* ($x = 39.8, y = 103.70, \\hat{y} = 113.88$), niet voor Texas. Let dus goed op welke staat gevraagd wordt!',
      'Hier is het teken precies omgedraaid ($\\hat{y} - y$ in plaats van $y - \\hat{y}$). Onthoud het ezelsbruggetje *O − P* (**O**bserved minus **P**redicted).',
      '$82.50$ is de *voorspelde waarde* $\\hat{y}$ zelf, nog niet het residu. Je moet die voorspelling nog aftrekken van de werkelijke uitgave $95.30$.',
      'Helemaal goed! Eerst $\\hat{y} = 1.38017 + 2.82654(28.7) = 82.50$, daarna $e = y - \\hat{y} = 95.30 - 82.50 = \\mathbf{+12.80}$. Texas geeft dus meer uit dan voorspeld.',
    ],
    explanation:
      '$\\hat{y} = 1.38017 + 2.82654(28.7) = 82.50 \\Rightarrow e = 95.30 - 82.50 = \\mathbf{+12.80}$.',
  },
  {
    id: 'q-36',
    chapterId: 'ch-25',
    question:
      'Waarom kan een **invloedrijke observatie** (*influential observation*) in regressie een **klein residu** hebben?',
    options: [
      'Omdat OLS en $r$ resistent zijn tegen uitschieters',
      'Omdat een outlier in de $x$-richting de regressielijn naar zichzelf toe trekt',
      'Omdat alleen $y$-outliers residuen hebben',
      'Omdat de som van residuen altijd 1 is',
    ],
    correctIndex: 1,
    optionExplanations: [
      'Juist niet! Zowel Pearson’s $r$ als de kleinste-kwadratenlijn (OLS) zijn *niet resistent*: ze laten zich heel makkelijk meesleuren door extreme punten.',
      'Exact de wipwap-intuïtie! Een extreem punt aan de rand van de $x$-as (zoals Subject 18) trekt de lijn als een hefboom naar zich toe, waardoor zijn eigen verticale fout kunstmatig klein lijkt.',
      'Elke observatie — ook een $x$-outlier — heeft een residu $e_i = y_i - \\hat{y}_i$. Het verschil is alleen dat een $y$-outlier een *groot* residu heeft en een invloedrijke $x$-outlier vaak een *klein*.',
      'De som (en het gemiddelde) van alle residuen in een OLS-regressie is altijd exact $0$, niet $1$.',
    ],
    explanation:
      'Een punt extreem op de $x$-as fungeert als hefboom en trekt de lijn naar zich toe; test invloed altijd met *leaving one out*!',
  },
  {
    id: 'q-37',
    chapterId: 'ch-25',
    question:
      'Hoe verhoudt een correlatie berekend op **groepsgemiddelden** (*averaged data*) zich doorgaans tot dezelfde correlatie op **individuele data**?',
    options: [
      'Die is vrijwel altijd hoger',
      'Die is vrijwel altijd lager',
      'Die is altijd exact gelijk',
      'Die wordt altijd negatief',
    ],
    correctIndex: 0,
    optionExplanations: [
      'Precies! Door per groep of leeftijdsmaand gemiddelden te nemen, wordt alle persoonlijke spreiding binnen groepen weggemiddeld — waardoor de puntenwolk veel strakker lijkt en $r$ flink stijgt.',
      'Het effect werkt juist de andere kant op: *individuele* data hebben meer spreiding en dus een *lagere* correlatie dan groepsgemiddelden.',
      'Alleen in het onwaarschijnlijke geval dat iedereen binnen elke groep exact dezelfde score had, zouden de correlaties gelijk zijn. In de praktijk stijgt $r$ op gemiddelden bijna altijd.',
      'Middelen draait de richting van een verband niet om; het haalt alleen ruis binnen groepen weg, waardoor de *sterkte* $|r|$ meestal kunstmatig hoger uitvalt.',
    ],
    explanation:
      'Gemiddelden middelen individuele spreiding weg, waardoor correlaties op *averaged data* meestal flink **hoger** uitvallen.',
  },
  {
    id: 'q-38',
    chapterId: 'ch-25',
    question:
      'Je onderzoekt leeftijd vs. leesvaardigheid, maar alleen bij leerlingen uit **één leerjaar**, en vindt bijna geen verband. Hoe heet dit?',
    options: [
      'Simpson’s paradox',
      'Restricted-range problem',
      'Extrapolatie',
      'Optional stopping',
    ],
    correctIndex: 1,
    optionExplanations: [
      'Simpson’s paradox treedt op wanneer de *richting* van een verband binnen subgroepen volledig omkeert ten opzichte van het totaalplaatje — niet wanneer $x$ nauwelijks varieert.',
      'Precies! Doordat alle leerlingen in één leerjaar bijna even oud zijn, is het bereik van $x$ te smal (**restricted-range problem**) om het echte verband over meerdere leeftijden te zien.',
      'Extrapolatie is precies het omgekeerde risico: voorspellen *ver buiten* het bereik van je gemeten $x$-waarden.',
      'Optional stopping is een twijfelachtige onderzoekspraktijk waarbij je steeds tussendoor naar de $p$-waarde kijkt en stopt zodra het significant is.',
    ],
    explanation:
      'Een smal bereik van de verklarende variabele ($x$) verzwakt het zichtbare verband (**restricted-range problem**).',
  },
  {
    id: 'q-50',
    chapterId: 'ch-25',
    question:
      'Welke combinatie van **detectieregels** uit College 4 klopt voor (a) een verticale $y$-outlier en (b) een *influential observation* in regressie?',
    options: [
      '(a) Cook’s distance > 1; (b) standardized residual > 3 of < -3',
      '(a) standardized residual > 3 of < -3; (b) Cook’s distance > 1',
      '(a) standardized residual > 1; (b) Cook’s distance > 3',
      '(a) R² > 0.5; (b) |r| > 0.8',
    ],
    correctIndex: 1,
    optionExplanations: [
      'Hier heb je de twee vuistregels precies verwisseld! Gestandaardiseerde residuen sporen verticale afwijkingen ($y$-outliers) op; Cook’s distance meet invloed op de hele regressielijn.',
      'Helemaal juist! Een punt dat verder dan 3 SD boven of onder de lijn ligt ($|z_e| > 3$) is een verticale $y$-outlier; een **Cook’s distance $> 1$** signaleert een invloedrijke observatie.',
      'De grenswaarden zijn hier verwisseld en te extreem: $|z_e| > 1$ komt bij een normale verdeling in zo’n $32\\%$ van de gevallen voor en is dus helemaal geen outlier!',
      '$R^2$ en $|r|$ zijn maten voor hoe sterk het verband in de *hele* dataset is; ze wijzen geen afzonderlijke uitschieter of invloedrijke observatie aan.',
    ],
    explanation:
      'Verticale $y$-outliers geven grote residuen (**$|z_e| > 3$**); invloedrijke punten spoor je op met **Cook’s distance $> 1$**.',
  },
  {
    id: 'q-61',
    chapterId: 'ch-25',
    question:
      'In `hate_crimes.csv` heeft DC een gestandaardiseerd residu van **$4.571$** en `Cook’s D = 4.86`. Hoeveel procent valt bij een normale verdeling buiten $\\pm 3$ SD (68-95-99.7-regel)?',
    options: ['$0.03\\%$', '$0.3\\%$', '$5\\%$', '$1\\%$'],
    correctIndex: 1,
    optionExplanations: [
      'Let op — dat is de bekende typfout in het officiële Practicum 4-antwoordenblad! $0.03\\%$ is een factor 10 te klein, want $100\\% - 99.7\\% = 0.3\\%$, niet $0.03\\%$.',
      'Helemaal scherp! Volgens de 68-95-99.7-regel valt $99.7\\%$ binnen $\\pm 3$ SD, dus blijft er **$0.3\\%$** (exact $0.27\\%$) over voor de beide staarten samen.',
      '$5\\%$ valt buiten $\\pm 2$ SD (100% − 95% = 5%), niet buiten $\\pm 3$ SD. Dat is dus de vuistregel voor $|z| > 2$, niet voor $|z| > 3$.',
      '$1\\%$ komt niet uit de 68-95-99.7-regel; het is ongeveer $3\\times$ te groot voor wat er buiten $\\pm 3$ SD valt ($0.3\\%$).',
    ],
    explanation:
      '$100\\% - 99.7\\% = \\mathbf{0.3\\%}$ (exact $0.27\\%$). Let op de typfout `0.03%` in het officiële Practicum 4-antwoordenblad!',
  },
  {
    id: 's2-ch25-01',
    chapterId: 'ch-25',
    question:
      'In Example 2.31 (Target Stores) wordt de rechte lijn $\\hat{y} = -88{,}136 + 44.5x$ geschat over 1990–1993. Wat voorspelt deze lijn voor het jaar **$x = 2008$** (terwijl er in werkelijkheid `1682` winkels waren)?',
    options: [
      '$1220$ winkels (ruim $460$ te laag)',
      '$1682$ winkels (exact goed dankzij $r^2 = 0.9992$)',
      '$2144$ winkels (ruim $460$ te hoog)',
      '$44.5$ winkels per jaar extra, dus $668$ winkels',
    ],
    correctIndex: 0,
    optionExplanations: [
      'Precies! $-88{,}136 + 44.5 \\times 2008 = -88{,}136 + 89{,}356 = \\mathbf{1220}$ winkels. Dat zit er $1682 - 1220 = 462$ winkels naast — het perfecte bewijs dat extrapolatie riskant is.',
      'Een hoge $r^2$ garandeert nooit een perfecte voorspelling 15 jaar buiten het gemeten bereik; in werkelijkheid groeide Target sneller dan lineair.',
      'Hier is de voorspellingsfout $462$ de verkeerde kant op gezet ($1682 + 462$). De lijn over 1990–1993 onderschatte de latere groei juist flink.',
      '$44.5 \\times 15 = 667.5$ rekent alleen de groei over 15 jaar uit vanaf 0, maar vergeet het startaantal winkels in 1993 mee te nemen.',
    ],
    explanation:
      '$-88{,}136 + 44.5(2008) = \\mathbf{1220}$ winkels — **462 winkels onder** de werkelijke $1682$, puur door extrapolatie.',
  },
  {
    id: 's2-ch25-02',
    chapterId: 'ch-25',
    question:
      'Onderwijsuitgaven per staat: $\\hat{y} = 1.38017 + 2.82654x$. **Californië** heeft $x = 39.8, y = 103.70$ en **Texas** heeft $x = 28.7, y = 95.30$. Welke staat wijkt qua absolute afwijking **het sterkst** af van de regressielijn?',
    options: [
      'Californië, want $e_{\\text{CA}} = -10.18$ ligt onder de lijn',
      'Beide wijken exact even sterk af van de lijn',
      'Texas, want $|+12.80| > |-10.18|$',
      'Dat kun je niet zien zonder de correlatie $r$ te kennen',
    ],
    correctIndex: 2,
    optionExplanations: [
      'Californië heeft inderdaad een negatief residu ($103.70 - 113.88 = -10.18$), maar de grootte van de afwijking meet je met de absolute waarde: $|-10.18| = 10.18$ is kleiner dan $12.80$.',
      'Beide staten wijken duidelijk af, maar hun residuen zijn niet even groot: Californië zit $10.18$ onder de lijn en Texas $12.80$ erboven.',
      'Helemaal goed! Bij afwijking van de lijn kijk je naar $|e_i|$ zonder op het plus- of minteken te letten: Texas ($12.80$) zit verder weg dan Californië ($10.18$).',
      'Je hebt $r$ helemaal niet nodig om residuen te vergelijken; je trekt simpelweg $\\hat{y}_i$ af van $y_i$ voor beide staten.',
    ],
    explanation:
      'Californië heeft $e = -10.18$ en Texas heeft $e = +12.80$. Omdat $|12.80| > |-10.18|$, wijkt **Texas** sterker af.',
  },
  {
    id: 's2-ch25-03',
    chapterId: 'ch-25',
    question:
      'Wat betekent het in een regressieanalyse als een observatie een **positief residu** ($e_i = +6.4$) heeft?',
    options: [
      'De echte score ligt $6.4$ onder de lijn; het model overschatte de uitkomst',
      'De correlatie $r$ in de dataset moet positief zijn',
      'De observatie heeft automatisch een Cook’s distance boven de $1$',
      'De echte score ligt $6.4$ boven de lijn; het model voorspelde $6.4$ te laag',
    ],
    correctIndex: 3,
    optionExplanations: [
      'Precies omgekeerd: als de echte score *onder* de lijn ligt, is $y_i < \\hat{y}_i$ en dus is het residu $e_i = y_i - \\hat{y}_i$ juist *negatief*.',
      'Een positief residu komt net zo goed voor bij een negatieve correlatie; het teken van $e_i$ zegt alleen iets over één stip ten opzichte van de lijn.',
      'Of $6.4$ extreem of invloedrijk is hangt helemaal af van de meetschaal van $y$ (en de positie op de $x$-as), niet van het plusteken.',
      'Precies! Via $e_i = y_i - \\hat{y}_i = +6.4$ ligt de echte waarneming $y_i$ precies $6.4$ eenheden *boven* onze voorspelling $\\hat{y}_i$.',
    ],
    explanation:
      'Met $e_i = y_i - \\hat{y}_i$: **positief residu = stip boven de lijn** (model voorspelde te laag).',
  },
  {
    id: 's2-ch25-04',
    chapterId: 'ch-25',
    question:
      'Je berekent met de hand de residuen van een OLS-regressie met $n = 5$ datapunten. De eerste vier zijn $+3.2$, $-1.5$, $-4.1$ en $+0.8$. Wat **moet** het vijfde residu zijn?',
    options: ['$+1.6$', '$-1.6$', '$+3.2$', '$0.0$'],
    correctIndex: 0,
    optionExplanations: [
      'Helemaal scherp! De som van de eerste vier is $3.2 - 1.5 - 4.1 + 0.8 = -1.6$. Omdat $\\sum e_i = 0$, moet het vijfde residu exact **$+1.6$** zijn om alles in balans te brengen.',
      'Met $-1.6$ zou de totale som $-3.2$ worden in plaats van $0$. Vergeet niet het teken om te klappen om de som weer op $0$ uit te laten komen.',
      '$+3.2$ is het dubbele van wat er nodig is; dan kom je op een totale som van $+1.6$ in plaats van $0$.',
      'Het vijfde residu is alleen $0.0$ als de andere vier elkaar al exact tot $0$ opheffen, maar hier is hun som $-1.6$.',
    ],
    explanation:
      'Een heerlijke zelfcontrole: bij OLS geldt altijd $\\sum e_i = 0$. Omdat de eerste vier optellen tot $-1.6$, moet het vijfde **$+1.6$** zijn.',
  },
  {
    id: 's2-ch25-05',
    chapterId: 'ch-25',
    question:
      'In een residuplot ($e_i$ op de $y$-as tegen $x$ op de $x$-as) zie je een duidelijke **boog/U-vorm**: links positieve residuen, in het midden negatieve, en rechts weer positieve. Welke conclusie trek je?',
    options: [
      'De normale verdeling van $x$ is geschonden',
      'De spreiding neemt toe naarmate $x$ groter wordt (trechtervorm)',
      'Het echte verband tussen $x$ en $y$ is krom (niet-lineair), dus een rechte lijn past slecht',
      'Een rechte lijn past uitstekend omdat er plusjes en minnetjes te zien zijn',
    ],
    correctIndex: 2,
    optionExplanations: [
      'De residuplot controleert helemaal niet of $x$ normaal verdeeld is (wat ook geen aanname van regressie is!).',
      'Een trechtervorm (waaier) herken je aan *toenemende verticale spreiding* van links naar rechts — een boog of U-vorm duidt juist op kromming.',
      'Precies! Een systematische boog (*Fig. 2.26b*) laat zien dat de rechte lijn eerst te laag, dan te hoog, en dan weer te laag zit: het werkelijke verband is krom.',
      'Ook een kromme relatie heeft evenveel plus- als min-residuen (de som is altijd 0!), maar een *patroon* in de residuplot betekent altijd dat de rechte lijn iets mist.',
    ],
    explanation:
      'Een boog of U-vorm in de residuplot is het klassieke signaal van **niet-lineariteit**: een rechte lijn schiet systematisch mis.',
  },
  {
    id: 's2-ch25-06',
    chapterId: 'ch-25',
    question:
      'Je tekent een residuplot en ziet dat de punten bij lage $x$ heel dicht rond $0$ zitten, maar bij hoge $x$ heel ver naar boven en beneden **uitwaaieren** (trechtervorm). Wat betekent dit?',
    options: [
      'De residuen zijn perfect normaal verdeeld rond $0$',
      'De puntenwolk toont precies het ideale patroon zonder waarschuwingssignalen',
      'De variabele $x$ heeft een restricted-range problem',
      'De spreiding is niet constant; voorspellingen worden onbetrouwbaarder bij hogere $x$',
    ],
    correctIndex: 3,
    optionExplanations: [
      'Normaliteit check je met een Q-Q-plot (normale kwantielplot), niet aan de vorm van een uitwaaierende residuplot.',
      'Het ideale patroon (*Fig. 2.26a*) is een overal even dikke, willekeurige band rond $0$ — een trechtervorm (*Fig. 2.26c*) is juist een duidelijk waarschuwingssignaal.',
      'Een trechter gaat over veranderende *spreiding in de $y$-richting* per $x$-waarde, niet over een te smal bereik van $x$ zelf.',
      'Juist! Bij deze niet-constante spreiding (heteroscedasticiteit) klopt één vaste modelstandaardfout $s$ niet meer over het hele bereik van $x$.',
    ],
    explanation:
      'Een **trechtervorm** (*Fig. 2.26c*) wijst op **niet-constante spreiding**: de nauwkeurigheid van voorspellingen verschilt over het bereik van $x$.',
  },
  {
    id: 's2-ch25-07',
    chapterId: 'ch-25',
    question:
      'In de normale kwantielplot van de residuen voor onderwijsuitgaven (*Example 2.34*) zorgen vier grote staten (**CA, TX, FL, NY**) voor een duidelijke kromming. Wat doe je met deze vier staten?',
    options: [
      'Je laat ze eerlijk in de analyse staan en benoemt ze in je verslag, omdat het echte, kloppende data zijn',
      'Je verwijdert ze altijd meteen zodat je residuplot mooi recht wordt',
      'Je vervangt hun waarden door het gemiddelde van de andere 46 staten',
      'Je verandert hun uitgaven door er een willekeurig getal bij op te tellen',
    ],
    correctIndex: 0,
    optionExplanations: [
      'Precies de belangrijkste les uit Example 2.34! Datapunten die geen typ- of meetfout zijn gooi je **nooit** stiekem weg; je rapporteert ze transparant (en vergelijkt eventueel mét en zonder).',
      'Kloppende datapunten verwijderen alleen om een mooier plaatje of betere $p$-waarde te krijgen is een ernstige twijfelachtige onderzoekspraktijk (QRP).',
      'Echte waarnemingen overschrijven met een gemiddelde vervalst de werkelijke spreiding en verbergt juist belangrijke informatie over grote staten.',
      'Het kunstmatig aanpassen van legitieme data is ronduit datamanipulatie en hoort uiteraard nooit thuis in wetenschappelijk onderzoek.',
    ],
    explanation:
      'Echte, kloppende datapunten zoals CA, TX, FL en NY **gooi je nooit zomaar weg** — je laat ze zien en bespreekt hun invloed eerlijk.',
  },
  {
    id: 's2-ch25-08',
    chapterId: 'ch-25',
    question:
      'In de diabetesstudie ($n = 18$, Examples 2.35–2.36) is **Subject 15** een uitschieter in **$y$** en **Subject 18** een uitschieter in **$x$** (dicht bij de verlengde lijn). Wat gebeurt er met $r$ als je ze ieder apart weglaat?',
    options: [
      'Weglaten van Subject 15 verlaagt $r$; weglaten van Subject 18 verhoogt $r$',
      'Beide veranderen $r$ helemaal niet, omdat $r$ resistent is',
      'Weglaten van Subject 15 verhoogt $r$; weglaten van Subject 18 verlaagt $r$',
      'Weglaten van zowel Subject 15 als Subject 18 maakt $r$ altijd negatief',
    ],
    correctIndex: 2,
    optionExplanations: [
      'Precies omgedraaid! Een $y$-outlier dwarsboomt de rechte lijn en *verzwakt* $r$, terwijl een verre $x$-outlier op de lijn het bereik uitrekt en $r$ juist *kunstmatig opblaast*.',
      'Zowel Pearson’s $r$ als de regressielijn zijn juist *niet resistent*: het weglaten van één zo’n punt kan $r$ flink verschuiven.',
      'Helemaal scherp! Subject 15 (ver boven de lijn) verstoort het rechte patroon, dus zonder hem **stijgt $r$**. Subject 18 (helemaal rechts op de lijn) rekt het patroon op, dus zonder hem **daalt $r$**.',
      'Het teken van een sterk positief verband klapt niet ineens om naar negatief door het weglaten van één enkele observatie.',
    ],
    explanation:
      'Test invloed altijd via ***leaving one out***: Subject 15 ($y$-outlier) verzwakt $r$; Subject 18 ($x$-outlier) rekt het patroon uit en versterkt $r$!',
  },
  {
    id: 's2-ch25-09',
    chapterId: 'ch-25',
    question:
      'Uit de data blijkt dat in huishoudens een hogere gasrekening samengaat met een lagere elektriciteitsrekening. Een onderzoeker concludeert dat “gas het elektriciteitsverbruik omlaag drukt”. Welke valkuil is dit?',
    options: [
      'Extrapolatie buiten de steekproef',
      'Restricted-range problem',
      'Omgekeerd residu',
      'Een lurking variable (het seizoen) die een nonsense correlation veroorzaakt',
    ],
    correctIndex: 3,
    optionExplanations: [
      'Er wordt hier helemaal niet buiten het gemeten bereik voorspeld; de fout zit in het negeren van een verborgen derde factor.',
      'Bij restricted range is er juist *bijna geen* correlatie zichtbaar door te weinig variatie in $x$; hier is er juist een schijnbaar verband.',
      'Een residu is de verticale afstand van één punt tot de lijn en verklaart geen inhoudelijke schijncorrelatie tussen twee energierekeningen.',
      'Spot on! In *Example 2.38* stuurt het **seizoen** (winter vs. zomer) beide rekeningen aan. Een verband tussen $x$ en $y$ zonder de *lurking variable* te zien heet een *nonsense correlation*.',
    ],
    explanation:
      'Het **seizoen** is een klassieke *lurking variable* (*Example 2.38*) die beide rekeningen beïnvloedt en een schijnverband oproept.',
  },
  {
    id: 's2-ch25-10',
    chapterId: 'ch-25',
    question:
      'Je wilt met **echte data** zien of de *gemiddelde* lengte per leeftijdsmaand even sterk correleert met leeftijd als de lengte van *individuele* kinderen. Wat verwacht je?',
    options: [
      'De correlatie op groepsgemiddelden ligt dicht bij $r = 1$, veel hoger dan die op losse kinderen',
      'De correlatie op individuele kinderen ligt dicht bij $r = 1$, omdat er meer datapunten zijn',
      'Beide correlaties zijn exact gelijk aan elkaar',
      'De correlatie op groepsgemiddelden is altijd dicht bij $0$',
    ],
    correctIndex: 0,
    optionExplanations: [
      'Precies! Op gemiddelden verdwijnen de verschillen tussen lange en korte leeftijdgenoten, waardoor alle stippen strak op een lijn komen te liggen. Plak die hoge $r$ dus nooit op één kind!',
      'Meer datapunten zorgen niet voor een hogere correlatie; losse kinderen verschillen flink in lengte bij dezelfde leeftijd, dus de puntenwolk is daar juist veel dikker.',
      'Omdat het wegmiddelen alle variatie binnen leeftijdsmaanden verwijdert, is de correlatie op gemiddelden bijna altijd flink hoger.',
      'De gemiddelde lengte stijgt heel gestaag met elke leeftijdsmaand, dus de correlatie op gemiddelden is juist extreem hoog (dicht bij $+1$).',
    ],
    explanation:
      'Correlaties op **averaged data** middelen persoonlijke variatie weg en vallen daarom kunstmatig **veel hoger** uit dan correlaties op individuen.',
  },
  {
    id: 's2-ch25-11',
    chapterId: 'ch-25',
    question:
      'Welke gouden **praktijktest** raadt Hoofdstuk 2.5 aan om zeker te weten of een verdacht punt écht *influential* is?',
    options: [
      'Controleren of het punt op een positieve $y$-waarde ligt',
      'Alleen kijken of $|e_i|$ groter is dan het gemiddelde residu $\\bar{e}$',
      'De regressie één keer mèt en één keer zónder het verdachte punt uitrekenen (*leaving one out*)',
      'De variabele $x$ vervangen door de rangnummers van de proefpersonen',
    ],
    correctIndex: 2,
    optionExplanations: [
      'Het teken van de $y$-waarde zegt helemaal niets over invloed op de helling, het intercept of de correlatie $r$.',
      'Omdat $\\bar{e}$ altijd exact $0$ is, ligt ongeveer de helft van *alle* datapunten boven $0$ — dat wijst op geen enkele manier invloedrijke punten aan.',
      'Precies! **Leaving one out** laat je direct zien hoeveel de helling, het intercept en $r$ echt verschuiven als je dat ene punt weglaat (ook bij een $x$-outlier met klein residu!).',
      'Rangnummers veranderen je analyse in een niet-parametrische rangtoets, maar beantwoorden niet hoeveel invloed één specifiek punt op jouw OLS-lijn heeft.',
    ],
    explanation:
      'Met ***leaving one out*** (analyse mét vs. zonder het punt) zie je meteen of een verdacht punt de lijn echt versleept.',
  },
  {
    id: 's2-ch25-12',
    chapterId: 'ch-25',
    question:
      'In Practicum 4 (`hate_crimes.csv`) bekijk je de regressie van `hate_crimes_per_100k_splc` op `gini_index`. Welke observatie overschrijdt in JASP **beide** grenzen (`|z_e| > 3` én `Cook’s D > 1`)?',
    options: [
      'Californië (grootste staat)',
      'Texas (hoogste residu in Example 2.32)',
      'Er is geen enkele observatie die beide grenzen overschrijdt',
      'District of Columbia (Washington D.C.), met $z_e = 4.571$ en `Cook’s D = 4.86`',
    ],
    correctIndex: 3,
    optionExplanations: [
      'Californië was een opvallende staat in *Example 2.34* (onderwijsuitgaven), niet de extreme uitschieter in de `hate_crimes.csv`-dataset van Practicum 4.',
      'Texas had het grootste absolute residu in *Example 2.32* (onderwijsuitgaven), niet in het practicum over haatmisdrijven.',
      'In `hate_crimes.csv` springt er juist wél precies één observatie heel opvallend uit wanneer je `Casewise diagnostics` aanvinkt in JASP.',
      'Helemaal goed! Washington D.C. (observatie 9) is zowel een zware verticale outlier ($4.571 > 3$) als zeer invloedrijk (`4.86`, bijna $5\\times$ boven de grens van $1$).',
    ],
    explanation:
      'In Practicum 4 is **Washington D.C.** de enige uitschieter boven beide grenzen: gestandaardiseerd residu **$4.571$** en **Cook’s D = $4.86$**.',
  },
  {
    id: 's2-ch25-13',
    chapterId: 'ch-25',
    question:
      'Wat is het verschil in een residuplot tussen een **goede rechte fit** en een **aanwijzing voor een probleem**?',
    options: [
      'Bij een goede fit vormen de residuen een willekeurige, overal even dikke wolk rond $0$ zonder patroon',
      'Bij een goede fit stijgen de residuen netjes in een kaarsrechte diagonale lijn omhoog',
      'Bij een goede fit zijn alle residuen strikt positief ($> 0$)',
      'Bij een goede fit waaieren de residuen bij hogere $x$ zo breed mogelijk uit',
    ],
    correctIndex: 0,
    optionExplanations: [
      'Precies! *Fig. 2.26a*: als een rechte lijn alle echte structuur al heeft gevangen, blijft er alleen gelijkmatige, willekeurige ruis over rond de lijn $e = 0$.',
      'Als residuen nog een stijgende lijn vormen, zit er nog een systematisch verband in de foutjes — dat hoort bij een correcte OLS-regressie niet eens te kunnen gebeuren.',
      'Omdat $\\sum e_i = 0$ is het wiskundig onmogelijk dat alle residuen positief zijn; plusjes en minnetjes heffen elkaar altijd op.',
      'Uitwaaieren bij hogere $x$ is precies de *trechtervorm* (*Fig. 2.26c*), een teken dat de constante-spreidingaanname wordt geschonden.',
    ],
    explanation:
      'In een residuplot hoop je op **saaiheid**: een willekeurige, gelijkmatig dikke wolk rond **$0$** zonder kromming, trechter of uitschieters.',
  },

  // =========================================================================
  // CHAPTER 2.7 — 2.7 De Vraag naar Causaliteit  [20 questions: 5/5/5/5]
  // =========================================================================
  {
    id: 'q-39',
    chapterId: 'ch-27',
    question:
      'In de gas- en elektriciteitsrekening van een huishouden veroorzaakt het **seizoen** ($z$) zowel hoge gasrekeningen ($x$) als lage elektriciteitsrekeningen ($y$). Hoe heet deze relatie?',
    options: ['Directe causaliteit', 'Common response', 'HARKing', 'Plafond-effect'],
    correctIndex: 1,
    optionExplanations: [
      'Bij directe causaliteit zou verandering in $x$ (gas) rechtstreeks $y$ (stroom) veroorzaken. Hier veroorzaakt het seizoen ($z$) juist allebei tegelijk.',
      'Precies! Bij **common response** ($x \\leftarrow z \\rightarrow y$) duwt één niet-gemeten *lurking variable* $z$ zowel $x$ als $y$ in beweging.',
      'HARKing (*Hypothesizing After the Results are Known*) is een twijfelachtige onderzoekspraktijk waarbij je achteraf hypothesen verzint, geen causaal mechanisme tussen variabelen.',
      'Een plafond-effect treedt op als deelnemers allemaal tegen de maximale score van een meetinstrument aanbotsen; dat heeft niets met een derde variabele $z$ te maken.',
    ],
    explanation:
      'Bij **common response** reageren zowel $x$ als $y$ op dezelfde *lurking variable* $z$ ($x \\leftarrow z \\rightarrow y$).',
  },
  {
    id: 'q-40',
    chapterId: 'ch-27',
    question:
      'Welk punt hoort **NIET** bij de 5 criteria uit 2.7 om zonder experiment sterk bewijs voor causaliteit op te bouwen?',
    options: [
      'De associatie is sterk en consistent over verschillende studies',
      'Hogere doses hangen samen met sterkere responsen',
      'De relatie is willekeurig en niet-plausibel',
      'De vermoedelijke oorzaak gaat in de tijd vooraf aan het gevolg',
    ],
    correctIndex: 2,
    optionExplanations: [
      'Sterkte en consistentie zijn juist criteria 1 en 2 uit Hoofdstuk 2.7: een groot verband dat in verschillende landen, groepen en designs terugkomt weegt veel zwaarder.',
      'Een dosis-responsrelatie (*higher doses → stronger responses*) is criterium 3, zoals bij meer sigaretten en een hoger risico op longkanker.',
      'Exact! Criterium 5 eist juist **inhoudelijke plausibiliteit** (een geloofwaardig biologisch of psychologisch mechanisme), nooit een willekeurige of niet-plausibele relatie.',
      'De juiste tijdsvolgorde (*oorzaak vóór gevolg*) is criterium 4 en voorkomt omgekeerde causaliteit.',
    ],
    explanation:
      'Een sterk causaal argument zonder experiment vereist juist **inhoudelijke plausibiliteit** (criterium 5), naast sterk, consistent, dosis-respons en juiste tijdsvolgorde.',
  },
  {
    id: 's2-ch27-01',
    chapterId: 'ch-27',
    question:
      'Wat is het precieze verschil tussen **common response** en **confounding** bij een gevonden associatie tussen $x$ en $y$?',
    options: [
      'Bij common response drijft $z$ zowel $x$ als $y$ aan ($x \\leftarrow z \\rightarrow y$); bij confounding zijn de effecten van $x$ en $z$ op $y$ onlosmakelijk verstrengeld',
      'Common response komt alleen voor in experimenten; confounding alleen in observationele studies',
      'Bij confounding is $r$ altijd negatief; bij common response is $r$ altijd positief',
      'Er is geen verschil — beide termen betekenen exact hetzelfde als directe causaliteit',
    ],
    correctIndex: 0,
    optionExplanations: [
      'Prachtig samengevat! Bij common response staat $z$ bovenin en veroorzaakt beide variabelen; bij confounding werken $x$ en $z$ allebei op $y$, maar kun je in je data hun aparte bijdragen niet lospeuteren.',
      'Beide zijn juist alternatieve verklaringen voor een verband in *observationeel* onderzoek (een goed gerandomiseerd experiment probeert beide te voorkomen).',
      'Zowel common response als confounding kunnen zowel positieve als negatieve correlaties opleveren (denk aan gas en stroom: negatief!).',
      'Zowel common response als confounding zijn juist *niet-causale* (of verstoorde) alternatieven voor directe causaliteit ($x \\rightarrow y$).',
    ],
    explanation:
      '**Common response** = $x \\leftarrow z \\rightarrow y$ (één gedeelde oorzaak); **confounding** = de effecten van $x$ en $z$ op $y$ zitten door elkaar verweven.',
  },
  {
    id: 's2-ch27-02',
    chapterId: 'ch-27',
    question:
      'In *Example 2.50* krijgen ratten in een gecontroleerd **experiment** grote doses saccharine toegediend, waarna zij vaker blaastumoren ontwikkelen dan de controlegroep. Welke verklaring past hierbij?',
    options: ['Common response', 'Confounding door genen', 'Restricted-range problem', 'Directe causaliteit ($x \\rightarrow y$)'],
    correctIndex: 3,
    optionExplanations: [
      'Doordat de onderzoekers zelf per loting bepaalden welke ratten saccharine kregen, kan een verborgen variabele $z$ de toewijzing aan $x$ niet systematisch hebben aangestuurd.',
      'Randomisatie verdeelt genetische verschillen eerlijk over de behandel- en controlegroep, zodat confounding sterk wordt uitgeschakeld.',
      'Een te smal bereik van $x$ zou het effect juist verstoppen, niet een duidelijk verschil tussen twee groepen in een experiment opleveren.',
      'Helemaal juist! In een goed opgezet experiment met manipulatie en randomisatie kun je het verband direct toeschrijven aan de behandeling: **directe causaliteit**.',
    ],
    explanation:
      'Door actieve manipulatie in een gecontroleerd experiment is **saccharine → blaastumoren** het boekvoorbeeld van **directe causaliteit**.',
  },
  {
    id: 's2-ch27-03',
    chapterId: 'ch-27',
    question:
      'Studenten met hogere SAT-scores halen gemiddeld ook hogere eerstejaarscijfers (GPA). Beide worden waarschijnlijk grotendeels aangedreven door aanleg, motivatie en studievaardigheden. Hoe noem je dit?',
    options: ['Directe causaliteit', 'Common response', 'Omgekeerde causaliteit', 'Simpson’s paradox'],
    correctIndex: 1,
    optionExplanations: [
      'Een hoge SAT-score *veroorzaakt* niet magisch een hoger GPA — beide zijn uitingen van dezelfde achterliggende eigenschappen van de student.',
      'Exact! De verborgen variabele $z$ (aanleg, motivatie, studievaardigheden) stuurt zowel de SAT-score ($x$) als het GPA ($y$) omhoog: **common response** ($x \\leftarrow z \\rightarrow y$).',
      'Omgekeerde causaliteit zou betekenen dat een eerstejaarscijfer met terugwerkende kracht de eerdere SAT-score veroorzaakt, wat in de tijd onmogelijk is.',
      'Simpson’s paradox draait om het *omkeren van de richting* van een verband binnen subgroepen, niet om een gemeenschappelijke achterliggende oorzaak.',
    ],
    explanation:
      'SAT-score en eerstejaars GPA reageren allebei op dezelfde onderliggende factoren ($z$) → klassiek voorbeeld van **common response**.',
  },
  {
    id: 's2-ch27-04',
    chapterId: 'ch-27',
    question:
      'Op zomerse dagen gaan zowel de **ijsverkoop** als het aantal **verdrinkingen** omhoog. Een krant kopt: *“IJs eten verhoogt kans op verdrinking”*. Wat klopt?',
    options: [
      'Dit is directe causaliteit omdat beide reeksen exact tegelijk stijgen',
      'Dit is een dosis-responsrelatie en bewijst dus causaliteit',
      'Dit is common response: warm weer ($z$) jaagt zowel de ijsverkoop als het zwemmen/verdrinkingen omhoog',
      'Dit bewijst dat ijsverkoop en verdrinkingen geen enkele associatie hebben',
    ],
    correctIndex: 2,
    optionExplanations: [
      'Dat twee dingen tegelijk bewegen (*associatie*) bewijst nooit causaliteit — juist bij seizoenspatronen is er bijna altijd een derde variabele in het spel.',
      'Zonder een plausibel mechanisme en uitsluiting van *lurking variables* bewijst een gezamenlijke stijging niets over een echte dosis-responsrelatie.',
      'Helemaal goed! Warm weer ($z$) is de duidelijke gemeenschappelijke oorzaak die zowel $x$ (ijsverkoop) als $y$ (verdrinkingen) laat stijgen.',
      'Ze hebben wél een echte associatie (positieve correlatie in de data) — alleen is die associatie *niet causaal*.',
    ],
    explanation:
      'Typische **common response** ($x \\leftarrow z \\rightarrow y$): warm weer ($z$) veroorzaakt zowel hogere ijsverkoop als meer zwemmers/verdrinkingen.',
  },
  {
    id: 's2-ch27-05',
    chapterId: 'ch-27',
    question:
      'Er is een positieve correlatie tussen de **BMI van moeders en hun dochters** ($r^2 = 0.25$). Mag je concluderen dat “25% van BMI erfelijk veroorzaakt wordt”?',
    options: [
      'Nee: genen ($x$) zijn verstrengeld (*confounded*) met gedeelde eetgewoonten en leefstijl ($z$)',
      'Ja, want $r^2$ meet in elke studie precies het erfelijke percentage',
      'Ja, mits de $p$-waarde kleiner is dan $0.05$',
      'Nee, want een correlatie tussen twee mensen mag nooit berekend worden',
    ],
    correctIndex: 0,
    optionExplanations: [
      'Precies! In het dagelijks leven delen moeders en dochters naast genen ook hun omgeving, voeding en beweeggewoonten. Observationele $r^2$ kan die effecten niet losmaken.',
      '$r^2$ meet alleen welk percentage variatie statistisch *voorspeld* kan worden door $x$, nooit welk percentage *oorzakelijk* door $x$ komt.',
      'Een kleine $p$-waarde betekent alleen dat het verband waarschijnlijk niet op puur toeval berust — het verwijdert geen enkele confounding.',
      'Je mag prima een correlatie tussen moeders en dochters berekenen (de paren zijn duidelijk gedefinieerd); het probleem zit puur in de *causale* conclusie.',
    ],
    explanation:
      'Bij moeder-dochter-BMI zijn **genen en leefstijl verstrengeld (*confounded*)**: $r^2$ meet voorspelkracht, niet erfelijke causaliteit.',
  },
  {
    id: 's2-ch27-06',
    chapterId: 'ch-27',
    question:
      'Mensen die regelmatig naar de kerk gaan leven gemiddeld langer, maar hebben vaak ook een gezondere leefstijl en een sterker sociaal netwerk. Welk concept beschrijft dit het best?',
    options: ['Extrapolatie', 'Restricted range', 'Confounding (verstrengeling)', 'Directe causaliteit'],
    correctIndex: 2,
    optionExplanations: [
      'Er wordt niet ver buiten het gemeten $x$-bereik voorspeld; de uitdaging is het uit elkaar houden van leefstijl, sociaal netwerk en kerkbezoek.',
      'Restricted range betekent dat $x$ te weinig variatie vertoont; hier verschillen mensen juist duidelijk in hoe vaak ze naar de kerk gaan.',
      'Helemaal goed! De effecten van kerkbezoek ($x$) en leefstijl/sociaal netwerk ($z$) op levensduur ($y$) zijn in observationele data zo verweven dat je ze niet zomaar kunt scheiden.',
      'Zonder rekening te houden met leefstijl en sociale steun mag je nooit concluderen dat kerkbezoek op zichzelf de langere levensduur veroorzaakt.',
    ],
    explanation:
      'Kerkbezoek en gezondere leefstijl/sociaal netwerk beïnvloeden allebei levensduur en zijn **verstrengeld (*confounded*)**.',
  },
  {
    id: 's2-ch27-07',
    chapterId: 'ch-27',
    question:
      'Studenten die vaker naar concerten gaan halen hogere tentamencijfers; beide hangen waarschijnlijk samen met **sociaaleconomische status (SES)**. Welke situatie is dit?',
    options: ['Directe causaliteit', 'Common response', 'Dosis-responsrelatie', 'Omgekeerde causaliteit'],
    correctIndex: 1,
    optionExplanations: [
      'Een concert bijwonen verbetert op zich je kennis van het tentamen niet; het verband verloopt waarschijnlijk via een gedeelde derde factor.',
      'Precies! SES/thuisomgeving ($z$) maakt zowel concertbezoek ($x$) als goede studieomstandigheden ($y$) waarschijnlijker: **common response**.',
      'Een dosis-responsrelatie is een criterium voor causaal bewijs, maar hier verklaart SES waarschijnlijk het hele schijnverband.',
      'Het is onlogisch dat het behalen van een hoog cijfer voor dit vak achteraf verklaart waarom studenten eerder vaker naar concerten gingen.',
    ],
    explanation:
      'Via de gedeelde achtergrondvariabele **SES ($z$)** is dit een leerboekvoorbeeld van **common response** ($x \\leftarrow z \\rightarrow y$).',
  },
  {
    id: 's2-ch27-08',
    chapterId: 'ch-27',
    question:
      'Waarom is een **goed opgezet gerandomiseerd experiment** het sterkste ontwerp om causaliteit te onderzoeken?',
    options: [
      'Omdat een experiment altijd een hogere $r^2$ oplevert dan observationeel onderzoek',
      'Omdat je in een experiment nooit meer met toevalsruis of $p$-waarden te maken hebt',
      'Omdat je door willekeurig te loten geen steekproef meer nodig hebt',
      'Omdat randomisatie zowel bekende als onbekende verstorende variabelen eerlijk over de groepen verdeelt',
    ],
    correctIndex: 3,
    optionExplanations: [
      'Experimenten kunnen ook hele kleine effecten en lage $r^2$-waarden vinden; hun kracht ligt in het uitsluiten van confounding, niet in de grootte van $r^2$.',
      'Toevalsruis blijft altijd bestaan — daarom heb je ook bij een gerandomiseerd experiment gewoon hypothesetoetsen en $p$-waarden nodig.',
      'Ook bij experimenten werk je met een steekproef van deelnemers en wil je naar een bredere populatie generaliseren.',
      'Helemaal juist! Door loting worden eventuele verstorende factoren (zoals motivatie, leeftijd of leefstijl) vooraf gemiddeld gelijk verdeeld over de condities.',
    ],
    explanation:
      '**Randomisatie** neutraliseert confounding doordat zowel bekende als onbekende derde variabelen gemiddeld gelijk over de groepen vallen.',
  },
  {
    id: 's2-ch27-09',
    chapterId: 'ch-27',
    question:
      'In *Example 2.51* (638 kinderen met leukemie vs. 620 zonder) vinden onderzoekers **geen statistisch bewijs** dat wonen onder hoogspanningsmasten het risico op leukemie verhoogt. Welke conclusie is **correct**?',
    options: [
      '“Geen bewijs gevonden” betekent níet dat bewezen is dat het risico exact nul is',
      'Het is nu onomstotelijk bewezen dat hoogspanningsmasten volkomen veilig zijn ($\\text{risico} = 0$)',
      'De studie bewijst dat hoogspanningsmasten juist beschermen tegen leukemie',
      'Alleen een gerandomiseerd experiment waarin we kinderen verplicht onder masten laten wonen is ethisch wenselijk',
    ],
    correctIndex: 0,
    optionExplanations: [
      'Helemaal scherp! Afwezigheid van bewijs is geen bewijs van afwezigheid: het zegt alleen dat *deze* studie geen effect boven de toevalsgrens vond.',
      'Een niet-significant resultaat bewijst nooit dat het werkelijke effect exact $0$ is; er kan nog steeds een heel klein risico zijn dat de studie miste.',
      'Geen verhoogd risico vinden betekent zeker niet dat er een beschermend effect is — dat is een geheel andere bewering.',
      'Integendeel: kinderen willekeurig blootstellen aan een mogelijke gezondheidsrisico is ethisch totaal onacceptabel — juist daarom gebruikte men een observationele studie.',
    ],
    explanation:
      'Belangrijke denkstap uit 2.7: **“geen bewijs voor een risico” $\\neq$ “bewezen dat het risico nul is”**.',
  },
  {
    id: 's2-ch27-10',
    chapterId: 'ch-27',
    question:
      'In het onderzoek naar roken en longkanker (*Example 2.52*): mensen die **meer sigaretten per dag** en **langer** roken krijgen vaker longkanker, en stoppen verlaagt het risico weer. Welk van de 5 criteria is dit?',
    options: [
      'Consistentie',
      'Dosis-responsrelatie (*higher doses → stronger responses*)',
      'Plausibel mechanisme',
      'Randomisatie',
    ],
    correctIndex: 1,
    optionExplanations: [
      'Consistentie betekent dat het verband steeds opnieuw opduikt in verschillende landen, bevolkingsgroepen en typen studies.',
      'Exact! Naarmate de “dosis” (aantal sigaretten/jaren) omhoog gaat, stijgt het gevolg (kankerrisico) — een sterk signaal voor causaliteit.',
      'Het plausibele mechanisme beschrijft *hoe* teer en kankerverwekkende stoffen longweefsel beschadigen, niet het stap-voor-stap oplopen met de hoeveelheid.',
      'Randomisatie hoort niet bij de 5 criteria *zonder* experiment — die criteria gebruik je juist wanneer randomiseren niet mag of kan.',
    ],
    explanation:
      'Meer blootstelling $\\to$ sterker effect (en afname bij stoppen) heet een **dosis-responsrelatie** (criterium 3).',
  },
  {
    id: 's2-ch27-11',
    chapterId: 'ch-27',
    question:
      'Waarom is het criterium **juiste tijdsvolgorde** (criterium 4) zo cruciaal bij het beoordelen van causaliteit in observationeel onderzoek?',
    options: [
      'Omdat het bewijst dat de steekproef volledig aselect was getrokken',
      'Omdat variabelen in de toekomst altijd een grotere standaarddeviatie hebben',
      'Omdat een oorzaak altijd in de tijd moet voorafgaan aan het gevolg (zo sluit je omgekeerde causaliteit uit)',
      'Omdat je anders geen Pearson-correlatie $r$ kunt berekenen',
    ],
    correctIndex: 2,
    optionExplanations: [
      'Tijdsvolgorde zegt niets over of de steekproef aselect is getrokken; het gaat om de volgorde waarin oorzaak en gevolg bij mensen plaatsvinden.',
      'De grootte van de standaarddeviatie heeft niets te maken met de tijdslogica van oorzaak en gevolg.',
      'Precies! Als de klacht ($y$) al bestond *voordat* het vermoedelijke medicijn of de gewoonte ($x$) begon, kan $x$ niet de oorzaak van $y$ zijn.',
      'Pearson’s $r$ is volledig symmetrisch en trekt zich niets aan van tijd; juist *jij* als onderzoeker moet die tijdsvolgorde inhoudelijk controleren.',
    ],
    explanation:
      'Een oorzaak kan nooit ná het gevolg komen — **juiste tijdsvolgorde** beschermt je tegen omgekeerde causaliteit.',
  },
  {
    id: 's2-ch27-12',
    chapterId: 'ch-27',
    question:
      'Onderzoekers vinden het verband tussen roken en longkanker terug in Japan, Europa, de VS, bij mannen én vrouwen, en in zowel case-control- als cohortstudies. Welk criterium uit 2.7 wordt hiermee onderbouwd?',
    options: ['Sterke associatie', 'Dosis-responsrelatie', 'Inhoudelijke plausibiliteit', 'Consistentie'],
    correctIndex: 3,
    optionExplanations: [
      'Sterke associatie gaat over hoe *groot* het effect binnen studies is, niet over het feit dat het in allerlei landen en ontwerpen terugkomt.',
      'Dosis-respons gaat over meer sigaretten $\\to$ hoger risico, niet over replicatie in verschillende populaties en onderzoeksdesigns.',
      'Plausibiliteit draait om het biologische of psychologische mechanisme achter het effect (bijv. schade door teer).',
      'Helemaal goed! **Consistentie** (criterium 2) betekent dat dezelfde relatie steeds opnieuw opduikt over diverse groepen, landen en methoden heen.',
    ],
    explanation:
      'Steeds opnieuw hetzelfde patroon over verschillende landen, groepen en ontwerpen heen heet **consistentie** (criterium 2).',
  },
  {
    id: 's2-ch27-13',
    chapterId: 'ch-27',
    question:
      'Welk van de volgende voorbeelden illustreert het criterium **inhoudelijke plausibiliteit** bij roken en longkanker?',
    options: [
      'Teer en kankerverwekkende stoffen in tabaksrook beschadigen aantoonbaar longweefsel',
      'Het onderzoek is in twintig verschillende landen herhaald met dezelfde uitkomst',
      'Rokers krijgen vele malen vaker longkanker dan niet-rokers',
      'Roken begint gemiddeld tientallen jaren voordat longkanker wordt vastgesteld',
    ],
    correctIndex: 0,
    optionExplanations: [
      'Precies! Plausibiliteit vraagt om een geloofwaardig biologisch of psychologisch mechanisme dat stap voor stap uitlegt *hoe* $x$ tot $y$ leidt.',
      'Herhaling in twintig verschillende landen ondersteunt **consistentie** (criterium 2), niet het inhoudelijke mechanisme.',
      'Het grote risicoverschil tussen rokers en niet-rokers illustreert een **sterke associatie** (criterium 1).',
      'Dat het roken tientallen jaren eerder begint illustreert de **juiste tijdsvolgorde** (criterium 4).',
    ],
    explanation:
      '**Plausibiliteit** (criterium 5) betekent een geloofwaardig werkingsmechanisme — zoals weefselschade door teer en carcinogenen.',
  },
  {
    id: 's2-ch27-14',
    chapterId: 'ch-27',
    question:
      'Welke uitspraak over de relatie tussen **associatie** en **causaliteit** klopt volgens College 4?',
    options: [
      'Associatie impliceert causaliteit, maar causaliteit impliceert geen associatie',
      'Causaliteit impliceert associatie, maar associatie impliceert geen causaliteit',
      'Associatie en causaliteit impliceren elkaar wederzijds altijd',
      'Associatie en causaliteit hebben wiskundig helemaal niets met elkaar te maken',
    ],
    correctIndex: 1,
    optionExplanations: [
      'Precies omgekeerd! Een associatie kan makkelijk komen door toeval, common response of confounding en bewijst dus geen causaliteit.',
      'De gouden eenrichtingsregel uit College 4! Als $x$ echt $y$ veroorzaakt moeten ze in principe samenhangen (tenzij een andere kracht het precies opheft), maar andersom geldt dat zeker niet.',
      'Als ze elkaar altijd impliceerden zou elk verband tussen ijsverkoop en verdrinkingen causaal zijn — dat is natuurlijk niet zo.',
      'Ze hangen wél via een éénrichtingspijl samen: echte causaliteit laat normaal gesproken een zichtbare associatie in de data achter.',
    ],
    explanation:
      'Onthoud de eenrichtingsregel: **causaliteit $\\Rightarrow$ associatie**, maar **associatie $\\not\\Rightarrow$ causaliteit**.',
  },
  {
    id: 's2-ch27-15',
    chapterId: 'ch-27',
    question:
      'Waarom garandeert zelfs een perfect **gerandomiseerd experiment** volgens College 4 nog geen ***direct*** causaal verband tussen $x$ en $y$?',
    options: [
      'Omdat randomisatie alleen werkt als $r^2 > 0.80$',
      'Omdat een experiment nooit op mensen uitgevoerd mag worden',
      'Omdat het effect nog steeds via een tussenliggende variabele (*chain relationship*: $x \\to m \\to y$) kan verlopen',
      'Omdat er in een experiment altijd een restricted-range problem optreedt',
    ],
    correctIndex: 2,
    optionExplanations: [
      'Randomisatie werkt bij elke effectgrootte; de waarde van $r^2$ heeft niets te maken met de geldigheid van het experimentele ontwerp.',
      'Psychologen doen voortdurend ethisch verantwoorde gerandomiseerde experimenten met mensen (bijv. vergelijking van twee therapieën of studiemethoden).',
      'Helemaal scherp! Een experiment maakt wel aannemelijk dat $x$ iets in gang zet, maar het blijft mogelijk dat $x$ eerst $m$ beïnvloedt en $m$ pas $y$ veroorzaakt.',
      'In een experiment kies je juist bewust de condities van $x$, waardoor je het bereik zelf bepaalt.',
    ],
    explanation:
      'Zelfs na randomisatie is een indirecte **chain relationship ($x \\to m \\to y$)** mogelijk — wees dus ook daar voorzichtig met het woord *direct*.',
  },
  {
    id: 's2-ch27-16',
    chapterId: 'ch-27',
    question:
      'Een **observationele** studie vindt een correlatie van $r = 0.30$ tussen zelfvertrouwen en sportprestaties (College 4). Welke conclusie is **wetenschappelijk verantwoord**?',
    options: [
      '“Zelfvertrouwen heeft een positief effect op sportprestaties.”',
      '“Trainers kunnen sportprestaties verbeteren door het zelfvertrouwen te verhogen.”',
      '“Mensen die slecht presteren, hebben daardoor minder zelfvertrouwen.”',
      '“Er is een matig positief verband; we kunnen sportprestaties enigszins voorspellen uit zelfvertrouwen, maar causaliteit is niet vast te stellen.”',
    ],
    correctIndex: 3,
    optionExplanations: [
      'Pas op voor het verborgen causale woord **“effect”**! Uit alleen $r = 0.30$ mag je geen richting of oorzakelijk effect afleiden.',
      'Het advies om te *“verbeteren door te verhogen”* veronderstelt directe causaliteit, wat dit observationele onderzoek helemaal niet heeft aangetoond.',
      'Ook de omgekeerde causale pijl (“slecht presteren $\\to$ minder zelfvertrouwen”) is met een correlationele studie niet te bewijzen.',
      'Helemaal perfect! Je gebruikt zuivere niet-causale taal (*verband*, *voorspellen*) en erkent eerlijk dat causaliteit onbekend blijft.',
    ],
    explanation:
      'Gebruik bij observationeel onderzoek nooit woorden als *effect* of *verbeteren*, maar alleen **verband**, **samenhang** en **voorspellen**.',
  },
  {
    id: 's2-ch27-17',
    chapterId: 'ch-27',
    question:
      'Scan deze vier meerkeuze-uitspraken over een observationele studie op **verborgen causale taal** (exam tip College 4). Welke uitspraak is **NIET** causaal geformuleerd?',
    options: [
      '“Hogere scores op $x$ gaan samen met gemiddeld hogere scores op $y$.”',
      '“Een toename in $x$ zorgt voor een stijging in $y$.”',
      '“Variabele $x$ heeft een duidelijke invloed op uitkomst $y$.”',
      '“Door $x$ te verlagen kun je problemen met $y$ verminderen.”',
    ],
    correctIndex: 0,
    optionExplanations: [
      'Goed gelezen! “Gaan samen met” beschrijft puur een *associatie* in de data, zonder te beweren dat het ene het andere veroorzaakt.',
      'Het woord **“zorgt voor”** is een duidelijke causale claim die in observationeel onderzoek bijna altijd fout is.',
      'Het woord **“invloed”** klinkt subtiel, maar is op het tentamen een klassieke causale instinker bij observationele studies.',
      'Zeggen dat veranderen van $x$ tot minder $y$ leidt (*“verminderen door…”*) is een direct causaal interventie-advies dat een correlatie niet rechtvaardigt.',
    ],
    explanation:
      'Scan tentamenopties als een speurhond op **invloed**, **effect**, **zorgt voor** en **verbeteren/verminderen** — alleen **“gaat samen met”** is veilig!',
  },
  {
    id: 's2-ch27-18',
    chapterId: 'ch-27',
    question:
      'Een grote observationele studie ($n = 50{,}000$) vindt een correlatie $r = 0.72$ met $p < 0.0001$. Betekent deze extreem kleine $p$-waarde dat het verband nu wel **causaal** is?',
    options: [
      'Ja, want bij $n > 10{,}000$ heffen alle *lurking variables* elkaar automatisch op',
      'Nee: een grote $n$ en kleine $p$-waarde sluiten alleen toeval uit, niet common response of confounding',
      'Ja, want $r = 0.72$ ligt boven de causale grens van $0.70$',
      'Nee, maar zodra je de studie één keer herhaalt met dezelfde $p$-waarde is causaliteit bewezen',
    ],
    correctIndex: 1,
    optionExplanations: [
      'Confounding en common response verdwijnen *nooit* door meer mensen te meten! Een enorme steekproef meet een verstoord schijnverband alleen maar preciezer.',
      'Helemaal juist! Een kleine $p$-waarde geeft alleen bewijs tegen *toeval* ($\\rho = 0$), maar vertelt je niets over *waarom* $x$ en $y$ samenhangen.',
      'Er bestaat geen magische grenswaarde van $r$ (zoals $0.70$) waarboven een correlatie automatisch causaal wordt — denk maar aan ijsverkoop en verdrinkingen!',
      'Ook tien herhalingen van precies dezelfde verstoorde observationele studie blijven dezelfde confounding bevatten (al is consistentie over *verschillende* ontwerpen wél een pluspunt).',
    ],
    explanation:
      'Een minuscule **$p$-waarde** of hoge **$r$** sluit alleen toeval uit — **confounding** en **common response** verdwijnen nooit door een grotere $n$.',
  },

  // =========================================================================
  // CHAPTER 1 — 10.1 Enkelvoudige Lineaire Regressie  [20: 5/5/5/5]
  // =========================================================================
  {
    id: 'q-1',
    chapterId: 'ch-1',
    question:
      'Model: $\\text{cijfer}_i = \\beta_0 + \\beta_1\\,\\text{tijd}_i + \\epsilon_i$ (tijd in uren).\n1) Omdat cijfer én tijd positief zijn, moet het intercept ook positief zijn.\n2) Als tijd gemeten wordt in **dagen** i.p.v. uren, wordt de helling een factor 24 groter.',
    options: [
      'Stelling 1 is correct, stelling 2 is correct',
      'Stelling 1 is correct, stelling 2 is incorrect',
      'Stelling 1 is incorrect, stelling 2 is correct',
      'Stelling 1 is incorrect, stelling 2 is incorrect',
    ],
    correctIndex: 2,
    optionExplanations: [
      'Stelling 2 klopt, maar stelling 1 is een klassieke valkuil: zelfs als alle waargenomen $x$ en $y$ positief zijn, kan de verlengde lijn bij $x = 0$ prima onder nul uitkomen.',
      'Hier zijn beide stellingen precies omgekeerd beoordeeld! Een intercept mag negatief zijn, en een stap van 1 dag = 24 uur maakt de helling juist $24\\times$ zo steil.',
      'Helemaal scherp! Stelling 1 is **fout** (extrapolatie naar $x = 0$ kan een negatieve $\\beta_0$ geven). Stelling 2 is **goed**: per 1 eenheid extra dag studeer je 24 uur extra, dus stijgt $\\hat{y}$ precies $24\\times$ zo veel.',
      'Stelling 1 is inderdaad fout, maar stelling 2 klopt wel degelijk: als $x$ wordt uitgedrukt in dagen (een $24\\times$ zo grote eenheid), wordt de helling $b_1$ ook een factor $24$ groter.',
    ],
    explanation:
      'Stelling 1 is **incorrect**: bij extrapolatie naar $x=0$ kan $\\beta_0$ best negatief zijn. Stelling 2 is **correct**: 1 dag = 24 uur, dus stijgt de voorspelling $24\\times$ zo veel per eenheid.',
  },
  {
    id: 'q-2',
    chapterId: 'ch-1',
    question:
      'SPSS-regressie GPA op TV-kijken ($N = 60$): $SS_{\\text{Reg}} = 0.892$, $SS_{\\text{Res}} = 11.574$, $SS_{\\text{Tot}} = 12.466$. Wat is de correlatie tussen de **waargenomen** en **voorspelde** GPA-scores?',
    options: ['$0.27$', '$0.07$', '$0.01$', '$0.89$'],
    correctIndex: 0,
    optionExplanations: [
      'Top gerekend! Eerst $R^2 = SS_{\\text{Reg}}/SS_{\\text{Tot}} = 0.892/12.466 = 0.0716$. Daarna is de correlatie tussen $y$ en $\\hat{y}$ gelijk aan $R = \\sqrt{0.0716} = 0.267 \\approx \\mathbf{0.27}$.',
      '$0.07$ is $R^2$ (de proportie verklaarde variantie), maar er werd gevraagd naar de *correlatie* $R$ — je bent dus nog vergeten de wortel te trekken!',
      '$0.01$ lijkt op het kwadraat of een vergeten deling; het is veel te klein vergeleken met $\\sqrt{0.892/12.466} \\approx 0.27$.',
      '$0.89$ is bijna de ruwe waarde van $SS_{\\text{Reg}}$ ($0.892$) zelf — je moet die altijd eerst delen door $SS_{\\text{Tot}}$ en daarna de wortel nemen.',
    ],
    explanation:
      '$R^2 = 0.892 / 12.466 = 0.072 \\Rightarrow R = \\sqrt{0.072} = 0.267 \\approx \\mathbf{0.27}$ (en $R$ is altijd $\\ge 0$).',
  },
  {
    id: 'q-3',
    chapterId: 'ch-1',
    question:
      'Dezelfde SPSS-output ($df_{\\text{Res}} = 58$, $b_{\\text{TV}} = -0.018$, $SE = 0.009$, $t^* = 2.000$). Wat is de **ondergrens** van het 95%-betrouwbaarheidsinterval voor de populatiehelling?',
    options: ['$-0.04$', '$3.29$', '$0.91$', '$0.94$'],
    correctIndex: 0,
    optionExplanations: [
      'Precies! De ondergrens is $b - t^* \\times SE_b = -0.018 - 2.000 \\times 0.009 = -0.036 \\approx \\mathbf{-0.04}$. (En de bovengrens is exact $0.000$!)',
      '$3.29$ is veel groter dan de geschatte helling $-0.018$ en hoort totaal niet bij de marge $2.000 \\times 0.009 = 0.018$.',
      '$0.91$ kan nooit de ondergrens zijn rond een negatieve helling van $-0.018$ met een piepkleine standaardfout van $0.009$.',
      '$0.94$ ligt mijlenver boven $-0.018$ en negeert het hele recept `schatting − t* × SE`.',
    ],
    explanation:
      '$b - t^* \\times SE_b = -0.018 - 2.000 \\times 0.009 = -0.036 \\approx \\mathbf{-0.04}$.',
  },
  {
    id: 'q-7',
    chapterId: 'ch-1',
    question:
      'Ga uit van een enkelvoudig lineair regressiemodel met $\\text{cor}(x, y) = .01$. Wat klopt over de voorspellingen?',
    options: [
      'Voorspellingen zullen doorgaans dicht bij $1$ liggen.',
      'Voorspellingen zullen doorgaans dicht bij $.01$ liggen.',
      'Voorspellingen zullen doorgaans dicht bij $\\bar{y}$ liggen.',
      'Voorspellingen zullen doorgaans dicht bij $0$ liggen.',
    ],
    correctIndex: 2,
    optionExplanations: [
      'Een correlatie dicht bij $0$ zegt niets over het gemiddelde niveau van $y$; voorspellingen schommelen niet rond $1$, maar rond het eigen gemiddelde $\\bar{y}$.',
      'Veel studenten halen $r$ en $\\hat{y}$ door elkaar! Dat $r = 0.01$ betekent dat $x$ bijna niets toevoegt, niet dat de voorspelde $y$-waarde zelf gelijk is aan $0.01$.',
      'Helemaal juist! Via $b_1 = r(s_y/s_x) \\approx 0$ wordt de regressielijn bijna vlak door het zwaartepunt $(\\bar{x}, \\bar{y})$ — dus voorspel je voor iedereen bijna het gemiddelde $\\bar{y}$.',
      'Alleen als $\\bar{y}$ zelf toevallig $0$ was (bijvoorbeeld bij $z$-scores) zouden voorspellingen rond $0$ liggen; in het algemeen liggen ze rond $\\bar{y}$.',
    ],
    explanation:
      'Als $r \\approx 0$, dan is de helling $b_1 = r(s_y/s_x) \\approx 0$ en voorspelt het model bijna constant **$\\bar{y}$**.',
  },
  {
    id: 'q-9',
    chapterId: 'ch-1',
    question:
      'Welke optie beschrijft een **juiste aanname** van het lineaire regressiemodel?',
    options: [
      'Alle opties zijn aannames van het lineaire regressiemodel',
      'De residuen zijn normaal verdeeld',
      'Constante SD van de residuen voor elke vaste waarde van de *response* variabele',
      'Onafhankelijkheid tussen de *response* en *explanatory* variabele',
    ],
    correctIndex: 1,
    optionExplanations: [
      'Niet alle opties kloppen: in optie C staat *response* in plaats van *explanatory*, en optie D zou betekenen dat er helemaal geen verband mag bestaan.',
      'Helemaal goed! De vierde modelvoorwaarde luidt precies dat de **residuen** ($\\epsilon_i$, gecheckt met $e_i$ in een Q-Q-plot) normaal verdeeld zijn.',
      'Klassieke lees-instinker! De constante SD moet gelden per vaste waarde van de **explanatory** variabele ($x$), níet van de *response* variabele ($y$).',
      'Als $y$ en $x$ onafhankelijk zouden zijn, zou regressie compleet zinloos zijn! De onafhankelijkheidsaanname geldt tussen *verschillende observaties/residuen* onderling.',
    ],
    explanation:
      'De aanname gaat over **normale residuen** en constante SD per vaste waarde van de **explanatory variabele ($x$)** — niet van $y$.',
  },
  {
    id: 'q-41',
    chapterId: 'ch-1',
    question:
      'Je verviervoudigt de steekproefgrootte in regressie van $n = 100$ naar $n = 400$. Wat gebeurt er met de foutmarge van het **95%-betrouwbaarheidsinterval** ($\\mu_y$) en het **95%-voorspellingsinterval** ($\\hat{y}$)?',
    options: [
      'Beide halveren ongeveer',
      'CI halveert ongeveer; PI verandert nauwelijks',
      'PI halveert; CI verandert nauwelijks',
      'Beide blijven exact gelijk',
    ],
    correctIndex: 1,
    optionExplanations: [
      'Alleen het CI voor het gemiddelde halveert; in het PI voor één persoon blijft de grote individuele spreiding ($+1$ onder de wortel) altijd staan.',
      'Helemaal juist! Door $\\sqrt{1/n}$ halveert $SE_{\\hat{\\mu}}$ als $n$ $4\\times$ groter wordt; in $SE_{\\hat{y}}$ domineert de extra **$1 +$**, dus krimpt het PI nauwelijks.',
      'Precies omgekeerd! Juist het groepsgemiddelde (CI) wordt veel nauwkeuriger bij meer data; individuele grilligheid verdwijnt nooit in het PI.',
      'Het CI voor het gemiddelde wordt duidelijk smaller naarmate je meer proefpersonen meet ($1/\\sqrt{n}$ krimpt met factor 2).',
    ],
    explanation:
      'Bij $4\\times$ grotere $n$ **halveert het CI** ongeveer, terwijl het **PI nauwelijks krimpt** door de individuele spreiding ($1+$ onder de wortel).',
  },
  {
    id: 'q-48',
    chapterId: 'ch-1',
    question:
      'Bij een enkelvoudige lineaire regressie ($n = 101$) vind je $s = \\text{RMSE} = 2.0$, $s_x = 0.5$ en $s_y = 2.5$. Bereken de standaardfout van de helling, $SE_{b_1}$.',
    options: ['$0.20$', '$0.40$', '$0.08$', '$0.50$'],
    correctIndex: 1,
    optionExplanations: [
      'Bij $0.20$ is de teller of noemer een factor 2 uit de koers; vergeet niet dat $\\sqrt{(n-1)s_x^2} = \\sqrt{100 \\times 0.25} = \\sqrt{25} = 5$, dus $2.0 / 5 = 0.40$.',
      'Uitstekend gerekend! Eerst $\\sum(x_i - \\bar{x})^2 = (101 - 1) \\times 0.5^2 = 25$. Daarna $SE_{b_1} = s / \\sqrt{25} = 2.0 / 5 = \\mathbf{0.40}$.',
      'Hier is gedeeld door $\\sum(x_i - \\bar{x})^2 = 25$ *zonder* er eerst de wortel uit te trekken ($2.0 / 25 = 0.08$).',
      'Klassieke instinker! Bij $0.50$ is de ruwe SD van $y$ ($s_y = 2.5$) in de teller gezet in plaats van de modelstandaardfout $s = \\text{RMSE} = 2.0$.',
    ],
    explanation:
      '$\\sum(x_i-\\bar{x})^2 = (n-1)s_x^2 = 100 \\times 0.25 = 25 \\Rightarrow SE_{b_1} = 2.0 / \\sqrt{25} = \\mathbf{0.40}$.',
  },
  {
    id: 's2-ch1-01',
    chapterId: 'ch-1',
    question:
      'In het enkelvoudige populatiemodel $y_i = \\beta_0 + \\beta_1 x_i + \\epsilon_i$: welk stukje stelt de **FIT** voor en wat betekent **$\\beta_1$**?',
    options: [
      'De FIT is $\\epsilon_i$; $\\beta_1$ is de gemiddelde $y$-waarde wanneer $x = 0$',
      'De FIT is $y_i$; $\\beta_1$ is de correlatie tussen $x$ en $y$',
      'De FIT is $b_0$; $\\beta_1$ is het percentage verklaarde variantie $r^2$',
      'De FIT is $\\beta_0 + \\beta_1 x_i$; $\\beta_1$ is hoeveel $y$ gemiddeld verandert als $x$ met $1$ eenheid stijgt',
    ],
    correctIndex: 3,
    optionExplanations: [
      'Omgekeerd! $\\epsilon_i$ is juist het **RESIDU** (de onverklaarde afwijking), en de gemiddelde $y$ bij $x = 0$ is het intercept $\\beta_0$.',
      '$y_i$ is de volledige **DATA** (FIT + RESIDU samen), en de helling $\\beta_1$ staat in $y$-eenheden per $x$-eenheid — dat is niet hetzelfde als de gestandaardiseerde correlatie $r$.',
      '$b_0$ is alleen de steekproefschatting van het intercept, en het percentage verklaarde variantie heet $r^2$, niet $\\beta_1$.',
      'Helemaal goed! `DATA = FIT + RESIDU`, waarbij de rechte lijn $\\beta_0 + \\beta_1 x_i$ het conditionele gemiddelde voorspelt en $\\beta_1$ de verwachte verandering in $y$ per $+1$ eenheid in $x$ is.',
    ],
    explanation:
      'In **DATA = FIT + RESIDU** is $\\beta_0 + \\beta_1 x_i$ de **FIT** en geeft **$\\beta_1$** de gemiddelde verandering in $y$ bij $+1$ stap in $x$.',
  },
  {
    id: 's2-ch1-02',
    chapterId: 'ch-1',
    question:
      'Gegeven zijn $\\bar{x} = 20$, $s_x = 4$, $\\bar{y} = 50$, $s_y = 10$ en $r = 0.80$. Wat is de kleinste-kwadratenlijn $\\hat{y} = b_0 + b_1 x$?',
    options: [
      '$\\hat{y} = 43.6 + 0.32x$',
      '$\\hat{y} = 10 + 2x$',
      '$\\hat{y} = 50 + 2x$',
      '$\\hat{y} = 10 + 0.80x$',
    ],
    correctIndex: 1,
    optionExplanations: [
      'Hier heb je de omrekenfactor precies omgedraaid ($s_x / s_y = 4/10$ in plaats van $s_y / s_x = 10/4$). Onthoud: altijd $y$ *boven* $x$!',
      'Prachtig gerekend! $b_1 = r\\frac{s_y}{s_x} = 0.80 \\times \\frac{10}{4} = 2.0$, en $b_0 = \\bar{y} - b_1\\bar{x} = 50 - 2.0(20) = 10$. Controle: bij $x=20$ geeft de lijn precies $\\bar{y}=50$.',
      'De helling $2$ klopt helemaal, maar het intercept is niet gewoon $\\bar{y} = 50$: je moet er eerst nog $b_1\\bar{x} = 40$ van aftrekken.',
      'Hier is $r = 0.80$ rechtstreeks als helling ingevuld, zonder te vermenigvuldigen met de omrekenfactor $s_y/s_x = 10/4$.',
    ],
    explanation:
      '$b_1 = 0.80 \\times (10/4) = \\mathbf{2}$ en $b_0 = 50 - 2(20) = \\mathbf{10}$, dus $\\hat{y} = 10 + 2x$.',
  },
  {
    id: 's2-ch1-03',
    chapterId: 'ch-1',
    question:
      'In de BMI- en stappencasus is de regressielijn $\\widehat{\\text{BMI}} = 29.578 - 0.655 \\cdot PA$. Een studente loopt $8.000$ stappen ($PA = 8$) en heeft een echte BMI van $25.655$. Wat is haar **residu**?',
    options: ['$-1.317$', '$+24.338$', '$+1.317$', '$-3.923$'],
    correctIndex: 2,
    optionExplanations: [
      'Hier heb je voorspelling min werkelijkheid berekend ($\\hat{y} - y$); draai het om via *O − P*: werkelijkheid min voorspelling ($y - \\hat{y}$).',
      '$24.338$ is haar *voorspelde* BMI ($29.578 - 0.655 \\times 8$), nog niet het residu. Trek die waarde af van de werkelijke $25.655$.',
      'Helemaal goed! Voorspelling: $29.578 - 0.655(8) = 24.338$. Residu: $25.655 - 24.338 = \\mathbf{+1.317}$ — zij zit dus $1.32$ BMI-punten boven het verwachte gemiddelde.',
      '$-3.923$ is het verschil met het intercept $29.578$ ($25.655 - 29.578$), waardoor je haar $8.000$ stappen helemaal vergeet.',
    ],
    explanation:
      '$\\hat{y} = 29.578 - 0.655(8) = 24.338 \\Rightarrow e = 25.655 - 24.338 = \\mathbf{+1.317}$.',
  },
  {
    id: 's2-ch1-04',
    chapterId: 'ch-1',
    question:
      'Een student merkt in een histogram dat zowel de predictor $x$ als de uitkomst $y$ flink rechtsscheef zijn. Betekent dit automatisch dat de **normaliteitsaanname** van lineaire regressie geschonden is?',
    options: [
      'Ja: bij regressie moeten zowel $x$ als $y$ afzonderlijk exact klokvormig zijn',
      'Ja, maar alleen als de steekproef groter is dan $n = 100$',
      'Ja, want de helling $b_1$ bestaat niet als $x$ scheef is',
      'Nee: de normaliteitsaanname geldt uitsluitend voor de residuen $e_i$ (te checken met een Q-Q-plot)',
    ],
    correctIndex: 3,
    optionExplanations: [
      'Een klassieke tentamenvalkuil! Ruwe $x$ en $y$ mogen best scheef zijn — het gaat er alleen om of de foutjes rond de lijn normaal verdeeld zijn.',
      'Een grote steekproef maakt een eventuele schending juist minder zorgelijk dankzij de CLT (voor toetsen en BI’s op $b_0, b_1$), niet erger.',
      'De kleinste-kwadratenhelling $b_1$ bestaat prima bij een scheve $x$, zolang $s_x > 0$.',
      'Precies! Check altijd de **normale kwantielplot (Q-Q-plot) van de residuen $e_i$** — nooit de ruwe verdeling van $x$ of $y$.',
    ],
    explanation:
      'De normaliteitsaanname in regressie gaat **uitsluitend over de residuen $e_i$**, nooit over ruwe $x$ of $y$.',
  },
  {
    id: 's2-ch1-05',
    chapterId: 'ch-1',
    question:
      'Hoe controleer je of metingen door de tijd heen mogelijk **afhankelijk** zijn van elkaar, en wat bedoelt Hoofdstuk 10.1 met ***errors-in-variables***?',
    options: [
      'Plot residuen tegen het volgnummer (*case number*); *errors-in-variables* betekent dat $x$ idealiter zonder meetfout gemeten is',
      'Plot $x$ tegen $y$; *errors-in-variables* betekent dat $y$ zonder meetfout gemeten moet zijn',
      'Bereken $r^2$; *errors-in-variables* betekent dat $n$ altijd even moet zijn',
      'Kijk naar de $p$-waarde van het intercept; *errors-in-variables* betekent dat de residuen negatief zijn',
    ],
    correctIndex: 0,
    optionExplanations: [
      'Helemaal scherp! Een golf of trend tegen het volgnummer wijst op afhankelijkheid in de tijd, en *errors-in-variables* herinnert ons eraan dat het standaardmodel uitgaat van een foutloos gemeten predictor $x$.',
      'In de scatterplot van $x$ tegen $y$ zie je geen tijdsvolgorde; en bij *errors-in-variables* zit het meetfoutprobleem juist in de **predictor $x$** (meetfout in $y$ zit al in $\\epsilon_i$).',
      '$r^2$ zegt niets over afhankelijkheid tussen opeenvolgende metingen, en $n$ hoeft uiteraard niet even te zijn.',
      'De $p$-waarde van het intercept zegt niets over meetvolgorde, en alle residuen kunnen nooit negatief zijn omdat hun som altijd $0$ is.',
    ],
    explanation:
      'Check afhankelijkheid door residuen tegen **volgnummer** te plotten; ***errors-in-variables*** betekent meetfout in de predictor **$x$**.',
  },
  {
    id: 's2-ch1-06',
    chapterId: 'ch-1',
    question:
      'Bij ondernemersinkomens ($y$) zie je een sterke trechtervorm en rechtsscheve residuen. Je besluit de natuurlijke logaritme (`LogInc`) van $y$ te nemen. Wat is daarna een **verplichte stap**?',
    options: [
      'Direct de oude $p$-waarde uit het ongetransformeerde model rapporteren',
      'Je nieuwe steekproefgrootte door 2 delen om voor de transformatie te corrigeren',
      'Het intercept handmatig op $0$ zetten zodat het model klopt',
      'De residuen (residuplot en Q-Q-plot) ná de transformatie opnieuw controleren',
    ],
    correctIndex: 3,
    optionExplanations: [
      'Een transformatie verandert het hele model; je gebruikt natuurlijk de nieuwe schattingen en $p$-waarden uit het getransformeerde model (en interpreteert op de log-schaal).',
      'Je mag nooit zomaar de helft van je deelnemers weggooien; je houdt al je observaties in de analyse.',
      'Het intercept laat je gewoon door OLS schatten; het handmatig op $0$ dwingen verstoort het kleinste-kwadratenprincipe en $\\sum e_i = 0$.',
      'Precies! Een logtransformatie helpt vaak enorm, maar biedt geen blindelingse garantie — je checkt ná het transformeren altijd opnieuw of de residuen echt netter zijn geworden.',
    ],
    explanation:
      'Een logtransformatie trekt uitschieters zachtjes naar binnen, maar **check altijd opnieuw de residuplot en Q-Q-plot** om te zien of het echt hielp!',
  },
  {
    id: 's2-ch1-07',
    chapterId: 'ch-1',
    question:
      'Welke uitspraak over de **CLT-robuustheid** bij niet-normale residuen in enkelvoudige regressie klopt?',
    options: [
      'Bij grote $n$ beschermt de CLT zowel de $t$-toets voor $b_1$ als het voorspellingsinterval (PI) voor één individu',
      'Bij grote $n$ beschermt de CLT de $t$-toets en CI’s voor $b_0$ en $b_1$, maar **niet** het voorspellingsinterval (PI)',
      'De CLT beschermt alleen het PI en nooit het CI voor de helling',
      'Zelfs bij $n = 10{,}000$ helpt de CLT helemaal nergens bij in regressie',
    ],
    correctIndex: 1,
    optionExplanations: [
      'Het PI voorspelt één enkele toekomstige persoon en blijft daarom direct afhankelijk van de *werkelijke* vorm van de foutverdeling $\\epsilon_i$ — ook bij grote $n$!',
      'Helemaal scherp! Parameter-schatters ($b_0, b_1$) zijn een soort gewogen gemiddelden en profiteren dus van de CLT bij grote $n$, maar individuele voorspellingen (PI) niet.',
      'Precies omgekeerd! Juist het CI en de $t$-toets voor de modelparameters genieten van CLT-bescherming, niet het individuele PI.',
      'Bij grote $n$ worden de steekproevenverdelingen van $b_0$ en $b_1$ dankzij de CLT juist wél prachtig robuust tegen niet-normaliteit van $\\epsilon_i$.',
    ],
    explanation:
      'De **CLT** beschermt toetsen en CI’s voor **$b_0$ en $b_1$** bij grote $n$, maar **nooit** het voorspellingsinterval (**PI**) voor één individu.',
  },
  {
    id: 's2-ch1-08',
    chapterId: 'ch-1',
    question:
      'In een enkelvoudige regressie ($n = 22$) vind je $SSE = \\sum(y_i - \\hat{y}_i)^2 = 180$. Wat is de **modelstandaardfout $s$** (en waarom delen we door $n - 2$)?',
    options: [
      '$s = 9.00$, omdat we delen door $n - 2 = 20$ voor $b_0$ en $b_1$',
      '$s = 2.86$, omdat we delen door $n = 22$',
      '$s = 2.93$, omdat we delen door $n - 1 = 21$',
      '$s = 3.00$, omdat we delen door $n - 2 = 20$ en daarna de wortel nemen',
    ],
    correctIndex: 3,
    optionExplanations: [
      'Je hebt netjes door $n - 2 = 20$ gedeeld ($180/20 = 9.00$), maar je bent vergeten aan het eind de wortel te trekken! $9.00$ is de *variantie* $s^2 = MSE$, niet $s$.',
      'Delen door $n = 22$ geeft een vertekende (*biased*) schatting; we verliezen 2 vrijheidsgraden omdat we eerst $b_0$ en $b_1$ uit dezelfde data hebben geschat.',
      'Delen door $n - 1 = 21$ hoort bij de gewone steekproef-SD $s_y$ (waarbij je maar 1 gemiddelde $\\bar{y}$ schat), niet bij de residu-SD in regressie.',
      'Perfect! $s = \\sqrt{180 / (22 - 2)} = \\sqrt{9.00} = \\mathbf{3.00}$. We delen door $n - 2$ om $s^2$ zuiver te maken na het schatten van $b_0$ en $b_1$.',
    ],
    explanation:
      '$s = \\sqrt{\\frac{SSE}{n - 2}} = \\sqrt{\\frac{180}{20}} = \\mathbf{3.00}$ (2 vrijheidsgraden kwijt aan **$b_0$** en **$b_1$**).',
  },
  {
    id: 's2-ch1-09',
    chapterId: 'ch-1',
    question:
      'In de collegedataset *World Happiness 2017* ($n = 155$) vind je $b_1 = 3.731$ met $SE_{b_1} = 0.240$. Een onderzoeker wil de **algemene hypothese $H_0: \\beta_1 = 3.0$** toetsen. Wat is de $t$-waarde?',
    options: ['$t = 15.55$', '$t = 0.73$', '$t = 3.05$', '$t = 12.50$'],
    correctIndex: 2,
    optionExplanations: [
      '$15.55$ is de toetsingsgrootheid voor $H_0: \\beta_1 = 0$ ($3.731 / 0.240$). Vergeet niet de getoetste nulwaarde $\\beta_1^* = 3.0$ eerst van $b_1$ af te trekken!',
      '$0.73$ is alleen de teller ($3.731 - 3.0 = 0.731$) — je moet dit verschil nog delen door de standaardfout $SE_{b_1} = 0.240$.',
      'Helemaal scherp! Via $t = (b_1 - \\beta_1^*) / SE_{b_1} = (3.731 - 3.0) / 0.240 = 0.731 / 0.240 = \\mathbf{3.05}$ (met $df = 153$).',
      '$12.50$ deelt de nulwaarde $3.0$ door $0.240$ in plaats van het *verschil* tussen onze schatting $3.731$ en $3.0$.',
    ],
    explanation:
      'Voor een algemene nulwaarde geldt $t = \\frac{b_1 - \\beta_1^*}{SE_{b_1}} = \\frac{3.731 - 3.0}{0.240} = \\mathbf{3.05}$ ($df = 153$).',
  },
  {
    id: 's2-ch1-10',
    chapterId: 'ch-1',
    question:
      'In College 1 & 2 noemt de docent OLS-schatters **BLUE**, en laat hij het JASP-menu zien. Wat betekent **BLUE** en waar sleep je de predictor $x$ in JASP naartoe?',
    options: [
      'Best Linear Unbiased Estimators; predictor $x$ sleep je naar `Covariates`',
      'Balanced Least Unbiased Errors; predictor $x$ sleep je naar `Dependent variable`',
      'Best Linear Uncorrelated Errors; predictor $x$ sleep je naar `Fixed factors`',
      'Biased Linear Unweighted Estimators; predictor $x$ sleep je naar `WLS weights`',
    ],
    correctIndex: 0,
    optionExplanations: [
      'Helemaal goed! OLS-schatters zijn **B**est **L**inear **U**nbiased **E**stimators (kleinste variantie onder alle zuivere lineaire schatters), en een kwantitatieve $x$ gaat in JASP naar `Covariates`.',
      'De *uitkomst* $y$ gaat naar `Dependent variable`, niet de predictor $x$; en de afkorting BLUE staat voor Best Linear Unbiased Estimators.',
      '`Fixed factors` zijn voor categorische factoren (zoals in ANOVA), niet voor een continue predictor in enkelvoudige lineaire regressie.',
      'OLS-schatters zijn juist *unbiased* (zuiver), en `WLS weights` gebruik je alleen bij gewogen regressie — niet voor een standaard predictor $x$.',
    ],
    explanation:
      'OLS is **BLUE** (**B**est **L**inear **U**nbiased **E**stimators). In JASP: `Regression → Linear Regression`, $x$ naar **`Covariates`**.',
  },
  {
    id: 's2-ch1-11',
    chapterId: 'ch-1',
    question:
      'In Practicum 2 (`van_apeldoorn.sav`, $n = 153$) vind je $\\widehat{\\text{agv}} = -0.745 + 0.071 \\cdot \\text{scl}$ en modelstandaardfout $s = 8.488$. Kun je zonder de meetschaal van `agv` te kennen zeggen of $s = 8.488$ “groot” of “klein” is?',
    options: [
      'Ja, elke $s > 5$ is in de psychologie per definitie te groot',
      'Ja, $s = 8.488$ is altijd klein omdat $n = 153$ groot genoeg is',
      'Ja, omdat $r = 0.438$ matig is, moet $s$ automatisch matig zijn',
      'Nee: $s$ staat in de eenheid van `agv`, dus je moet eerst de meetschaal kennen om de grootte te beoordelen',
    ],
    correctIndex: 3,
    optionExplanations: [
      'Er bestaat geen universele grens zoals `5` voor $s$: de grootte hangt helemaal af van de schaal waarop de uitkomstvariabele gemeten is.',
      'De steekproefgrootte $n$ bepaalt de *standaardfout* ($SE$), niet of de typische afwijking van losse mensen ($s$) inhoudelijk groot of klein is.',
      '$r$ is dimensieloos en schaalonafhankelijk, terwijl $s$ gebonden is aan de exacte eenheden van `agv`.',
      'Precies! Op een schaal van $0$ tot $1000$ is een fout van $8.5$ piepklein, maar op een schaal van $0$ tot $20$ is $8.5$ enorm groot.',
    ],
    explanation:
      'Omdat **$s$ in dezelfde eenheden staat als $y$**, kun je alleen beoordelen of $s = 8.488$ groot of klein is als je de **meetschaal** van `agv` kent.',
  },
  {
    id: 's2-ch1-12',
    chapterId: 'ch-1',
    question:
      'In de output van verschillende statistiekpakketten kom je de modelstandaardfout **$s = \\sqrt{MSE}$** steeds onder een andere naam tegen. Welke combinatie klopt?',
    options: [
      'JASP: `Multiple R` — Excel: `Significance F` — JMP: `C. Total`',
      'JASP: `R²` — Excel: `Intercept` — R: `t value`',
      'JASP: `RMSE` — Excel: `Standard Error` — JMP: `Root Mean Square Error` — R: `Residual standard error`',
      'JASP: `Sum of Squares` — Excel: `df` — R: `Pr(>|t|)`',
    ],
    correctIndex: 2,
    optionExplanations: [
      'Die labels horen bij totaal andere grootheden: `Multiple R` is $|r|$, `Significance F` is de $p$-waarde van de ANOVA $F$-toets, en `C. Total` is de totaalrij (`Total`).',
      'Geen van deze drie geeft $s$: `R²` is de proportie verklaarde variantie, `Intercept` is $b_0$, en `t value` is de toetsingsgrootheid $t$.',
      'Helemaal top! Handig om al deze vier synoniemen voor **$s = \\sqrt{MSE}$** direct te herkennen in tentamen-outputs uit verschillende pakketten.',
      '`Sum of Squares` is $SS$, `df` zijn de vrijheidsgraden, en `Pr(>|t|)` is de tweezijdige $p$-waarde in R.',
    ],
    explanation:
      'Op het tentamen kom je **$s$** tegen als **`RMSE`** (JASP), **`Standard Error`** (Excel), **`Root Mean Square Error`** (JMP) en **`Residual standard error`** (R).',
  },
  {
    id: 's2-ch1-13',
    chapterId: 'ch-1',
    question:
      'In `van_apeldoorn.sav` ($n = 153$) is het 95%-BHI voor het intercept $(-5.468;\\; 3.977)$ en voor de helling $(0.048;\\; 0.095)$. Waarom interpreteren we hier het interval voor de **helling** wél en voor het **intercept** niet?',
    options: [
      'Omdat het BHI voor het intercept $0$ bevat en dat per definitie niet geïnterpreteerd mag worden',
      'Omdat een score van $scl = 0$ in het echt onrealistisch is, terwijl elke $+1$ punt op `scl` een duidelijke stijging van `0.05` tot `0.10` op `agv` geeft',
      'Omdat het intercept in lineaire regressie nooit een eigen standaardfout heeft',
      'Omdat een positieve helling automatisch bewijst dat `scl` de oorzaak is van `agv`',
    ],
    correctIndex: 1,
    optionExplanations: [
      'Dat een BHI $0$ bevat betekent alleen dat $\\beta_0 = 0$ niet te verwerpen is — je mag zo’n interval nog steeds prima interpreteren *mits* $x = 0$ inhoudelijk bestaat.',
      'Precies! Een intercept interpreteer je inhoudelijk alleen als $x = 0$ een realistische score is. Hier is $scl = 0$ onrealistisch, terwijl het helling-BHI direct een mooi bereik geeft.',
      'Het intercept heeft gewoon een eigen standaardfout ($SE_{b_0}$), waarmee JASP netjes dat 95%-interval $(-5.468;\\; 3.977)$ berekende.',
      'Ook in regressie bewijst een significante, positieve helling op observationele data nog geen causaliteit — alleen een lineaire samenhang.',
    ],
    explanation:
      'Interpreteer **$\\beta_0$** alleen wanneer **$x = 0$** in het echt voorkomt; voor `scl` geldt dat niet, dus focussen we op het helling-BHI **$(0.048;\\; 0.095)$**.',
  },

  // =========================================================================
  // CHAPTER 2 — 10.2 ANOVA voor Regressie & Correlatie-inferentie [20: 5/5/5/5]
  // =========================================================================
  {
    id: 'q-4',
    chapterId: 'ch-2',
    question:
      'De waarde van de $F$-statistic in de ANOVA-tabel is $5.2$. Hoe geven we de $p$-waarde grafisch weer in de $F$-verdeling?',
    options: [
      'Het oppervlak onder de curve rechts van 5.2',
      'Het oppervlak rechts van 5.2 en links van $1/5.2 = 0.19$',
      'Dit kan niet worden afgeleid uit de beschikbare informatie',
      'Het oppervlak onder de curve links van 5.2',
    ],
    correctIndex: 0,
    optionExplanations: [
      'Precies! De $F$-verdeling is rechtsscheef en begint bij $0$; alleen *grote* $F$-waarden geven bewijs tegen $H_0$, dus de $p$-waarde is altijd het oppervlak **rechts** van $F$.',
      'Dat zou een tweezijdig plaatje zijn, maar de ANOVA $F$-toets is **altijd eenzijdig (rechtszijdig)** — waarden dicht bij $0$ spreken juist *voor* $H_0$.',
      'De richting van de $p$-waarde in een $F$-toets is altijd bekend zonder verdere gegevens: altijd het rechterstaartoppervlak boven de waargenomen $F$.',
      'Het oppervlak links van $5.2$ is $1 - p$ (bijna de hele curve bij een grote $F$), niet de $p$-waarde.',
    ],
    explanation:
      'De ANOVA **$F$-toets** is **altijd eenzijdig (rechtszijdig)**; de $p$-waarde is het oppervlak onder de curve **rechts** van $5.2$.',
  },
  {
    id: 'q-5',
    chapterId: 'ch-2',
    question:
      'Voor een steekproef is de Fisher $Z$-correlatiecoëfficiënt berekend als $r_Z = -0.27$. Bereken de gewone correlatie $r$.',
    options: ['$r = -0.28$', '$r = -0.26$', '$r = -0.07$', '$r = -0.14$'],
    correctIndex: 1,
    optionExplanations: [
      '$-0.28$ gaat de verkeerde kant op! Omdat de Fisher-$Z$-transformatie waarden *uitrekt* weg van $0$, ligt $|r|$ na terugrekenen altijd iets **dichter bij $0$** dan $|r_Z|$.',
      'Helemaal goed! $r = \\tanh(-0.27) = \\frac{e^{2(-0.27)} - 1}{e^{2(-0.27)} + 1} = \\frac{0.5827 - 1}{0.5827 + 1} = -0.2636 \\approx \\mathbf{-0.26}$.',
      '$-0.07$ is ongeveer $-0.27^2$, wat niets met de inverse Fisher-$Z$-formule $\\tanh(r_Z)$ te maken heeft.',
      '$-0.14$ is ongeveer de helft van $-0.27$ — alsof je alleen de factor $\\frac{1}{2}$ hebt omgekeerd zonder de exponentiële functie $e^{2r_Z}$ te gebruiken.',
    ],
    explanation:
      '$r = \\tanh(-0.27) = \\frac{e^{-0.54} - 1}{e^{-0.54} + 1} = -0.2636 \\approx \\mathbf{-0.26}$.',
  },
  {
    id: 'q-6',
    chapterId: 'ch-2',
    question:
      'Bij een steekproef van $n = 52$ is $r = 0.71$. Bereken de $t$-teststatistic voor $H_0: \\rho = 0$ (tweezijdig).',
    options: ['$t = 7.13$', '$t = 6.99$', '$t = 10.12$', '$t = 9.32$'],
    correctIndex: 0,
    optionExplanations: [
      'Spot on! $t = \\frac{r\\sqrt{n-2}}{\\sqrt{1-r^2}} = \\frac{0.71\\sqrt{50}}{\\sqrt{1-0.71^2}} = \\frac{5.0205}{0.7042} = \\mathbf{7.13}$ bij $df = 50$.',
      '$6.99$ krijg je als je vergeet de wortel aan te passen of te vroeg afrondt; controleer dat je $n - 2 = 50$ onder de wortel gebruikt.',
      '$10.12$ krijg je als je in de noemer $1 - r^2 = 0.4959$ vergeet onder de wortel te zetten ($5.0205 / 0.4959 = 10.12$)!',
      '$9.32$ lijkt op een foutieve benadering of het verwisselen van $n - 2$ en $r$; houd altijd tussendoor 5 decimalen aan.',
    ],
    explanation:
      '$t = \\frac{0.71\\sqrt{50}}{\\sqrt{1 - 0.71^2}} = \\frac{5.0205}{0.7042} = \\mathbf{7.13}$ ($df = 50$).',
  },
  {
    id: 'q-8',
    chapterId: 'ch-2',
    question:
      'Bij $n = 67$ is $r = 0.75$. Bekijk over het 95%-BI voor $\\rho$:\n- Claim A: Het interval is symmetrisch rond $r = 0.75$.\n- Claim B: Je hebt de Fisher $Z$-transformatie nodig om dit interval te verkrijgen.',
    options: [
      'Claim A is incorrect, Claim B is incorrect',
      'Claim A is correct, Claim B is correct',
      'Claim A is incorrect, Claim B is correct',
      'Claim A is correct, Claim B is incorrect',
    ],
    correctIndex: 2,
    optionExplanations: [
      'Claim A is inderdaad incorrect, maar Claim B klopt wél: je moet eerst naar de onbegrensde Fisher-$Z$-schaal en daarna met $\\tanh$ terugrekenen.',
      'Bij een hoge correlatie als $r = 0.75$ zit de harde muur bij $+1.00$ heel dichtbij! De verdeling is daardoor scheef en het interval op de $r$-schaal is **niet** symmetrisch rond $0.75$.',
      'Precies! Op de $r$-schaal is het interval **asymmetrisch** (Claim A fout) — alleen op de getransformeerde Fisher-$Z$-schaal is het symmetrisch, dus je hebt Fisher’s $Z$ echt nodig (Claim B goed).',
      'Hier zijn beide claims omgekeerd beoordeeld: de asymmetrie van $r$ bij hoge $|r|$ is nu juist de reden waarom Fisher’s $Z$ nodig is.',
    ],
    explanation:
      'Door de muur bij $\\pm 1$ is de verdeling van $r$ scheef bij $|r| > 0$: het BI is **asymmetrisch** rond $r$ en vereist **Fisher’s $Z$**.',
  },
  {
    id: 'q-49',
    chapterId: 'ch-2',
    question:
      'In een steekproef van $n = 52$ vind je $r = 0.70$. Je wilt **met de hand** toetsen: $H_0: \\rho = 0.50$ vs. $H_a: \\rho > 0.50$ via Fisher’s $Z$. Wat is $Z$?',
    options: ['$Z = 1.40$', '$Z = 2.57$', '$Z = 2.23$', '$Z = 0.05$'],
    correctIndex: 2,
    optionExplanations: [
      'Hier ben je vergeten *beide* getallen te transformeren: $(0.70 - 0.50) \\times \\sqrt{49} = 1.40$. Reken eerst zowel $r$ als $\\rho_0$ om met $\\frac{1}{2}\\ln\\frac{1+r}{1-r}$!',
      'Typische halve fout! Hier is alleen $r = 0.70$ getransformeerd ($0.8673$), maar werd $\\rho_0 = 0.50$ niet omgezet: $(0.8673 - 0.50) \\times 7 = 2.57$.',
      'Helemaal top! $r_Z = 0.8673$, $\\rho_Z = 0.5493$, en $SE = 1/\\sqrt{52 - 3} = 1/7$. Dus $Z = (0.8673 - 0.5493) \\times 7 = \\mathbf{2.23}$.',
      '$0.05$ is een veelvoorkomende verwarring met het significantieniveau $\\alpha = 0.05$, niet de berekende $Z$-statistiek.',
    ],
    explanation:
      'Transformeer **zowel $r$ als $\\rho_0$**: $(0.8673 - 0.5493) / (1/\\sqrt{49}) = \\mathbf{2.23}$.',
  },
  {
    id: 'q-59',
    chapterId: 'ch-2',
    question:
      'JASP ANOVA-tabel voor `van_apeldoorn.sav` ($n = 153$, enkelvoudige regressie): $SS_{\\text{Reg}} = 2587.086$, $SS_{\\text{Res}} = 10879.749$. Wat zijn $df_{\\text{res}}$ en $s = \\sqrt{MSE}$?',
    options: [
      '$df_{\\text{res}} = 151,\\; s = 8.49$',
      '$df_{\\text{res}} = 152,\\; s = 8.46$',
      '$df_{\\text{res}} = 151,\\; s = 72.05$',
      '$df_{\\text{res}} = 152,\\; s = 71.58$',
    ],
    correctIndex: 0,
    optionExplanations: [
      'Precies! $df_{\\text{res}} = 153 - 2 = \\mathbf{151}$, $MSE = 10879.749 / 151 = 72.051$, en dus $s = \\sqrt{72.051} = \\mathbf{8.49}$.',
      'Bij $df = 152 = n - 1$ heb je $df_{\\text{total}}$ gebruikt in plaats van $df_{\\text{res}} = n - 2 = 151$.',
      'Je $df_{\\text{res}} = 151$ klopt, maar $72.05$ is de *variantie* $MSE = s^2$ — je bent nog vergeten de wortel te trekken!',
      'Hier zitten beide foutjes tegelijk: gedeeld door $df_{\\text{total}} = 152$ én nog niet de wortel getrokken.',
    ],
    explanation:
      '$df_{\\text{res}} = 153 - 2 = \\mathbf{151}$, $MSE = 10879.749 / 151 = 72.051 \\Rightarrow s = \\sqrt{72.051} = \\mathbf{8.49}$.',
  },
  {
    id: 'q-60',
    chapterId: 'ch-2',
    question:
      'In `van_apeldoorn.sav` ($n=153, s=8.49, \\sum(x_i-\\bar{x})^2=511\\,751.3$) voorspel je **één toekomstige cliënt** met $scl = 130$ ($(x^*-\\bar{x})^2=3961.695$). Wat is $SE_{\\hat{y}}$?',
    options: ['$1.01$', '$8.55$', '$8.49$', '$0.69$'],
    correctIndex: 1,
    optionExplanations: [
      '$1.01$ is $SE_{\\hat{\\mu}}$ (voor het *gemiddelde* van alle cliënten met $scl = 130$), waarbij je de extra **$1 +$** onder de wortel vergeet!',
      'Helemaal goed! $SE_{\\hat{y}} = 8.49\\sqrt{1 + 1/153 + 3961.695/511\\,751.3} = 8.49\\sqrt{1.01428} = \\mathbf{8.55}$ — ruim $8\\times$ zo breed als $SE_{\\hat{\\mu}}$.',
      '$8.49$ is de modelstandaardfout $s$ zelf; die vergeet de kleine extra onzekerheid in de ligging van de lijn ($1/n$ en $(x^* - \\bar{x})^2 / SS_x$).',
      '$0.69$ is ongeveer $s/\\sqrt{n} = 8.49/\\sqrt{153}$ — dat is de standaardfout van een gemiddelde aan de lijn, niet van één toekomstige cliënt.',
    ],
    explanation:
      'Voor **één toekomstige cliënt** staat altijd **`1 +`** onder de wortel: $SE_{\\hat{y}} = 8.49\\sqrt{1 + 1/153 + 3961.695/511\\,751.3} = \\mathbf{8.55}$.',
  },
  {
    id: 's2-ch2-01',
    chapterId: 'ch-2',
    question:
      'Welke optelsom in de ANOVA-tabel voor enkelvoudige regressie klopt **altijd**, en welke optelsom mag je **nooit** maken?',
    options: [
      'Wel: $SSM + SSE = SST$ en $DFM + DFE = DFT$; Nooit: $MSM + MSE = MST$',
      'Wel: $MSM + MSE = MST$; Nooit: $SSM + SSE = SST$',
      'Wel: $DFM + DFT = DFE$; Nooit: $SSM + SSE = SST$',
      'Alle rijen tellen altijd keurig bij elkaar op, inclusief $MSM$, $MSE$ en $MST$',
    ],
    correctIndex: 0,
    optionExplanations: [
      'Precies! Zowel kwadratensommen ($SS$) als vrijheidsgraden ($DF$) tellen exact op, maar *gemiddelde kwadraten* ($MS = SS/DF$) mag je door de verschillende noemers nooit optellen!',
      'Dit staat precies omgekeerd! $SS$ telt altijd exact op tot $SST$, maar $MS$ deelt door verschillende vrijheidsgraden ($1$, $n-2$, $n-1$) en telt dus niet op.',
      'De totaal-rij heeft altijd de meeste vrijheidsgraden ($DFT = n - 1 = 1 + (n - 2) = DFM + DFE$), dus $DFM + DFT = DFE$ klopt niet.',
      'Een veelvoorkomende tentamenfout! Check maar met getallen: $MSM$ is vaak gigantisch en $MSE$ klein, terwijl $MST$ er ergens tussenin ligt.',
    ],
    explanation:
      'Onthoud: **`SST = SSM + SSE`** en **`DFT = DFM + DFE`**, maar **Mean Squares ($MSM, MSE$) tel je nooit op**!',
  },
  {
    id: 's2-ch2-02',
    chapterId: 'ch-2',
    question:
      'Enkelvoudige regressie ($n = 27$) geeft $SSM = 36$ en $SSE = 100$. Wat zijn **$F$** en **$r^2$**?',
    options: [
      '$F = 0.36$ en $r^2 = 0.360$',
      '$F = 3.60$ en $r^2 = 0.735$',
      '$F = 9.00$ en $r^2 = 0.735$',
      '$F = 9.00$ en $r^2 = 0.265$',
    ],
    correctIndex: 3,
    optionExplanations: [
      'Hier is $SSM / SSE = 36/100 = 0.36$ genomen voor allebei, zonder te delen door $DFE = 25$ voor $MSE$ en zonder $SST = 136$ als noemer voor $r^2$.',
      'Voor $r^2$ is hier $SSE / SST = 100/136 = 0.735$ genomen (het *onverklaarde* deel!) en $F$ is niet berekend met $MSE = 100/25 = 4$.',
      'Je $F = 9.00$ klopt helemaal, maar $0.735$ is $1 - r^2 = SSE/SST$ — het percentage dat je model juist *niet* verklaart!',
      'Helemaal top! $DFM = 1, DFE = 25 \\Rightarrow MSM = 36, MSE = 100/25 = 4 \\Rightarrow F = 36/4 = \\mathbf{9.00}$. Met $SST = 136$ geldt $r^2 = 36/136 = \\mathbf{0.265}$.',
    ],
    explanation:
      '$MSE = 100 / 25 = 4 \\Rightarrow F = 36 / 4 = \\mathbf{9.00}$, en $r^2 = 36 / (36 + 100) = \\mathbf{0.265}$.',
  },
  {
    id: 's2-ch2-03',
    chapterId: 'ch-2',
    question:
      'In een enkelvoudige regressie met een **negatieve helling** ($b_1 < 0$) geeft de ANOVA-tabel $F(1, 48) = 20.25$. Wat is de waarde van de **$t$-statistiek** voor zowel de helling als correlatie $r$?',
    options: ['$t = +4.50$', '$t = +20.25$', '$t = -4.50$', '$t = -20.25$'],
    correctIndex: 2,
    optionExplanations: [
      'De grootte $|t| = \\sqrt{20.25} = 4.50$ klopt helemaal, maar omdat $b_1 < 0$ is, moet je het **minteken** van de helling terugzetten!',
      '$F$ is al het kwadraat van $t$; om terug te gaan naar $t$ moet je de wortel nemen én het teken van $b_1$ overnemen.',
      'Helemaal scherp! In enkelvoudige regressie geldt $F = t^2$, dus $|t| = \\sqrt{20.25} = 4.50$. Omdat de helling negatief is, wordt het **$t = -4.50$** (gelijk aan $t_{\\text{correlatie}}$!).',
      'Hier ontbreekt de wortel en werd alleen het minteken gezet; $\\sqrt{20.25} = 4.50$, niet $20.25$.',
    ],
    explanation:
      'Via de heilige driehoek $F = t^2$: $|t| = \\sqrt{20.25} = 4.50$, en omdat **$b_1 < 0$** geldt **$t_{\\text{helling}} = t_{\\text{correlatie}} = -4.50$**.',
  },
  {
    id: 's2-ch2-04',
    chapterId: 'ch-2',
    question:
      'Waarom kiezen onderzoekers in **enkelvoudige** regressie (één predictor $x$) vaak liever voor de **$t$-toets** op $\\beta_1$ dan voor de ANOVA **$F$-toets**?',
    options: [
      'Omdat de $t$-toets altijd een kleinere tweezijdige $p$-waarde oplevert dan $F$',
      'Omdat je met de $t$-toets ook eenzijdig kunt toetsen én direct een betrouwbaarheidsinterval voor $\\beta_1$ opstelt',
      'Omdat de $t$-toets geen aannames over de residuen nodig heeft',
      'Omdat de $F$-toets alleen mag worden gebruikt als $r^2 > 0.50$',
    ],
    correctIndex: 1,
    optionExplanations: [
      'Voor een *tweezijdige* toets zijn de $p$-waarden van $t$ en $F$ altijd exact gelijk ($F = t^2$); geen van beide heeft een kleinere $p$-waarde.',
      'Precies! Omdat $F$ altijd rechtszijdig is (en geen teken kent), biedt $t$ meer flexibiliteit voor gerichte eenzijdige hypotheses en het BHI $b_1 \\pm t^* SE_{b_1}$.',
      'Beide toetsen steunen op precies dezelfde vier regressie-aannames (SRS, lineariteit, constante spreiding, normale residuen).',
      'Je mag de $F$-toets voor elke $r^2$ uitvoeren — ook als $r^2 = 0.05$ of $0.14$ (zoals in de BMI-casus).',
    ],
    explanation:
      'Tweezijdig zijn $F$ en $t$ gelijk, maar de **$t$-toets** is flexibeler: **eenzijdig toetsen** én direct een **BHI voor $\\beta_1$**.',
  },
  {
    id: 's2-ch2-05',
    chapterId: 'ch-2',
    question:
      'In de BMI-casus ($n = 100$) vind je $F(1, 98) = 17.10$ met **$p < 0.0005$**, maar slechts **$r^2 = 14.85\\%$**. Welke conclusie is juist?',
    options: [
      'Er is een rekenfout gemaakt: bij $p < 0.0005$ moet $r^2$ minstens $80\\%$ zijn',
      'Het verband is zo zwak dat de $p$-waarde genegeerd moet worden en het model fout is',
      'Het model verklaart niet alleen $14.85\\%$ van BMI, maar bewijst dat stappen $85\\%$ van BMI niet beïnvloeden',
      'Een kleine $p$-waarde bewijst betrouwbaar dat het verband niet $0$ is, maar niet dat $r^2$ groot is — kijk altijd naar allebei',
    ],
    correctIndex: 3,
    optionExplanations: [
      'Er is zeker geen rekenfout! Zelfs een bescheiden $r^2$ (zoals $14.85\\%$ of $10\\%$) levert bij voldoende steekproefgrootte moeiteloos een piepkleine $p$-waarde op.',
      'Het model is niet fout: $14.85\\%$ verklaarde variantie bij een complex fenomeen als BMI uit alleen het aantal stappen is heel informatief en zeer significant.',
      'Let op causale taal (“beïnvloeden”): $r^2$ is een statistische maat voor voorspelkracht in een observationele steekproef, geen bewijs van oorzakelijk percentage.',
      'Helemaal scherp! **$p$** vertelt of het verband waarschijnlijk echt niet $0$ is; **$r^2$** vertelt hoe sterk en praktisch nuttig het verband is.',
    ],
    explanation:
      'Statistisch significant (**$p < 0.0005$**) betekent niet automatisch een hoge **$r^2$** ($14.85\\%$). Rapporteer en interpreteer altijd allebei!',
  },
  {
    id: 's2-ch2-06',
    chapterId: 'ch-2',
    question:
      'Waarom lopen zowel het betrouwbaarheidsinterval (CI) als het voorspellingsinterval (PI) in een regressiegrafiek als een **zandloper** (smalst in het midden, breder naar de randen)?',
    options: [
      'Door de term $(x^* - \\bar{x})^2$ in beide standaardfouten: die is $0$ precies bij $x^* = \\bar{x}$ en groeit aan de uiteinden',
      'Omdat $s$ zelf groter wordt zodra $x^*$ ver van het gemiddelde afligt',
      'Omdat de steekproefgrootte $n$ aan de randen van de formule wordt gedeeld door 2',
      'Omdat de regressielijn aan de randen plotseling krom gaat lopen',
    ],
    correctIndex: 0,
    optionExplanations: [
      'Exact! De lijn kan licht wiebelen om zijn draaipunt $(\\bar{x}, \\bar{y})$. Precies bij $x^* = \\bar{x}$ is $(x^* - \\bar{x})^2 = 0$; verder weg telt onzekerheid over de helling steeds harder mee.',
      'De modelstandaardfout $s$ is één vast getal voor het hele model (aanname van constante spreiding) en verandert niet met $x^*$.',
      'De steekproefgrootte $n$ is één vast getal en verandert nooit halverwege de formule.',
      'In lineaire regressie blijft de regressielijn kaarsrecht; alleen de *onzekerheidsbanden* eromheen buigen naar buiten weg.',
    ],
    explanation:
      'Door **$(x^* - \\bar{x})^2$** onder de wortel zijn zowel CI als PI het **smalst bij $x^* = \\bar{x}$** en waaieren ze naar de randen uit.',
  },
  {
    id: 's2-ch2-07',
    chapterId: 'ch-2',
    question:
      'In een enkelvoudige regressie met $n = 25$ en $s = 5.0$ wil je voorspellen precies bij **$x^* = \\bar{x}$**. Wat zijn **$SE_{\\hat{\\mu}}$** (gemiddelde) en **$SE_{\\hat{y}}$** (één individu)?',
    options: [
      '$SE_{\\hat{\\mu}} = 5.00$ en $SE_{\\hat{y}} = 1.00$',
      '$SE_{\\hat{\\mu}} = 1.00$ en $SE_{\\hat{y}} = 6.00$',
      '$SE_{\\hat{\\mu}} = 1.00$ en $SE_{\\hat{y}} = 5.10$',
      '$SE_{\\hat{\\mu}} = 0.20$ en $SE_{\\hat{y}} = 5.00$',
    ],
    correctIndex: 2,
    optionExplanations: [
      'Hier zijn beide antwoorden omgekeerd en is $s$ zelf genomen in plaats van $5\\sqrt{1 + 1/25}$: één individu is altijd *onzekerder* dan een groepsgemiddelde!',
      'Typische rekenfout: je mag de `1` niet buiten de wortel optellen ($5 + 1 = 6$). De `1` staat *onder* de wortel: $5\\sqrt{1 + 0.04} = 5.10$.',
      'Helemaal juist! Bij $x^* = \\bar{x}$ valt de tweede breuk weg: $SE_{\\hat{\\mu}} = 5\\sqrt{1/25} = \\mathbf{1.00}$ en $SE_{\\hat{y}} = 5\\sqrt{1 + 1/25} = 5\\sqrt{1.04} = \\mathbf{5.10}$.',
      'Hier is voor $SE_{\\hat{\\mu}}$ door $n = 25$ gedeeld in plaats van door $\\sqrt{25} = 5$, en voor $SE_{\\hat{y}}$ is de term $+1/25$ weggelaten.',
    ],
    explanation:
      'Bij $x^* = \\bar{x}$ valt $(x^* - \\bar{x})^2$ weg: $SE_{\\hat{\\mu}} = 5/5 = \\mathbf{1.00}$ en $SE_{\\hat{y}} = 5\\sqrt{1.04} = \\mathbf{5.10}$.',
  },
  {
    id: 's2-ch2-08',
    chapterId: 'ch-2',
    question:
      'Bereken de handmatige standaardfout van het intercept **$SE_{b_0}$** voor $n = 10$, $s = 4$, $\\bar{x} = 6$ en $\\sum(x_i - \\bar{x})^2 = 90$.',
    options: ['$1.26$', '$2.00$', '$4.00$', '$2.83$'],
    correctIndex: 3,
    optionExplanations: [
      '$1.26 = 4\\sqrt{1/10}$ vergeet de term $\\frac{\\bar{x}^2}{\\sum(x_i - \\bar{x})^2} = \\frac{36}{90} = 0.40$ onder de wortel!',
      '$2.00 = 4 \\times 0.5$ vergeet de wortel te nemen over $0.10 + 0.40 = 0.50$. Het juiste resultaat is $4 \\times \\sqrt{0.50} = 2.83$.',
      '$4.00$ is gewoon $s$ zelf; die gebruikt geen van beide termen onder de wortel.',
      'Prachtig gerekend! $SE_{b_0} = s\\sqrt{\\frac{1}{n} + \\frac{\\bar{x}^2}{\\sum(x_i - \\bar{x})^2}} = 4\\sqrt{\\frac{1}{10} + \\frac{36}{90}} = 4\\sqrt{0.50} = \\mathbf{2.83}$.',
    ],
    explanation:
      '$SE_{b_0} = 4\\sqrt{0.10 + 36/90} = 4\\sqrt{0.50} = \\mathbf{2.83}$ (eigenlijk precies $SE_{\\hat{\\mu}}$ ingevuld bij $x^* = 0$!).',
  },
  {
    id: 's2-ch2-09',
    chapterId: 'ch-2',
    question:
      'Kijk naar de formule $\\sigma_{b_1} = \\sigma / \\sqrt{\\sum(x_i - \\bar{x})^2}$. Wat gebeurt er met de **precisie** van de geschatte helling $b_1$ als je de $x$-waarden verder uit elkaar spreidt?',
    options: [
      'De precisie stijgt: grotere spreiding in $x$ verlaagt de standaardfout $SE_{b_1}$',
      'De precisie daalt: grotere spreiding in $x$ blaast $SE_{b_1}$ juist op',
      'De spreiding van $x$ heeft helemaal geen invloed op $SE_{b_1}$',
      'De helling $b_1$ wordt dan altijd precies gelijk aan $0$',
    ],
    correctIndex: 0,
    optionExplanations: [
      'Precies! Net als twee spijkers ver uit elkaar een houten lat veel steviger vastpinnen dan twee spijkers vlak naast elkaar, verlaagt een breder $x$-bereik de wiebelmarge $SE_{b_1}$.',
      'Je haalt het om met de noemer! Omdat $\\sqrt{\\sum(x_i - \\bar{x})^2}$ in de *noemer* staat, maakt een grotere spreiding in $x$ de breuk juist *kleiner* (preciezer!).',
      'De spreiding in $x$ staat letterlijk in de noemer van $\\sigma_{b_1}$ en is daarom naast $n$ en $\\sigma$ één van de drie bepalers van precisie.',
      'Een breder $x$-bereik verandert de echte populatiehelling $\\beta_1$ niet naar $0$; het maakt alleen onze schatting ervan veel nauwkeuriger.',
    ],
    explanation:
      'Hoe breder de **$x$-waarden uitgespreid** zijn, hoe groter de noemer $\\sqrt{\\sum(x_i - \\bar{x})^2}$ en hoe **kleiner $SE_{b_1}$**!',
  },
  {
    id: 's2-ch2-10',
    chapterId: 'ch-2',
    question:
      'Wanneer betekent een populatiecorrelatie van **$\\rho = 0$** dat $x$ en $y$ ook echt **volledig onafhankelijk** zijn?',
    options: [
      'Altijd, voor elke mogelijke verdeling van $x$ en $y$',
      'Uitsluitend wanneer $x$ en $y$ *jointly Normal* (gezamenlijk normaal) verdeeld zijn',
      'Alleen als de steekproefgrootte kleiner is dan $30$',
      'Alleen wanneer de rollen van $x$ en $y$ worden omgewisseld in een regressie',
    ],
    correctIndex: 1,
    optionExplanations: [
      'Denk aan een mooie symmetrische parabool ($y = x^2$): $r$ en $\\rho$ kunnen exact $0$ zijn terwijl $y$ juist 100% afhankelijk is van $x$!',
      'Helemaal scherp! Alleen als $x$ zelf normaal is én $y$ voor elke vaste $x$ normaal is (*jointly Normal*), garandeert $\\rho = 0$ volledige onafhankelijkheid.',
      'De grootte van $n$ verandert niets aan het wiskundige verschil tussen lineaire ongecorreleerdheid en volledige onafhankelijkheid.',
      'Correlatie is juist volledig symmetrisch in $x$ en $y$; rollen omwisselen heeft alleen effect bij regressie, niet op $\\rho = 0$.',
    ],
    explanation:
      'Alleen als $x$ en $y$ ***jointly Normal*** zijn betekent **$\\rho = 0$** ook écht dat ze volledig onafhankelijk zijn.',
  },
  {
    id: 's2-ch2-11',
    chapterId: 'ch-2',
    question:
      'In Practicum 3.2 (`van_apeldoorn.sav`, $n = 153$, $r = 0.438$) toets je **met de hand** eenzijdig $H_0: \\rho = 0.30$ vs. $H_a: \\rho > 0.30$ (met $\\alpha = 0.05$). Met $r_Z = 0.470$, $\\rho_Z = 0.310$ en $SE = 1/\\sqrt{150} = 0.0816$, wat vind je?',
    options: [
      '$Z = 1.69$, dus we verwerpen $H_0$ niet',
      '$Z = 1.96$ ($p \\approx 0.05$), dus tweezijdig verwerpen we niet',
      '$Z = 1.96$ ($p \\approx 0.025 < 0.05$), dus we verwerpen $H_0$ (eenzijdig)',
      '$Z = 0.16$, dus er is geen enkel bewijs tegen $H_0$',
    ],
    correctIndex: 2,
    optionExplanations: [
      'Hier is $0.160 / 0.0816$ niet goed uitgerekend ($0.160 / 0.0816 = 1.96$, geen $1.69$). Bij eenzijdige toetsing is de grens trouwens $z^* = 1.645$.',
      'Let op de toetsrichting! De vraag is **eenzijdig** ($H_a: \\rho > 0.30$), dus gebruik je niet de tweezijdige $p = 0.05$, maar de helft: $p \\approx 0.025 < 0.05$.',
      'Helemaal goed! $Z = (0.470 - 0.310) / 0.0816 = \\mathbf{1.96}$. Eenzijdig geeft dit $p \\approx 0.025 < 0.05$, dus we verwerpen $H_0: \\rho = 0.30$.',
      '$0.16$ is alleen het verschil in de teller ($0.470 - 0.310$) — je moet nog delen door $SE = 1/\\sqrt{150} = 0.0816$.',
    ],
    explanation:
      '$Z = (0.470 - 0.310) / 0.0816 = \\mathbf{1.96}$ $\\Rightarrow$ eenzijdig **$p \\approx 0.025 < 0.05$**, dus verwerp $H_0$.',
  },
  {
    id: 's2-ch2-12',
    chapterId: 'ch-2',
    question:
      'In het collegevoorbeeld van Fisher’s $Z$ ($n = 50, r = 0.358$) krijg je op de $Z$-schaal het 95%-BI $(0.089;\\; 0.661)$, en na terugrekenen met $\\tanh$ op de $r$-schaal **$(0.088;\\; 0.579)$**. Welke twee uitspraken kloppen volgens College 3?',
    options: [
      'Overal waar in de slides `log` staat bedoelt de docent `log₁₀`, en JASP toetst $H_0: \\rho = 0.30$ automatisch',
      'Overal waar in de slides `log` staat bedoelt de docent `ln`, en JASP berekent wél het BI maar toetst $\\rho_0 \\neq 0$ niet direct',
      'Op de $r$-schaal is $(0.088;\\; 0.579)$ exact symmetrisch rond $0.358$',
      'Je gebruikt `1/√n` als standaardfout op de $Z$-schaal, en `tanh` rekent van $r$ naar $r_Z$',
    ],
    correctIndex: 1,
    optionExplanations: [
      'Dubbele instinker! In Stats2 betekent `log` juist de *natuurlijke* logaritme **`ln`**, en JASP heeft géén direct knopje om tegen $\\rho_0 \\neq 0$ te toetsen.',
      'Helemaal scherp! Gebruik op je rekenmachine altijd **`ln`** (niet `log10`), en weet dat een toets tegen $\\rho_0 \\neq 0$ altijd **met de hand** via Fisher’s $Z$ moet.',
      'Check het maar: $0.358 - 0.088 = 0.270$, maar $0.579 - 0.358 = 0.221$ — duidelijk *asymmetrisch* door de muur bij $+1$!',
      'Op de $Z$-schaal is de standaardfout $1/\\sqrt{n - 3}$ (niet $1/\\sqrt{n}$), en `tanh` rekent juist *terug* van $r_Z$ naar $r$.',
    ],
    explanation:
      'Twee gouden College 3-tips: **`log` = `ln`**, en **toetsen tegen $\\rho_0 \\neq 0$ moet altijd met de hand** via Fisher’s $Z$ (JASP doet alleen het BI).',
  },
  {
    id: 's2-ch2-13',
    chapterId: 'ch-2',
    question:
      'In de navelstrengstudie ($n = 6$, $s_x = 8.36062$, $s = 4.70397$, $b_1 = 0.91846$) wil je zonder software $t = b_1 / SE_{b_1}$ berekenen. Wat zijn **$\\sum(x_i - \\bar{x})^2$** en **$t$**?',
    options: [
      '$\\sum(x_i - \\bar{x})^2 = 419.4$ en $t = 4.00$',
      '$\\sum(x_i - \\bar{x})^2 = 69.9$ en $t = 1.63$',
      '$\\sum(x_i - \\bar{x})^2 = 349.5$ en $t = 2.78$',
      '$\\sum(x_i - \\bar{x})^2 = 349.5$ en $t = 3.65$',
    ],
    correctIndex: 3,
    optionExplanations: [
      'Hier is vermenigvuldigd met $n = 6$ in plaats van met $n - 1 = 5$ in de sluiproute $(n - 1)s_x^2$.',
      '$69.9 = s_x^2$ is de *variantie* van $x$; je bent nog vergeten te vermenigvuldigen met $n - 1 = 5$ om $\\sum(x_i - \\bar{x})^2$ te krijgen.',
      'Je $\\sum(x_i - \\bar{x})^2 = 349.5$ klopt helemaal! Maar $2.776$ is de kritieke tabelwaarde $t^*$ bij $df = 4$, niet de gevonden toetsingsgrootheid $t = 0.91846 / 0.25162$.',
      'Helemaal top! $\\sum(x_i - \\bar{x})^2 = (6 - 1) \\times 8.36062^2 = 349.5$. Dan $SE_{b_1} = 4.70397 / \\sqrt{349.5} = 0.25162$, en $t = 0.91846 / 0.25162 = \\mathbf{3.65}$ ($df = 4$).',
    ],
    explanation:
      'Met de sluiproute $(n-1)s_x^2 = 5 \\times 8.36062^2 = \\mathbf{349.5}$ vind je $SE_{b_1} = 0.25162$ en **$t = 3.65$** ($df = 4, P = 0.022$).',
  },
];
