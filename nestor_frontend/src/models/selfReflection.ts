export interface SelfReflectionStatement {
  id: string
  question: string
  answers: readonly { text: string; level: number }[]
}
