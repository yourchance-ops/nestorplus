import axios from 'axios'
import { NestorCategories } from '@/models/models'

export const expertQuestionCategories = [
  NestorCategories.FINANCE,
  NestorCategories.DIGITAL,
  NestorCategories.SOCIAL,
] as const

export interface ExpertQuestion {
  email: string
  category: (typeof expertQuestionCategories)[number]
  question: string
}

export type ExpertQuestionResult = 'sent' | 'unavailable' | 'verification' | 'rate-limited' | 'error'

interface RecaptchaEnterprise {
  ready(callback: () => void): void
  execute(siteKey: string, options: { action: string }): Promise<string>
}

const siteKey = import.meta.env.VITE_EXPERT_QUESTION_RECAPTCHA_SITE_KEY
const expertQuestionApi = axios.create({ baseURL: import.meta.env.VITE_API_ENDPOINT, timeout: 25_000 })
let recaptchaLoading: Promise<RecaptchaEnterprise> | undefined

function loadRecaptcha(siteKey: string): Promise<RecaptchaEnterprise> {
  if (recaptchaLoading) return recaptchaLoading

  const script = document.createElement('script')
  recaptchaLoading = new Promise<RecaptchaEnterprise>((resolve, reject) => {
    const timeout = window.setTimeout(() => reject(new Error('reCAPTCHA load timed out')), 10_000)
    script.src = `https://www.google.com/recaptcha/enterprise.js?render=${encodeURIComponent(siteKey)}`
    script.async = true
    script.onload = () => {
      window.clearTimeout(timeout)
      const recaptcha = (window as Window & { grecaptcha?: { enterprise?: RecaptchaEnterprise } })
        .grecaptcha?.enterprise
      if (recaptcha) resolve(recaptcha)
      else reject(new Error('reCAPTCHA is missing'))
    }
    script.onerror = () => {
      window.clearTimeout(timeout)
      reject(new Error('reCAPTCHA failed to load'))
    }
    document.head.appendChild(script)
  }).catch((error: unknown) => {
    script.remove()
    recaptchaLoading = undefined
    throw error
  })

  return recaptchaLoading
}

async function getToken(siteKey: string): Promise<string> {
  const recaptcha = await loadRecaptcha(siteKey)
  let timeout: number | undefined
  try {
    return await Promise.race([
      new Promise<string>((resolve, reject) => {
        recaptcha.ready(() => {
          Promise.resolve()
            .then(() => recaptcha.execute(siteKey, { action: 'expert_question' }))
            .then(resolve, reject)
        })
      }),
      new Promise<never>((_, reject) => {
        timeout = window.setTimeout(() => reject(new Error('reCAPTCHA verification timed out')), 10_000)
      }),
    ])
  } finally {
    window.clearTimeout(timeout)
  }
}

export async function sendExpertQuestion(question: ExpertQuestion): Promise<ExpertQuestionResult> {
  if (!siteKey) return 'unavailable'

  let recaptchaToken: string
  try {
    recaptchaToken = await getToken(siteKey)
  } catch {
    return 'verification'
  }

  try {
    const response = await expertQuestionApi.post('expert-questions', { ...question, recaptchaToken })
    return response.status === 204 ? 'sent' : 'error'
  } catch (error) {
    switch (axios.isAxiosError(error) ? error.response?.status : undefined) {
      case 403:
        return 'verification'
      case 429:
        return 'rate-limited'
      case 503:
        return 'unavailable'
      default:
        return 'error'
    }
  }
}
