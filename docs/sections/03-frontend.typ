#import "../template.typ": commented-code

= Frontend <frontend>

== Úloha a odpovědnosti

Frontend tvoří hlavní uživatelské rozhraní Nestor+. Zpřístupňuje obsah
čtyř gramotností, interaktivní procvičování, vstupní test a osobní profil.
Zajišťuje navigaci, okamžitou zpětnou vazbu k odpovědím a formuláře pro
registraci, přihlášení či správu účtu. S backendem komunikuje při práci
s osobními údaji a výsledky a odesílá vybrané události používání.

Vzdělávací texty, definice aktivit a jejich běžné vyhodnocení jsou součástí
klienta. Backend spravuje účty, oprávnění a trvalé osobní záznamy.
Samostatná hra o rozpočtu domácnosti je z finanční části dostupná odkazem;
její rozhraní ani herní engine nejsou součástí hlavního frontendu.

== Použité technologie

Základem je *Vue 3* a *TypeScript*. Jednostránková aplikace (SPA) byla
zvolena kvůli interaktivnímu charakteru webu: kvízy, přesouvání položek,
přehrávání videí a změny zobrazeného obsahu vyžadují průběžnou aktualizaci
rozhraní bez načítání celé stránky. *Vite* poskytuje vývojové prostředí
a vytváří statické soubory pro nasazení na webový server.

Aplikaci doplňuje několik běžných knihoven. *Vue Router* zajišťuje navigaci
mezi stránkami a *Pinia* sdílí obsahová data, například slovník a abecedu
gramotností. *Axios* soustřeďuje HTTP komunikaci s backendem. Vzhled
vychází z *Tailwind CSS* a společných stylů; komponenty Vue skládají
jednotlivé stránky i opakovaně používané aktivity.

== Architektura a návrhové principy

Aplikace běží v prohlížeči a stránky vybírá podle aktuální URL. Sdílená
rozvržení poskytují hlavičku, navigaci a patičku, do nichž router vkládá
obsah zvolené stránky. Přihlašovací a obnovovací formuláře používají
vlastní rozvržení. Většina stránek se načítá až při otevření příslušné
trasy, což rozděluje klientský kód do menších částí.

Stránky propojují obsah a aktivity, zatímco společné komponenty řeší
například karty, drobečkovou navigaci, přehrávač nebo konkrétní druh kvízu.
Parametry komponent určují otázky, odpovědi a barevné téma; události
komponent oznamují dokončení nadřazené stránce. Stav rozpracované
aktivity zůstává převážně v její komponentě. Pinia zpřístupňuje sdílený
obsah a služby oddělují síťová volání od vykreslování.

Navigační kontrola rozlišuje přihlášeného uživatele a hosta. U chráněných
tras vyžaduje jeden z těchto režimů. Při potvrzeném nedokončení
vstupního testu směruje přihlášeného uživatele k testu. Vstupní test
a profil jsou z této kontroly vyňaty. Jde o řízení
průchodu rozhraním. Oprávnění k serverovým datům ověřuje backend při
každém chráněném požadavku.

== Organizace obsahu a aktivit

Obsah je členěn podle digitální, finanční, sociální a zdravotní gramotnosti.
Rozcestníky propojují tematické články, slovník, abecedu pojmů, videa
a procvičování. Základní členění doplňují pracovní listy a výstupy
z konferencí. Texty a definice úloh jsou součástí zdrojů
frontendu, takže jejich změny se zveřejňují novým sestavením a nasazením.

Sdílené komponenty umožňují kombinovat výklad s kvízy, bodovanými
otázkami, pexesem, řazením obrázků, přiřazováním pojmů a dalšími úlohami.
Správnost a vysvětlení běžného procvičování se zobrazují přímo v prohlížeči.
Scénářové otázky označované jako simulátory mají společnou podobu zadání,
volby odpovědi a vysvětlení. Ve finanční, sociální a zdravotní gramotnosti
jsou sebereflexe součástí seznamu simulátorů. Digitální gramotnost nabízí
sebereflexe v kurzech. Obě umístění používají stejnou komponentu
s přepínači pro výběr úrovně. U přihlášených uživatelů se odpovědi
předávají backendu. Osobní profil načítá a zobrazuje PGN ze serveru.

