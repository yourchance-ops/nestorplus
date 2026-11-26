= Příručka nasazení <deployment>

== Požadavky a topologie nasazení

Frontend, backend a hra se nasazují samostatně. Ukázka plného nasazení
používá jeden linuxový server, Docker Engine s pluginem Docker Compose
a reverzní proxy nginx nainstalovanou na hostiteli. Jiná reverzní proxy
musí zachovat směrování, ukončení HTTPS a předávání hlaviček. Pro samostatnou
hru použijte postup pro @game-vps[VPS] nebo @game-cloud[Google Cloud].
Společné nasazení v Google Cloud popisuje @deployment-cloud[samostatný oddíl].

*Nasazení pouze pro hosty.* Pro čtení obsahu a místní procvičování lze
nasadit jen statický frontend včetně médií a SPA fallbacku, bez hlavního
backendu, PostgreSQL a Hangfire. Účty, PGN, ukládání výsledků a telemetrie
v tomto režimu nejsou dostupné. Samostatná hra nadále potřebuje vlastní
API a databázi. Následující postup popisuje plné nasazení systému.

Ukázky předpokládají zdrojové soubory v `/srv/nestor`. Tento adresář obsahuje
`docs`, `nestor_backend`, `nestor_frontend` a `nestor_game` ve stejném uspořádání
jako pracovní kopie projektu. Zástupné domény `example.org`, `api.example.org`
a `game.example.org` nahraďte adresami hlavního webu, backendu a hry.

#block(breakable: false)[#table(
  columns: (1fr, 1.7fr, 1.3fr),
  table.header([*Komponenta*], [*Veřejná adresa*], [*Port hostitele*]),
  [Frontend], [`https://example.org/`], [`127.0.0.1:18080`],
  [Backend], [`https://api.example.org/`], [`127.0.0.1:18081`],
  [Hra], [`https://game.example.org/`], [`127.0.0.1:18082`],
)]

Proxy přijímá veřejné požadavky na portech 80 a 443. Porty aplikací jsou
navázané pouze na loopback. Databázové kontejnery své porty na hostiteli
nezveřejňují. Frontend volá backend na samostatné veřejné doméně. Hra má vlastní
frontend, API, databázi a session prohlížeče; vlastní účty ani přihlašovací
API nemá a účty hlavního webu nepřebírá.

Backend je navržen pro společnou instanci PostgreSQL pro aplikační databázi
a úložiště Hangfire. Ukázka používá jednu instanci PostgreSQL 15 se dvěma
databázemi `nestor` a `hangfire`. Hra používá vlastní instanci PostgreSQL 15.
Samostatné připojovací řetězce backendu nevyžadují samostatné instance.

Teoreticky jsou možná i jiná uspořádání, například jediná instance PostgreSQL
společná pro backend i hru. Aplikační data backendu, Hangfire a hra by v ní
nadále měly vlastní databáze. Takové nasazení vyžaduje odpovídající nastavení
připojení, oprávnění a síťového propojení. Následující postup popisuje variantu
se dvěma databázemi backendu ve společné instanci a herní databází ve vlastní
instanci. Existující PostgreSQL lze použít po změně připojení a síťového propojení.

Trvalá data obou databází backendu jsou ve svazku `appdata`, který obsahuje
i klíče Data Protection pro obnovu hesla. Herní databáze je ve svazku `dbdata`.
Frontend uchovává pouze sestavené soubory v `nestor_frontend/dist`.

#block(sticky: true)[Před zahájením připravte:]

- Linuxový server s architekturou `x86_64`, Docker Engine a příkazem
  `docker compose`.
- Node.js 22.12 nebo novější v řadě 22, případně Node.js 24, a npm 10
  nebo novější pro sestavení hlavního frontendu.
  Backend i hra se sestavují uvnitř Dockeru; hostitelský .NET SDK není potřeba.
- nginx, OpenSSL a curl.
- DNS záznamy všech tří domén směřující na server. Případné záznamy AAAA musí
  směřovat na funkční IPv6 adresu serveru; ukázku nginx pak rozšiřte o IPv6 listen.
- Příchozí porty 80 a 443 a odchozí přístup k registrům obrazů, NuGet a npm.
  Pro e-maily povolte také přístup k vybranému SMTP serveru.
- Dostatek místa pro zdroje, videa, sestavený frontend, obrazy a databázová data.
  Kapacitu určete podle předaných médií; ta mohou mít velikost několika GB.

Ověřte dostupnost nástrojů:

