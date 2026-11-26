#import "template.typ": technical-document

#show: technical-document.with(
  title: "Nestor+",
  subtitle: "Technická dokumentace",
)

// Pořadí kapitol a jejich oddělení patří pouze do tohoto souboru.
#include "sections/01-system.typ"
#pagebreak(weak: true)
#include "sections/02-backend.typ"
#pagebreak(weak: true)
#include "sections/03-frontend.typ"
#pagebreak(weak: true)
#include "sections/04-game.typ"
#pagebreak(weak: true)
#include "sections/05-deployment.typ"
#pagebreak(weak: true)
#include "sections/06-maintenance.typ"
