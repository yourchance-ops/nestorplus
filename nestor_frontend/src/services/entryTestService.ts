import api from './api'

export interface LikertQuestion {
  question: string
  points: number
}

export interface EntryTest {
  dgQuestions: LikertQuestion[]
  fgQuestions: LikertQuestion[]
  sgQuestions: LikertQuestion[]
  zgQuestions: LikertQuestion[]
}

class EntryTestService {
  public async submit(entryTest: EntryTest): Promise<void> {
    await api.post('/entrytest', entryTest)
  }

  public async getStatus(): Promise<boolean> {
    const { data } = await api.get<{ completed: boolean }>('/entrytest')
    if (typeof data?.completed !== 'boolean') {
      throw new Error('The entry test status response is invalid.')
    }
    return data.completed
  }
}

export const entryTestService = new EntryTestService()