```sh
docker version
docker compose version
node --version
npm --version
nginx -v
```

Příkazy `docker` musí mít přístup k běžícímu Docker Engine. Následující
příkazy spouštějte jako správce nasazení.

== Konfigurace

Příklady jsou v adresáři `docs/deployment`. Každá komponenta má vlastní
Compose projekt. Jeho název určuje i názvy databázových svazků. Zachovejte
jej při dalších spuštěních, jinak Compose použije jiné svazky.

=== Backend <backend-config>

Vytvořte lokální konfiguraci:

```sh
cd /srv/nestor/docs/deployment/backend
cp .env.example .env
chmod 600 .env
openssl rand -hex 32
```

Otevřete `.env` v editoru. Každý výskyt `DOPLNTE` nahraďte vlastní hodnotou.
Pro obě databázová hesla a JWT klíč spusťte generátor zvlášť. Hexadecimální
hodnoty lze bez dalšího escapování vložit do ukázkových připojovacích řetězců.
Nastavte `RESET_URL` na skutečnou adresu obnovy hesla hlavního frontendu.
Do `FRONTEND_ORIGIN` zadejte origin hlavního frontendu, například
`https://example.org`, bez cesty a koncového lomítka.

Compose předává následující hodnoty při běhu kontejnerů. Samotný soubor `.env`
slouží k dosazení hodnot do `compose.yaml`; aplikace ho přímo nečte.

#block(breakable: false)[#table(
  columns: (1.2fr, 2fr),
  table.header([*Hodnota v `.env`*], [*Účel a povinnost*]),
  [`DB_PASSWORD`], [Povinné heslo aplikační databáze.],
  [`JOBS_DB_PASSWORD`], [Povinné heslo databáze Hangfire.],
  [`JWT_SECRET`], [Povinný podpisový klíč. Ukázka používá výstup `openssl rand -hex 32`.],
  [`FRONTEND_ORIGIN`], [Povinný origin hlavního frontendu povolený pravidly CORS.],
  [`RESET_URL`], [Povinná veřejná HTTPS adresa `/obnoveni-hesla`, bez query a fragmentu.],
  [`SMTP_HOST`], [SMTP server. Prázdná hodnota vypne odesílání e-mailů.],
  [`SMTP_PORT`], [Port SMTP; výchozí hodnota 587.],
  [`SMTP_USERNAME`, `SMTP_PASSWORD`], [Přihlášení k SMTP. Vyplňte podle poskytovatele.],
  [`SMTP_FROM`], [Adresa odesílatele. Vyplňte při zapnutém SMTP.],
  [`SMTP_USE_SSL`], [`true` zapíná STARTTLS. `false` vypíná šifrování SMTP.],
)]

#block[
#set par(justify: false)
Compose z databázových hodnot sestaví nastavení
`ConnectionStrings__DefaultConnection` a `ConnectionStrings__HangfireConnection`.
Hodnotu `JWT_SECRET` předá jako `JWT__Secret`, `RESET_URL` jako
`PasswordRecovery__ResetUrl` a SMTP hodnoty jako položky sekce `Smtp`.
V prostředí .NET oddělují dvě podtržítka sekci od klíče.

`FRONTEND_ORIGIN` se předává jako `Cors__AllowedOrigins__0`, tedy první
položka seznamu `Cors:AllowedOrigins`. Další originy lze přidat do sekce
`environment` jako `Cors__AllowedOrigins__1`, `Cors__AllowedOrigins__2` atd.
Každá položka obsahuje schéma, hostitele a případný port; cesta, koncové
lomítko, query, fragment ani wildcard `*` nejsou přípustné. Chybné hodnoty
zastaví start backendu. V produkci prázdný seznam nepovoluje žádný cizí origin.
Stejný seznam lze nastavit v `appsettings.Local.json`:

```json
{
  "Cors": {
    "AllowedOrigins": ["https://example.org"]
  }
}
```

V prostředí `Development` jsou kromě seznamu automaticky povolené HTTP
a HTTPS originy na loopback adresách (`localhost`, `127.0.0.1`, `[::1]`)
na libovolném portu. Souběžné instance frontendu tak nevyžadují úpravu
seznamu. V ostatních prostředích se tato výjimka nepoužívá.
Pro povolené originy backend připouští všechny metody a hlavičky, včetně
`Authorization`, bez podpory cross-origin cookies. Po změně konfigurace
backend restartujte.

