// Společné nastavení technické dokumentace projektu Nestor+.
#import "vendor/basic-report-0.5.0/lib.typ": basic-report

#let technical-document(
  title: "Nestor+",
  subtitle: "Technická dokumentace",
  author: "",
  affiliation: "",
  body,
) = {
  set outline(depth: 2)
  // Název kapitoly v obsahu zůstává s první podkapitolou.
  show outline: it => {
    show outline.entry.where(level: 1): entry => block(sticky: true, entry)
    it
  }
  show raw: set text(font: "DejaVu Sans Mono", size: 9pt)

  basic-report(
    doc-title: title,
    doc-category: subtitle,
    author: author,
    affiliation: affiliation,
    language: "cs",
    heading-color: rgb("1e3550"),
    heading-font: "Ubuntu",
    body-font: "Vollkorn",
    compact-mode: false,
    show-outline: true,
    datetime-fmt: "[day].[month].[year]",
    horizontal-margin: 3.75cm,
    outline-entry-gap: 6pt,
    body,
  )
}

// Kompaktní komentovaná ukázka; jednotlivý výřez se nedělí mezi stránky.
#let commented-code(body) = block(
  width: 100%,
  inset: 8pt,
  fill: luma(97%),
  stroke: 0.4pt + luma(85%),
  radius: 3pt,
  breakable: false,
)[
  #set par(justify: false, leading: 0.35em)
  #body
]

// Samostatná stránka se schématem; po ní se obnoví původní formát stránky.
// Obsah diagramu se předává z místa volání, kde se vyhodnotí cesta k obrázku.
#let landscape-schema(caption: [], diagram: none) = page(
  paper: "a4",
  flipped: true,
  margin: (top: 25mm, bottom: 20mm, x: 20mm),
)[
  #figure(
    block(
      width: 100%,
      height: 140mm,
      inset: if diagram == none { 8mm } else { 0pt },
      stroke: if diagram == none { 0.5pt + luma(75%) } else { none },
    )[
      #align(center + horizon)[
        #if diagram == none [
          *Místo pro databázové schéma* \
          Diagram bude doplněn podle ověřeného databázového modelu.
        ] else {
          diagram
        }
      ]
    ],
    kind: image,
    caption: caption,
  )
]
