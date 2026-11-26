= Provoz a údržba <maintenance>

Postupy navazují na @deployment[kapitolu o nasazení]. Příkazy Compose
spouštějte na serveru v adresáři příslušného projektu pod
`/srv/nestor/docs/deployment`.

== Zálohování a obnova

Databáze zálohujte nástrojem
#link("https://www.postgresql.org/docs/15/app-pgdump.html")[`pg_dump`].
V popsaném nasazení zálohujte samostatně aplikační databázi `nestor` a databázi
`hangfire`, které běží ve stejné instanci PostgreSQL služby `db`, a databázi hry.
Samostatné zálohy všech tří databází jsou potřeba i při alternativním nasazení
backendu a hry do jediné instance PostgreSQL. Zálohujte také provozní
konfiguraci včetně `.env` a zdrojová
média, která nejsou v Gitu. Kopie uchovávejte mimo provozní server
s omezeným přístupem a pravidelně ověřujte obnovu do oddělené databáze.

Zálohu ve formátu SQL obnovte pomocí `psql`, archivní formát pomocí
`pg_restore`. Při obnově provozu zastavte dotčené aplikace, obnovte data
a spusťte odpovídající verzi aplikace. Databáze backendu a Hangfire obnovujte
ze stejného období, aby si odpovídaly aplikační záznamy a naplánované úlohy.
Poté proveďte kontrolu funkčnosti podle @deployment[kapitoly].

== Aktualizace aplikací a databázové migrace

Před aktualizací zaznamenejte nasazenou verzi a vytvořte zálohu databází.
Připravte zdroje nové verze a ověřte změny konfigurace i migrace.
Backend a hru na VPS aktualizujte v jejich Compose adresáři:

```sh
docker compose config --quiet
docker compose build app
docker compose stop app
docker compose up -d app
docker compose logs --tail=100 app
```

Migrace spravuje EF Core. Backend při startu volá `Database.MigrateAsync()`;
hra při sestavení generuje idempotentní `migrate.sql` z EF migrací a při
startu kontejneru jej aplikuje ještě před spuštěním API. Nasazení přes
Docker tedy nevyžaduje ruční `dotnet ef database update`
ani vytváření nové migrace. Nové migrace připravuje vývojář spolu se změnou
modelu. Schéma Hangfire spravuje samotný Hangfire. Další možnosti uvádí
#link("https://learn.microsoft.com/en-us/ef/core/managing-schemas/migrations/applying")[dokumentace EF Core].

Novou herní migraci dostanete do kontejneru sestavením a jeho opětovným
vytvořením podle příkazů výše; samotný `docker compose restart app`
starý obraz ani jeho SQL skript nezmění. Startovací skript přeskočí již
aplikované migrace podle `__EFMigrationsHistory` a existující obsah
nepřepisuje seedem. Při chybě migrace API nenastartuje. Spuštění hry přes
`dotnet run` automatické migrace nemá; ruční postup je v
@deployment[kapitole nasazení].

=== Aktualizace ostatních částí a návrat verze

Hlavní frontend znovu sestavte a restartujte jeho webový kontejner:

```sh
cd /srv/nestor/nestor_frontend
npm ci
npm run build
cd /srv/nestor/docs/deployment/frontend
docker compose restart web
```

Po aktualizaci ověřte přihlášení, uložení dat a spuštění hry podle
@deployment[kapitoly]. Restart hry zruší paměťové session rozehraných her.
Při selhání nejprve zkontrolujte logy. Návrat ke starší aplikaci nevrátí
databázové schéma; pokud s ním starší verze není kompatibilní, obnovte
i zálohu před aktualizací. Tím se ztratí pozdější zápisy.

=== Aktualizace hry v Google Cloud <game-cloud-maintenance>

Zaznamenejte revizi, která obsluhuje provoz, a vytvořte zálohu Cloud SQL.
Připravte oba obrazy s novým tagem. Při prvním vydání nebo změně
migrací či počátečních dat spusťte inicializační úlohu před nasazením
služby. Pro nasazení spravované Terraformem použijte
`docs/deployment/google-cloud.md`, pro samostatné nasazení
@game-cloud[postup pro hru]. Migrace musí být kompatibilní s dosud
běžící revizí. U nekompatibilní změny naplánujte odstávku, aby během
migrace stará revize do databáze nepřistupovala. Po nasazení přesměrujte
veškerý provoz na nejnovější revizi a proveďte @game-deployment-check[kontrolu hry].

```sh
gc run services update-traffic nestor-game --region="$REGION" \
  --to-latest
```

