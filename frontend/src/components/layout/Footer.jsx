import { Link } from 'react-router-dom'
import { ArrowUp } from 'lucide-react'
import { site } from '../../data/site'

const sections = [
  { label: 'About', to: '/#about' },
  { label: 'Skills', to: '/#skills' },
  { label: 'Projects', to: '/#projects' },
  { label: 'Contact', to: '/#contact' },
]

const focusRing =
  'focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#3B82F6]'

const linkClass = `rounded-md transition-colors hover:text-white ${focusRing}`

// Scrolls smoothly unless the visitor prefers reduced motion.
function scrollToTop() {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' })
}

export default function Footer() {
  return (
    <footer className="w-full border-t border-[#1D2E55] bg-[#071027] px-5 text-sm text-[#A9B6D3] sm:px-10 lg:px-16 2xl:px-24">
      <div className="flex flex-col items-start justify-between gap-6 py-12 md:flex-row md:items-center">
        <p className="max-w-xl text-3xl font-extrabold leading-tight text-white lg:text-4xl">
          Let’s build something great together.
        </p>
        <Link
          to="/#contact"
          className={`shrink-0 rounded-xl bg-[#2168FF] px-6 py-3 font-bold text-white transition-colors hover:bg-[#1A56DB] ${focusRing}`}
        >
          Get In Touch
        </Link>
      </div>

      <div className="flex flex-col justify-between gap-6 border-t border-[#1D2E55] py-8 md:flex-row md:items-center">
        <p className="text-lg font-bold text-white">{site.fullName}</p>

        <nav aria-label="Footer">
          <ul className="flex flex-wrap gap-x-8 gap-y-3">
            {sections.map((section) => (
              <li key={section.to}>
                <Link to={section.to} className={linkClass}>{section.label}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <ul className="flex flex-wrap gap-3">
          {site.socialLinks.map((link) => (
            <li key={link.url}>
              <a
                href={link.url}
                target="_blank"
                rel="noreferrer"
                className={`block rounded-full border border-[#1D2E55] px-4 py-2 transition-colors hover:border-[#3B82F6] hover:text-white ${focusRing}`}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#1D2E55] py-6">
        <p>© {new Date().getFullYear()} {site.fullName}. All rights reserved.</p>
        <button
          type="button"
          onClick={scrollToTop}
          className={`inline-flex cursor-pointer items-center gap-2 ${linkClass}`}
        >
          Back to top
          <ArrowUp aria-hidden="true" className="h-4 w-4" />
        </button>
      </div>
    </footer>
  )
}