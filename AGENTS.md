# Nestor+

Use **Nestor+** in documentation and user-facing references. Existing code identifiers and paths may retain `Nestor`.

Do not create or add tests in any subproject. Verify changes using builds, lint/type checks where available, and manual checks.

## Subprojects

| Project | Setup | Working instructions |
| --- | --- | --- |
| ASP.NET Core API | [Backend README](nestor_backend/README.md) | [Backend AGENTS.md](nestor_backend/AGENTS.md) |
| Main Vue app | [Frontend README](nestor_frontend/README.md) | [Frontend AGENTS.md](nestor_frontend/AGENTS.md) |
| Standalone game | [Game README](nestor_game/README.md) | [Game AGENTS.md](nestor_game/AGENTS.md) |

Read the applicable `AGENTS.md` before working in a subproject. The main Vue app uses the backend API. The game has its own API and PostgreSQL database.

## Infrastructure and tools

- [`terraform/`](terraform/) defines the Google Cloud infrastructure. See the [Google Cloud runbook](docs/deployment/google-cloud.md) for deployment procedures.
- [`tools/`](tools/) contains the [deployment scripts](tools/deploy/) and the [AiWatermark utility](tools/AiWatermark/README.md).

Agents may generate and review Terraform plans. Never apply a Terraform plan, whether through `terraform apply`, a deployment script, or automation. The user applies plans manually.

Keep local configuration, credentials, and the private PGN implementation out of the published repository. See [NOTICE](NOTICE) for the publication and licensing scope.

## Plans

Save all plan files in the root `agent_plans/` directory. Do not put plan files in `docs/`.

## Documentation

- Keep the root `README.md` in Czech. Write subproject READMEs, all `AGENTS.md` files, internal Markdown, code comments, docstrings, and other developer-facing documentation in English. Preserve third-party license and copyright notices in their original language.
- Keep shared technical documentation and supporting files in [`docs/`](docs/). Read [`docs/AGENTS.md`](docs/AGENTS.md) before working there, including when a code change calls for a documentation update.
- Update affected documentation when changing a database schema or adding a major feature, and when explicitly requested. Follow the documented workflow to regenerate database diagrams after schema changes.
