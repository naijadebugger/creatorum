import React from 'react'
import { Outlet } from 'react-router-dom'
import Header from '../components/ui/Header.js'

export default function CreatorLayout() {
  return (
    <div>
        <Header />
        <main className='p-4'>
            <Outlet />
        </main>
    </div>
  )
}
