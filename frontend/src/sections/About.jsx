import { useEffect, useRef, useState } from 'react'

export default function About({ profile }) {
  const [lead, ...rest] = (profile.about ?? '').trim().split(/\n\s*\n/)

  const sectionRef = useRef(null)
  const [visible, setVisible] = useState(false)
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          observer.disconnect()
        }
      },
      { rootMargin: '0px 0px -100px 0px' }
    )
    observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [])

  const reveal = `motion-safe:transition motion-safe:duration-700 motion-safe:ease-out ${
    visible ? '' : 'motion-safe:translate-y-6 motion-safe:opacity-0'
  }`

  return (
    <section ref={sectionRef} id="about" className="w-full border-t border-[#1D2E55] bg-[#050C20] px-5 py-16 sm:px-10 lg:px-16 lg:py-24 2xl:px-24">
      <div className="grid gap-8 lg:grid-cols-[1fr_2fr] lg:gap-16">
        <header className={`lg:sticky lg:top-24 lg:self-start ${reveal}`}>
          <p className="text-sm font-bold uppercase text-[#3B82F6]">About me</p>
          <h2 className="text-3xl font-extrabold text-white">Who I am</h2>
          <span aria-hidden="true" className="mt-4 block h-1 w-12 rounded-full bg-[#3B82F6]" />
        </header>

        <div className={`max-w-2xl space-y-5 ${reveal}`} style={{ transitionDelay: '150ms' }}>
          <p className="whitespace-pre-line text-xl font-medium leading-relaxed text-white lg:text-2xl">
            {lead}
          </p>
          {rest.map((paragraph, i) => (
            <p key={i} className="whitespace-pre-line text-base leading-8 text-[#A9B6D3] lg:text-lg">
              {paragraph}
            </p>
          ))}
        </div>
      </div>
    </section>
  )
}