# Nestor+ documentation

This directory contains the technical documentation, shared styles, diagrams, images, and supporting files. The technical PDF uses Typst and version `0.5.0` of [basic-report](https://typst.app/universe/package/basic-report/). The vendored copy in `vendor/basic-report-0.5.0/` adds `horizontal-margin` and `outline-entry-gap` for adjusting the horizontal margins and spacing between table of contents entries. The shared wrapper in `template.typ` sets both side margins to 3.75 cm and tightens the spacing in the table of contents. Landscape schema pages use their own margins.

This technical documentation supplements the main research document. It explains system concepts, responsibility boundaries, how components interact, data flows, and the reasoning behind significant design decisions. Leave research methods and findings to the main research document and keep the technical discussion focused on the system. Deployment and maintenance chapters should provide concrete, reproducible procedures.

## Documentation language

Use Czech for content rendered in the Typst PDF, including diagram labels and captions. Set Typst's language to `cs` for Czech hyphenation and generated labels. Preserve code, SQL table and column names, other identifiers, and technical terms conventionally left untranslated in Czech. Keep third-party license and copyright notices in their original language.

Use English for internal Markdown, code comments, docstrings, and other developer-facing documentation, including authoring comments in Typst and diagram sources.

## Layout

- `main.typ` defines the document metadata, chapter order, and chapter breaks.
- `template.typ` configures the vendored `basic-report` 0.5.0 template, the Czech language, the title page, and the table of contents.
- `sections/` holds the six main chapters in separate files.
- `deployment/` contains the three Docker Compose deployment examples, nginx configuration, and SQL for assigning the administrator role used in chapter 5.
- `sections/schemas/` contains the database schema pages included at the end of their respective chapters.
- `assets/diagrams/` contains diagrams and their editable sources. Other supporting assets can live in `assets/`.
- `fonts/` contains the Vollkorn and Ubuntu fonts, their licenses, and provenance information.
- `tools/` contains the EF Core relational model exporter and diagram regeneration scripts.
- `build/` contains generated output ignored by Git.

| File in `sections/` | Chapter |
| --- | --- |
| `01-system.typ` | System overview and architecture |
| `02-backend.typ` | Backend |
| `03-frontend.typ` | Frontend |
| `04-game.typ` | Game |
| `05-deployment.typ` | Deployment guide |
| `06-maintenance.typ` | Operations and maintenance |

## Editing chapters and schemas

Write content in the corresponding file in `sections/`. Use `=` for chapters, `==` for sections, and `===` for subsections. Typst numbers the headings and shows the first two levels in the table of contents. Include chapters with `#include` in `main.typ`, where their order and page breaks are defined.

Database schemas use the shared `landscape-schema` function from `template.typ`. It sets aside one landscape A4 page and then restores the previous layout. The backend and game use `assets/diagrams/backend-schema.svg` and `assets/diagrams/game-schema.svg`, respectively.

The backend schema in `sections/schemas/backend.typ` uses this pattern.

```typst
#import "../../template.typ": landscape-schema

#landscape-schema(
  caption: [Databázové schéma backendu.],
  diagram: image(
    "../../assets/diagrams/backend-schema.svg",
    width: 100%,
    height: 140mm,
    fit: "contain",
  ),
)
```

Image paths are relative to the file that calls `image`. Describe the main groups of data and their relationships in the chapter's database and persistence section. Use vector diagrams with readable labels and preserve SQL identifiers. The game schema follows the same pattern in `sections/schemas/game.typ`.

## Regenerating database schemas

After changing the database model, run the following from the repository root.

```powershell
./docs/tools/regenerate-schemas.ps1
```

The script requires PowerShell, .NET SDK 10, and Graphviz. Make `dot` available on PATH or pass its executable path with `-Dot`. The export builds both API projects, so follow their build requirements in the [backend README](../nestor_backend/README.md#requirements) and [game README](../nestor_game/README.md#develop-without-docker). The first run may need an internet connection to restore NuGet packages.

The script regenerates both diagrams. The exporter reads the relational metadata from `NestorDbContext` and `GameDbContext`, including table and column names, database types, nullability, primary and foreign keys, and unique indexes. It preserves the model configuration, including NodaTime and the game's `snake_case` naming. Each model runs in a separate process using the EF Core version declared in its API project.

The exporter builds the model directly from code, so it needs no running PostgreSQL instance or credentials. It runs without starting the applications, applying migrations, or loading `appsettings.Local.json`. The diagrams reflect the current model in code, which can differ from a deployed database awaiting migration. The export includes mapped tables such as Identity and omits Hangfire and EF Core's internal migration history table.

The script writes these outputs for the backend and game in `assets/diagrams/`.

| Extension | Purpose |
| --- | --- |
| `.svg` | Scalable vector diagram included in Typst. |
| `.png` | Raster preview for standalone viewing. |
| `.dot` | Generated Graphviz input with computed table positions. |
| `.json` | Metadata including full constraint names, composite keys, indexes, and delete behavior. |

The legend uses PK for primary keys, FK for foreign keys, UQ for unique keys or indexes, and `?` for nullable columns. Arrows represent declared foreign keys. The diagrams use the PostgreSQL aliases `timestamptz` and `varchar` for `timestamp with time zone` and `character varying` to save space. The JSON contains full types and non-unique indexes.

Change the styling and layout in `tools/SchemaExport/Program.cs` and the rendering options in `tools/regenerate-schemas.ps1`. To render an existing DOT file without exporting the model again, run the following from the repository root.

```powershell
dot -Kneato -n2 -Gsplines=true -Tsvg docs/assets/diagrams/backend-schema.dot -o docs/assets/diagrams/backend-schema.svg
```

Track the generated SVG for each database so the PDF builds without .NET or Graphviz. The generated schema DOT, schema JSON, and PNG previews are local outputs. After regenerating the SVGs, rebuild the PDF and inspect both landscape pages. The SVGs can also be opened separately for zooming in.

## Building and previewing the PDF

### Git LFS and assets

Git LFS tracks bundled TTF fonts according to `.gitattributes`. Track the SVGs used by Typst and the hand-authored `user-journey.dot`, `system-communication.dot`, and `game-flow.dot` as regular Git files.

After installing Git LFS, run these commands from the repository root.

```powershell
git lfs install --local
git lfs pull
```

`git lfs pull` downloads the binary assets if the checkout contains only their LFS pointers. Put generated PDFs and page previews in the ignored `build/` directory.

Git ignores the local `.env` files for the Docker Compose examples in `deployment/backend/` and `deployment/game/`. Their `.env.example` templates are versioned.

### Building the PDF

Make Typst available on PATH and run these commands in PowerShell from the repository root.

```powershell
typst --version
New-Item -ItemType Directory -Force docs/build | Out-Null
typst compile --font-path docs/fonts docs/main.typ docs/build/nestor.pdf
typst watch --font-path docs/fonts docs/main.typ docs/build/nestor.pdf
```

Create the output directory before building. `compile` builds the PDF once, while `watch` rebuilds it when sources change. Press Ctrl+C to stop watching. Open `docs/build/nestor.pdf` in a PDF viewer.

`--font-path docs/fonts` lets Typst use the bundled fonts without installing them system-wide. The template is vendored. The first build may need internet access to cache its pinned dependency.

After changing the document or its assets, build the PDF and inspect Czech diacritics, headings, the table of contents, page breaks, tables, code examples, and cross-references. Commit the sources, required assets, and SVGs used by Typst. Keep generated PDFs and page previews in `build/`.

## When to update the documentation

Update the affected documentation in the same task when a code change alters the database schema or adds a major feature. Make documentation changes when explicitly requested. Routine fixes and refactoring can leave the documentation as it is.

## Working with the template

`main.typ` imports `technical-document` from `template.typ` and applies it with `#show: technical-document.with(...)`. The function configures `basic-report`, the Czech language, and the shared document appearance. Keep content in the included chapters under `sections/` and make shared layout changes in `template.typ`.

Pass `author` and `affiliation` to `technical-document.with(...)` when those details are available. The full template layout creates a separate title page and table of contents.

Pin template and package versions in imports. See the [basic-report package documentation](https://typst.app/universe/package/basic-report/) and the [Typst tutorial on making a template](https://typst.app/docs/tutorial/making-a-template/).