Pokud schéma podporuje předchozí revizi, lze na ni provoz vrátit.
Do `PREVIOUS` dosaďte její skutečný název:

```sh
PREVIOUS=DOPLNTE_NAZEV_REVIZE
gc run services update-traffic nestor-game --region="$REGION" \
  --to-revisions="$PREVIOUS=100"
```

Přesměrování provozu nemění schéma ani data. Při obnově databáze ze zálohy
počítejte se ztrátou zápisů po okamžiku zálohy. Při chybě inicializace
otevřete v Cloud Run detail provedení úlohy `nestor-game-init` a zkontrolujte
její logy. Chyby webu a API hledejte v logu služby `nestor-game`.
#link("https://docs.cloud.google.com/run/docs/rollouts-rollbacks-traffic-migration")[Přesměrování provozu v Cloud Run].

=== Aktualizace obsahu simulátorů a sebereflexí

Obnova katalogu vyžaduje všechny tři zdrojové exporty v adresáři
`simulators/` v kořeni repozitáře. Jejich názvy mají tvar
`NESTOR_FG_export_Manda.json` s kódy `FG`, `SG` a `ZG`.
Aktualizujte příslušný export. Zachovejte identifikátory úloh,
které mají navázat na existující historii dokončení. Z kořene projektu
obnovte katalog pro frontend příkazem
`node nestor_frontend/utilities/extract_quizzes.mjs` a znovu sestavte
frontend. Import v katalogu `quizzes.ts` obnovuje položky `sim` a `sr`
těchto tří gramotností. Definice digitálních simulátorů se upravují
přímo v katalogu.

Po nasazení otevřete v aktualizované gramotnosti simulátor i sebereflexi.
U simulátoru ověřte zobrazení vysvětlení a u sebereflexe potvrzení zvolené
odpovědi. Po obnovení stránky musí přihlášený uživatel v seznamu vidět
obě úlohy jako dokončené. Po otevření sebereflexe musí být zvolená
poslední uložená úroveň.

== Diagnostika problémů

Základním zdrojem diagnostiky jsou logy kontejnerů. V adresáři backendu
nebo hry spusťte:

```sh
docker compose ps
docker compose logs --tail=100 app db
docker compose logs --follow app
```

U backendu služba `db` obsluhuje aplikační databázi i databázi Hangfire.
U frontendu čtěte logy služby `web`.
Sledování ukončíte pomocí Ctrl+C. Přepínače popisuje
#link("https://docs.docker.com/reference/cli/docker/compose/logs/")[dokumentace Docker Compose].

Při nedostupnosti nejprve ověřte stav kontejnerů a databází, poté lokální
porty a veřejné HTTPS podle @deployment[kapitoly]. Chyba `502` vyžaduje také kontrolu
hostitelského nginx. Při chybě databáze ověřte připojení a dokončení migrací;
při problému s přihlášením zkontrolujte odpověď API a konfiguraci JWT.

Hangfire běží uvnitř backendu a v popsaném nasazení používá samostatnou databázi
ve stejné instanci PostgreSQL jako aplikační data. Webový dashboard
není zapojen. Při nedoručení obnovovacího e-mailu zkontrolujte log backendu,
dostupnost databáze `hangfire` ve službě `db`, připojovací řetězec
`HangfireConnection` a SMTP nastavení. Bez nastaveného SMTP je odesílání
vypnuté. Úloha obnovy hesla nemá automatické opakování; po odstranění závady
požádejte o nový e-mail po uplynutí pětiminutového intervalu.

#pagebreak(weak: true)
== Údržba herních dat

Soubor `seed.sql` slouží k počátečnímu naplnění nové herní databáze.
Obsahuje `TRUNCATE` a maže také herní instance a odpovědi.
Startovací skript ho automaticky spustí pouze při chybějící definici hry
a prázdných všech herních tabulkách. Kontrola a seed sdílejí transakci
a zámky; chyba SQL nebo zbylá data bez definice hry ukončí start aplikace.
Při selhání seedu se jeho změny vrátí zpět. Kvůli aktualizaci obsahu proto
tabulku `game_definitions` nevyprazdňujte ani ručně nespouštějte celý seed.

Změny existujících scénářů a otázek připravte jako cílený SQL skript nebo
datovou migraci. Nejprve je ověřte na kopii databáze včetně vazeb
a rozehraných her. Před použitím v provozu vytvořte zálohu, zastavte herní
službu `app`, aplikujte změnu a službu znovu spusťte. Ověřte novou hru
i průchod upraveným obsahem.
