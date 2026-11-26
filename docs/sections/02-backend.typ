#import "../template.typ": commented-code

= Backend <backend>

== Úloha a odpovědnosti

Backend poskytuje hlavnímu frontendu HTTP API a spravuje trvalá data
registrovaných uživatelů. Zajišťuje registraci a přihlášení, změny údajů účtu,
obnovu hesla a vydávání přístupových tokenů. Přijímá výsledky vstupních testů
a simulátorů či sebereflexí, uchovává historii dílčích skóre a na vyžádání počítá PGN pro čtyři oblasti
gramotnosti. Dále zaznamenává vybrané uživatelské události, poskytuje
oprávněným rolím souhrnné exporty a uživateli umožňuje získat vlastní údaje
nebo podat žádost o odstranění účtu.

Vzdělávací obsah a interaktivní rozhraní spravuje frontend. Backend
uchovává osobní výsledky a rozhoduje o přístupu k nim; samostatná hra má
vlastní API i databázi a do těchto záznamů přímo nevstupuje.

== Použité technologie

Základem je *ASP.NET Core na platformě .NET 10*. Důvodem volby byla
vyzrálost technologie a bohatý ekosystém pro běžné potřeby serverové
aplikace: Identity pro správu účtů, Entity Framework Core pro persistenci,
Npgsql pro přístup k PostgreSQL a Hangfire pro úlohy na pozadí.
Možnost nasazení na linuxové i windowsové servery ponechává volnost
při výběru provozního prostředí.

*Entity Framework Core (EF Core)* zjednodušuje práci s provázanými
aplikačními daty, sledování změn a správu databázového schématu.
Charakter aplikace nevyžadoval přístup založený výhradně na vlastních SQL
dotazech; mapování objektů na relační data a dotazy v LINQ proto omezují
množství kódu potřebného pro běžné databázové operace.

*PostgreSQL* byl zvolen jako zavedený průmyslový standard. Relační model
dobře odpovídá vazbám mezi uživateli, výsledky, skóre a událostmi.
Propojení s EF Core zajišťuje provider Npgsql. Hangfire využívá PostgreSQL
také, avšak své provozní záznamy spravuje odděleně od aplikačního modelu.

== Architektura a návrhové principy

Backend vychází z běžné architektury MVC doplněné vrstvou služeb.
Jde o API variantu: controllery přijímají HTTP požadavky a vracejí JSON,
zatímco uživatelské rozhraní vykresluje samostatný frontend. Vstupní
a výstupní modely vymezují přenášená data, entity představují uložený stav
a služby soustřeďují výpočty PGN, obnovu hesla či plánování odstranění účtu.
Závislosti se předávají pomocí vestavěného dependency injection.

Požadavek prochází autentizací a autorizací do controlleru, který ověří
vstup a identitu uživatele. Sdílenou nebo složitější operaci předá službě;
jednodušší načtení a uložení provádí i přímo přes databázový kontext.
Samostatná vrstva repository se nepoužívá, protože její úlohu spolu se
sledováním změn a společným uložením zajišťuje EF Core prostřednictvím
`DbSet` a `DbContext`.

Middleware CORS běží před autentizací a autorizací, aby zpracoval preflight
požadavky a přidal potřebné hlavičky i k odmítnutým požadavkům.
Povolené originy a výjimku pro lokální vývoj popisuje
@backend-config[nastavení backendu].

Změny se ukládají prostřednictvím EF Core voláním `SaveChangesAsync`.
Při obnově hesla se používá explicitní transakce, aby změna hesla
a zrušení obnovovacích tokenů proběhly společně.

== Zpracování výsledků a výpočet PGN <pgn-process>

PGN vzniká z uložených výsledků pro jednotlivé gramotnosti. Vstupní
sebereflektivní test dodává základní skóre (`Base`). Simulátor převádí
správnost odpovědi na skóre zdroje `Simulator`. Samostatná sebereflexe
využívá třetí zdroj `SelfReflection`. Backend převádí čtyři
úrovně sebehodnocení lineárně na stupnici 0–100. Telemetrické události
včetně registračního dotazníku do výpočtu PGN nevstupují.

Sebereflexe používá `POST /self-reflection/result` pro uložení odpovědi.
Operace `GET /self-reflection/answers` vrací poslední uloženou úroveň
každé sebereflexe přihlášeného uživatele. Záznam s platnou úrovní
označuje dokončenou sebereflexi.
Backend používá společnou tabulku `SimulatorResults`.
Sebereflexi rozpoznává podle předpony `SR-` v poli `Generator`.
Úroveň ukládá jako index volby od nuly do pole `Answer`, pole `Correct`
má hodnotu `null`. Výsledek a dílčí skóre se zapíší společně.

