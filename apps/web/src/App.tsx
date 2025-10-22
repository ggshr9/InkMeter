import { Outlet } from 'react-router-dom'
import { TopNav } from './components/TopNav.js'

export default function AppLayout() {
  return (
    <div className="min-h-screen bg-bg-default text-fg-primary">
      <div className="mx-auto flex min-h-screen max-w-6xl flex-col gap-8 px-6 py-8">
        <TopNav />
        <main className="pb-16">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
