= Popis systému a celková architektura <system>

== Účel a rozsah dokumentace

Tento dokument tvoří doplňující technickou dokumentaci projektu Nestor+.
Vysvětluje principy systému, spolupráci jeho částí a důsledky významných
návrhových rozhodnutí. Příručky nasazení a údržby slouží k předání systému
do provozu a jeho další správě.

Zdrojový kód Nestor+ je s výjimkou proprietárních algoritmů dostupný na
#link("https://github.com/yourchance-ops/nestorplus")[github.com/yourchance-ops/nestorplus].

Úvodní kapitola vymezuje funkce aplikace, odpovědnosti jejích hlavních částí
a mechanismy jejich komunikace. Podrobnější popis backendu, frontendu a hry
obsahují kapitoly #ref(<backend>, supplement: none),
#ref(<frontend>, supplement: none) a #ref(<game>, supplement: none).
Provozní postupy jsou v kapitolách #ref(<deployment>, supplement: none)
a #ref(<maintenance>, supplement: none).

== Účel systému a hlavní funkce

Nestor+ je webový vzdělávací software určený především lidem ve věku 65 let
a více. Podporuje rozvoj čtyř oblastí gramotnosti: digitální, finanční,
sociální a zdravotní. Uživatel v prohlížeči studuje tematický obsah,
procvičuje znalosti a řeší situace z běžného života. K hlavním funkcím patří:

- *Vzdělávací obsah.* Tematické články, audiovizuální materiály, slovník
  pojmů a abeceda gramotností propojují výklad s praktickými příklady.
  Doplňují je pracovní listy a výstupy z konferencí.
- *Ověřování a procvičování znalostí.* Vstupní test pokrývá všechny čtyři
  gramotnosti. Další procvičování zajišťují tematické kvízy, interaktivní
  úlohy, pexeso a scénářové otázky označované v aplikaci jako simulátory.
  Simulátory nabízejí volbu odpovědi a vysvětlení řešení. U sebereflexí
  uživatel popisuje vlastní dovednosti a zkušenosti. Digitální kurzy
  mají samostatné stránky se sebehodnocením. V ostatních gramotnostech
  se sebereflexe zobrazují v seznamu simulátorů.
- *Osobní profil a výsledky.* Registrovaný uživatel má uložené výsledky
  vstupního testu, simulátorů a sebereflexí a v profilu vidí přehled skóre čtyř
  gramotností označovaný jako PGN. Může změnit e-mail a heslo, stáhnout
  vlastní údaje a požádat o odstranění účtu. Při zapomenutí hesla lze
  využít obnovu přes e-mail, pokud jej účet obsahuje.
- *Anonymní používání.* Obsah a procvičování lze využívat i v režimu hosta.
  Tento režim nevytváří uživatelský účet ani osobní historii výsledků
  na backendu. Pro čtení obsahu a místní procvičování stačí frontend
  se statickými podklady; hlavní backend ani jeho databáze nejsou potřeba.
- *Dotazy pro odborníky.* Veřejný formulář předává dotazy z finanční,
  digitální a sociální oblasti. Odeslání vyžaduje dostupné API.
- *Hra o rozpočtu domácnosti.* Samostatná hra doplňuje finanční oblast
  rozhodováním o příjmech, výdajích a životních situacích v průběhu
  simulovaného roku. Má vlastní herní stav, vyhodnocení a žebříček.

Backend dále zaznamenává vybrané události používání přihlášených uživatelů
a poskytuje jejich export oprávněným rolím. Tyto provozní a analytické
funkce doplňují samotné vzdělávací činnosti.

== Typický průchod uživatele

@user-journey zachycuje hlavní kroky používání aplikace. Host může
procházet obsah a procvičovat bez vstupního testu; nevzniká mu osobní
historie ani PGN a neodesílá telemetrii. Nový účet prochází registrací,
automatickým přihlášením a krátkým registračním dotazníkem.

Následuje *Sebereflektivní test* (vstupní kvíz): uživatel hodnotí vlastní
schopnosti ve čtyřech gramotnostech a uložený výsledek zakládá výchozí PGN.
Přihlášený uživatel ho musí dokončit před vstupem do chráněného obsahu;
profil a veřejně dostupné simulátory jsou přístupné i před ním. Při
návratu stačí dříve uložený výsledek; test lze také zopakovat.