*Konečné hodnoty PGN se do databáze neukládají.* Tabulka `PgnScores`
uchovává dílčí skóre pro konkrétního uživatele, zdroj (`Source`)
a gramotnost (`Category`) včetně času vzniku (`CreatedAt`). Její sloupec
`Value` tedy představuje vstup do dalšího výpočtu, nikoli výsledné PGN
dané gramotnosti. Backend konečné hodnoty sestavuje až při požadavku
na jejich načtení; ani tento výsledek neukládá jako další záznam.

=== Aktualizace skóre a zachování historie

Při přijetí výsledku služba vyhledá poslední záznam stejného uživatele,
zdroje a gramotnosti. První výsledek se použije přímo; další se váženě
zkombinuje s předchozí hodnotou. Výsledkem je postupná změna skóre
se zachováním vlivu předchozích odpovědí. Nová hodnota se přidá
do `PgnScores` s časem vzniku, starší záznam se nepřepisuje. Historie
v této tabulce tak zachycuje vývoj dílčích skóre jednotlivých zdrojů;
nejde o uloženou časovou řadu konečných PGN.

#block(sticky: true)[
Následující zkrácené výřezy vycházejí z `PGNService`. Konkrétní váhy
a přesnost zaokrouhlení jsou nahrazeny symboly `previousWeight`,
`newWeight` a `precision`; v implementaci jde o pevně zadané parametry
výpočtu, jejichž hodnoty zde nejsou součástí popisu algoritmu.
]

#commented-code[
```cs
// existing je poslední skóre stejného zdroje a gramotnosti.
double blended = existing is not null
    ? Math.Round(
        existing.Value * previousWeight + value * newWeight,
        precision)
    : Math.Round(value, precision);

// blended se uloží jako nový PgnScore, historie zůstává.
```
]

=== Sestavení aktuálního přehledu

Při čtení se pro každou dvojici zdroje a gramotnosti vybere nejnovější
skóre. Následující výřez ukazuje výpočet pro jednu gramotnost uvnitř
cyklu přes všechny gramotnosti. Chybějící zdroj přispívá nulou, jeho váha
však zůstává ve jmenovateli. Základní sebehodnocení se časově nezeslabuje;
ostatní zdroje se násobí koeficientem odvozeným od posledního přihlášení.

#commented-code[
```cs
double weightedSum = 0;
double totalWeight = 0;
foreach (var source in Enum.GetValues<PgnSource>())
{
    // latestScores obsahuje poslední skóre každé dvojice.
    double value = latestScores.TryGetValue(
        (source, category), out double v) ? v : 0;
    double weight = SourceWeights[source];

    // Časový koeficient se neuplatňuje na vstupní test.
    double effectiveValue = source == PgnSource.Base
        ? value : value * degradationFactor;
    weightedSum += effectiveValue * weight;
    totalWeight += weight;
}
// Nula pokrývá i případ prázdné sady vah.
finalValues[category] = totalWeight > 0
    ? Math.Round(weightedSum / totalWeight, precision) : 0;
```
]

Koeficient neaktivity postupně zeslabuje nezákladní zdroje po časových
pásmech. V `ComputeDegradationFactor` se počítají celé dny od posledního
přihlášení do současnosti. Zeslabení se uplatní až při výpočtu přehledu;
uložená dílčí skóre se kvůli neaktivitě nepřepisují.

Osobní přehled *Můj pas PGN* načítá ještě upravenou variantu: po agregaci
zdrojů backend váženě promíchá i hodnoty příbuzných gramotností.
Zobrazené PGN proto není prostým podílem správných odpovědí ani posledním
výsledkem simulátoru. Změna se projeví při dalším načtení přehledu.

== Databáze a persistence

Aplikační data jsou uložena v PostgreSQL a přístup k nim zajišťuje EF Core.
Schéma obsahuje vlastní doménovou část Nestor+, tabulky převzaté z ASP.NET
Core Identity a podpůrná data frameworku. Hangfire má vlastní schéma
spravované jeho PostgreSQL úložištěm. Odpovědnost za návrh a správu
těchto částí shrnuje následující tabulka.

#block(breakable: false)[
#set par(justify: false)
#table(
  columns: (1fr, 1.1fr, 1.9fr),
  inset: 6pt,
  align: left,
  table.header([*Část dat*], [*Správce schématu*], [*Obsah a hranice*]),
  [Doménová data], [Aplikace Nestor+],
  [Výsledky, historie dílčích skóre pro výpočet PGN, události, průchod moduly, obnovovací tokeny
    a žádosti o odstranění účtu.],
  [Účty a role], [ASP.NET Core Identity s úpravami Nestor+],
  [Tabulky `AspNet*`; aplikace rozšiřuje uživatele o vlastní údaje,
    upravuje mapování a definuje role.],
  [Klíče pro obnovu hesla], [ASP.NET Core Data Protection],
  [Tabulka `DataProtectionKeys` ve společném modelu EF Core.],
  [Úlohy na pozadí], [Hangfire],
  [Fronty, naplánovaná spuštění a stavy úloh; samostatné úložiště
    mimo aplikační model EF Core.],
)
]

