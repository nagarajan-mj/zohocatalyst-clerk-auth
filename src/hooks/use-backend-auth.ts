import { useQuery } from '@tanstack/react-query'
import { useAuth, useUser } from '@clerk/react'
import { setAuthToken } from '@/lib/api-client'
import { registerLogin } from '@/lib/backend-auth'

/**
 * After Clerk authenticates the user, this hook:
 * 1. Gets Clerk's signed session JWT via `getToken()`
 * 2. POSTs it (along with firstName, lastName, email) to the backend
 * 3. Stores the resulting backend access token in the axios client
 *
 * Place this hook inside the authenticated route guard so it fires
 * once per session, right after Clerk confirms `isSignedIn`.
 */
export function useBackendAuth() {
  const { getToken, isSignedIn } = useAuth()
  const { user } = useUser()

  return useQuery({
    queryKey: ['backend-auth', user?.id],
    queryFn: async () => {
      const clerkToken = await getToken()
      if (!clerkToken) throw new Error('No Clerk session token available')

      const response = await registerLogin(clerkToken)

      // If the backend returns an access token, set it on the axios client
      // so subsequent API calls are automatically authenticated.
      if (response?.accessToken) {
        setAuthToken(response.accessToken)
      }

      console.log('[useBackendAuth] Backend auth response:', response)
      return response
    },
    enabled: !!isSignedIn && !!user,
    staleTime: Infinity, // only run once per session
    retry: 1,
  })
}
