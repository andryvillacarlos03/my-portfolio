import { useEffect } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import Navbar from './Navbar'
import Footer from './Footer'

export default function PublicLayout() {
  const { pathname, hash, key } = useLocation()

  // React Router does not scroll to #sections by itself
  useEffect(() => {
    if (hash) {
      document.getElementById(hash.slice(1))?.scrollIntoView()
    } else {
      window.scrollTo(0, 0)
    }
  }, [pathname, hash, key])

  return (
    <div className="flex min-h-screen flex-col bg-[#050C1F] text-[#FFFFFF]">
      <Navbar />
      {/* Each page sets its own width, so sections can have full-width backgrounds */}
      <main className="flex-1 [&_section]:scroll-mt-20">
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}