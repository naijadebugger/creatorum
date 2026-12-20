import { Link, Outlet } from 'react-router-dom'

function MainLayout() {
  return (
    <div className="flex min-h-screen w-full flex-col">
      <Outlet />

      <nav
        aria-label="Quick navigation"
        className="fixed bottom-3 right-3 z-50 flex max-w-[calc(100vw-1.5rem)] items-center gap-1 rounded-full bg-[#1A1A1A]/90 px-2 py-2 text-sm font-semibold text-[#F9FBFA] shadow-lg backdrop-blur-md sm:bottom-5 sm:right-5 sm:gap-2 sm:px-4 sm:py-2.5"
      >
        <Link
          to="/audience-view"
          className="whitespace-nowrap rounded-full bg-[#38E5A6] px-3 py-1.5 text-xs text-[#1A4C3A] transition-transform hover:scale-105 sm:px-4 sm:text-sm"
        >
          Explore Storefront
        </Link>
        <Link
          to="/creator/profile"
          className="whitespace-nowrap px-3 py-1.5 text-xs text-[#F9FBFA] transition-opacity hover:opacity-80 sm:px-4 sm:text-sm"
        >
          Creator View
        </Link>
      </nav>
    </div>
  )
}

export default MainLayout
