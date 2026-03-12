import apiClient from '@/lib/api-client'

interface RegisterLoginPayload {
  firstName: string
  lastName: string
  email: string
}

/**
 * Exchange the Clerk session token for a backend access token.
 *
 * Sends the Clerk JWT in the Authorization header and the user's
 * basic profile info in the request body.
 *
 * @param clerkToken – Signed JWT from `useAuth().getToken()`
 * @param payload    – User's first name, last name, and email
 */
export async function registerLogin(
  clerkToken: string,
  payload?: RegisterLoginPayload
) {
  const { data } = await apiClient.post('/auth/register-login', payload, {
    headers: {
      Authorization: `Bearer ${clerkToken}`,
    },
  })
  return data
}
