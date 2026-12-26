import { useEffect, useRef, useState } from 'react'
import ProjectCard from '../components/public/ProjectCard'

export default function FeaturedProjects({ projects }) {
  const sectionRef = useRef(null)
  const [visible, setVisible] = useState(false)

  // Reveal once, when the section scrolls into view.
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          observer.disconnect()
        }
      },
      // Waits until the section is 100px above the bottom of the screen.
      { rootMargin: '0px 0px -100px 0px' }
    )
    observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [])

  // motion-safe: visitors who prefer reduced motion see everything right away.
  const reveal = `motion-safe:transition motion-safe:duration-700 motion-safe:ease-out ${
    visible ? '' : 'motion-safe:translate-y-6 motion-safe:opacity-0'
  }`

  return (
    <section ref={sectionRef} id="projects" className="w-full rounded-tl-[3rem] border-t border-[#1D2E55] bg-[#071027] px-5 py-12 sm:px-10 lg:px-16 2xl:px-24">
      <div className={reveal}>
        <p className="text-sm font-bold uppercase text-[#3B82F6]">My projects</p>
        <h2 className="mb-6 text-3xl font-extrabold text-white">Featured Projects</h2>
      </div>
      {projects.length === 0 ? (
        <p className="text-[#A9B6D3]">Projects will appear here once published.</p>
      ) : (
        <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">
          {projects.map((project, i) => (
            // Outer div handles the staggered reveal, inner div the hover lift,
            // so the reveal delay never slows down the hover.
            <div key={project.id} className={reveal} style={{ transitionDelay: `${Math.min(i, 5) * 120}ms` }}>
              <div className="h-full *:h-full motion-safe:transition-transform motion-safe:duration-200 motion-safe:hover:-translate-y-1">
                <ProjectCard project={project} />
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  )
}