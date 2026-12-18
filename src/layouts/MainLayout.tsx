import React from 'react'
// import { Outlet } from 'react-router'
import { Outlet, Link } from 'react-router-dom'
// import Navbar from '../components/ui/Navbar'
// import { useSearch } from '../context/SearchContext'
// import SearchBar from '../components/ui/SearchBar'
import Footer from '../components/ui/Footer.js'
import Header from '../components/ui/LandingPageHeader.js'


function MainLayout() {
  // const { setQuery, searchResults, isSearching } = useSearch();
//   const { isSearching } = useSearch();

      
  return (
    <div className="flex w-full flex-col min-h-screen">
      {/* <Header /> */}
      {/* <Navbar /> */}
      {/* {isSearching && <SearchOverlay />}       */}
      {/* <main className='w-full'> */}
      <Outlet />
      {/* </main> */}
      {/* <Footer /> */}

      <div className="fixed bottom-5 right-5 z-50 flex items-center gap-2 rounded-full bg-[#1A1A1A]/90 px-4 py-2.5 text-sm font-semibold text-[#F9FBFA] shadow-lg backdrop-blur-md">
        <Link to="/audience-view" className="rounded-full bg-[#38E5A6] px-4 py-1.5 text-[#1A4C3A] transition-transform hover:scale-105">
          Explore Storefront & Fund It
        </Link>
        <Link to="/creator" className="px-3 py-1.5 text-[#F9FBFA] transition-opacity hover:opacity-80">
          Creator View
        </Link>
      </div>
    </div>
  )
}
// every page should be rendered in MainLayout
// every page should be rendered in outlet

export default MainLayout