Šest digitálních kurzů pokrývá hledání informací, komunikaci a nákupy,
tvorbu fotek a textů, ochranu před podvody, řešení technických potíží
a umělou inteligenci. Každý rozděluje výuku do krátkých samostatných
stránek: úvodu, šesti lekcí, závěrečného kvízu, sebehodnocení a shrnutí.
Každá část má vlastní URL, takže ji lze otevřít přímo. Sbalitelný obsah
ukazuje aktuální pozici, společná navigace propojuje předchozí
a následující část a shrnutí odkazuje na další kurz. Přechod mezi částmi
není podmíněn správným zodpovězením otázky. Obsah se přebírá z dodaných
JSON beze změny formulací; společný adaptér odděluje původní strukturu dat
od rozvržení webu. Kurzy tak sdílejí prezentaci i chování aktivit.

Rozhodovací procvičování poskytuje okamžité vysvětlení zvolené možnosti.
Po chybné odpovědi dovoluje další pokus, po správné ponechává výsledek
viditelný. Stejné chování používají binární situace i otázky se třemi
možnostmi. Závěrečný kvíz zobrazuje vždy jednu otázku, po odpovědi ukáže
vysvětlení a možnosti uzamkne. Po průchodu otázkami nabídne místní bodový
výsledek a opakování celého kvízu. Přihlášenému uživateli se zaznamenávají
volby v rozhodovacích úlohách i průchod závěrečným kvízem. Na stránce
sebehodnocení může uživatel odpovědět na několik výroků. Po každé volbě
se odpověď přihlášeného uživatele automaticky odešle jako samostatná
sebereflexe. Při dalších návštěvách stránka předvybere naposledy uloženou
úroveň každého zodpovězeného výroku. U hosta se volby uchovávají v paměti
do opuštění stránky.

Konzistenci zajišťují společná rozvržení, styly ovládacích prvků a barevná
témata gramotností. Rozvržení se přizpůsobuje šířce obrazovky. Formuláře
používají popisky a stavová hlášení, kvízy seskupují otázky pomocí
`fieldset` a `legend`. Některé aktivity s přesouváním podporují také výběr
klepnutím a ovládání klávesnicí, například při změně pořadí obrázků.

== Komunikace s backendem

=== Přístup k API a osobním datům <frontend-api>

Frontend volá API přes HTTP s daty v JSON; produkční nasazení používá
HTTPS. Základní adresu určuje `VITE_API_ENDPOINT` při sestavení.
Společný klient Axios přikládá přístupový JWT v hlavičce `Authorization`.
Přístupový i obnovovací token jsou uloženy v `localStorage`, aby
přihlášení přetrvalo obnovení stránky.

Při odpovědi `401` se klient přihlášeného uživatele pokusí obnovit
tokeny. Souběžné požadavky v téže kartě sdílejí jednu obnovu. Po jejím
úspěchu klient každý požadavek zopakuje nejvýše jednou. Pokud obnovovací
token chybí, API obnovu odmítne stavem `400`, `401` nebo `403`, případně
opakovaný požadavek vrátí `401`, klient ukončí místní relaci.
Při výpadku sítě nebo chybě serveru během obnovy předá chybu volající
komponentě, která může zobrazit například hlášení o neúspěšném uložení.

Frontend odesílá vstupní test, simulátory a sebereflexe různými operacemi.
U simulátoru předává identifikátor úlohy, index odpovědi a její správnost.
U sebereflexe předává identifikátor a zvolenou úroveň. Výroky digitálních
kurzů používají stejnou operaci jako sebereflexe v seznamu simulátorů.
Jejich identifikátor `DG-SR-` doplňuje číslo kurzu a dvojciferné pořadí
výroku. Klient odesílá souběžné volby postupně, aby se každá promítla
do dílčího skóre PGN. Klient podle poslední uložené úrovně předvybere
odpovídající možnost a označí sebereflexi v seznamu jako dokončenou.
U simulátorů se dokončené úlohy načítají samostatnou operací.

