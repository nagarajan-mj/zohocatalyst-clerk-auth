import { type ReactNode } from 'react'
import { Link, useLocation } from '@tanstack/react-router'
import { ChevronRight } from 'lucide-react'
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from '@/components/ui/collapsible'
import {
  SidebarGroup,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
  useSidebar,
} from '@/components/ui/sidebar'
import { Badge } from '../ui/badge'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '../ui/dropdown-menu'
import {
  type NavCollapsible,
  type NavItem,
  type NavLink,
  type NavGroup as NavGroupProps,
} from './types'

export function NavGroup({ title, items }: NavGroupProps) {
  const { state, isMobile } = useSidebar()
  const href = useLocation({ select: (location) => location.href })
  return (
    <SidebarGroup>
      <SidebarGroupLabel>{title}</SidebarGroupLabel>
      <SidebarMenu>
        {items.map((item) => {
          const key = `${item.title}-${item.url}`

          if (!item.items)
            return <SidebarMenuLink key={key} item={item} href={href} />

          if (state === 'collapsed' && !isMobile)
            return (
              <SidebarMenuCollapsedDropdown key={key} item={item} href={href} />
            )

          return <SidebarMenuCollapsible key={key} item={item} href={href} />
        })}
      </SidebarMenu>
    </SidebarGroup>
  )
}

function NavBadge({ children }: { children: ReactNode }) {
  return (
    <Badge
      variant='secondary'
      className='rounded-full px-1.5 py-0 text-[10px] leading-none font-semibold uppercase shadow-none'
    >
      {children}
    </Badge>
  )
}

function SidebarMenuLink({ item, href }: { item: NavLink; href: string }) {
  const { setOpenMobile } = useSidebar()
  const isActive = checkIsActive(href, item)

  return (
    <SidebarMenuItem>
      <SidebarMenuButton
        asChild
        isActive={isActive}
        tooltip={item.title}
        className='py-2 text-sm font-medium transition-colors'
      >
        <Link
          to={item.url}
          onClick={() => setOpenMobile(false)}
          aria-current={isActive ? 'page' : undefined}
        >
          {item.icon && (
            <item.icon className='size-5 shrink-0' aria-hidden='true' />
          )}
          <span className='flex-1 truncate group-data-[collapsible=icon]:hidden'>
            {item.title}
          </span>
          {item.badge && (
            <div className='group-data-[collapsible=icon]:hidden'>
              <NavBadge>{item.badge}</NavBadge>
            </div>
          )}
        </Link>
      </SidebarMenuButton>
    </SidebarMenuItem>
  )
}

function SidebarMenuCollapsible({
  item,
  href,
}: {
  item: NavCollapsible
  href: string
}) {
  const { setOpenMobile } = useSidebar()
  const defaultOpen = checkIsActive(href, item, true)

  return (
    <Collapsible
      asChild
      defaultOpen={defaultOpen}
      className='group/collapsible'
    >
      <SidebarMenuItem>
        <CollapsibleTrigger asChild>
          <SidebarMenuButton
            tooltip={item.title}
            className='py-2 text-sm font-medium transition-colors'
          >
            {item.icon && (
              <item.icon className='size-5 shrink-0' aria-hidden='true' />
            )}
            <span className='flex-1 truncate group-data-[collapsible=icon]:hidden'>
              {item.title}
            </span>
            {item.badge && (
              <div className='group-data-[collapsible=icon]:hidden'>
                <NavBadge>{item.badge}</NavBadge>
              </div>
            )}
            <ChevronRight
              className='text-muted-foreground ms-auto size-4 shrink-0 transition-transform duration-200 group-data-[collapsible=icon]:hidden group-data-[state=open]/collapsible:rotate-90'
              aria-hidden='true'
            />
          </SidebarMenuButton>
        </CollapsibleTrigger>
        <CollapsibleContent className='CollapsibleContent'>
          <SidebarMenuSub className='border-l-border mt-1 pr-0'>
            {item.items.map((subItem) => {
              const isSubActive = checkIsActive(href, subItem)
              return (
                <SidebarMenuSubItem key={subItem.title}>
                  <SidebarMenuSubButton
                    asChild
                    isActive={isSubActive}
                    className='py-1.5 text-sm transition-colors'
                  >
                    <Link
                      to={subItem.url}
                      onClick={() => setOpenMobile(false)}
                      aria-current={isSubActive ? 'page' : undefined}
                    >
                      {subItem.icon && (
                        <subItem.icon
                          className='size-4 shrink-0 opacity-70'
                          aria-hidden='true'
                        />
                      )}
                      <span className='flex-1 truncate'>{subItem.title}</span>
                      {subItem.badge && <NavBadge>{subItem.badge}</NavBadge>}
                    </Link>
                  </SidebarMenuSubButton>
                </SidebarMenuSubItem>
              )
            })}
          </SidebarMenuSub>
        </CollapsibleContent>
      </SidebarMenuItem>
    </Collapsible>
  )
}

