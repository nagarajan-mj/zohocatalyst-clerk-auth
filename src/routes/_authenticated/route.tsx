import { createFileRoute, Navigate } from '@tanstack/react-router'
import { useAuth } from '@clerk/react'
import { useBackendAuth } from '@/hooks/use-backend-auth'
import { AuthenticatedLayout } from '@/components/layout/authenticated-layout'

export const Route = createFileRoute('/_authenticated')({
  component: ClerkGuard,
})

function ClerkGuard() {
  const { isSignedIn, isLoaded } = useAuth()
  const { isLoading: isBackendAuthLoading, isError: isBackendAuthError } =
    useBackendAuth()

  if (!isLoaded || (isSignedIn && isBackendAuthLoading)) {
    return (
      <div className='flex min-h-svh items-center justify-center'>
        <div className='border-primary h-8 w-8 animate-spin rounded-full border-4 border-t-transparent' />
      </div>
    )
  }

  if (!isSignedIn) {
    return <Navigate to='/sign-in' />
  }

  if (isBackendAuthError) {
    // eslint-disable-next-line no-console
    console.error('[ClerkGuard] Backend auth failed – rendering app anyway')
  }

  return <AuthenticatedLayout />
}
