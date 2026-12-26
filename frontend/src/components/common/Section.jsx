import SectionHeading from './SectionHeading'

// Full-width band: heading on the left on large screens, stacked on small ones
export default function Section({ id, title, description, white = false, children }) {
  return (
    <section id={id} className={`w-full border-t border-[#1D2E55] ${white ? 'bg-[#0B1630]' : ''}`}>
      <div className="grid gap-8 px-5 py-16 sm:px-10 sm:py-20 lg:grid-cols-[1fr_3fr] lg:gap-12 lg:px-16 lg:py-24 2xl:px-24">
        <SectionHeading title={title} description={description} />
        <div className="min-w-0">{children}</div>
      </div>
    </section>
  )
}