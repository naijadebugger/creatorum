import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

// import {RouterPro}
import { RouterProvider } from 'react-router-dom'
import { ThemeProvider } from './context/ThemeContext.js'
// import router from './router' 
import router from './router/index.jsx'
import { TabProvider } from './context/audience-view-context/TabContext.js'
import { CartProvider } from './context/audience-view-context/CartContext.js'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { ShareModalProvider } from './context/ShareModalContext.js'

// import router from './router/'

const queryClient = new QueryClient() //initializing the query client;

function App() {
  const [count, setCount] = useState(0)

  return (
    // <QueryClient client={queryClient}>
    <QueryClientProvider client={queryClient}>
      <ThemeProvider>
        <CartProvider>
          <TabProvider>
            <ShareModalProvider>
              <RouterProvider router ={router} />
            </ShareModalProvider>
          </TabProvider>
        </CartProvider>
      </ThemeProvider>
    </QueryClientProvider>
  )
}

export default App