#figure(
  image("../assets/diagrams/user-journey.svg", width: 100%),
  caption: [Typický průchod hlavní aplikací. Větev hosta shrnuje používání
    bez osobního pokroku; přerušovaná šipka zkracuje návrat uživatele
    s již uloženým vstupním testem.],
) <user-journey>

Po sebehodnocení si uživatel vybírá obsah a procvičování. Uložené výsledky
simulátorů ovlivňují PGN, které sleduje v přehledu *Můj pas PGN*. Podle
potřeby se vrací k obsahu; pořadí studia, simulátorů a kontroly PGN
si volí sám.

== Komponenty a jejich odpovědnosti

Systém tvoří tři hlavní podprojekty odpovídající členění zdrojového kódu.
Hra zahrnuje vlastní klientskou i serverovou část; hlavní frontend
a backend jsou samostatné podprojekty.

=== Frontend (`nestor_frontend`)

Hlavní uživatelské rozhraní je jednostránková aplikace ve Vue. Zajišťuje
navigaci mezi gramotnostmi, zobrazení vzdělávacího obsahu, interaktivní
procvičování, přihlášení a osobní profil. Texty, definice kvízů i vysvětlení
odpovědí jsou součástí frontendu. Běžné procvičování tak může poskytovat
zpětnou vazbu přímo v prohlížeči. Frontend zároveň odesílá výsledky
podporovaných aktivit a načítá osobní data z backendu.

Klient spravuje stav rozhraní a místní přihlašovací údaje. Trvalé záznamy
uživatelských účtů a výsledků spravuje backend, který také ověřuje přístup
k chráněným operacím.

=== Backend (`nestor_backend`)

Backend je API v ASP.NET Core. Odpovídá za účty, autentizaci a autorizaci,
uložení vstupních testů a výsledků simulátorů, správu PGN a záznam
uživatelských událostí. Zajišťuje také práci s osobními údaji a exporty.
Vlastníkem těchto dat je backend, který je ukládá do PostgreSQL
prostřednictvím EF Core.

Součástí backendu je zpracování úloh na pozadí pomocí Hangfire se
samostatným úložištěm. E-mailová služba využívá SMTP, například pro
odesílání zpráv k obnově hesla. Tyto činnosti probíhají na serveru;
prohlížeč se nepřipojuje přímo k databázi ani k poštovnímu serveru.

=== Hra (`nestor_game`)

Herní podprojekt obsahuje frontend v Reactu s Reduxem a vlastní API
v ASP.NET Core. Herní rozhraní vykresluje aktuální situaci, přijímá volby
hráče a zobrazuje jejich důsledky. Herní engine běží uvnitř herního API:
vyhodnocuje vstupy, přechody mezi situacemi, události a změny herního stavu.

Hra používá vlastní databázi PostgreSQL pro definice scénářů, rozehrané
instance, odpovědi a další herní data. Vlastní uživatelské účty ani
přihlášení nemá. Hraní je navázané na session prohlížeče; po dokončení se
zobrazí výsledky bez zadávání osobních údajů. Úspěšné hry lze porovnat
v anonymním žebříčku.

#block(breakable: false)[
== Komunikace a datové toky

@system-communication zachycuje dvě oddělené dvojice klienta a serveru.
Síťová komunikace aplikací používá HTTP, v produkčním prostředí HTTPS,
a pro aplikační požadavky a odpovědi formát JSON. Databázová komunikace
probíhá pouze mezi příslušným serverem a jeho úložištěm.
]

#figure(
  image("../assets/diagrams/system-communication.svg", width: 100%),
  caption: [Hlavní komunikační vazby. Herní engine je součástí herního API.
    Šipky vyjadřují obousměrnou výměnu požadavků a odpovědí.],
) <system-communication>

=== Hlavní frontend a backend

Frontend odesílá asynchronní HTTP požadavky prostřednictvím společného
klienta Axios. Backend zpracuje požadavek, podle potřeby načte nebo uloží
data a vrátí odpověď. Rozhraní následně aktualizuje svůj stav bez načítání
celé stránky. Adresa API je součástí konfigurace sestavení frontendu;
v nasazení popsaném v kapitole #ref(<deployment>, supplement: none)
má backend vlastní veřejnou doménu a reverzní proxy mu předává požadavky
beze změny cest. Volání z domény frontendu na doménu backendu podléhají
pravidlům CORS. Povolené originy se nastavují v konfiguraci backendu podle
@backend-config[příručky nasazení].

