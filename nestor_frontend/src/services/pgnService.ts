import { getCategoryDisplayName, NestorCategories } from '@/models/models'
import api from './api'
import { authService } from './auth'

export interface PgnScore {
  label: string
  value: number
  max: number
  color: string
}

export interface PgnResponse {
  id: string
  dg: number
  fg: number
  sg: number
  zg: number
}

const pgnCategories: { key: keyof Omit<PgnResponse, 'id'>; slug: NestorCategories; color: string }[] = [
  { key: 'dg', slug: NestorCategories.DIGITAL, color: '#009ABC' },
  { key: 'fg', slug: NestorCategories.FINANCE, color: '#D49900' },
  { key: 'sg', slug: NestorCategories.SOCIAL, color: '#54A106' },
  { key: 'zg', slug: NestorCategories.HEALTH, color: '#e64082' },
]

export function getPgnScores(
  scores: Omit<PgnResponse, 'id'> = { dg: 0, fg: 0, sg: 0, zg: 0 },
): PgnScore[] {
  return pgnCategories.map(({ key, slug, color }) => ({
    label: getCategoryDisplayName(slug),
    value: scores[key],
    max: 100,
    color,
  }))
}

class PgnService {
  public async getScores(): Promise<PgnScore[]> {
    if (!authService.getUserInfo()) await authService.fetchUserInfo()

    const userId = authService.getUserInfo()?.id
    if (!userId) throw new Error('User not logged in')

    const response = await api.get<PgnResponse>(`/pgn/${userId}/adjusted`)
    return getPgnScores(response.data)
  }
}

export const pgnService = new PgnService()
