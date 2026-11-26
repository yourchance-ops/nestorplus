import axios from 'axios'
import { computed, shallowRef } from 'vue'
import { telemetryService } from './telemetryService'
import api from './api'
import { entryTestService, type EntryTest } from './entryTestService'
import { storageGet, storageRemove, storageSet } from './storage'

export interface UserInfo {
  id: string
  username: string
  email: string
}

const authApi = axios.create({ baseURL: import.meta.env.VITE_API_ENDPOINT })
let userInfoRequest: Promise<void> | null = null
const userInfo = shallowRef<UserInfo | null>(null)
const session = shallowRef(readSession())
let entryTestState = { completed: false }

function readSession() {
  const token = storageGet('access_token')
  const status = token === 'anonymous' ? 'guest' : token ? 'signed-in' : 'signed-out'
  return { status } as const
}

function resetSessionCache() {
  userInfo.value = null
  userInfoRequest = null
  entryTestState = { completed: false }
  session.value = readSession()
}

window.addEventListener('storage', (event) => {
  if (event.key === 'access_token' || event.key === null) resetSessionCache()
})

class AuthService {
  public readonly session = computed(() => session.value)
  public readonly username = computed(() => userInfo.value?.username ?? null)

  public async forgotPassword(identifier: string): Promise<void> {
    await authApi.post('/user/forgot-password', { identifier })
  }

  public async resetPassword(userId: string, token: string, newPassword: string): Promise<void> {
    await authApi.post('/user/reset-password', { userId, token, newPassword })
  }

  public async login(username: string, password: string): Promise<void> {
    const response = await authApi.post('/user/login', { username, password })
    const { accessToken, refreshToken } = response.data

    try {
      storageSet('access_token', accessToken)
      storageSet('refresh_token', refreshToken)
    } catch (error) {
      // Don't leave a half-written token pair behind
      storageRemove('access_token')
      storageRemove('refresh_token')
      throw error
    } finally {
      resetSessionCache()
    }

    telemetryService.sendEvent('login', { userAgent: navigator.userAgent })
  }

  public async register(username: string, password: string, email?: string): Promise<void> {
    // Only creates the account; logging in is a separate step.
    await authApi.post('/user/register', {
      username,
      password,
      email: email || null,
    })
  }

  public async logout(): Promise<void> {
    telemetryService.sendEvent('logout', { userAgent: navigator.userAgent })

    if (this.isLoggedIn()) {
      if (!userInfo.value) await this.fetchUserInfo()
      if (userInfo.value?.id) {
        try {
          await api.delete(`/user/${userInfo.value.id}/revoke`)
        } catch {
          // Best-effort: clear locally regardless of server response
        }
      }
    }

    storageRemove('access_token')
    storageRemove('refresh_token')
    resetSessionCache()
  }

  public loginAnonymous(): void {
    try {
      storageSet('access_token', 'anonymous')
      storageRemove('refresh_token')
      resetSessionCache()
    } catch {
      // Storage unavailable — the user stays logged out (error logged in storageSet)
    }
  }

  public isLoggedIn(): boolean {
    return !!storageGet('access_token') && storageGet('access_token') !== 'anonymous'
  }

  public isAnonymous(): boolean {
    return storageGet('access_token') === 'anonymous'
  }

  public async fetchUserInfo(): Promise<void> {
    if (userInfo.value || !this.isLoggedIn()) return
    const state = session.value

    userInfoRequest ??= api
      .get<UserInfo>('/user/me')
      .then(({ data }) => {
        if (state === session.value && this.isLoggedIn()) userInfo.value = data
      })
      .catch((error) => {
        console.error('Failed to fetch user info:', error)
      })
      .finally(() => {
        if (state === session.value) userInfoRequest = null
      })

    await userInfoRequest
  }

  public async fetchEntryTestStatus(): Promise<boolean | null> {
    if (!this.isLoggedIn()) return null
    const state = entryTestState
    if (state.completed) return true

    try {
      const completed = await entryTestService.getStatus()
      if (state !== entryTestState || !this.isLoggedIn()) return null
      // Only cache confirmed completion. Another tab may complete the quiz.
      if (completed) state.completed = true
      return state.completed
    } catch {
      return state === entryTestState && this.isLoggedIn() && state.completed ? true : null
    }
  }

  public async submitEntryTest(entryTest: EntryTest): Promise<void> {
    if (!this.isLoggedIn()) throw new Error('No active session to save the entry test.')
    const state = entryTestState
    await entryTestService.submit(entryTest)
    if (state !== entryTestState || !this.isLoggedIn()) {
      throw new Error('The session changed while saving the entry test.')
    }
    state.completed = true
  }

  public getUserInfo(): UserInfo | null {
    return userInfo.value
  }

  public getUsername(): string | null {
    return this.username.value ?? (this.isAnonymous() ? 'Host' : null)
  }

  public async updateEmail(email: string): Promise<void> {
    await api.post('/user/change-email', { newEmail: email })
    if (userInfo.value) userInfo.value.email = email
  }

  public async changePassword(currentPassword: string, newPassword: string): Promise<void> {
    await api.post('/user/change-password', { currentPassword, newPassword })
  }

  public async requestGdprData(): Promise<unknown> {
    const response = await api.post('/user/gdpr-request')
    return response.data
  }

  public async requestAccountDeletion(): Promise<void> {
    await api.post('/user/delete-request')
    await this.logout()
  }
}

export const authService = new AuthService()
