import * as React from 'react'
import { Link } from '@tanstack/react-router'
import { useUser } from '@clerk/react'
import {
  BadgeCheck,
  Bell,
  ChevronsUpDown,
  CreditCard,
  LogOut,
  Sparkles,
  UserCircle,
} from 'lucide-react'
import useDialogState from '@/hooks/use-dialog-state'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import {
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from '@/components/ui/sidebar'
import { ProfileDrawer } from '@/components/profile-drawer'
import { SignOutDialog } from '@/components/sign-out-dialog'

export function NavUser() {
  const { isMobile } = useSidebar()
  const [open, setOpen] = useDialogState()
  const [profileOpen, setProfileOpen] = React.useState(false)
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
      <SidebarMenu>
        <SidebarMenuItem>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <SidebarMenuButton
                size='lg'
                className='data-[state=open]:bg-sidebar-accent data-[state=open]:text-sidebar-accent-foreground py-2 transition-all'
                aria-label='User account menu'
              >
                <Avatar className='ring-border size-9 rounded-md ring-1'>
                  <AvatarImage src={user.avatar} alt={user.name} />
                  <AvatarFallback className='bg-secondary text-secondary-foreground rounded-md'>
                    {user.initials}
                  </AvatarFallback>
                </Avatar>
                <div className='grid min-w-0 flex-1 text-start text-sm group-data-[collapsible=icon]:hidden'>
                  <span className='truncate leading-none font-medium'>
                    {user.name}
                  </span>
                  <span className='text-muted-foreground mt-1 truncate text-xs'>
                    {user.email}
                  </span>
                </div>
                <ChevronsUpDown
                  className='text-muted-foreground ms-auto size-4 shrink-0 opacity-50 transition-opacity group-hover:opacity-100 group-data-[collapsible=icon]:hidden'
                  aria-hidden='true'
                />
              </SidebarMenuButton>
            </DropdownMenuTrigger>
            <DropdownMenuContent
              className='w-(--radix-dropdown-menu-trigger-width) min-w-64 rounded-xl p-1.5 shadow-md'
              side={isMobile ? 'bottom' : 'right'}
              align='end'
              sideOffset={8}
            >
              <DropdownMenuLabel className='p-2 font-normal'>
                <div className='flex items-center gap-3 text-start text-sm'>
                  <Avatar className='ring-border size-10 rounded-md ring-1'>
                    <AvatarImage src={user.avatar} alt={user.name} />
                    <AvatarFallback className='bg-secondary text-secondary-foreground rounded-md'>
                      {user.initials}
                    </AvatarFallback>
                  </Avatar>
                  <div className='grid min-w-0 flex-1'>
                    <span className='truncate font-medium'>{user.name}</span>
                    <span className='text-muted-foreground mt-0.5 truncate text-xs'>
                      {user.email}
                    </span>
                  </div>
                </div>
              </DropdownMenuLabel>
              <DropdownMenuSeparator className='my-1' />
              <DropdownMenuGroup className='p-0.5'>
                <DropdownMenuItem className='cursor-pointer gap-2'>
                  <Sparkles
                    className='size-4 shrink-0 text-amber-500'
                    aria-hidden='true'
                  />
                  Upgrade to Pro
                </DropdownMenuItem>
              </DropdownMenuGroup>
              <DropdownMenuSeparator className='my-1' />
              <DropdownMenuGroup className='p-0.5'>
                <DropdownMenuItem
                  className='cursor-pointer gap-2'
                  onClick={() => setProfileOpen(true)}
                >
                  <UserCircle className='size-4 shrink-0' aria-hidden='true' />
                  View Profile
                </DropdownMenuItem>
                <DropdownMenuItem asChild className='cursor-pointer gap-2'>
                  <Link to='/settings/account'>
                    <BadgeCheck
                      className='size-4 shrink-0'
                      aria-hidden='true'
                    />
                    Account
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild className='cursor-pointer gap-2'>
                  <Link to='/settings'>
                    <CreditCard
                      className='size-4 shrink-0'
                      aria-hidden='true'
                    />
                    Billing
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild className='cursor-pointer gap-2'>
                  <Link to='/settings/notifications'>
                    <Bell className='size-4 shrink-0' aria-hidden='true' />
                    Notifications
                  </Link>
                </DropdownMenuItem>
              </DropdownMenuGroup>
              <DropdownMenuSeparator className='my-1' />
              <DropdownMenuItem
                onClick={() => setOpen(true)}
                className='text-destructive focus:bg-destructive/10 focus:text-destructive cursor-pointer gap-2 p-2'
              >
                <LogOut className='size-4 shrink-0' aria-hidden='true' />
                Sign out
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </SidebarMenuItem>
      </SidebarMenu>

      <SignOutDialog open={!!open} onOpenChange={setOpen} />
      <ProfileDrawer open={profileOpen} onOpenChange={setProfileOpen} />
    </>
  )
}
