import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

// import {RouterPro}
import { RouterProvider } from 'react-router-dom'
import { ThemeProvider } from './context/ThemeContext.js'
// import router from './router' 
import router from './router/index.jsx'


function App() {
  const [count, setCount] = useState(0)

  return (
    <ThemeProvider>
      <RouterProvider router ={router} />
    </ThemeProvider>
  )
}

export default App
