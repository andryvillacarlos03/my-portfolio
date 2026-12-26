import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import { navLinks } from '../../data/navLinks'
import { site } from '../../data/site'

const focusRing =
  'rounded-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2168FF]'

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const location = useLocation()

  // Close the mobile menu after any navigation
  useEffect(() => setOpen(false), [location.key])

  // Close the mobile menu with the Escape key
  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  const linkClass = `text-[#FFFFFF] hover:text-[#5B9BFF] ${focusRing}`
  const contactClass = `bg-[#2168FF] rounded-full px-6 py-2.5 font-bold text-white hover:bg-[#1A55D6] ${focusRing}`

  return (
    <header className="sticky top-0 z-50 border-b border-[#1D2E55] bg-[#050C1F]">
      <nav aria-label="Main" className="flex h-20 w-full items-center justify-between px-5 sm:px-10 lg:px-16 2xl:px-24">
        <Link to="/" className={`text-2xl font-extrabold text-white ${focusRing}`}>
          <span className="mr-3 text-[#2168FF]">{'</>'}</span>
          {site.name}
        </Link>

        <div className="hidden items-center gap-8 text-sm md:flex">
          {navLinks.map((link) => (
            <Link key={link.id} to={`/#${link.id}`} className={linkClass}>
              {link.label}
            </Link>
          ))}
          <Link to="/#contact" className={contactClass}>Contact Me →</Link>
        </div>

        <button
          type="button"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? 'Close menu' : 'Open menu'}
          className={`p-2 text-[#FFFFFF] md:hidden ${focusRing}`}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      {open && (
        <div id="mobile-menu" className="flex flex-col gap-4 border-t border-[#1D2E55] px-5 py-4 sm:px-10 md:hidden">
          {navLinks.map((link) => (
            <Link key={link.id} to={`/#${link.id}`} className={linkClass}>
              {link.label}
            </Link>
          ))}
          <Link to="/#contact" className={`text-center ${contactClass}`}>Contact Me →</Link>
        </div>
      )}
    </header>
  )
}