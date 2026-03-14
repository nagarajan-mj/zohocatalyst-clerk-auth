import { useQuery } from '@tanstack/react-query'
import { useAuth, useUser } from '@clerk/react'
import { registerLogin } from '@/lib/backend-auth'
import { catalystSigninWithJwt } from '@/lib/catalyst/auth'

/**
 * After Clerk authenticates the user, this hook:
 * 1. Calls `catalystSigninWithJwt` with a callback
 * 2. The callback gets Clerk's signed session JWT via `getToken()`
 * 3. POSTs it to the backend, which returns `{ client_id, scopes, jwt_token }`
 * 4. The Catalyst SDK uses those credentials to create a session
 *
 * Place this hook inside the authenticated route guard so it fires
 * once per session when there is no active Catalyst session.
 */
export function useBackendAuth({ enabled = true }: { enabled?: boolean } = {}) {
  const { getToken, isSignedIn } = useAuth()
  const { user } = useUser()

  return useQuery({
    queryKey: ['backend-auth', user?.id],
    queryFn: async () => {
      await catalystSigninWithJwt(async () => {
        const clerkToken = await getToken()
        if (!clerkToken) throw new Error('No Clerk session token available')

        const response = await registerLogin(clerkToken, {
          firstName: user?.firstName ?? '',
          lastName: user?.lastName ?? '',
          email: user?.primaryEmailAddress?.emailAddress ?? '',
        })
        const resData = response?.data || response || {}

        if (import.meta.env.DEV) {
          // eslint-disable-next-line no-console
          console.log('[useBackendAuth] Backend auth response:', resData)
        }

        return {
          client_id: resData.client_id ?? '',
          scopes: resData.scopes ?? '',
          jwt_token: resData.jwt_token ?? '',
        }
      })

      return { success: true }
    },
    enabled: !!isSignedIn && !!user && enabled,
    staleTime: Infinity, // only run once per session
    retry: 1,
  })
}