Výchozí konfigurace aplikace nastavuje platnost access tokenu na 30 minut
(`JWT:AccessTokenExpirationMinutes`), refresh tokenu na 720 hodin
(`JWT:RefreshTokenExpirationHours`) a odkazu pro obnovu hesla na 60 minut
(`PasswordRecovery:TokenLifetimeMinutes`). Poslední hodnota smí být 10 až 1440.
Pokud je potřebujete změnit, přidejte odpovídající proměnné s `__` do sekce
`environment` služby `app`.

Backend načte `appsettings.json`, konfiguraci prostředí a případný
`appsettings.Local.json`. Poté znovu načte proměnné prostředí; ty tak mají
přednost i před lokálním souborem. Ukázka používá pouze proměnné prostředí.
Lokální soubor s hesly je z Docker buildu vyloučen. Nepředpokládejte, že se
do obrazu dostane spolu se zdroji.
]

=== Frontend <deployment-frontend>

V adresáři hlavního frontendu vytvořte `.env.production.local`:

```sh
cd /srv/nestor/nestor_frontend
```

```dotenv
VITE_API_ENDPOINT=https://api.example.org/
VITE_GAME_URL=https://game.example.org/
```

Použijte skutečné adresy API a hry. Odkaz na fórum lze nastavit pomocí
`VITE_FORUM_URL`. Bez vlastních hodnot pro hru a fórum frontend odkazuje
na veřejné služby Nestor+. Hodnoty `VITE_` jsou veřejné a zapíší se
do JavaScriptu při sestavení. Po změně adresy frontend sestavte znovu.

Před sestavením zpřístupněte videa na cestách uvedených v importech pod
`src/assets`. Soubory uložené v Git LFS stáhněte pomocí `git lfs pull`.
Pro videa na samostatném serveru nastavte `VITE_VIDEO_BASE_URL`. URL
souborů se odvozují z cest relativních k `src/assets` včetně velikosti
písmen. Při této konfiguraci Vite zapíše do sestavení adresy videí.

== Příprava databází backendu

Spusťte společnou instanci PostgreSQL:

```sh
cd /srv/nestor/docs/deployment/backend
docker compose up -d db
docker compose ps
```

Počkejte, až služba `db` ukazuje stav `healthy`. Při prvním spuštění obraz
PostgreSQL vytvoří aplikační databázi a uživatele `nestor`. Připojený skript
`init-hangfire.sh` vytvoří ve stejné instanci uživatele a databázi `hangfire`
s heslem z `JOBS_DB_PASSWORD`. Oba připojovací řetězce používají `Host=db`.
Při dalších spuštěních se použije existující svazek a inicializační skript
se neopakuje. Pro existující instanci proto databázi a účet Hangfire připravte
samostatně. Změna hesla v `.env` sama nezmění heslo v již inicializované databázi.

Backend při každém startu spouští `Database.MigrateAsync()` pro aplikační
databázi. Tím aplikuje existující migrace a vloží předdefinované role `Admin`
a `Export`. Novou migraci při nasazení nevytvářejte. Úložiště Hangfire si
potřebné schéma připravuje samo. Databázové účty proto při prvním spuštění
musí mít oprávnění vytvářet a měnit příslušné objekty.

== Sestavení a spuštění pomocí Dockeru

=== Backend

```sh
cd /srv/nestor/docs/deployment/backend
docker compose config --quiet
docker compose up -d --build app
docker compose logs --tail=100 app
```

Build context je `nestor_backend`. Použije se jeho stávající `Dockerfile`
a výchozí konfigurace `Release`. Frontend není součástí obrazu backendu.
Požadavky na zdroje uvádí `nestor_backend/README.md`. Compose počká
na připravenost společné instance PostgreSQL. V logu očekávejte dokončení
migrací a naslouchání na portu 8080. Pokud SMTP není nastavené, objeví se
upozornění na vypnuté e-maily; aplikace může pokračovat bez odesílání.

Ověřte dosažitelnost API:

```sh
curl -i http://127.0.0.1:18081/user/me
```

Bez tokenu má odpověď stav `401`. Kořen `/` není úvodní stránka ani health
endpoint backendu; odpověď `404` na tomto místě není důkazem selhání startu.

=== Frontend

Připravte videa podle @deployment-frontend[konfigurace frontendu] a poté
sestavte frontend.

```sh
cd /srv/nestor/nestor_frontend
npm ci
npm run build
```

Příkaz musí dokončit kontrolu typů i Vite build. Očekávaným výstupem je
adresář `dist` se souborem `index.html`, assety a veřejnými soubory.
Místní videa se přibalí, pokud není nastavený `VITE_VIDEO_BASE_URL`.