Režim hosta je místní stav klienta, který umožňuje průchod obsahem
bez uživatelského účtu. V tomto režimu se neodesílají osobní výsledky
ani telemetrie a nevzniká serverová historie uživatele. Stav rozpracované
aktivity v paměti komponenty může při opuštění stránky zaniknout;
trvalé osobní údaje se znovu načítají z backendu.

#block(breakable: false)[
=== Potvrzení odpovědi v simulátoru

Komponenta rozlišuje zodpovězenou úlohu (`completed`) a úspěšně uložený
výsledek (`saved`). Výběr odpovědi ihned uzamkne možnosti a zobrazí
vysvětlení. Přihlášenému uživateli komponenta uloží výsledek pro PGN.
Výřez z `submitAnswer` ukazuje zpracování odpovědi serveru.

#commented-code[
```typescript
// Během zápisu ani po potvrzeném uložení znovu neodesílat.
if (submitting.value || saved.value) return
if (selectedIndex.value === null) return
const index = selectedIndex.value
const answer = props.model.answers[index]
if (!answer) return

submitting.value = true
submissionError.value = false
try {
  await simulatorService.submitResult(props.model.id, index, answer.isCorrect)
  // Teprve potvrzení API znamená úspěšný zápis výsledku.
  saved.value = true
  emit('answered', props.model.id)
} catch {
  // Volba zůstává zachovaná pro ruční opakování zápisu.
  submissionError.value = true
} finally {
  submitting.value = false
}
```
]
]

Při chybě se zobrazí možnost zkusit zápis znovu. Příznaky brání opakování
během probíhajícího požadavku a po potvrzeném úspěchu v dané komponentě;
nejde o serverovou záruku jedinečného zpracování. Pokud se po uložení
ztratí odpověď serveru, další pokus může založit další záznam. Telemetrie
takové potvrzování výsledku nevyžaduje a PGN neovlivňuje.

U sebereflexe lze po uložení zvolit jinou úroveň. Pokud zápis selže,
rozhraní ponechá zvolenou úroveň a nabídne opakování zápisu.

=== Telemetrie

Telemetrie zaznamenává vybrané interakce přihlášeného uživatele:
navigaci mezi stránkami a zachycené kliknutí na externí odkaz,
přehrávání videa, průběh procvičování a kvízů i přihlášení a odhlášení.
Podle události přikládá například cestu stránky, identifikátor videa
a pozici přehrávání nebo identifikaci kvízu, zvolenou odpověď a výsledek.
Události vznikají v routeru a příslušných komponentách a službách.

Společná telemetrická služba doplní rozlišovač `type` a odešle událost
na endpoint `event` přes stejný autentizovaný API klient. Backend ověří
podporovaný typ a k záznamu přiřadí uživatele z JWT a serverový čas.
Rozšíření telemetrie proto vyžaduje sladit odesílaná data s typy
přijímanými backendem. Telemetrie popisuje používání rozhraní; uložení
osobního výsledku zajišťuje příslušná samostatná operace API.
Telemetrie slouží provozovateli k pozorování a analýze používání aplikace;
do výpočtu PGN nevstupuje.

Odesílání událostí nečeká na potvrzení před pokračováním aktivity.
Při chybě služba zapíše zprávu do konzole prohlížeče; nemá vlastní trvalou
frontu pro pozdější doručení. Záznamy tak nemusí obsahovat každou interakci.
Stránky pro žádost o obnovu hesla a nastavení nového hesla jsou z navigační
telemetrie vynechány, aby se do ní nedostávaly údaje z obnovovacího odkazu.

#pagebreak(weak: true)
== Přehled zdrojů a událostí <frontend-events>

Přehled rozlišuje odesílanou telemetrii, samostatné ukládání výsledků
a aktivity bez vlastních serverových událostí. Uvádí význam přenášených
dat.

#let event-table(columns: (28mm, 49mm, 1fr), ..cells) = {
  set text(size: 10pt)
  set par(justify: false, leading: 0.35em)
  table(
    columns: columns,
    inset: 5pt,
    align: left,
    stroke: (x: none, y: 0.4pt + luma(80%)),
    fill: (x, y) => if y == 0 { luma(94%) } else { none },
    table.header([*Zdroj*], [*Události*], [*Spuštění a obsah dat*]),
    ..cells,
  )
}

