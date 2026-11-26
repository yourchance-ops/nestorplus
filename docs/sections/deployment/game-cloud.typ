#pagebreak(weak: true)
#show raw.where(block: true): it => block(breakable: false, it)

== Samostatné nasazení hry v Google Cloud <game-cloud>

Cloud Run obsluhuje web a API přes jednu veřejnou HTTPS adresu. Jednorázová
úloha Cloud Run připravuje databázi před nasazením služby. Oba obrazy se
ukládají do Artifact Registry a připojují se soukromou sítí k Cloud SQL
pro PostgreSQL. Přihlašovací údaje dodává Secret Manager.
Následující příkazy jsou určené pro samostatné nasazení. Pokud službu
spravuje Terraform, použijte postup v `docs/deployment/google-cloud.md`.

=== Projekt, síť a databáze

+ V projektu s aktivní fakturací připravte VPC a v regionu nasazení vytvořte
  podsíť o rozsahu `/26` nebo větším. Ve stejném regionu připravte Cloud SQL
  pro PostgreSQL se soukromou IP přes Private Services Access. Zapněte zálohy
  a režim `ENCRYPTED_ONLY` a vytvořte databázi `yourchance_game`.
+ Z hostitele s přístupem do VPC se přihlaste nástrojem `psql` do
  databáze `yourchance_game` jako správce s oprávněním vytvářet role
  a udělovat práva ke schématu `public`. U existujícího nasazení lze
  k této operaci využít dosavadní VM před převodem provozu.

Příklad připojení a přípravy účtu pro novou databázi. Zástupnou IP nahraďte
skutečnou soukromou adresou. Pro heslo použijte hodnotu vygenerovanou
příkazem `openssl rand -hex 32` a uložte ji do správce hesel.

```sh
SQL_IP=DOPLNTE_PRIVATNI_IP
PGSSLMODE=require psql -h "$SQL_IP" -U postgres -d yourchance_game
```

```sql
CREATE ROLE yc_app LOGIN;
\password yc_app
GRANT CONNECT ON DATABASE yourchance_game TO yc_app;
GRANT USAGE, CREATE ON SCHEMA public TO yc_app;
```

Služba a úloha používají stejný databázový účet. Ten vlastní objekty
vytvořené migracemi. Při převodu existující databáze ověřte po obnově
vlastnictví jejích objektů a kompatibilitu schématu před spuštěním úlohy.
#link("https://docs.cloud.google.com/sql/docs/postgres/configure-private-services-access")[Soukromé připojení k Cloud SQL].

Příklad omezuje počet současných instancí na jednu a při nečinnosti
umožňuje pokles na nulu. Vazba prohlížeče na rozehranou hru je v paměti
procesu a při ukončení nebo výměně instance se ztratí.
Herní záznamy a výsledky zůstanou v databázi. Pro zachování relací při restartu
nebo běhu více instancí musí aplikace sdílet úložiště relací a klíče pro ochranu
cookies. Aktualizace a návrat k předchozí revizi popisuje
@game-cloud-maintenance[provozní postup].

#pagebreak(weak: true)
=== Registr obrazů a přihlašovací údaje

Následující příkazy spusťte z kořene projektu v Bash s Dockerem a přihlášeným
`gcloud`. Použijte účet s oprávněním připravit služby a registr, spravovat
tajné údaje a nasadit veřejnou službu. Nasazující účet potřebuje i oprávnění
použít servisní účet `nestor-game` (`roles/iam.serviceAccountUser`).

```sh
PROJECT=DOPLNTE_ID_PROJEKTU
REGION=europe-west3
NETWORK=nestor-app
SUBNET=nestor-app
SQL_IP=DOPLNTE_PRIVATNI_IP
SA="nestor-game@$PROJECT.iam.gserviceaccount.com"
REGISTRY="$REGION-docker.pkg.dev"
IMAGE="$REGISTRY/$PROJECT/nestor-game"
gc() { gcloud --project="$PROJECT" "$@"; }
```

Zapněte potřebná API a vytvořte registr a servisní účet:

```sh
gc services enable compute.googleapis.com sqladmin.googleapis.com \
  run.googleapis.com artifactregistry.googleapis.com \
  secretmanager.googleapis.com iam.googleapis.com
gc artifacts repositories create nestor-game --location="$REGION" \
  --repository-format=docker --immutable-tags
gc iam service-accounts create nestor-game
```

