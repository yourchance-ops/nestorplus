import type { DigitalCourse, DigitalLesson } from '@/models/digitalCourse'

// Only the source fields used by the course belong in this adapter.
interface CourseSource {
  id: string
  nazev: string
  uvod: string[]
  citat: { text: string; autor: string }
  cile: string[]
  digcomp: string
  lekce: {
    id: string
    nazev: string
    text: string[]
    tip: string
    zdroje?: { nazev: string; adresa: string; oblast: string; popis: string }[]
    cviceni: {
      typ: string
      zadani: string
      moznosti?: { text: string; spravne: boolean; vysvetleni: string }[]
      karty?: { predni: string; zadni: string }[]
      volby?: string[]
      ikony?: string[]
      polozky?: { text: string; spravne: number; vysvetleni: string }[]
    }
  }[]
  kviz: { otazka: string; moznosti: string[]; spravne: number; vysvetleni: string }[]
  sebehodnoceni: string[]
  urovne: string[]
  tahak: string[]
  kontakty: { nazev: string; hodnota: string }[]
  dalsi: { nazev: string; popis: string }
}

export function createDigitalCourse(
  source: CourseSource,
  slug: string,
  lessonSlugs: readonly string[],
  nextCoursePath: string,
  printablePdfUrl: string,
): DigitalCourse {
  if (source.lekce.length !== lessonSlugs.length) {
    throw new Error(`Missing lesson slugs for DigComp course: ${slug}`)
  }

  const lessons: DigitalLesson[] = source.lekce.map((lesson, index) => {
    const id = `digcomp-${slug}-${lesson.id}`
    const result: DigitalLesson = {
      id,
      slug: lessonSlugs[index]!,
      title: lesson.nazev,
      paragraphs: lesson.text,
      tip: lesson.tip,
    }
    const exercise = lesson.cviceni

    if (exercise.typ === 'volba' && exercise.moznosti) {
      result.decisions = [
        {
          id: `${id}-rozhodnuti`,
          question: exercise.zadani,
          options: exercise.moznosti.map((option, optionIndex) => ({
            id: `moznost-${optionIndex + 1}`,
            text: option.text,
            isCorrect: option.spravne,
            explanation: option.vysvetleni,
          })),
        },
      ]
    } else if (exercise.typ === 'karty' && exercise.karty) {
      result.cardInstruction = exercise.zadani
      result.cards = exercise.karty.map((card) => ({ title: card.predni, text: card.zadni }))
    } else if (exercise.typ === 'trideni' && exercise.polozky && exercise.volby) {
      const choices = exercise.volby
      result.activityIntroduction = exercise.zadani
      result.decisions = exercise.polozky.map((item, itemIndex) => ({
        id: `${id}-zprava-${itemIndex + 1}`,
        question: item.text,
        explanation: item.vysvetleni,
        options: choices.map((text, choiceIndex) => ({
          id: `moznost-${choiceIndex + 1}`,
          text,
          icon: exercise.ikony?.[choiceIndex],
          isCorrect: item.spravne === choiceIndex,
        })),
      }))
    } else {
      throw new Error(`Unsupported or incomplete DigComp exercise: ${id}`)
    }

    if (lesson.zdroje) {
      result.links = lesson.zdroje.map((link) => ({
        title: link.oblast,
        href: link.adresa,
        description: link.popis,
        source: link.nazev,
      }))
    }
    return result
  })

  const reflectionAnswers = source.urovne.map((text, index) => ({ text, level: index + 1 }))

  return {
    slug,
    printablePdfUrl,
    title: source.nazev,
    introduction: source.uvod,
    quote: { text: source.citat.text, author: source.citat.autor },
    goals: source.cile,
    lessons,
    practice: source.kviz.map((question) => ({
      question: question.otazka,
      explanation: question.vysvetleni,
      answers: question.moznosti.map((text, optionIndex) => ({
        text,
        isCorrect: question.spravne === optionIndex,
      })),
    })),
    reflection: source.sebehodnoceni.map((question, index) => ({
      id: `DG-SR-${source.id.slice(1)}${String(index + 1).padStart(2, '0')}`,
      question,
      answers: reflectionAnswers,
    })),
    summary: source.tahak,
    attribution: '© J. Sissak 2026',
    framework: source.digcomp,
    contacts: source.kontakty.map((contact) => ({ name: contact.nazev, value: contact.hodnota })),
    nextCourse: {
      title: source.dalsi.nazev,
      description: source.dalsi.popis,
      path: nextCoursePath,
    },
  }
}