#event-table(
  [Navigace mezi stránkami],
  [`pageNavigation`],
  [Po navigaci; celá cesta včetně parametrů a fragmentu. Stránky obnovy
    hesla jsou vynechány.],

  [Odkazy s HTTP(S) adresou],
  [`pageNavigationExternal`],
  [Kliknutí na odkaz nebo jeho vnořený prvek; cílová HTTP(S) URL.],

  [Přihlášení a odhlášení],
  [`login` \ `logout`],
  [Po úspěšném přihlášení, resp. při zahájení odhlášení; řetězec
    `userAgent` prohlížeče.],

  [Registrační dotazník],
  [`register`],
  [Po dokončení dotazníku, nikoli při vytvoření účtu. Kategorie věku,
    pohlaví, vzdělání, velikosti obce a bydlení, typ zařízení a způsob
    registrace. Jednotlivé odpovědi bodovanou telemetrii neodesílají.],

  [Přehrávač videa],
  [`videoPlay` \ `videoPause` \ `videoEnd` \ `videoSeek`],
  [Spuštění či pokračování, pozastavení, dohrání a posun přehrávání.
    Identifikace videa; kromě dohrání také pozice v sekundách. Bez
    explicitního ID se použije adresa zdrojového videa.],

  [Postupný kvíz se správnými a chybnými odpověďmi],
  [`quizAnswer` \ `quizEnd` \ `quizRetry`],
  [Přechod od zodpovězené otázky, dokončení a opakování. Identifikace
    kvízu; u odpovědi index otázky a volby a správnost, při dokončení
    seznam voleb s výsledky a podíl správných odpovědí `correctRatio`.
    Dokončení se zaznamená bez ohledu na výsledek.],

  [Bodovaný kvíz včetně částí vstupního testu],
  [`quizPointAnswer` \ `quizPointEnd`],
  [Volba odpovědi a dokončení. Identifikace kvízu, index otázky a volby,
    body; při dokončení seznam voleb s body a poměr dosažených bodů
    k maximu.],
)

#v(6pt)
Na stránce s více kvízy má každý vlastní `quizName`. Bez explicitního
názvu se používá cesta stránky. Závěrečné kvízy digitálních kurzů
používají tvar `digcomp-` + identifikátor kurzu + `-zaverecny-kviz`.
Indexy otázek a odpovědí začínají nulou. Přepínač `skipTelemetry` vypíná
události konkrétního kvízu či osmisměrky.

#pagebreak(weak: true)
=== Procvičování a identifikace pokusů

`activityId` označuje konkrétní úlohu a u kvízů tuto roli plní
`quizName`. Nově otevřená instance dostane vlastní `attemptId`.
Reset nebo opakování se přiřadí dosavadnímu pokusu a teprve poté
vznikne nový. Opravy patří do stejného pokusu. Dokončení se odesílá
při prvním dosažení vyřešeného stavu, jednou za pokus.

#event-table(
  columns: (27mm, 47mm, 1fr),
  [Pexeso],
  [`pexesoQuestionAnswered` \ `pexesoComplete` \ `pexesoReset`],
  [Potvrzená odpověď, vyřešení všech dvojic a nové zamíchání. Tah vznikne
    otočením druhé karty i při neshodě nebo chybné odpovědi. Odpověď
    obsahuje ID otázky a volby, správnost a číslo tahu. Dokončení obsahuje
    počet tahů a dvojic. Ve variantě s otázkami dvojici uzavře správná odpověď.],

  [Křížovka],
  [`crosswordClueChecked` \ `crosswordComplete` \ `crosswordReset`],
  [Vyhodnocení plného řádku, vyřešení celé mřížky a reset právě této
    mřížky. Vyhodnocení obsahuje ID nápovědy, pořadí kontroly a správnost.
    Spouští se znovu při změně porovnávané odpovědi či po doplnění
    smazaného písmene. Zadaná písmena zůstávají v prohlížeči.],

  [Přiřazování pojmů],
  [`termMatchPlaced` \ `termMatchComplete` \ `termMatchReset`],
  [Umístění karty do pole, správné přiřazení všech karet a reset u úloh
    s možností opakování. Umístění obsahuje ID karty a pole, správnost
    a pořadí umístění této karty.],

  [Doplňování slov],
  [`fillInBlankPlaced` \ `fillInBlankComplete`],
  [Vložení slova do mezery a správné vyplnění všech mezer. Událost
    vložení obsahuje ID slova a mezery, správnost a pořadí umístění
    tohoto slova.],

  [Řazení obrázků],
  [`imageOrderComplete` \ `imageOrderReset`],
  [První přesun, po němž jsou všechny obrázky správně seřazeny, a nové
    zamíchání.],

  [Třídění do kategorií],
  [`categorySortPlaced` \ `categorySortComplete` \ `categorySortReset`],
  [Zařazení karty, správné roztřídění všech karet a restart. Zařazení
    obsahuje ID karty a kategorie, správnost a pořadí umístění této karty.],

  [Rozhodovací úlohy a místní scénáře],
  [`decisionAnswered`],
  [Každá přijatá volba včetně oprav, její ID, správnost a pořadí výběru.
    Správnost se přebírá z definice i při skryté zpětné vazbě.],
)

