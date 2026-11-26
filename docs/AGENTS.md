# Nestor+ technical documentation

This documentation supplements the main academic research document. Explain system concepts, responsibility boundaries, data flows, and significant design decisions. Keep research methods and findings in the main research document. Avoid catalogues of classes, files, or dependencies. Give reproducible procedures in the deployment and maintenance chapters. Verify factual descriptions against the implementation and treat authoring comments and diagram placeholders as unfinished work.

## Language

Write rendered text, visible diagram labels, and captions in Czech. Set the Typst document language to `cs`. Preserve code, SQL table and column names, other identifiers, and technical terms conventionally left untranslated in Czech. Write authoring comments in Typst and diagram sources in English.

## Structure

- Use `main.typ` as the entry point and `template.typ` as the shared wrapper around the vendored `basic-report` 0.5.0 template. Reuse the wrapper for shared styles.
- Keep the six chapters in separate files under `sections/`. Store database diagram pages under `sections/schemas/` and diagram assets under `assets/diagrams/`. Use `landscape-schema` for database diagrams on landscape A4 pages.
- Pin Typst Universe template and package versions. Keep customizations in `docs/` and retain the license notices for the vendored template and bundled Vollkorn and Ubuntu fonts.

## Database diagrams

After a schema change, run `./docs/tools/regenerate-schemas.ps1` from the repository root. It reads current EF Core relational metadata without connecting to a database and excludes Hangfire. See [the documentation README](README.md#regenerating-database-schemas) for requirements and Graphviz path overrides.

Track the SVGs used by Typst and hand-authored DOT sources under `assets/diagrams/`. Keep generated schema DOT and JSON files and PNG previews out of source control. Regenerate schema assets from the model instead of editing them by hand.

## Build and review

With Typst on `PATH`, run the following from the repository root in PowerShell.

```powershell
New-Item -ItemType Directory -Force docs/build | Out-Null
typst compile --font-path docs/fonts docs/main.typ docs/build/nestor.pdf
```

Use `typst watch` with the same arguments while writing. The first build may need network access to download Typst packages. After changing Typst sources or assets, compile the PDF and inspect its layout. Keep generated output in `docs/build/` and out of source control.
