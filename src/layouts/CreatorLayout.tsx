import { Outlet } from 'react-router-dom'
import Header from '../components/ui/Header.js'
import { ProfileTabProvider } from '../context/creator-view-context/profile/CreatorProfileTabContext.js'

export default function CreatorLayout() {
  return (
    <ProfileTabProvider>
      <div className="min-h-screen">
        <Header />
        <main className="p-4">
          <Outlet />
        </main>
      </div>
    </ProfileTabProvider>
  )
}
