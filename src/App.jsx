import { useEffect, useRef } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'
import toast, { Toaster } from 'react-hot-toast'
import Navbar from './components/layout/Navbar'
import Footer from './components/layout/Footer'
import Home from './pages/Home'
import Destination from './pages/Destination'
import Favorites from './pages/Favorites'
import NotFound from './pages/NotFound'
import { useOnlineStatus } from './hooks/useOnlineStatus'

export default function App() {
  const location = useLocation()
  const isOnline = useOnlineStatus()
  const mounted = useRef(false)

  useEffect(() => {
    // Skip the very first render so we don't toast on initial page load.
    if (!mounted.current) {
      mounted.current = true
      return
    }
    isOnline ? toast.success('Back online') : toast.error('No internet connection')
  }, [isOnline])

  return (
    <div className="min-h-screen flex flex-col">
      <Toaster
        position="bottom-center"
        toastOptions={{
          className: 'font-body text-sm',
          style: {
            background: 'var(--toast-bg, #121a2e)',
            color: '#fff',
            borderRadius: '999px',
            padding: '10px 18px',
          },
          success: { iconTheme: { primary: '#FF6B4A', secondary: '#fff' } },
        }}
      />
      <Navbar />
      <main className="flex-1">
        <AnimatePresence mode="wait">
          <Routes location={location} key={location.pathname}>
            <Route path="/" element={<Home />} />
            <Route path="/destination/:query" element={<Destination />} />
            <Route path="/favorites" element={<Favorites />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </AnimatePresence>
      </main>
      <Footer />
    </div>
  )
}
