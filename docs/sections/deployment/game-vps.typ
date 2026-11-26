#show raw.where(block: true): it => block(breakable: false, it)

== Nasazení hry na VPS <game-vps>

Na jednom linuxovém VPS běží web a API hry v kontejneru `app`, PostgreSQL 15
v kontejneru `db` a nginx na hostiteli. Databáze používá pojmenovaný svazek
`dbdata`. Obraz hry obsahuje sestavený React frontend i ASP.NET Core API.
Prohlížeč volá API na stejné HTTPS adrese, ze které načetl hru.

=== Příprava a spuštění kontejnerů

Připravte VPS s architekturou `x86_64`, Docker Engine s pluginem Compose,
nginx, OpenSSL a curl. Pro veřejnou doménu hry nastavte záznam A na adresu
VPS a povolte příchozí TCP 80 a 443. Pro sestavení povolte odchozí přístup
k registrům obrazů, NuGet a npm. Do `/srv/nestor` umístěte zdroje hry
v `nestor_game` a produkční konfiguraci v `docs/deployment/game`.
Instalaci Dockeru popisuje #link("https://docs.docker.com/engine/install/")[dokumentace Docker Engine].

Při prvním nasazení připravte soubor `.env` a v editoru dosaďte vygenerované
heslo jako hodnotu `DB_PASSWORD`. Názvy `DB_NAME` a `DB_USER` lze ponechat
podle vzoru. Při aktualizaci používejte stávající `.env`.

```sh
cd /srv/nestor/docs/deployment/game
cp .env.example .env
chmod 600 .env
openssl rand -hex 32
```

Poté ověřte konfiguraci, sestavte obraz `linux/amd64` a spusťte služby:

```sh
docker compose config --quiet
docker compose up -d --build
docker compose ps
docker compose logs --tail=100 app db
curl -fsS -o /dev/null http://127.0.0.1:18082/
```

Databáze musí dosáhnout stavu `healthy`. Startovací skript hry z hodnot
`DB_*` sestaví `ConnectionStrings__DefaultConnection`, aplikuje
idempotentní `migrate.sql` z EF migrací a spustí `seed-if-empty.sql`.
Seed se provede jen v prázdných herních tabulkách. Záznam existující
definice hry vede k přeskočení seedu. Chybějící definice u neprázdných
tabulek nebo chyba SQL zastaví start API. Podrobnosti uvádí
@maintenance[kapitola o údržbě].

=== Zpřístupnění přes HTTPS

PostgreSQL je dostupný v síti Compose a nginx dosáhne na aplikaci přes
`127.0.0.1:18082`. Na hostiteli uložte následující blok do
`/etc/nginx/conf.d/nestor-game.conf` a nahraďte `game.example.org`. Při
společném nasazení upravte existující blok pro herní doménu.

```nginx
server {
    listen 80;
    server_name game.example.org;

    location / {
        proxy_pass http://127.0.0.1:18082;
        proxy_set_header Host $host;
        proxy_set_header X-Forwarded-For $remote_addr;
        proxy_set_header X-Forwarded-Proto $scheme;
    }
}
```

Na serveru s Certbotem a jeho pluginem pro nginx ověřte konfiguraci,
načtěte ji a vystavte certifikát pro veřejnou doménu hry:

```sh
sudo nginx -t && sudo systemctl reload nginx
sudo certbot --nginx --redirect -d game.example.org
sudo certbot renew --dry-run
curl -fsS -o /dev/null https://game.example.org/
```

Příkaz Certbotu doplní konfiguraci TLS a přesměruje HTTP na HTTPS.
Ověřte také, že na VPS běží automatická obnova certifikátu.
Herní cookie v prostředí `Production` vyžaduje HTTPS. Proveďte
@game-deployment-check[kontrolu hry v prohlížeči].
#link("https://eff-certbot.readthedocs.io/en/stable/using.html")[Dokumentace Certbotu].

Při aktualizaci zachovejte název projektu `nestor-game` a jeho svazek.
Svazek uchovává stav her i výsledky, restart aplikace však ukončí
paměťové relace rozehraných her. Postup zálohy a aktualizace uvádí
@maintenance[kapitola o údržbě].