`turnNumber` a `selectionNumber` začínají jedničkou. `evaluationNumber`
se počítá od jedné pro každou nápovědu a `placementNumber` pro každou
přesouvanou položku.
Pokud obsah nemá vlastní ID položky, používá se její pořadí od jedné
v původní definici před zamícháním. Přesun zpět mezi nezařazené karty
nebo změna pořadí karet uvnitř stejné kategorie se nepočítá jako umístění.

#pagebreak(weak: true)
=== Další aktivity a hranice pokrytí

„Bez události“ znamená bez vlastní telemetrie dané interakce. Otevření
stránky či zachycený odkaz může nadále vytvořit navigační událost.

#event-table(
  columns: (38mm, 39mm, 1fr),
  [Osmisměrka],
  [`wordSearchFound` \ `wordSearchComplete` \ `wordSearchReset`],
  [Nalezení nového slova, dokončení při nalezení posledního slova a reset.
    Backend ukládá název úlohy a podle typu také nalezené slovo a počty.],

  [Scénářové simulátory],
  [Bez události; \ `POST` na \ `/simulator/result`],
  [Po výběru odpovědi se samostatně ukládá kód simulátoru, index volby
    a správnost. Výsledek ovlivňuje PGN.],

  [Sebereflexe],
  [Samostatný zápis odpovědi],
  [Pro zvolenou úlohu se ukládá index volby na čtyřstupňové škále.
    Sebehodnocení vstupuje do PGN.],

  [Vstupní test jako celek],
  [Vedle bodované telemetrie také `POST` na `/entrytest`],
  [Po dokončení všech čtyř částí; texty otázek a body seskupené podle
    gramotnosti. Samostatný zápis výsledku pro výpočet PGN.],

  [Modelová situace v rozhraní backendu],
  [`modelSituation` \ (neodesílá se)],
  [Backend typ přijímá s volbou a správností, aktuální frontend však
    nemá jeho odesílatele. Nejde o událost dnešních simulátorů.],

  [Sebehodnocení digitálních kurzů],
  [Samostatný zápis každé odpovědi],
  [U přihlášeného uživatele vstupuje zvolená úroveň do digitální složky
    PGN pro sebereflexe.],

  [BMI kalkulačka; interaktivní postava a sebereflexe pomocí smajlíků],
  [Bez události],
  [Výpočet, rozbalení informací a výběr hodnocení nemají vlastní
    telemetrii.],

  [Články, slovník, abeceda, karty a pracovní listy],
  [Bez vlastní události obsahu],
  [Čtení, rozbalování a práce s obsahem se samostatně nezaznamenávají.
    Odkazy podléhají společnému zachytávání kliknutí.],

  [Samostatná hra o rozpočtu domácnosti],
  [Mimo telemetrii hlavního frontendu],
  [Vlastní API; hlavní frontend zachytává pouze případné kliknutí
    na odkaz.],
)

#pagebreak(weak: true)
== Číselníky telemetrických údajů <telemetry-enums>

Následující přehled umožňuje interpretovat exportovanou telemetrii bez
přístupu ke zdrojovému kódu. Všechny níže uvedené číselníky patří do
payloadu události s `type: "register"`, která vzniká po dokončení
registračního dotazníku. Názvy polí odpovídají JSON v uložených datech
i exportu; názvy hodnot jsou identifikátory backendu. Enumy se ukládají
jako celá čísla, nikoli jako jejich textové názvy.

