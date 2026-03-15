import { createFileRoute, Link } from '@tanstack/react-router'
import { useUser } from '@clerk/react'
import { Bell, Settings, User } from 'lucide-react'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Button } from '@/components/ui/button'
import { Separator } from '@/components/ui/separator'
import { Header } from '@/components/layout/header'
import { Main } from '@/components/layout/main'
import { ProfileDrawer } from '@/components/profile-drawer'
import { Search } from '@/components/search'

export const Route = createFileRoute('/_authenticated/')({
  component: Dashboard,
})

function Dashboard() {
  const { user: clerkUser } = useUser()

  const user = {
    name: clerkUser?.fullName ?? clerkUser?.firstName ?? 'User',
    email: clerkUser?.primaryEmailAddress?.emailAddress ?? '',
    avatar: clerkUser?.imageUrl ?? '',
    initials:
      `${clerkUser?.firstName?.[0] ?? ''}${clerkUser?.lastName?.[0] ?? ''}`.toUpperCase() ||
      'U',
    firstName: clerkUser?.firstName ?? '',
    lastName: clerkUser?.lastName ?? '',
  }
  return (
    <>
      <Header>
        <p className='text-xl'>Dashboard</p>
        <div className='ml-auto flex items-center space-x-2'>
          <Search className='h-10 w-10' />
          <Button
            variant='ghost'
            size='icon'
            className='bg-accent hover:bg-ring/50 h-10 w-10 scale-95 rounded-lg'
            asChild
          >
            <Link to='/settings'>
              <Bell className='size-[1.2rem] opacity-70' />
              <span className='sr-only'>Notifications</span>
            </Link>
          </Button>
          <Button
            variant='ghost'
            size='icon'
            className='bg-accent hover:bg-ring/50 h-10 w-10 scale-95 rounded-lg'
            asChild
          >
            <Link to='/settings'>
              <Settings className='size-[1.2rem] opacity-70' />
              <span className='sr-only'>Dashboard</span>
            </Link>
          </Button>
          <ProfileDrawer>
            <Button
              variant='ghost'
              size='icon'
              className='bg-accent h-9 w-9 cursor-pointer rounded-lg'
              asChild
            >
              <Avatar className=''>
                <AvatarImage src={user.avatar} alt={user.name} />
                <AvatarFallback className='rounded-lg bg-linear-to-r from-indigo-200 via-purple-200 to-pink-200'>
                  <User className='size-[1.2rem] opacity-70' />
                </AvatarFallback>
              </Avatar>
            </Button>
          </ProfileDrawer>
        </div>
      </Header>
      <Separator orientation='horizontal' />
      <Main>
        <div className='flex flex-1 items-center justify-center'>
          <h1 className='text-2xl font-bold'>Dashboard</h1>
        </div>
      </Main>
    </>
  )
}
