import { UserProfile } from '@clerk/react'
import { UserButton } from '@clerk/react'
import { ConfigDrawer } from '@/components/config-drawer'
import { Header } from '@/components/layout/header'
import { Main } from '@/components/layout/main'
import { Search } from '@/components/search'
import { ThemeSwitch } from '@/components/theme-switch'

export function Settings() {
  return (
    <>
      <Header>
        <Search />
        <div className='ms-auto flex items-center space-x-4'>
          <ThemeSwitch />
          <ConfigDrawer />
          <UserButton />
        </div>
      </Header>

      <Main fixed>
        <UserProfile />
      </Main>
    </>
  )
}