Spusťte samostatný nginx kontejner pro statické soubory:

```sh
cd /srv/nestor/docs/deployment/frontend
docker compose config --quiet
docker compose up -d
curl -I http://127.0.0.1:18080/
curl -I http://127.0.0.1:18080/obnoveni-hesla
```

Obě odpovědi mají stav `200`. Přiložený `default.conf` používá SPA fallback,
aby fungovalo přímé otevření vnořených adres. Přibalená videa obsluhuje
nginx, který podporuje požadavky Range pro posun ve videu.
Nepoužívejte pro produkční provoz `npm run dev` ani Vite preview.

=== Lokální vývoj

Postupy místního vývoje jsou v `nestor_backend/README.md` a
`nestor_frontend/README.md`. Výchozí vývojový profil backendu naslouchá
na portu 5018, Vite na portu 5173.

Návod `nestor_game/README.md` popisuje spuštění hry pomocí vývojového
Compose i spuštění mimo Docker. Vývojový Compose zpřístupňuje HTTP na
portu 8080 a používá vlastní datový svazek. Při spuštění mimo Docker
nejprve aplikujte migrace a doplňte počáteční obsah podle návodu.

== Reverzní proxy, HTTPS a směrování

Příklady proxy předpokládají nginx na stejném hostiteli jako kontejnery.
V nginx kontejneru by `127.0.0.1` označovalo kontejner proxy, proto by bylo
nutné upravit síť i adresy upstreamů.

Ukončení HTTPS zajišťuje reverzní proxy. Vydání a obnovu certifikátů řeší
správce podle postupů svého prostředí.

Soubory `docs/deployment/proxy/http.conf` a `https.conf` ukazují přesměrování
HTTP na HTTPS a směrování požadavků aplikací. Nahraďte zástupné domény
a ukázkové cesty TLS souborů podle svého prostředí a začleňte potřebná
pravidla do konfigurace proxy.

Proxy směruje požadavky podle domény: `example.org` na frontend,
`api.example.org` na backend a `game.example.org` na hru. Cesty předává
beze změny; například `https://api.example.org/user/me` směřuje na backendovou
cestu `/user/me`. Backend nevyžaduje prefix `/api`. Herní API používá
`/app/api/v1/` na doméně hry. Přihlašovací rozhraní hra nemá.

Sloučení komponent pod jednu doménu je alternativou, jejíž směrování a případné
přepisování cest určuje správce nasazení. Adresa v `VITE_API_ENDPOINT` musí
odpovídat zvolenému veřejnému umístění backendu.

Proxy přepisuje `X-Forwarded-For` na skutečnou adresu klienta a
`X-Forwarded-Proto` na schéma spojení. Backend těmto hlavičkám důvěřuje;
nesmí být veřejně dostupný cestou, která obchází proxy. Příklad počítá
s jednou vstupní proxy. Pokud přidáte další proxy nebo CDN, upravte také
určení důvěryhodné klientské adresy. Hra nastavuje zabezpečenou session
cookie podle prostředí Production. Samotné posílání hlavičky nenahrazuje
veřejné HTTPS.

Podrobnosti k chování příkladů uvádí
#link("https://docs.docker.com/compose/how-tos/startup-order/")[dokumentace Docker Compose]
a #link("https://nginx.org/en/docs/http/ngx_http_proxy_module.html#proxy_pass")[dokumentace nginx].

#include "deployment/cloud.typ"
#include "deployment/game-vps.typ"
#include "deployment/game-cloud.typ"

== První spuštění a ověření funkčnosti

=== První účet správce <first-admin>

Otevřete hlavní web přes HTTPS a zaregistrujte účet určený správci.
Registrace vytvoří běžného uživatele. Role se přiřazuje přímo v databázi.
V souboru `docs/deployment/backend/grant-admin.sql` nahraďte oba výskyty
`DOPLNTE` přesným uživatelským jménem tohoto účtu. U jména s apostrofem
zapište v SQL dva apostrofy za sebou.

```sh
cd /srv/nestor/docs/deployment/backend
docker compose exec -T db psql -U nestor -d nestor \
  -v ON_ERROR_STOP=1 < grant-admin.sql
```

Skript vloží jedinou vazbu mezi uživatelem a existující rolí `Admin`
do `AspNetUserRoles`. Při opakování již existující vazbu přeskočí.
Závěrečný dotaz musí vypsat vybraného uživatele s rolí `Admin`.
Prázdný výstup znamená, že vazba chybí; ověřte uživatelské jméno a existenci
role. Pro účet určený pouze k exportu lze stejným postupem přiřadit roli
`Export`. Nevytvářejte roli s názvem `Admin,Export`.

