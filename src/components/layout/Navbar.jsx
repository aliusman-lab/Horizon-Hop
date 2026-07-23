import { useState } from 'react'
import { NavLink } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { FiCompass, FiHeart, FiMoon, FiSun, FiMenu, FiX } from 'react-icons/fi'
import { useTheme } from '../../context/ThemeContext'
import { useFavorites } from '../../context/FavoritesContext'

const links = [
  { to: '/', label: 'Home' },
  { to: '/favorites', label: 'Favorites' },
]

export default function Navbar() {
  const { theme, toggleTheme } = useTheme()
  const { favorites } = useFavorites()
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 w-full">
      <nav className="glass border-b border-white/30 dark:border-white/5">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <NavLink to="/" className="flex items-center gap-2 font-display text-lg font-semibold">
            <span className="h-9 w-9 rounded-full bg-sunset-gradient flex items-center justify-center text-white shadow-glow">
              <FiCompass size={18} />
            </span>
            VoyageAI
          </NavLink>

          <div className="hidden md:flex items-center gap-1">
            {links.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                className={({ isActive }) =>
                  `relative px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                    isActive
                      ? 'text-coral-600 dark:text-coral-400'
                      : 'text-midnight-900/70 dark:text-sand-100/70 hover:text-midnight-900 dark:hover:text-sand-100'
                  }`
                }
              >
                {({ isActive }) => (
                  <span className="flex items-center gap-1.5">
                    {link.label === 'Favorites' && <FiHeart size={14} />}
                    {link.label}
                    {link.label === 'Favorites' && favorites.length > 0 && (
                      <span className="ml-0.5 h-4 min-w-4 px-1 rounded-full bg-coral-500 text-white text-[10px] leading-4 text-center">
                        {favorites.length}
                      </span>
                    )}
                    {isActive && (
                      <motion.span layoutId="nav-underline" className="absolute left-3 right-3 -bottom-0.5 h-0.5 rounded-full bg-coral-500" />
                    )}
                  </span>
                )}
              </NavLink>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={toggleTheme}
              aria-label="Toggle dark mode"
              className="h-10 w-10 rounded-full flex items-center justify-center border border-midnight-900/10 dark:border-white/15 hover:bg-midnight-900/5 dark:hover:bg-white/10 transition-colors"
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={theme}
                  initial={{ rotate: -90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: 90, opacity: 0 }}
                  transition={{ duration: 0.25 }}
                  className="flex"
                >
                  {theme === 'dark' ? <FiSun size={17} /> : <FiMoon size={17} />}
                </motion.span>
              </AnimatePresence>
            </button>

            <button
              className="md:hidden h-10 w-10 rounded-full flex items-center justify-center border border-midnight-900/10 dark:border-white/15"
              onClick={() => setOpen((o) => !o)}
              aria-label="Toggle menu"
            >
              {open ? <FiX size={18} /> : <FiMenu size={18} />}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="md:hidden overflow-hidden border-t border-white/30 dark:border-white/5"
            >
              <div className="px-4 py-3 flex flex-col gap-1">
                {links.map((link) => (
                  <NavLink
                    key={link.to}
                    to={link.to}
                    onClick={() => setOpen(false)}
                    className={({ isActive }) =>
                      `px-3 py-2.5 rounded-xl text-sm font-medium flex items-center gap-2 ${
                        isActive ? 'bg-coral-500/10 text-coral-600 dark:text-coral-400' : 'text-midnight-900/70 dark:text-sand-100/70'
                      }`
                    }
                  >
                    {link.label === 'Favorites' && <FiHeart size={14} />}
                    {link.label}
                  </NavLink>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </header>
  )
}
