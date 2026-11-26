#import "../template.typ": commented-code

= Hra <game>

== Úloha a odpovědnosti

Hra doplňuje finanční gramotnost v Nestor+ simulací hospodaření domácnosti
v průběhu jednoho roku. Hráč si zvolí cíl a řeší situace, jejichž důsledky
se promítají do úspor, spokojenosti a energie. Jednotlivé měsíce propojují
pravidelné příjmy a výdaje s rozhodováním o bydlení, stravování, volném
čase a dalších životních situacích. Závěr shrnuje dosažený výsledek
vzhledem ke zvolenému cíli a umožňuje porovnání v žebříčku.

Herní podprojekt zahrnuje vlastní uživatelské rozhraní, API, herní engine
a databázi. Odpovídá za celý průběh hry od založení rozehrané instance
přes vyhodnocení odpovědí až po uložení výsledku. Hlavní aplikace poskytuje
vstupní odkaz; samotnou hru lze provozovat a aktualizovat samostatně.

== Použité technologie

Server používá obdobný základ jako hlavní backend: *ASP.NET Core na
platformě .NET 10*, *Entity Framework Core*, provider *Npgsql*
a databázi *PostgreSQL*. Volba vychází ze stejných důvodů: vyzrálého
serverového ekosystému, možnosti nasazení na Linuxu i Windows a snazší
práce s provázanými daty prostřednictvím EF Core. Relační databáze
odpovídá vazbám mezi scénářem, otázkami, rozehranými hrami a odpověďmi;
sloupce `jsonb` doplňují relační strukturu o proměnlivé vlastnosti
herních situací a stavu.

Součástí podprojektu je také frontend v *Reactu*. Jednostránková
aplikace (SPA) byla zvolena kvůli interaktivnímu charakteru hry:
rozhodování, přesouvání odpovědí, změny ukazatelů a zobrazování událostí
vyžadují průběžné aktualizace rozhraní bez načítání celé stránky.
*Redux* spravuje stav rozhraní a přebírá odpovědi API, *React Router*
přepíná herní obrazovky a *Vite* zajišťuje vývojové prostředí a sestavení.

Sestavený frontend je vložen do `wwwroot` serverové aplikace. ASP.NET Core
poskytuje statické soubory SPA i herní API pod společnou doménou; sestavení
kontejneru zahrnuje obě části. Prohlížeč proto v produkci komunikuje se
stejným serverem, ze kterého načetl rozhraní.

== Architektura a návrhové principy

Serverová část používá MVC pro API s vrstvou služeb. Controllery přijímají
požadavky a zajišťují vazbu na relaci prohlížeče. Herní engine soustřeďuje
pravidla, vybírá otázky, vyhodnocuje vstupy, spouští události a určuje
přechod do dalšího uzlu. Databázový kontext EF Core zajišťuje načtení
a uložení dat přímo, bez samostatné vrstvy repository. Engine běží
uvnitř stejného procesu jako API.

Klient odesílá hráčovu volbu přes HTTP v JSON. API podle serverové session
vyhledá aktuální hru a předá vstup enginu. Ten nejprve zpracuje aktivní
událost, pokud nějaká čeká, jinak vstup vyhodnotí podle typu aktuálního
uzlu. Změněný stav, nové odpovědi a události uloží prostřednictvím EF Core.
Odpověď API obsahuje aktuální uzel, vlastnosti hry a přehled událostí.
Redux ji převezme a rozhraní podle ní zvolí obrazovku či dialog.

Rozdělení ponechává vyhodnocování důsledků na serveru a ovládání
s vykreslováním v prohlížeči. Definice scénáře a otázek jsou v databázi,
zatímco chování jednotlivých typů uzlů a událostí implementuje engine.
Úprava textů či parametrů existujícího typu tak může být změnou dat;
nový druh herní mechaniky vyžaduje také podporu v serveru a rozhraní.

== Herní model a průběh hry

*Definice hry* popisuje scénář a počáteční vlastnosti. Je tvořena *uzly*
a *přechody*: uzel představuje například úvodní obrazovku, volbu cíle,
otázku, začátek měsíce nebo závěrečné vyhodnocení. Přechod propojuje
zdrojový a cílový uzel. *Herní instance* je konkrétní rozehrání s vlastním
aktuálním uzlem, zvoleným cílem, měsícem a hodnotami ukazatelů.

Dodávaný scénář postupuje od úvodu a volby cíle přes dvanáct měsíčních
bloků k závěru. Na začátku měsíce se započítají pravidelné příjmy a výdaje,
následují rozhodnutí a otázky a poté měsíční souhrn. Cíl může být zaměřen
na zachování úspor, našetření na dovolenou nebo dosažení spokojenosti
a energie. Na konci server posoudí jeho splnění.

Po úspěšném dokončení se rovnou zobrazí přehled konečných ukazatelů,
trofejí a žebříčku. Neúspěšná hra má vlastní obrazovku s výsledkem
a možností hrát znovu. Závěr neobsahuje formulář pro jméno, e-mail ani
tým a nesbírá kontaktní údaje. Žebříček pod trofejemi zobrazuje deset
úspěšných her s nejvyššími úsporami. Ostatní řádky nesou označení
„Anonym“; je-li aktuální hra mezi prvními deseti, označí se jako „Ty“.

#figure(
  image("../assets/diagrams/game-flow.svg", width: 95%),
  caption: [Zjednodušený průchod ročním scénářem. Měsíční blok se opakuje
    dvanáctkrát; události mohou přerušit i další kroky a přechody.],
) <game-flow>

