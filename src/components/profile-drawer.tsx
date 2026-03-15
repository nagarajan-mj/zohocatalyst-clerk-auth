import { Link } from '@tanstack/react-router'
import { useUser } from '@clerk/react'
import {
  BadgeCheck,
  Bell,
  BookOpen,
  CreditCard,
  ExternalLink,
  HelpCircle,
  LogOut,
  Monitor,
  Moon,
  Sun,
  Users,
} from 'lucide-react'
import { cn } from '@/lib/utils'
import { useTheme } from '@/context/theme-provider'
import useDialogState from '@/hooks/use-dialog-state'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Button } from '@/components/ui/button'
import { Separator } from '@/components/ui/separator'
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet'
import { SignOutDialog } from '@/components/sign-out-dialog'

interface ProfileDrawerProps {
  children?: React.ReactNode
  open?: boolean
  onOpenChange?: (open: boolean) => void
}

export function ProfileDrawer({
  children,
  open,
  onOpenChange,
}: ProfileDrawerProps) {
  const [signOutOpen, setSignOutOpen] = useDialogState()
  const { user: clerkUser } = useUser()

  const user = {
    name: clerkUser?.fullName ?? clerkUser?.firstName ?? 'User',
    email: clerkUser?.primaryEmailAddress?.emailAddress ?? '',
    avatar: clerkUser?.imageUrl ?? '',
    initials:
      `${clerkUser?.firstName?.[0] ?? ''}${clerkUser?.lastName?.[0] ?? ''}`.toUpperCase() ||
      'U',
  }

  return (
    <>
      <Sheet open={open} onOpenChange={onOpenChange}>
        {children && <SheetTrigger asChild>{children}</SheetTrigger>}
        <SheetContent className='flex flex-col gap-0 p-0' side='right'>
          <SheetHeader className='sr-only'>
            <SheetTitle>Profile</SheetTitle>
            <SheetDescription>
              Your account, preferences, and quick links.
            </SheetDescription>
          </SheetHeader>

          {/* User Card */}
          <UserCard user={user} />

          {/* Scrollable Content */}
          <div className='flex-1 space-y-1 overflow-y-auto px-4 py-3'>
            <ModeSwitcher />
            <Separator className='!my-3' />
            <QuickLinks />
            <Separator className='!my-3' />
            <HelpSection />
          </div>

          {/* Footer */}
          <SheetFooter className='border-t px-4 py-3'>
            <Button
              variant='ghost'
              className='text-destructive hover:bg-destructive/10 hover:text-destructive w-full justify-start gap-3'
              onClick={() => setSignOutOpen(true)}
            >
              <LogOut className='size-4' aria-hidden='true' />
              Sign out
            </Button>
          </SheetFooter>
        </SheetContent>
      </Sheet>

      <SignOutDialog open={!!signOutOpen} onOpenChange={setSignOutOpen} />
    </>
  )
}

/* ------------------------------------------------------------------ */
/*  User Card                                                          */
/* ------------------------------------------------------------------ */

function UserCard({
  user,
}: {
  user: { name: string; email: string; avatar: string; initials: string }
}) {
  return (
    <div className='bg-muted/60 px-5 pt-10 pb-5'>
      <div className='flex items-center gap-4'>
        <Avatar className='ring-background size-16 rounded-xl shadow-md ring-2'>
          <AvatarImage src={user.avatar} alt={user.name} />
          <AvatarFallback className='rounded-xl bg-gradient-to-br from-indigo-100 via-purple-100 to-pink-100 text-lg font-semibold dark:from-indigo-900 dark:via-purple-900 dark:to-pink-900'>
            {user.initials}
          </AvatarFallback>
        </Avatar>
        <div className='grid min-w-0 flex-1'>
          <span className='truncate text-base font-semibold'>{user.name}</span>
          <span className='text-muted-foreground mt-0.5 truncate text-sm'>
            {user.email}
          </span>
        </div>
      </div>
    </div>
  )
}

/* ------------------------------------------------------------------ */
/*  Mode Switcher (Light / Dark / System)                              */
/* ------------------------------------------------------------------ */

function ModeSwitcher() {
  const { theme, setTheme } = useTheme()

  const modes = [
    { value: 'light' as const, label: 'Light', icon: Sun },
    { value: 'dark' as const, label: 'Dark', icon: Moon },
    { value: 'system' as const, label: 'Auto', icon: Monitor },
  ]

  return (
    <div>
      <p className='text-muted-foreground mb-2 text-xs font-semibold tracking-wider uppercase'>
        Mode
      </p>
      <div className='bg-muted flex gap-1 rounded-lg p-1'>
        {modes.map((mode) => (
          <button
            key={mode.value}
            onClick={() => setTheme(mode.value)}
            className={cn(
              'flex flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-md px-3 py-1.5 text-sm font-medium transition-all',
              theme === mode.value
                ? 'bg-background text-foreground shadow-sm'
                : 'text-muted-foreground hover:text-foreground'
            )}
            aria-label={`Switch to ${mode.label} mode`}
            aria-pressed={theme === mode.value}
          >
            <mode.icon className='size-3.5' aria-hidden='true' />
            {mode.label}
          </button>
        ))}
      </div>
    </div>
  )
}

/* ------------------------------------------------------------------ */
/*  Quick Links                                                        */
/* ------------------------------------------------------------------ */

function QuickLinks() {
  const links = [
    {
      to: '/settings/account',
      label: 'Account',
      icon: BadgeCheck,
    },
    {
      to: '/settings',
      label: 'Billing',
      icon: CreditCard,
    },
    {
      to: '/settings/notifications',
      label: 'Notifications',
      icon: Bell,
    },
  ] as const

  return (
    <div>
      <p className='text-muted-foreground mb-1 text-xs font-semibold tracking-wider uppercase'>
        Account
      </p>
      <nav className='-mx-2 flex flex-col'>
        {links.map((link) => (
          <SheetClose key={link.to} asChild>
            <Link
              // eslint-disable-next-line @typescript-eslint/no-explicit-any
              to={link.to as any}
              className='hover:bg-accent flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors'
            >
              <link.icon
                className='text-muted-foreground size-4 shrink-0'
                aria-hidden='true'
              />
              {link.label}
            </Link>
          </SheetClose>
        ))}
      </nav>
    </div>
  )
}

/* ------------------------------------------------------------------ */
/*  Help Section                                                       */
/* ------------------------------------------------------------------ */

function HelpSection() {
  const helpLinks = [
    {
      href: '#',
      label: 'Documentation',
      icon: BookOpen,
    },
    {
      href: '#',
      label: 'Community',
      icon: Users,
    },
    {
      href: '#',
      label: 'Support',
      icon: HelpCircle,
    },
  ]

  return (
    <div>
      <p className='text-muted-foreground mb-1 text-xs font-semibold tracking-wider uppercase'>
        Need Help?
      </p>
      <nav className='-mx-2 flex flex-col'>
        {helpLinks.map((link) => (
          <a
            key={link.label}
            href={link.href}
            target='_blank'
            rel='noopener noreferrer'
            className='hover:bg-accent group flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors'
          >
            <link.icon
              className='text-muted-foreground size-4 shrink-0'
              aria-hidden='true'
            />
            {link.label}
            <ExternalLink
              className='text-muted-foreground ms-auto size-3 opacity-0 transition-opacity group-hover:opacity-100'
              aria-hidden='true'
            />
          </a>
        ))}
      </nav>
    </div>
  )
}
