import api from './api'

export interface SimulatorResultImportRequest {
  code: string
  answer: number
  correct: boolean
}

class SimulatorService {
  public async submitResult(code: string, answer: number, correct: boolean): Promise<void> {
    await api.post('/simulator/result', {
      code,
      answer,
      correct,
    } satisfies SimulatorResultImportRequest)
  }

  public async getCompletedSimulators(): Promise<string[]> {
    const response = await api.get<string[]>('/simulator/completed')
    return response.data
  }
}

export const simulatorService = new SimulatorService()