Otázka může být přiřazena přímo k uzlu nebo náhodně vybrána podle jeho
filtru a tematických štítků. Při náhodném výběru se vynechají již
zodpovězené otázky dané instance. Hra podporuje volbu jedné možnosti
i úlohy s přesouváním položek. Server vyhodnotí odpověď, upraví ukazatele
a uloží záznam o výsledku. Některé odpovědi otevírají navazující otázku
ještě před přechodem do dalšího uzlu.

*Události* doplňují hlavní posloupnost například o vysvětlení výsledku,
životní situaci nebo získaný odznak. Spouštějí se podle pravidel při
odpovědi, přechodu, změně měsíce či ukončování hry. Aktivní událost má
přednost před běžným vstupem do uzlu; engine si uloží místo přerušení
a po vyřízení čekajících událostí naváže. U běžné otázky lze odpovědět
pouze v počátečním stavu a pokračovat až po vyhodnocení, aby se zachovalo
pořadí odpovědi a zobrazení důsledků.

#block(breakable: false)[
=== Přerušení a obnovení herního kroku

Herní událost může vstoupit mezi dokončení činnosti v uzlu a přechod
k další části scénáře. Engine proto ukládá bod pokračování do vlastnosti
`_pause`. Výřez z `DoTransition` zachycuje přerušení přechodu: po opuštění
uzlu se vyhodnotí události a cílový uzel se otevře až po jejich vyřízení.

#commented-code[
```cs
await NodeExit(ctx, fromNode, transition, ct);
var results = await TriggerEvents(
    ctx, TriggerType.Transition, null, ct);

if (results.Any(r => r == TriggerResult.Interrupt))
{
    // Uchovat konkrétní přechod pro pozdější dokončení.
    PauseNode(ctx, new JsonObject {
        ["state"] = "transition",
        ["transition_id"] = transition.Id
    });
}
else
{
    // Bez přerušení lze vstoupit do cílového uzlu ihned.
    await FinishTransition(ctx, transition, ct);
}
```
]
]

Při dalším požadavku mají aktivní události přednost před vstupem
do běžného uzlu. Po vyřízení události ji engine označí jako neaktivní
a v `ResumeAfterEvent` ověří, zda zbývá jiná. Kontrola pracuje s aktuální
kolekcí v paměti, protože změny se ukládají až na konci `HandleInput`.
Nový dotaz do databáze by v této chvíli ještě viděl původní aktivní stav.

#commented-code[
```cs
// Kolekce už obsahuje i dosud neuložené změny Active.
var stillActive = ctx.Instance.GameTriggeredEvents
    .Any(te => te.Active == true);

// Pokračovat až po vyřízení všech aktivních událostí.
if (!stillActive)
    await ResumeNode(ctx, ct);
```
]

Obnovení rozliší uložený druh přerušení. U přechodu použije zachované
`transition_id`, odstraní značku pauzy a dokončí vstup do cílového uzlu;
znovu nespouští již provedené opuštění původního uzlu. Stejný princip
umožňuje navázat po odpovědi na otázku nebo po událostech měsíce.
Herní událost zde mění průběh scénáře; s pozorovací telemetrií hlavní
aplikace nesouvisí.

== Databáze a persistence <game-persistence>

PostgreSQL uchovává jak obsah scénáře, tak jednotlivá rozehrání.
EF Core mapuje vazby a ukládá změny; proměnlivé parametry a vlastnosti
jsou uloženy v `jsonb`. Hlavní skupiny dat a jejich odpovědnosti shrnuje
následující tabulka.

#block(breakable: false)[
#set par(justify: false)
#table(
  columns: (1fr, 1.8fr),
  inset: 6pt,
  align: left,
  table.header([*Skupina dat*], [*Obsah a odpovědnost*]),
  [Definice scénáře],
  [Uzly, přechody, události, otázky, možnosti a štítky. Určují dostupný
    obsah; engine vykládá jejich typy a parametry.],
  [Rozehrané hry],
  [Aktuální uzel a vlastnosti instance, zaznamenané odpovědi a spuštěné
    události. Zapisuje je engine při zpracování hráčových voleb.],
)
]

Aktuální hodnoty ukazatelů, měsíc, cíl i rozpracovaná otázka jsou součástí
`game_instances.properties`; průběh doplňují záznamy odpovědí a událostí.
Databázové schéma na konci kapitoly zachycuje mapované tabulky EF Core.

Session obsahuje identifikátor aktuální hry a používá paměťové úložiště
serveru. Prohlížeč uchovává session cookie a Redux drží stav potřebný
k zobrazení. Po obnovení stránky lze hru načíst ze serveru, dokud platí
relace. Serverová session má limit nečinnosti 24 hodin. Při jejím
vypršení nebo restartu serveru se vazba mezi prohlížečem a rozehranou hrou
ztratí. Limit session se na uložený záznam v PostgreSQL nevztahuje.

Databázové schéma spravují migrace EF Core. Ve variantě s Compose je
aplikuje startovací skript kontejneru. Při provozu v Cloud Run se o ně
stará samostatná inicializační úloha. Oba postupy doplní počáteční obsah
pomocí `seed-if-empty.sql`. Podrobnosti uvádí nasazení na @game-vps[VPS]
a v @game-cloud[Google Cloud].

== Začlenění do systému Nestor+

Hlavní aplikace odkazuje na hru z finančního rozcestníku. Výměnu dat
mezi komponentami popisuje @game-integration[přehled architektury].
Obsah hry se spravuje cílenými změnami databázových dat podle
@maintenance[kapitoly provozu a údržby].

#include "schemas/game.typ"
