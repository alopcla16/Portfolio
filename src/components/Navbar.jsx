import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, Code2 } from 'lucide-react'

const NAV_LINKS = [
  { label: 'Inicio',      href: '#hero' },
  { label: 'Sobre mí',   href: '#about' },
  { label: 'Skills',     href: '#skills' },
  { label: 'Proyectos',  href: '#projects' },
  { label: 'Contacto',   href: '#contact' },
]

/**
 * Navbar – barra de navegación fija con efecto blur al hacer scroll.
 */
export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-slate-950/80 backdrop-blur-lg border-b border-slate-800/60 shadow-lg shadow-black/20'
          : 'bg-transparent'
      }`}
    >
      <nav className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <a href="#hero" className="flex items-center gap-2 group">
          <div className="w-8 h-8 rounded-lg bg-violet-500/20 border border-violet-500/40 flex items-center justify-center
                          group-hover:bg-violet-500/30 transition-colors">
            <Code2 className="w-4 h-4 text-violet-400" />
          </div>
          <span className="font-semibold text-slate-200 tracking-tight">
            ALC<span className="text-violet-400">.</span>dev
          </span>
        </a>

        {/* Desktop links */}
        <ul className="hidden md:flex items-center gap-1">
          {NAV_LINKS.map(({ label, href }) => (
            <li key={href}>
              <a
                href={href}
                className="px-3 py-2 rounded-lg text-sm text-slate-400 hover:text-slate-100
                           hover:bg-slate-800/60 transition-all duration-200"
              >
                {label}
              </a>
            </li>
          ))}
        </ul>

        {/* CTA desktop */}
        <a
          href="#contact"
          className="hidden md:inline-flex items-center gap-2 px-4 py-2 rounded-lg
                     bg-violet-500 hover:bg-violet-400 text-white text-sm font-medium
                     transition-all duration-200 shadow-lg shadow-violet-500/25"
        >
          Contrátame
        </a>

        {/* Mobile burger */}
        <button
          className="md:hidden p-2 rounded-lg text-slate-400 hover:text-slate-100 hover:bg-slate-800/60 transition-colors"
          onClick={() => setMenuOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="md:hidden bg-slate-950/95 backdrop-blur-lg border-b border-slate-800/60 px-6 pb-4"
          >
            {NAV_LINKS.map(({ label, href }) => (
              <a
                key={href}
                href={href}
                onClick={() => setMenuOpen(false)}
                className="block py-3 text-slate-300 hover:text-indigo-400 transition-colors border-b border-slate-800/40 last:border-0"
              >
                {label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setMenuOpen(false)}
              className="mt-3 block text-center px-4 py-2.5 rounded-lg bg-violet-500 hover:bg-violet-400
                         text-white text-sm font-medium transition-colors"
            >
              Contrátame
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  )
}