Vlastní výsledky a události jsou navázané na uživatele v `AspNetUsers`.
Tabulka `RefreshTokens` je součástí aplikace a je odlišná od tabulky
`AspNetUserTokens`, kterou definuje Identity. Aplikační kontext zahrnuje
i tabulky Identity a Data Protection, takže jejich změny spolu s doménovým
modelem zachycují migrace EF Core. Backend migrace aplikuje při startu;
interní historii vede EF Core v `__EFMigrationsHistory`.

Připojení `DefaultConnection` slouží aplikačnímu kontextu,
`HangfireConnection` úložišti úloh. V popsaném nasazení jde o dvě databáze
ve společné instanci PostgreSQL. Diagram na konci kapitoly zobrazuje
model EF Core včetně Identity a Data Protection; interní tabulky Hangfire
ani historii migrací neobsahuje.

== Autentizace a autorizace

Účty a ověřování hesel zajišťuje ASP.NET Core Identity. Po přihlášení
backend vydá podepsaný přístupový JWT s identifikátorem uživatele,
rolí a bezpečnostním razítkem účtu (`security_stamp`). Chráněné operace
ověřují podpis a platnost tokenu i shodu razítka s aktuálním účtem.
Přístup k osobním záznamům se odvozuje od identity v tokenu.

Pro exporty událostí a hromadný přehled PGN jsou vyhrazeny role `Admin`
a `Export`. Označení `Backoffice` v kódu znamená přijetí kterékoli z těchto
dvou rolí, nikoli další samostatnou roli. Běžné osobní operace zvláštní
roli nevyžadují.

Obnovovací token je náhodná hodnota uložená v databázi s dobou platnosti;
při použití se nahradí novou. Obnova zapomenutého hesla využívá samostatný
token Identity zaslaný e-mailem. Úspěšná obnova změní bezpečnostní razítko
a odstraní obnovovací tokeny uživatele, čímž zneplatní dosavadní přístup.
Nastavení JWT, SMTP a obnovy hesla popisuje kapitola
#ref(<deployment>, supplement: none).

== Export dat

Exporty událostí a hromadný přehled PGN jsou dostupné pouze uživatelům
s rolí `Admin` nebo `Export`. Neobsahují přímé identifikační údaje, jako
jsou uživatelské jméno nebo e-mail. Data jsou pseudonymizována pomocí
jediného syntetického identifikátoru uživatele, který umožňuje propojit
jeho záznamy napříč exporty bez uvedení jeho identity. Exportní rozhraní
neposkytuje automatizovaný převod tohoto identifikátoru zpět na
uživatelské jméno nebo e-mail.

*Uložená dílčí skóre nelze při analýze přímo vydávat za konečné PGN.*
Při čtení `PgnScores` je nutné vybrat nejnovější hodnotu každé dvojice
zdroje a gramotnosti daného uživatele a provést váženou agregaci
s časovým koeficientem podle pravidel a omezení v oddílu
#ref(<pgn-process>, supplement: none). Pro srovnání s přehledem
*Můj pas PGN* je navíc nutné zohlednit promíchání příbuzných gramotností.
Jednotlivá hodnota `Value` ani prostý průměr všech historických řádků
tento výpočet nenahrazují.

Význam dat se liší podle použitého rozhraní:

- `GET /Export` vrací telemetrické události, nikoli dílčí skóre nebo
  vypočtené PGN. Každá událost obsahuje čas přijetí a payload s typem
  události. Události procvičování lze seskupit podle `activityId`
  a `attemptId`, u kvízů podle `quizName` a `attemptId`. Starší kvízové
  záznamy mohou být bez identifikátoru pokusu.
- `GET /PGN` vrací hromadný přehled hodnot `DG`, `FG`, `SG` a `ZG`
  vypočtených při vyřízení požadavku. Tyto hodnoty už prošly agregací
  zdrojů; nejde o kopii uložených řádků `PgnScores`. Neobsahují však
  dodatečné promíchání gramotností používané v osobním přehledu.
- Osobní export `POST /User/gdpr-request` obsahuje obě úrovně:
  `pgnScores` je historie uložených dílčích skóre, zatímco `pgn`
  obsahuje právě vypočtené PGN bez dodatečného promíchání gramotností.
  Tento export vlastních údajů je dostupný přihlášenému uživateli
  a obsahuje také jeho osobní údaje; nejde o pseudonymizovaný hromadný export.