Po změně role se odhlaste a znovu přihlaste. Role je součástí nově vydaného JWT.

Hra vlastní účet správce nemá. Její seed vkládá scénář a otázky, nikoli
přihlašovací údaje. Příprava účtu výše se týká pouze hlavního backendu.

=== Ověření samostatného nasazení hry <game-deployment-check>

+ Otevřete veřejnou HTTPS adresu a ověřte, že se načte úvodní obrazovka.
+ Spusťte hru, proveďte několik tahů a obnovte stránku ve stejném
  prohlížeči. Hra má pokračovat ze stejného stavu. Při potížích ověřte
  cookie `.Yourchance.Session` a odpovědi požadavků na `/app/api/v1/`
  na stejné doméně.
+ Dohrajte scénář. Po úspěšném dohrání se mají rovnou zobrazit výsledky,
  trofeje a anonymní žebříček. Ověřte také neúspěšný konec a spuštění
  nové hry. Hra při těchto operacích nevyžaduje jméno, e-mail ani tým.

=== Kontrolní postup pro nasazení na VPS

+ *Ověřte kontejnery.* V každé ze tří složek `docs/deployment/backend`,
  `frontend` a `game` spusťte `docker compose ps`. Aplikace mají běžet
  a databáze mají být `healthy`. Při opakovaném restartu aplikace přečtěte
  `docker compose logs --tail=100 app`; u frontendu použijte službu `web`.
+ *Ověřte HTTPS a API.* Otevřete hlavní web a hru. Všechny tři domény musí
  být dostupné přes HTTPS. Požadavek `curl -i https://api.example.org/user/me` bez tokenu
  má vrátit `401`. Stav `502` ukazuje na nedosažitelný upstream;
  porovnejte ho s lokálními kontrolami portů v předchozích oddílech.
+ *Ověřte registraci a přihlášení.* Založte běžný ověřovací účet a přihlaste
  se. Obnovte stránku. Uživatel má zůstat přihlášený. Při chybě zkontrolujte
  v prohlížeči skutečnou adresu API a případné chyby CORS; v logu backendu
  hledejte chyby databáze nebo JWT.
+ *Ověřte vnořené cesty a obsah.* Otevřete přímo `/obnoveni-hesla`
  a jednu obsahovou stránku. Obě mají načíst aplikaci. Spusťte video
  a posuňte přehrávání. Stáhněte veřejný PDF soubor. Při chybě médií
  ověřte obsah `dist` a při externím hostování také dostupnost video URL.
+ *Ověřte zápis aplikačních dat.* Dokončete vstupní test nebo simulátor.
  Znovu otevřete odpovídající stránku a ověřte uložený výsledek či stav
  dokončení. Při chybě zkontrolujte odpověď API a log backendu.
+ *Ověřte oprávnění správce.* Po novém přihlášení odešlete s jeho bearer
  tokenem požadavek `GET https://api.example.org/export`. Očekává se `200`; export může být
  v nové databázi prázdný. Stav `403` znamená chybějící roli v tokenu.
+ *Ověřte telemetrii procvičování.* V části Pomoc a péče doma vyplňte
  v první křížovce celý řádek chybně a opravte ho. Vyplňte řádek také ve
  druhé křížovce. První mřížku resetujte a znovu vyplňte její řádek.
  V exportu ověřte různá `activityId` obou mřížek. Oprava má stejné
  `attemptId` a vyšší `evaluationNumber`. Reset ještě patří původnímu
  pokusu a následující vyhodnocení má nové `attemptId` a číslo jedna.
+ *Ověřte e-mail.* Pokud je SMTP zapnuté, požádejte o obnovu hesla účtu
  s dostupnou e-mailovou adresou. Zpráva má dorazit a odkaz má otevřít
  správný web. Samotné potvrzení formuláře doručení nedokazuje.
  Při nedoručení zkontrolujte SMTP konfiguraci, log backendu a běh Hangfire.
  Pro tento účel nepředpokládejte dostupnost webového Hangfire dashboardu.
+ *Ověřte hru.* Použijte @game-deployment-check[kontrolu samostatného nasazení hry].

Obecné provozní postupy, zálohování a řešení selhání patří do @maintenance.
Před předáním zaznamenejte skutečné domény, verze nasazení, umístění
konfigurace a způsob předání přístupů odpovědnému správci.
