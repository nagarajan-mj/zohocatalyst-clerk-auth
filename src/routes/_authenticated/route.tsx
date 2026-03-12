import { useEffect, useState } from 'react'
import { createFileRoute, Navigate } from '@tanstack/react-router'
import { useAuth } from '@clerk/react'
import { catalystIsUserAuthenticated } from '@/lib/catalyst/auth'
import { useBackendAuth } from '@/hooks/use-backend-auth'
import { AuthenticatedLayout } from '@/components/layout/authenticated-layout'

export const Route = createFileRoute('/_authenticated')({
  component: ClerkGuard,
})

function ClerkGuard() {
  const { isSignedIn, isLoaded } = useAuth()

  const [hasActiveCatalystSession, setHasActiveCatalystSession] = useState<
    boolean | null
  >(null)

  useEffect(() => {
    let cancelled = false
    catalystIsUserAuthenticated()
      .then((authContent) => {
        if (!cancelled) {
          setHasActiveCatalystSession(Boolean(authContent?.user_id))
        }
      })
      .catch(() => {
        if (!cancelled) setHasActiveCatalystSession(false)
      })
    return () => {
      cancelled = true
    }
  }, [])

  // Only call backend for JWT when signed in but no active Catalyst session
  const needsBackendAuth = !!isSignedIn && hasActiveCatalystSession === false

  const { isLoading: isBackendAuthLoading, isError: isBackendAuthError } =
    useBackendAuth({ enabled: needsBackendAuth })

  if (isBackendAuthError) {
    // eslint-disable-next-line no-console
    console.error('[ClerkGuard] Backend auth failed – rendering app anyway')
  }

  // Wait for Clerk to load before making any auth decisions
  if (!isLoaded) {
    return (
      <div className='flex min-h-svh items-center justify-center'>
        <div className='border-primary h-8 w-8 animate-spin rounded-full border-4 border-t-transparent' />
      </div>
    )
  }

  if (!isSignedIn) {
    return <Navigate to='/sign-in' />
  }

  // Wait for Catalyst session check and backend auth (if needed)
  if (
    hasActiveCatalystSession === null ||
    (needsBackendAuth && isBackendAuthLoading)
  ) {
    return (
      <div className='flex min-h-svh items-center justify-center'>
        <div className='border-primary h-8 w-8 animate-spin rounded-full border-4 border-t-transparent' />
      </div>
    )
  }

  return <AuthenticatedLayout />
}
