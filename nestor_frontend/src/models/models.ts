// Enum to manage different types of ArticleComponents
import type { IconDefinition } from '@fortawesome/free-brands-svg-icons'

export enum NestorCategories {
  HEALTH = 'zdravotni',
  FINANCE = 'financni',
  SOCIAL = 'socialni',
  DIGITAL = 'digitalni',
  CUSTOM = 'custom',
}

export class ArticleCategory {
  display_name: string
  slug: string
  color: string
  constructor(data: Record<string, unknown>) {
    this.display_name = (data.display_name as string) || ''
    this.slug = (data.slug as string) || ''
    this.color = (data.color as string) || ''
  }
}

export const articleCategories = [
  new ArticleCategory({
    display_name: 'Zdraví a pohyb',
    slug: NestorCategories.HEALTH,
    color: 'health',
  }),
  new ArticleCategory({
    display_name: 'Peníze a úřady',
    slug: NestorCategories.FINANCE,
    color: 'finance',
  }),
  new ArticleCategory({
    display_name: 'Lidé a vztahy',
    slug: NestorCategories.SOCIAL,
    color: 'social',
  }),
  new ArticleCategory({
    display_name: 'Mobil, počítač a Internet',
    slug: NestorCategories.DIGITAL,
    color: 'digital',
  }),
]

export function getArticleCategoryBySlug(slug?: string): ArticleCategory | undefined {
  return articleCategories.find((category) => category.slug === slug)
}

export function getCategoryDisplayName(slug: string): string {
  return getArticleCategoryBySlug(slug)?.display_name ?? ''
}

export function getColor(prefix: string, value: string, categorySlug?: NestorCategories | string) {
  if (!categorySlug) {
    return `${prefix}-black`
  }

  if (Object.values<string>(NestorCategories).includes(categorySlug)) {
    const cat = getArticleCategoryBySlug(<NestorCategories>categorySlug)

    if (cat) {
      const categoryColor = cat.color
      return `${prefix}-${categoryColor}-${value}`
    }
  } else {
    return `${prefix}-${categorySlug}-${value}`
  }

  return `${prefix}-black`
}

export function getCategoryFromPath(path: string): NestorCategories {
  path = path.substring(1)

  if (path.startsWith(NestorCategories.HEALTH)) return NestorCategories.HEALTH
  if (path.startsWith(NestorCategories.FINANCE)) return NestorCategories.FINANCE
  if (path.startsWith(NestorCategories.SOCIAL)) return NestorCategories.SOCIAL
  if (path.startsWith(NestorCategories.DIGITAL)) return NestorCategories.DIGITAL
  return NestorCategories.CUSTOM
}

export class AlphabetLetterCategory {
  letter: string
  title: string
  cards: AlphabetCard[]

  constructor(letter: string, title: string, cards: AlphabetCard[]) {
    this.letter = letter
    this.title = title
    this.cards = cards
  }
}

export class AlphabetCard {
  category: NestorCategories
  title: string
  description: string
  backDescription?: string
  fontAwesomeIcon?: IconDefinition

  constructor(
    category: NestorCategories,
    title: string,
    description: string,
    backDescription?: string,
    fontAwesomeIcon?: IconDefinition,
  ) {
    this.category = category
    this.title = title
    this.description = description
    this.backDescription = backDescription
    this.fontAwesomeIcon = fontAwesomeIcon
  }
}

export class QuizQuestion {
  question: string
  answers: QuizAnswer[]
  explanation?: string
  image?: string

  constructor(question: string, answers: QuizAnswer[], explanation?: string, image?: string) {
    this.question = question
    this.answers = answers
    this.explanation = explanation
    this.image = image
  }
}

export class QuizPointQuestion {
  question: string
  answers: QuizPointAnswer[]

  constructor(question: string, answers: QuizPointAnswer[]) {
    this.question = question
    this.answers = answers
  }
}

export class QuizAnswer {
  text: string
  isCorrect: boolean

  constructor(text: string, isCorrect: boolean) {
    this.text = text
    this.isCorrect = isCorrect
  }
}

export class QuizPointAnswer {
  text: string
  points: number

  constructor(text: string, points: number) {
    this.text = text
    this.points = points
  }
}

export class QuizResult {
  text: string
  threshold: number

  constructor(text: string, threshold: number) {
    this.text = text
    this.threshold = threshold
  }
}

export class PexesoPair {
  letter: string
  question: string
  answers: string[]
  correctAnswer: number
  tile1: PexesoTileDetails
  tile2: PexesoTileDetails

  constructor(
    letter: string,
    question: string,
    answers: string[],
    correctAnswer: number,
    tile1: PexesoTileDetails,
    tile2: PexesoTileDetails,
  ) {
    this.letter = letter
    this.question = question
    this.answers = answers
    this.correctAnswer = correctAnswer
    this.tile1 = tile1
    this.tile2 = tile2
  }
}

export class PexesoTileDetails {
  key: string
  text: string
  category: NestorCategories

  constructor(key: string, text: string, category: NestorCategories) {
    this.key = key
    this.text = text
    this.category = category
  }
}

export enum TextDragSpanType {
  /** Places blank space before span and places it on a separate line */
  BEFORE = 'before',
  /** Places blank space after span and places it on a separate line */
  AFTER = 'after',
  /** Places blank link into the text with regular text flow */
  FLOW = 'flow',
}

export class TextDragSpan {
  text: string
  lineType: TextDragSpanType

  constructor(text: string, lineType: TextDragSpanType) {
    this.text = text
    this.lineType = lineType
  }
}

export class WordMatchPair {
  left: string
  right: string

  constructor(left: string, right: string) {
    this.left = left
    this.right = right
  }
}

export interface CategorySortCategory {
  label: string
  items: string[]
}

export type CategorySortCategories = [CategorySortCategory, CategorySortCategory]
