import * as React from 'react'
import { ChevronsUpDown, Plus } from 'lucide-react'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import {
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from '@/components/ui/sidebar'

type TeamSwitcherProps = {
  teams: {
    name: string
    logo: React.ElementType
    plan: string
  }[]
}

export function TeamSwitcher({ teams }: TeamSwitcherProps) {
  const { isMobile } = useSidebar()
  const [activeTeam, setActiveTeam] = React.useState(teams[0])

  return (
    <SidebarMenu>
      <SidebarMenuItem>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <SidebarMenuButton
              size='lg'
              className='data-[state=open]:bg-sidebar-accent data-[state=open]:text-sidebar-accent-foreground py-2 transition-all'
              aria-label='Switch teams'
            >
              <div className='bg-sidebar-primary text-sidebar-primary-foreground flex aspect-square size-9 items-center justify-center rounded-md shadow-sm'>
                <activeTeam.logo
                  className='size-5 shrink-0'
                  aria-hidden='true'
                />
              </div>
              <div className='grid min-w-0 flex-1 text-start text-sm group-data-[collapsible=icon]:hidden'>
                <span className='truncate leading-none font-semibold'>
                  {activeTeam.name}
                </span>
                <span className='text-muted-foreground mt-1 truncate text-xs'>
                  {activeTeam.plan}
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
            align='start'
            side={isMobile ? 'bottom' : 'right'}
            sideOffset={8}
          >
            <DropdownMenuLabel className='text-muted-foreground px-2 py-1.5 text-xs font-semibold tracking-wide uppercase'>
              Teams
            </DropdownMenuLabel>
            {teams.map((team, index) => (
              <DropdownMenuItem
                key={team.name}
                onClick={() => setActiveTeam(team)}
                className='cursor-pointer gap-3 p-2 font-medium'
              >
                <div className='bg-background flex size-7 items-center justify-center rounded-sm border'>
                  <team.logo className='size-4 shrink-0' aria-hidden='true' />
                </div>
                <span className='flex-1 truncate'>{team.name}</span>
                <DropdownMenuShortcut className='text-[10px] tracking-widest opacity-60'>
                  ⌘{index + 1}
                </DropdownMenuShortcut>
              </DropdownMenuItem>
            ))}
            <DropdownMenuSeparator className='my-1' />
            <DropdownMenuItem className='text-muted-foreground focus:text-foreground cursor-pointer gap-3 p-2'>
              <div className='border/50 bg-background flex size-7 items-center justify-center rounded-sm'>
                <Plus className='size-4 shrink-0' aria-hidden='true' />
              </div>
              <span className='font-medium'>Add team</span>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </SidebarMenuItem>
    </SidebarMenu>
  )
}