Čísla označují kategorie, nikoli body nebo míru správnosti. Například
`gender: 0` znamená muže, zatímco `device: 0` mobilní zařízení. Kód je
proto nutné vždy vyhodnocovat společně s názvem pole a typem události.

#let enum-table(field, enum-name, ..cells) = block(breakable: false)[
  #set text(size: 10pt, number-type: "lining")
  #set par(justify: false, leading: 0.35em, spacing: 0.65em)
  *#field* (#enum-name)

  #table(
    columns: (12mm, 59mm, 1fr),
    inset: 5pt,
    align: left,
    stroke: (x: none, y: 0.4pt + luma(80%)),
    fill: (x, y) => if y == 0 { luma(94%) } else { none },
    table.header([*Kód*], [*Hodnota enumu*], [*Význam*]),
    ..cells,
  )
]

#enum-table([`ageRange`], [`AgeRangeEnum`],
  [0], [`SixtyFiveToSixtyNine`], [65–69 let],
  [1], [`SeventyToSeventyFour`], [70–74 let],
  [2], [`SeventyFiveToSeventyNine`], [75–79 let],
  [3], [`EightyPlus`], [80 let a více],
)

#enum-table([`gender`], [`GenderEnum`],
  [0], [`Male`], [Muž],
  [1], [`Female`], [Žena],
  [2], [`NotDisclosed`], [Nechci sdělit],
)

#enum-table([`maxEducationLevel`], [`MaxEducationLevelEnum`],
  [0], [`PrimaryEducation`], [Základní vzdělání],
  [1], [`Apprenticeship`], [Střední s výučním listem],
  [2], [`SecondaryEducation`], [Střední s maturitou],
  [3], [`HigherEducation`], [Vysokoškolské vzdělání],
)

#enum-table([`locality`], [`LocalityEnum`],
  [0], [`UpTo2000`], [Do 2 000 obyvatel],
  [1], [`From2000To10000`], [2 000–10 000 obyvatel],
  [2], [`From10000To50000`], [10 000–50 000 obyvatel],
  [3], [`Over50000`], [Nad 50 000 obyvatel],
)

#enum-table([`livingSituation`], [`LivingSituationEnum`],
  [0], [`Alone`], [Žiji sám/a],
  [1], [`SharedHousehold`], [Společná domácnost],
  [2], [`Dps`], [DPS (ve formuláři „domov pro seniory s péčí“)],
  [3], [`CareHome`], [Domov pro seniory],
  [4], [`NotDisclosed`], [Nechci sdělit],
)

#enum-table([`device`], [`DeviceEnum`],
  [0], [`Mobile`], [Mobilní zařízení],
  [1], [`Tablet`], [Tablet],
  [2], [`Computer`], [Počítač],
  [3], [`NotDisclosed`], [Neuvedeno],
)

#enum-table([`registrationMethod`], [`RegistrationMethodEnum`],
  [0], [`Independently`], [Samostatně],
  [1], [`WithAssistance`], [S asistencí],
)

Významy věku, vzdělání, velikosti obce a bydlení odpovídají nabídkám
dotazníku. Intervaly velikosti obce přebírají jejich původní popisky;
z kódu nelze určit přesný počet obyvatel ani zpětně rozhodnout hraniční
případy mezi nabídkami.

Pole `device` frontend odhaduje z `userAgent`, nejde o odpověď uživatele
ani spolehlivé určení hardwaru. Pokud v přijatém payloadu chybí, backend
doplní `3` (`NotDisclosed`). Ostatní uvedená pole jsou povinná. Pole
`registrationMethod` vychází z volby registrace s asistencí v registračním
formuláři.

Neuvedení odpovědi má vlastní kód pouze tam, kde je v tabulce uvedeno.
Chybějící pole ani neznámý kód při analýze nenahrazujte nulou. Čísla
otázek a odpovědí v kvízových událostech jsou indexy konkrétního kvízu,
nikoli hodnoty těchto enumů; `points` a `pointsRatio` vyjadřují skóre.