Pro chráněné operace frontend přikládá přístupový JWT. Identitu a oprávnění
ověřuje backend při zpracování požadavku. Obnovu tokenů popisuje
@frontend-api[oddíl o přístupu k API].

Telemetrie slouží provozovateli k pozorování a analýze používání aplikace.
Zaznamenává vybrané interakce na pozadí a její záznamy nevstupují do
výpočtu PGN. Chyba odeslání telemetrie neblokuje vzdělávací činnost.

Výsledky vstupního sebereflektivního testu, simulátorů a samostatných
sebereflexí tvoří vstupy pro výpočet PGN. Uložení odpovědi na simulátor
nebo sebereflexi má vlastní potvrzení a neúspěšné odeslání lze zopakovat.
V režimu hosta se výsledky ani telemetrické události do backendu
neodesílají.

=== Komunikace uvnitř hry

Herní frontend odesílá přes HTTP požadavky pro založení hry, načtení stavu,
předání hráčovy volby a získání žebříčku. Používá Redux s middlewarem
pro asynchronní požadavky. Server vrací aktuální herní stav v JSON;
Redux jej převezme a rozhraní podle aktuálního uzlu a aktivních událostí
zvolí odpovídající obrazovku nebo dialog.

Herní API vyhledá rozehranou instanci podle serverové session
navázané na cookie prohlížeče. Uložení stavu a životnost relace popisuje
@game-persistence[oddíl o databázi hry].

Po přijetí hráčova vstupu API zavolá herní engine přímo uvnitř serverového
procesu. Engine vyhodnotí volbu, aktualizuje stav a uloží změny přes
EF Core. Změněný stav se ke klientovi dostává
v odpovědi na požadavek; pro tento mechanismus hra používá model
požadavek–odpověď.

=== Vazba hlavní aplikace a hry <game-integration>

Z finančního rozcestníku hlavní aplikace vede běžný webový odkaz na
samostatnou hru. Přechod nepředává přístupové tokeny hlavní aplikace
ani identifikátor jejího uživatele. Herní frontend pak komunikuje přímo
s herním API a používá jeho session.

Herní API a hlavní backend si v současné implementaci nevyměňují
uživatelská data ani výsledky. Výsledek hry se proto automaticky
nepromítá do PGN.

#block(breakable: false)[
== Zásadní návrhová rozhodnutí

*Oddělení hlavní aplikace a hry.* Každá část má vlastní serverové
odpovědnosti a data. Toto uspořádání umožňuje hru sestavovat, nasazovat
a spravovat samostatně. Současně znamená oddělené identity, zálohy
a životní cyklus relací; propojení uživatelských výsledků by vyžadovalo
výslovně navrženou integraci.
]

#block(breakable: false)[
*Vzdělávací obsah na klientovi, osobní záznamy na serveru.* Hlavní
frontend obsahuje výklad i definice procvičování a poskytuje okamžitou
zpětnou vazbu. Backend uchovává účty a dlouhodobé výsledky. Změna obsahu
proto vyžaduje nové sestavení a nasazení frontendu. U simulátorů zároveň
server přijímá vyhodnocení správnosti od klienta, což je třeba zohlednit
při interpretaci uložených výsledků.
]

#block(breakable: false)[
*Rozhodování o průběhu hry na serveru.* Herní klient předává volby
a zobrazuje stav vrácený API. Pravidla přechodů a důsledky rozhodnutí
zůstávají v herním enginu. Pokračování hry proto vyžaduje dostupné API
i databázi; samotný stav rozhraní v prohlížeči není zdrojem trvalého
herního průběhu.
]

#block(breakable: false)[
*Anonymní režim jako součást hlavního frontendu.* Host může využít
vzdělávací obsah bez registrace. Osobní přehled a dlouhodobé ukládání
výsledků jsou vázány na účet, takže anonymní procvičování nevytváří
stejnou historii jako práce přihlášeného uživatele.
]