function SidebarMenuCollapsedDropdown({
  item,
  href,
}: {
  item: NavCollapsible
  href: string
}) {
  const isActive = checkIsActive(href, item)

  return (
    <SidebarMenuItem>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <SidebarMenuButton
            tooltip={item.title}
            isActive={isActive}
            className='py-2 text-sm font-medium transition-colors'
          >
            {item.icon && (
              <item.icon className='size-5 shrink-0' aria-hidden='true' />
            )}
            <span className='flex-1 truncate group-data-[collapsible=icon]:hidden'>
              {item.title}
            </span>
            {item.badge && (
              <div className='group-data-[collapsible=icon]:hidden'>
                <NavBadge>{item.badge}</NavBadge>
              </div>
            )}
            <ChevronRight
              className='text-muted-foreground ms-auto size-4 shrink-0 transition-transform duration-200 group-data-[collapsible=icon]:hidden group-data-[state=open]/collapsible:rotate-90'
              aria-hidden='true'
            />
          </SidebarMenuButton>
        </DropdownMenuTrigger>
        <DropdownMenuContent
          side='right'
          align='start'
          sideOffset={8}
          className='min-w-56 rounded-xl'
          onCloseAutoFocus={(e) => e.preventDefault()}
        >
          <DropdownMenuLabel className='text-muted-foreground flex items-center justify-between text-xs font-semibold'>
            {item.title} {item.badge && <NavBadge>{item.badge}</NavBadge>}
          </DropdownMenuLabel>
          <DropdownMenuSeparator />
          {item.items.map((sub) => {
            const isSubActive = checkIsActive(href, sub)
            return (
              <DropdownMenuItem key={`${sub.title}-${sub.url}`} asChild>
                <Link
                  to={sub.url}
                  className={`flex cursor-pointer items-center gap-2 ${isSubActive ? 'bg-secondary text-secondary-foreground font-medium' : ''}`}
                  aria-current={isSubActive ? 'page' : undefined}
                >
                  {sub.icon && (
                    <sub.icon
                      className='size-4 shrink-0 opacity-70'
                      aria-hidden='true'
                    />
                  )}
                  <span className='flex-1 truncate'>{sub.title}</span>
                  {sub.badge && (
                    <span className='text-muted-foreground ms-auto text-[10px] font-semibold uppercase'>
                      {sub.badge}
                    </span>
                  )}
                </Link>
              </DropdownMenuItem>
            )
          })}
        </DropdownMenuContent>
      </DropdownMenu>
    </SidebarMenuItem>
  )
}

function checkIsActive(href: string, item: NavItem, mainNav = false) {
  return (
    href === item.url || // /endpint?search=param
    href.split('?')[0] === item.url || // endpoint
    !!item?.items?.filter((i) => i.url === href).length || // if child nav is active
    (mainNav &&
      href.split('/')[1] !== '' &&
      href.split('/')[1] === item?.url?.split('/')[1])
  )
}