Vložte heslo účtu `yc_app` do Secret Manageru. Druhý tajný údaj obsahuje
připojovací řetězec pro Npgsql s vynuceným šifrováním. Vstup hesla
se skryje a hodnoty se předají přes stdin. Servisnímu účtu přidělte
přístup k oběma tajným údajům.

```bash
read -rsp 'Heslo yc_app: ' DB_PASS; printf '\n'
printf '%s' "$DB_PASS" | gc secrets create game-db-password \
  --replication-policy=automatic --data-file=-
{
  printf 'Host=%s;Port=5432;Database=yourchance_game;' "$SQL_IP"
  printf 'Username=yc_app;Password=%s;SSL Mode=Require' "$DB_PASS"
} | gc secrets create game-db-connection \
  --replication-policy=automatic --data-file=-
unset DB_PASS
for secret in game-db-password game-db-connection; do
  gc secrets add-iam-policy-binding "$secret" \
    --member="serviceAccount:$SA" \
    --role=roles/secretmanager.secretAccessor
done
```

Příklady nasazení používají první verzi (`:1`) obou tajných údajů.
Při změně hesla vytvořte nové verze obou hodnot a upravte jejich odkazy
v úloze i službě.
#link("https://docs.cloud.google.com/run/docs/configuring/services/secrets")[Tajné údaje v Cloud Run].

=== Sestavení, inicializace a zveřejnění

Pro každé vydání zvolte nový tag `VERSION`. Oba obrazy sestavte ze stejného
zdrojového stavu pro `linux/amd64` a nahrajte je do Artifact Registry:

```sh
VERSION=1.0.0
gc auth configure-docker "$REGISTRY"
docker build --platform linux/amd64 --target db-init \
  -t "$IMAGE/db-init:$VERSION" nestor_game
docker build --platform linux/amd64 --target cloud-run \
  -t "$IMAGE/web:$VERSION" nestor_game
docker push "$IMAGE/db-init:$VERSION"
docker push "$IMAGE/web:$VERSION"
```

Vytvořte nebo aktualizujte úlohu a vyčkejte na její dokončení. Úloha přes
Direct VPC egress dosáhne na soukromou IP databáze, aplikuje migrace
a doplní počáteční obsah, pokud jsou herní tabulky prázdné.
#link("https://docs.cloud.google.com/run/docs/configuring/vpc-direct-vpc")[Připojení Cloud Run k VPC].

```sh
DB_ENV="DB_HOST=$SQL_IP,DB_PORT=5432,DB_NAME=yourchance_game"
DB_ENV="$DB_ENV,DB_USER=yc_app,PGSSLMODE=require"
gc run jobs deploy nestor-game-init --region="$REGION" \
  --image="$IMAGE/db-init:$VERSION" --service-account="$SA" \
  --network="$NETWORK" --subnet="$SUBNET" \
  --vpc-egress=private-ranges-only --tasks=1 --max-retries=0 \
  --task-timeout=10m --set-env-vars="$DB_ENV" \
  --set-secrets=DB_PASSWORD=game-db-password:1 --execute-now --wait
```

Po úspěšném dokončení úlohy nasaďte veřejnou službu. Cloud Run ukončuje TLS
a předává požadavky aplikaci přes HTTP na portu určeném proměnnou `PORT`.

```sh
DB_SECRET=ConnectionStrings__DefaultConnection=game-db-connection:1
gc run deploy nestor-game --region="$REGION" \
  --image="$IMAGE/web:$VERSION" --service-account="$SA" \
  --network="$NETWORK" --subnet="$SUBNET" \
  --vpc-egress=private-ranges-only --port=8080 \
  --set-env-vars=ASPNETCORE_ENVIRONMENT=Production \
  --set-secrets="$DB_SECRET" --min=0 --max=1 \
  --ingress=all --no-invoker-iam-check

GAME_URL=$(gc run services describe nestor-game --region="$REGION" \
  --format='value(status.url)')
printf '%s\n' "$GAME_URL"
curl -fsS -o /dev/null "$GAME_URL/"
```

Na vypsané HTTPS adrese `run.app` proveďte
@game-deployment-check[kontrolu hry v prohlížeči]. Pokud je hra součástí
hlavního webu, nastavte odkaz podle @deployment-frontend[oddílu o konfiguraci frontendu].
Veřejný přístup musí povolit pravidla organizace.
#link("https://docs.cloud.google.com/run/docs/authenticating/public")[Veřejný přístup v Cloud Run].
