import axios from 'axios'
import { toast } from 'sonner'

const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
})

/**
 * Attach a Clerk session token to the axios instance.
 * Call this once after obtaining the token from `useAuth().getToken()`.
 */
export function setAuthToken(token: string | null) {
  if (token) {
    apiClient.defaults.headers.common['Authorization'] = `Bearer ${token}`
  } else {
    delete apiClient.defaults.headers.common['Authorization']
  }
}

// ─── Response Interceptor ────────────────────────────────────────────
// Handles 401 (session expired) globally so individual queries don't
// need to repeat this logic. Uses a flag to prevent duplicate toasts
// when multiple requests fail simultaneously.
let isRedirectingToSignIn = false

apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error instanceof axios.AxiosError && error.response?.status === 401) {
      if (!isRedirectingToSignIn) {
        isRedirectingToSignIn = true
        toast.error('Session expired!')

        // Redirect after a brief delay so the toast is visible
        setTimeout(() => {
          isRedirectingToSignIn = false
          window.location.href = '/sign-in'
        }, 300)
      }
    }

    return Promise.reject(error)
  }
)

export default apiClient
