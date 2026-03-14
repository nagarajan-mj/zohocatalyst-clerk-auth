import { AxiosError } from 'axios'
import { toast } from 'sonner'

/** Map of HTTP status codes to user-friendly error messages */
const STATUS_MESSAGES: Record<number, string> = {
  204: 'Content not found.',
  400: 'Bad request. Please check your input.',
  403: 'You do not have permission to perform this action.',
  404: 'The requested resource was not found.',
  408: 'Request timed out. Please try again.',
  429: 'Too many requests. Please wait and try again.',
  500: 'Internal server error. Please try again later.',
  502: 'Server is temporarily unavailable.',
  503: 'Service unavailable. Please try again later.',
}

export function handleServerError(error: unknown) {
  if (import.meta.env.DEV) {
    // eslint-disable-next-line no-console
    console.error('[handleServerError]', error)
  }

  let errMsg = 'Something went wrong!'

  if (
    error &&
    typeof error === 'object' &&
    'status' in error &&
    Number(error.status) in STATUS_MESSAGES
  ) {
    errMsg = STATUS_MESSAGES[Number(error.status)]
  }

  if (error instanceof AxiosError) {
    const status = error.response?.status ?? 0
    // Use generic message from the map; fall back to a safe default.
    // Never expose raw server error titles to users in production.
    errMsg = STATUS_MESSAGES[status] ?? errMsg
  }

  toast.error(errMsg)
}
