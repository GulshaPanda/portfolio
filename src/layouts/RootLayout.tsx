import { Outlet } from 'react-router-dom'

import { useGsap, useLenis } from '@/hooks'

export function RootLayout() {
  useGsap()
  useLenis()

  return <Outlet />
}
