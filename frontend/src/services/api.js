import axios from 'axios'

const baseURL = import.meta.env.VITE_API_URL ?? 'http://localhost:8000/api'

const api = axios.create({
  baseURL,
  withCredentials: true,
  withXSRFToken: true,
  timeout: 30000,
  headers: { Accept: 'application/json' },
})

export const getCsrfCookie = () =>
  api.get('/sanctum/csrf-cookie', { baseURL: new URL(baseURL, window.location.origin).origin })

api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const { config, response } = error

    if (response?.status === 419 && config && !config._retried) {
      config._retried = true
      await getCsrfCookie()
      return api(config)
    }

    if (response?.status === 401) {
      window.dispatchEvent(new Event('auth:unauthorized'))
    }

    return Promise.reject(error)
  },
)

export function parseApiError(error) {
  const status = error.response?.status ?? null
  const fallback = status ? 'Something went wrong. Please try again.' : 'Cannot reach the server.'

  return {
    status,
    message: error.response?.data?.message ?? fallback,
    errors: error.response?.data?.errors ?? {},
  }
}

export default api