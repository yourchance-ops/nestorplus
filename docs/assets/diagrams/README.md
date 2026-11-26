# Diagrams

This directory contains architecture, data flow, and database schema diagrams. Track the SVGs used by Typst and the hand-authored DOT files. SVG keeps diagram labels readable when zooming in. Generated schema DOT and JSON files and PNG previews are local outputs.

## Overview diagrams

Chapter 1 uses `user-journey.svg` to show guest mode and the signed-in learning flow, from registration and initial self-assessment through content, simulators, and PGN tracking. The dashed arrow represents a returning user with a saved entry test. To render the SVG from `user-journey.dot`, run the following from the repository root.

```powershell
dot -Tsvg docs/assets/diagrams/user-journey.dot -o docs/assets/diagrams/user-journey.svg
```

Chapter 1 also uses `system-communication.svg` to show how the main clients, servers, and application databases interact. The chapter text covers supporting backend services. To render the SVG from `system-communication.dot`, run the following from the repository root.

```powershell
dot -Tsvg docs/assets/diagrams/system-communication.dot -o docs/assets/diagrams/system-communication.svg
```

Chapter 4 uses `game-flow.svg` to show the recurring monthly blocks of the year-long scenario and the events that can interrupt them. The chapter text explains when those interruptions occur. To render the SVG from `game-flow.dot`, run the following from the repository root.

```powershell
dot -Kneato -n2 -Tsvg docs/assets/diagrams/game-flow.dot -o docs/assets/diagrams/game-flow.svg
```

## PNG previews

To render 150 DPI PNG previews from the DOT files currently present, run the following from the repository root.

```powershell
./docs/tools/render-diagrams.ps1
```

The script preserves the fixed table positions in generated database diagrams. Make Graphviz's `dot` available on PATH or pass its executable path with `-Dot`.

## Database schemas

The database schemas appear on landscape A4 pages in `docs/sections/schemas/backend.typ` and `docs/sections/schemas/game.typ`. Their source is the current EF Core relational models, including conventions and explicit configuration. The exporter reads the model from code and omits Hangfire and the internal `__EFMigrationsHistory` table.

The exporter generates `backend-schema.*` and `game-schema.*`. Each set contains an SVG for Typst, a PNG preview, a DOT file with table positions, and a JSON file with full metadata for columns, keys, indexes, and relationships. Regenerate these files together from the repository root.

```powershell
./docs/tools/regenerate-schemas.ps1
```

To render an existing schema DOT file on its own, use `-Kneato -n2 -Gsplines=true` to preserve its fixed layout. See the [database schema regeneration guide](../../README.md#regenerating-database-schemas) for requirements and a complete command.

The diagrams show all mapped tables and columns within that scope. PK marks a primary key, FK a foreign key, UQ a unique key or index, and `?` a nullable column. Each arrow points from a declared foreign key to its referenced key. For example, the polymorphic `tags.source_id` has no declared foreign key and appears without an arrow. The JSON preserves non-unique indexes and constraint details so the diagrams remain readable.
