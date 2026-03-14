import { SignIn } from '@clerk/react'
import loginImage from '@/assets/image.png'
import { cn } from '@/lib/utils'
import { Card, CardContent } from '@/components/ui/card'

export function LoginForm({
  className,
  ...props
}: React.ComponentProps<'div'>) {
  return (
    <div className={cn('flex flex-col gap-6', className)} {...props}>
      <Card className='overflow-hidden rounded-none p-0'>
        <CardContent className='grid rounded-none p-0 md:grid-cols-2'>
          <SignIn routing='hash' signUpUrl='/sign-up' />
          <div className='bg-muted relative hidden md:block'>
            <img
              src={loginImage}
              alt='CheckInn sign-in'
              className='absolute inset-0 h-full w-full object-cover dark:brightness-[0.2] dark:grayscale'
            />
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
