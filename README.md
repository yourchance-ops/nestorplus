# Nestor+

Nestor+ je vzdělávací platforma pro lidi ve věku 65 a více let. Nabízí výukové materiály, kvízy a simulátory pro rozvoj finanční, digitální, sociální a zdravotní gramotnosti. Součástí platformy je samostatná vzdělávací minihra.

## Části projektu

| Složka | Účel |
|---|---|
| [`nestor_frontend`](nestor_frontend/README.md) | Hlavní webová aplikace ve Vue. Obsahuje výukový obsah, aktivity a uživatelský profil. |
| [`nestor_backend`](nestor_backend/README.md) | API v ASP.NET Core. Spravuje účty, výsledky aktivit a provozní úlohy. Data ukládá do PostgreSQL. |
| [`nestor_game`](nestor_game/README.md) | Samostatná minihra s vlastním webem, API a databází. Hraje se bez přihlášení. |

## Vývoj a nasazení

- Pro lokální vývoj hlavní aplikace nastavte PostgreSQL a spusťte backend. Ve frontendu nastavte `VITE_API_ENDPOINT` na adresu tohoto API. Sestavení backendu vyžaduje také neveřejnou implementaci PGN. Postup a požadavky jsou v návodech jednotlivých částí projektu.
- Minihru lze spustit samostatně pomocí Docker Compose podle [návodu k minihře](nestor_game/README.md).
- Postup sestavení technické dokumentace v češtině je v [návodu k dokumentaci](docs/README.md).
- Konfigurace infrastruktury Google Cloud je v [`terraform/`](terraform/). Složka [`tools/`](tools/) obsahuje [skripty pro nasazení](tools/deploy/) a [nástroj AiWatermark](tools/AiWatermark/README.md). Postup nasazení popisuje [návod pro Google Cloud](docs/deployment/google-cloud.md).

## Licence

Software v tomto repozitáři je licencován pod **Apache License 2.0** — viz
soubor [`LICENSE`](./LICENSE). Doprovodné informace a výjimky jsou v souboru
[`NOTICE`](./NOTICE).

| Součást | Režim |
|---|---|
| Zveřejněný zdrojový kód aplikace | Apache License 2.0 |
| Výpočetní jádro (systém PGN, matice CLWM) | **proprietární — není součástí zveřejnění**, obchodní tajemství yourchance o. p. s. |
| Označení NESTOR+, NESTORPLUS, logo | ochranné známky — licence neopravňuje k užití |
| Obsah (texty, grafika, videa) | samostatně pod CC BY-NC-ND 4.0 |

Výpočetní jádro lze zpřístupnit poskytovateli podpory k ověření výsledku
na základě vyžádání, jako důvěrnou přílohu.

Tento software byl vytvořen se státní podporou Technologické agentury ČR
v rámci projektu reg. č. TQ01000591 Programu SIGMA.