Telemetrické payloady obsahují také číselné kódy kategorií. Jejich převod
na významy pro analýzu dat uvádí oddíl
#ref(<telemetry-enums>, supplement: none). Přehled zahrnuje všech sedm
enumových polí registračního dotazníku, včetně hodnot pro neuvedenou
odpověď a omezení jejich interpretace.

=== Číselníky dílčích skóre PGN <pgn-enums>

Pole `Source` a `Category` v tabulce `PgnScores` používají následující
číselné kódy. V osobním exportu odpovídají polím `source` a `category`
jednotlivých záznamů `pgnScores`. Čísla určují zdroj skóre a gramotnost;
nevyjadřují váhu zdroje ani dosažené body.

#let pgn-enum-table(field, enum-name, ..cells) = block(breakable: false)[
  #set text(size: 10pt, number-type: "lining")
  #set par(justify: false, leading: 0.35em, spacing: 0.65em)
  *#field* (#enum-name)

  #table(
    columns: (12mm, 38mm, 1fr),
    inset: 5pt,
    align: left,
    stroke: (x: none, y: 0.4pt + luma(80%)),
    fill: (x, y) => if y == 0 { luma(94%) } else { none },
    table.header([*Kód*], [*Hodnota enumu*], [*Význam*]),
    ..cells,
  )
]

#pgn-enum-table([`source`], [`PgnSource`],
  [0], [`Base`], [Základní skóre ze vstupního sebereflektivního testu],
  [1], [`Simulator`], [Skóre z výsledků simulátorů],
  [2], [`SelfReflection`], [Skóre ze samostatných sebereflexí],
)

#pgn-enum-table([`category`], [`PgnCategory`],
  [0], [`DG`], [Digitální gramotnost],
  [1], [`FG`], [Finanční gramotnost],
  [2], [`SG`], [Sociální gramotnost],
  [3], [`ZG`], [Zdravotní gramotnost],
)

Například `source: 1` a `category: 0` označují dílčí skóre simulátorů
pro digitální gramotnost, které teprve vstupuje do výpočtu PGN.
Zdroj `SelfReflection` je vyhrazen pro sebereflexe. Registrační dotazník se
odesílá jako telemetrická událost `register`. Nula je v obou číselnících platný kód,
nikoli označení chybějící hodnoty.

== Úlohy na pozadí a externí služby

Hangfire zpracovává úlohy mimo běžné vyřízení HTTP požadavku a jejich stav
uchovává v PostgreSQL. Jeho worker běží uvnitř procesu backendu.
V aplikaci má dvě konkrétní použití:

- *Odeslání e-mailu pro obnovu hesla.* API zařadí požadavek do fronty
  a ihned vrátí obecné potvrzení. Vyhledání účtu, vytvoření odkazu
  a komunikace s poštovním serverem proběhnou až v úloze. Odpověď API
  tak nezávisí na existenci účtu ani na rychlosti SMTP. Token vzniká
  teprve při zpracování a neukládá se do argumentů úlohy. Automatické
  opakování je pro tuto úlohu vypnuté.
- *Odložené odstranění účtu.* Backend uloží žádost a v Hangfire naplánuje
  úlohu na konec třicetidenní lhůty. Úspěšné přihlášení zruší žádost.
  Úloha ověří, že žádost stále platí a lhůta uplynula. V jedné
  transakci odstraní účet i žádost. Databázové vazby spolu s účtem
  odstraní přihlašovací údaje, tokeny, výsledky, skóre PGN a telemetrii.
  Hodinová kontrola znovu zařadí zbývající žádosti po lhůtě.

E-maily odesílá služba využívající MailKit a SMTP. Pokud není nastaven
SMTP server, použije se implementace, která pouze zapíše upozornění do
logu a zprávu neodešle. Provozní diagnostiku těchto úloh popisuje kapitola
#ref(<maintenance>, supplement: none).

=== Dotazy pro odborníky

Veřejný formulář přijímá dotazy i od návštěvníků bez účtu. Backend nejdříve
omezí četnost požadavků podle IP adresy a ověří token Google reCAPTCHA pro
danou akci a doménu. Při nastaveném SMTP odešle po ověření jedinou zprávu
odborníkovi podle tématu. Adresu návštěvníka použije v hlavičce
`Reply-To`. Text dotazu a adresu návštěvníka backend neukládá do databáze
ani do fronty úloh a neposílá je službě reCAPTCHA. Pro přehled o využití
zaznamená do provozního logu úspěšné odeslání s časem a oblastí dotazu.

#include "schemas/backend.typ"
