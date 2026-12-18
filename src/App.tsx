import './App.css'
import { RouterProvider } from 'react-router-dom'
import { ThemeProvider } from './context/ThemeContext.js'
import router from './router/index.jsx'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { useThemeStore } from './store/global/useThemeStore.js'

const queryClient = new QueryClient() //initializing the query client;

function App() {
  const theme = useThemeStore((state) => state.theme)

  return (
   <div className={theme === 'light' ? 'bg-white text-black' : 'bg-gray-900 text-white'}>
      <QueryClientProvider client={queryClient}>
          <RouterProvider router ={router} />
      </QueryClientProvider>
   </div>
  )
}

export default App
