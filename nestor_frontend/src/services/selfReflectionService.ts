import api from './api'
import { authService } from './auth'
import { storageGet } from './storage'

interface SelfReflectionAnswer {
  code: string
  level: number | null
}

class SelfReflectionService {
  private pendingSubmission = Promise.resolve()

  public submitResult(code: string, level: number): Promise<void> {
    const userId = authService.getUserInfo()?.id
    const accessToken = storageGet('access_token')
    const submission = this.pendingSubmission.then(async () => {
      const sameUser = userId && userId === authService.getUserInfo()?.id
      if (!authService.isLoggedIn() || (!sameUser && accessToken !== storageGet('access_token'))) {
        throw new Error('The session changed before the self-reflection could be saved.')
      }

      await api.post('/self-reflection/result', { code, level })
    })
    // Each result updates the previous PGN score. Keep writes in answer order.
    this.pendingSubmission = submission.catch(() => {})
    return submission
  }

  public async getLatestAnswers(): Promise<SelfReflectionAnswer[]> {
    await this.pendingSubmission
    const response = await api.get<SelfReflectionAnswer[]>('/self-reflection/answers')
    return response.data
  }
}

export const selfReflectionService = new SelfReflectionService()
