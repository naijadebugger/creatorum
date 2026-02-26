import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

// import {RouterPro}
import { RouterProvider } from 'react-router-dom'
import { ThemeProvider } from './context/ThemeContext.js'
// import router from './router' 
import router from './router/index.jsx'
import { TabProvider } from './pages/AudienceView/context/TabContext.js'
import { CartProvider } from './context/CartContext.js'
// import router from './router/'


function App() {
  const [count, setCount] = useState(0)

  return (
    <ThemeProvider>
      <CartProvider>
        <TabProvider>
          <RouterProvider router ={router} />
        </TabProvider>
      </CartProvider>
    </ThemeProvider>
  )
}

export default App
