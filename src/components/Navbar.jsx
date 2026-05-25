import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'

const navLinks = ['credit cards', 'house rent', 'travel', 'shopping', 'help']

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  // had a bug here earlier — was using scrollY > 0 which kept toggling
  // bumping threshold to 30 fixed it
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <motion.nav
      initial={{ y: -60, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-cred-bg/80 backdrop-blur-xl border-b border-white/5' : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <a href="#" className="text-2xl font-black tracking-tight">
          CRED<span className="text-cred-accent">.</span>
        </a>

        <ul className="hidden md:flex items-center gap-8 text-sm text-cred-muted">
          {navLinks.map((link) => (
            <li key={link}>
              <a href={`#${link}`} className="capitalize hover:text-white transition-colors">
                {link}
              </a>
            </li>
          ))}
        </ul>

        <button className="hidden md:inline-block neopop-btn text-sm">
          download app
        </button>

        {/* mobile menu toggle */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden text-white text-2xl"
          aria-label="toggle menu"
        >
          {menuOpen ? '✕' : '☰'}
        </button>
      </div>

      {menuOpen && (
        <div className="md:hidden bg-cred-bg/95 backdrop-blur-xl border-t border-white/5 px-6 py-4">
          <ul className="flex flex-col gap-4 text-cred-muted">
            {navLinks.map((link) => (
              <li key={link}>
                <a href={`#${link}`} className="capitalize">{link}</a>
              </li>
            ))}
          </ul>
          <button className="neopop-btn text-sm mt-4">download app</button>
        </div>
      )}
    </motion.nav>
  )
}
