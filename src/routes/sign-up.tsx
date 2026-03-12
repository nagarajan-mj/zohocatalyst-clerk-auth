import { createFileRoute } from '@tanstack/react-router'
import { SignUp } from '@clerk/react'

export const Route = createFileRoute('/sign-up')({
  component: SignUpPage,
})

function SignUpPage() {
  return (
    <div className='flex min-h-svh items-center justify-center bg-muted p-6 md:p-10'>
      <SignUp routing='hash' signInUrl='/sign-in' />
    </div>
  )
}
