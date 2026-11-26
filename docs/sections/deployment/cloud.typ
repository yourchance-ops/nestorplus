== Nasazení Nestor+ v Google Cloud <deployment-cloud>

Terraform v adresáři `terraform/` připravuje tři služby Cloud Run v regionu
`europe-west3`, web Firebase Hosting a privátní síť pro přístup k Cloud SQL.
Frontend načítá videa z veřejného bucketu a volá veřejnou HTTPS adresu
backendu. Příkazy k nasazení a převodu provozu jsou v souboru
`docs/deployment/google-cloud.md`.

Produkční web `nestorplus.cz` obsluhuje Firebase Hosting. Adresy
`api.nestorplus.cz`, `minihra.nestorplus.cz` a `forum.nestorplus.cz`
sdílejí globální HTTPS load balancer, který vybírá službu podle názvu
hostitele. Google spravuje certifikáty. Správce vloží ověřovací záznamy
do DNS a po ověření služeb změní záznamy pro směrování provozu.

Backend má jednu trvale běžící instanci s přiděleným CPU pro úlohy Hangfire.
Hra a fórum při nečinnosti klesají na nulu. Horní limit je jedna instance
na službu. Hra ukládá výsledky do databáze. Spojení prohlížeče s rozehranou
hrou po zániku instance zanikne.
Fórum ukládá trvalá data do PostgreSQL. Vlastní avatary a přílohy jsou
vypnuté a styl i doplňky jsou součástí obrazu.

Všechny služby využívají jednu instanci Cloud SQL PostgreSQL typu `db-f1-micro`.
Backend, Hangfire, hra a fórum mají oddělené databáze. Aplikační připojení
je šifrované a používá privátní IP. Přístupové údaje jsou ve službě
Secret Manager. Terraform spravuje odkazy na jejich konkrétní verze.

+ Připravte účty a databáze, sestavte obrazy pro `linux/amd64` a nahrajte je
  do Artifact Registry. Před spuštěním hry dokončete migrace a seed pomocí
  úlohy `nestor-game-init` podle uvedeného provozního návodu.
+ Zkopírujte `terraform.tfvars.example` do lokálního `terraform.tfvars`.
  Vyplňte identifikátor projektu, odkazy na obrazy a verze tajných údajů.
  Pro produkční domény nastavte `firebase_custom_domain` a `cloud_run_domains`.
+ Zkontrolujte plán Terraformu a nasaďte služby. Při přechodu z virtuálního
  stroje ověřte nové adresy a převeďte provoz před jeho odstraněním.
+ Sestavte frontend s adresami z výstupů `public_service_urls` a
  `public_video_base_url`. Publikujte `dist` pomocí Firebase CLI a ověřte
  vnořenou cestu ve SPA, přihlášení a přehrávání videí.

Pro formulář Zeptejte se odborníka nastavte SMTP a vyplňte adresy pro
`financni`, `digitalni` a `socialni` v lokální proměnné Terraformu
`expert_question_recipients`. Terraform povolí API reCAPTCHA, vytvoří klíč
pro domény frontendu a přidělí účtu backendu oprávnění vyhodnocovat tokeny.
Skript pro publikaci frontendu použije veřejný klíč z výstupu Terraformu.
Po nasazení ověřte odeslání bez přihlášení a adresu `Reply-To` doručené
zprávy. Pro úpravu prahu skóre použijte `expert_question_minimum_score`.
