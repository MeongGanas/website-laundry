import React, { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import {
  Search,
  UserCheck,
  Menu,
  X,
  LogIn,
  ChevronRight,
  WashingMachine,
  Phone,
} from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { useAuth } from '@/context/AuthContext'

export function BrandMark({ inverted = false }) {
  return (
    <span className="flex items-center gap-2.5">
      <span
        className={`relative w-9 h-9 rounded-[11px] flex items-center justify-center ${
          inverted ? 'bg-white text-ink' : 'bg-ink text-white'
        }`}
      >
        <WashingMachine className="w-5 h-5" strokeWidth={2.2} />
        <span className={`absolute -top-1 -right-1 w-3 h-3 rounded-full bg-tagring-2 ${inverted ? 'ring-ink' : 'ring-background'}`} />
      </span>
      <span
        className={`font-display font-extrabold text-[22px] tracking-tight leading-none ${
          inverted ? 'text-white' : 'text-ink'
        }`}
      >
        Laundry
      </span>
    </span>
  )
}

const navLinks = [
  { name: 'Beranda', path: '/' },
  { name: 'Layanan & tarif', path: '/layanan' },
  { name: 'Tentang kami', path: '/tentang' },
  { name: 'Kontak', path: '/kontak' },
]

export function Navbar() {
  const location = useLocation()
  const { isAuthenticated, user } = useAuth()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  const panelLabel = user?.role === 'admin' ? 'Owner' : 'Kasir'
  const isTrack = location.pathname === '/track'

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setMobileMenuOpen(false)
    }
    const handleResize = () => {
      if (window.innerWidth >= 1024) setMobileMenuOpen(false)
    }
    window.addEventListener('keydown', handleKeyDown)
    window.addEventListener('resize', handleResize)
    return () => {
      window.removeEventListener('keydown', handleKeyDown)
      window.removeEventListener('resize', handleResize)
    }
  }, [])

  useEffect(() => {
    document.body.style.overflow = mobileMenuOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [mobileMenuOpen])

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-[background-color,border-color] duration-200 border-b ${
        scrolled || mobileMenuOpen
          ? 'bg-white/90 backdrop-blur-md border-border'
          : 'bg-background border-transparent'
      }`}
    >
      <div className="container mx-auto max-w-6xl flex h-16 items-center justify-between px-4 sm:px-6">
        <Link to="/" aria-label="Laundry, ke beranda" className="rounded-lg shrink-0">
          <BrandMark />
        </Link>

        {/* Desktop navigation */}
        <nav aria-label="Navigasi utama" className="hidden lg:flex items-center gap-1 text-[15px]">
          {navLinks.map((link) => {
            const isActive = location.pathname === link.path
            return (
              <Link
                key={link.path}
                to={link.path}
                aria-current={isActive ? 'page' : undefined}
                className={`relative px-3.5 py-2 rounded-lg font-semibold transition-colors ${
                  isActive ? 'text-ink' : 'text-muted-foreground hover:text-ink'
                }`}
              >
                {link.name}
                {isActive && (
                  <span className="absolute left-3.5 right-3.5 -bottom-0.5 h-[3px] rounded-full bg-tag" />
                )}
              </Link>
            )
          })}
        </nav>

        <div className="hidden lg:flex items-center gap-2 shrink-0">
          {isAuthenticated ? (
            <Link
              to="/admin/dashboard"
              className="inline-flex items-center gap-1.5 h-10 px-4 rounded-lg text-sm font-semibold text-muted-foreground hover:text-ink hover:bg-secondary transition-colors"
            >
              <UserCheck className="w-4 h-4" />
              Panel {panelLabel}
            </Link>
          ) : (
            <Link
              to="/login"
              className="inline-flex items-center gap-1.5 h-10 px-4 rounded-lg text-sm font-semibold text-muted-foreground hover:text-ink hover:bg-secondary transition-colors"
            >
              Masuk staf
            </Link>
          )}
          <Link
            to="/track"
            aria-current={isTrack ? 'page' : undefined}
            className="inline-flex items-center gap-2 h-10 px-4 rounded-lg text-sm font-bold bg-ink text-white hover:bg-ink/90 transition-colors"
          >
            <Search className="w-4 h-4" />
            Lacak cucian
          </Link>
        </div>

        {/* Mobile controls */}
        <div className="flex lg:hidden items-center gap-2">
          <Link
            to="/track"
            className="inline-flex items-center gap-1.5 h-10 px-3.5 rounded-lg text-sm font-bold bg-ink text-white"
          >
            <Search className="w-4 h-4" />
            Lacak
          </Link>
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label={mobileMenuOpen ? 'Tutup menu' : 'Buka menu'}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav"
            className="w-10 h-10 inline-flex items-center justify-center rounded-lg text-ink hover:bg-secondary transition-colors"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            <motion.div
              key="mobile-nav-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setMobileMenuOpen(false)}
              className="fixed inset-0 top-16 bg-ink/40 z-30 lg:hidden"
            />
            <motion.nav
              id="mobile-nav"
              key="mobile-nav-panel"
              aria-label="Navigasi utama"
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2, ease: 'easeOut' }}
              className="fixed top-16 left-0 right-0 z-40 bg-white border-b border-border px-4 pt-3 pb-5 shadow-lg lg:hidden max-h-[calc(100dvh-4rem)] overflow-y-auto"
            >
              <ul className="divide-y divide-border">
                {[...navLinks, { name: 'Lacak cucian', path: '/track' }].map((link) => {
                  const isActive = location.pathname === link.path
                  return (
                    <li key={link.path}>
                      <Link
                        to={link.path}
                        onClick={() => setMobileMenuOpen(false)}
                        aria-current={isActive ? 'page' : undefined}
                        className={`flex items-center justify-between py-3.5 px-1 text-base font-semibold ${
                          isActive ? 'text-primary' : 'text-ink'
                        }`}
                      >
                        <span className="flex items-center gap-3">
                          {isActive && <span className="w-1.5 h-5 rounded-full bg-tag" />}
                          {link.name}
                        </span>
                        <ChevronRight className="w-4 h-4 text-muted-foreground" />
                      </Link>
                    </li>
                  )
                })}
              </ul>

              <div className="mt-4 grid grid-cols-2 gap-2">
                <a
                  href="tel:081234567890"
                  className="flex items-center justify-center gap-2 h-11 rounded-lg border border-border text-sm font-semibold text-ink"
                >
                  <Phone className="w-4 h-4" />
                  Telepon outlet
                </a>
                <Link
                  to={isAuthenticated ? '/admin/dashboard' : '/login'}
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center justify-center gap-2 h-11 rounded-lg bg-secondary text-sm font-semibold text-ink"
                >
                  {isAuthenticated ? <UserCheck className="w-4 h-4" /> : <LogIn className="w-4 h-4" />}
                  {isAuthenticated ? `Panel ${panelLabel}` : 'Masuk staf'}
                </Link>
              </div>
            </motion.nav>
          </>
        )}
      </AnimatePresence>
    </header>
  )
}
