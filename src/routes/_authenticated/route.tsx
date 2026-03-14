import { useEffect, useState } from 'react'
import { createFileRoute, Navigate } from '@tanstack/react-router'
import { useAuth } from '@clerk/react'
import { catalystIsUserAuthenticated } from '@/lib/catalyst/auth'
import { useBackendAuth } from '@/hooks/use-backend-auth'
import { AuthenticatedLayout } from '@/components/layout/authenticated-layout'

export const Route = createFileRoute('/_authenticated')({
  component: ClerkGuard,
})

/** Shared loading spinner for auth state transitions */
function AuthLoading() {
  return (
    <div className='flex min-h-svh items-center justify-center'>
      <div className='border-primary h-8 w-8 animate-spin rounded-full border-4 border-t-transparent' />
    </div>
  )
}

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

  const {
    isLoading: isBackendAuthLoading,
    isError: isBackendAuthError,
    error: backendAuthError,
  } = useBackendAuth({ enabled: needsBackendAuth })

  // Wait for Clerk to load before making any auth decisions
  if (!isLoaded) {
    return <AuthLoading />
  }

  if (!isSignedIn) {
    return <Navigate to='/sign-in' />
  }

  // Backend auth failed — show 500 error page so the user can retry
  if (isBackendAuthError) {
    if (import.meta.env.DEV) {
      // eslint-disable-next-line no-console
      console.error('[ClerkGuard] Backend auth failed:', backendAuthError)
    }

    return <Navigate to='/500' />
  }

  // Wait for Catalyst session check and backend auth (if needed)
  if (
    hasActiveCatalystSession === null ||
    (needsBackendAuth && isBackendAuthLoading)
  ) {
    return <AuthLoading />
  }

  return <AuthenticatedLayout />
}
