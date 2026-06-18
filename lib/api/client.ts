import axios from 'axios'
import { toast } from 'sonner'

const client = axios.create({
  baseURL: '/api',
  headers: { 'Content-Type': 'application/json' },
  withCredentials: true,
})

client.interceptors.response.use(
  (response) => response,
  (error) => {
    if (axios.isAxiosError(error)) {
      const status = error.response?.status
      const isGet = error.config?.method?.toLowerCase() === 'get'
      const message =
        (error.response?.data as { error?: string } | undefined)?.error ??
        error.message

      const newError = new Error(message);
      if (status === 401) {
        window.location.href = '/auth/login'
        return Promise.reject(newError)
      }

      if (status === 403) {
        if (isGet) toast.error('Permission denied')
        return Promise.reject(newError)
      }

      if (status === 404) {
        return Promise.reject(newError)
      }

      if (status && status >= 500) {
        if (isGet) toast.error('Server error — please try again')
        return Promise.reject(newError)
      }

      if (!error.response) {
        if (isGet) toast.error('Network connection lost')
        return Promise.reject(newError)
      }

      return Promise.reject(newError)
    }

    return Promise.reject(error)
  }
)

export default client
