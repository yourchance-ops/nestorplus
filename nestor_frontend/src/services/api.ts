import axios, { type InternalAxiosRequestConfig } from 'axios'
import { StorageUnavailableError, storageGet, storageRemove, storageSet } from './storage'

interface AuthRequestConfig extends InternalAxiosRequestConfig {
  _retry?: boolean
}

const api = axios.create({ baseURL: import.meta.env.VITE_API_ENDPOINT })
let pendingRefresh: { token: string; result: Promise<string> } | null = null
let lastRefresh: { previousAccessToken: string; accessToken: string } | null = null

function expireSession() {
  storageRemove('access_token')
  storageRemove('refresh_token')
  if (window.location.pathname !== '/login') window.location.replace('/login')
}

async function refreshSession(accessToken: string, refreshToken: string): Promise<string> {
  const sessionIsCurrent = () =>
    storageGet('access_token') === accessToken && storageGet('refresh_token') === refreshToken

  try {
    const { data } = await axios.post(
      'user/refresh',
      { token: refreshToken },
      { baseURL: api.defaults.baseURL },
    )
    if (!sessionIsCurrent()) throw new Error('The session changed during token refresh.')

    if (
      typeof data?.accessToken !== 'string' ||
      !data.accessToken ||
      typeof data.refreshToken !== 'string' ||
      !data.refreshToken
    ) {
      throw new Error('The token refresh response is invalid.')
    }

    storageSet('refresh_token', data.refreshToken)
    storageSet('access_token', data.accessToken)
    lastRefresh = { previousAccessToken: accessToken, accessToken: data.accessToken }
    return data.accessToken
  } catch (error) {
    const status = axios.isAxiosError(error) ? error.response?.status : undefined
    if (
      error instanceof StorageUnavailableError ||
      (sessionIsCurrent() && (status === 400 || status === 401 || status === 403))
    ) {
      expireSession()
    }
    throw error
  }
}

api.interceptors.request.use((config: AuthRequestConfig) => {
  const token = storageGet('access_token')
  if (config._retry && config.headers.get('Authorization') !== `Bearer ${token}`) {
    throw new Error('The session changed before the request could be retried.')
  }
  if (token) {
    config.headers.set('Authorization', `Bearer ${token}`)
  }
  return config
})

api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const request = error.config as AuthRequestConfig | undefined
    const accessToken = storageGet('access_token')
    if (error.response?.status !== 401 || !request || !accessToken || accessToken === 'anonymous') {
      throw error
    }

    const sentAuthorization = request.headers.get('Authorization')
    if (sentAuthorization !== `Bearer ${accessToken}`) {
      // A concurrent request may have already refreshed the token that this request used.
      if (
        !request._retry &&
        lastRefresh?.accessToken === accessToken &&
        sentAuthorization === `Bearer ${lastRefresh.previousAccessToken}`
      ) {
        request._retry = true
        request.headers.set('Authorization', `Bearer ${accessToken}`)
        return api(request)
      }
      throw error
    }

    const refreshToken = storageGet('refresh_token')
    if (request._retry || !refreshToken) {
      expireSession()
      throw error
    }

    if (pendingRefresh?.token !== refreshToken) {
      const result = refreshSession(accessToken, refreshToken).finally(() => {
        if (pendingRefresh?.result === result) pendingRefresh = null
      })
      pendingRefresh = { token: refreshToken, result }
    }

    const newAccessToken = await pendingRefresh.result
    request._retry = true
    request.headers.set('Authorization', `Bearer ${newAccessToken}`)
    return api(request)
  },
)

export default api
