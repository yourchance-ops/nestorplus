export interface DecisionOption {
  id: string
  text: string
  icon?: string
  isCorrect: boolean
  explanation?: string
}

export interface DecisionQuestion {
  id: string
  question: string
  options: DecisionOption[]
  explanation?: string
}

export interface DecisionAnswer {
  activityId: string
  optionId: string
  isCorrect: boolean
}
