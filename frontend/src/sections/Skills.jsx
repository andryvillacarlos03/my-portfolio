import useReveal from '../hooks/useReveal'
import getSkillLogo from '../utils/skillLogos'

export default function Skills({ skills }) {
  const groups = skills.reduce((all, skill) => {
    ;(all[skill.category] ||= []).push(skill)
    return all
  }, {})
  const [sectionRef, reveal] = useReveal()

  return (
    <section ref={sectionRef} id="skills" className="w-full border-t border-[#1D2E55] bg-[#071027] px-5 py-16 sm:px-10 lg:px-16 lg:py-24 2xl:px-24">
      <div className="grid gap-8 lg:grid-cols-[1fr_2fr] lg:gap-16">
        <header className={reveal}>
          <p className="text-sm font-bold uppercase text-[#3B82F6]">My toolkit</p>
          <h2 className="text-3xl font-extrabold text-white">Skills</h2>
          <span aria-hidden="true" className="mt-4 block h-1 w-12 rounded-full bg-[#3B82F6]" />
        </header>

        {skills.length === 0 ? (
          <p className={`text-[#A9B6D3] ${reveal}`}>Skills will appear here once added.</p>
        ) : (
          <div className="divide-y divide-[#1D2E55]">
            {Object.entries(groups).map(([category, items], i) => (
              <div
                key={category}
                className={`grid gap-4 py-6 first:pt-0 last:pb-0 sm:grid-cols-[10rem_1fr] ${reveal}`}
                style={{ transitionDelay: `${Math.min(i + 1, 5) * 120}ms` }}
              >
                <h3 className="text-base font-bold text-white sm:pt-2">{category}</h3>
                <ul className="flex flex-wrap gap-3">
                  {items.map((skill) => {
                    const { Icon, color } = getSkillLogo(skill.name)

                    return (
                      <li
                        key={skill.id}
                        className="flex items-center gap-2.5 rounded-xl border border-[#1D2E55] bg-[#0B1630] px-4 py-2 text-sm font-medium text-[#A9B6D3] transition-colors hover:border-[#3B82F6] hover:text-white"
                      >
                        <Icon aria-hidden="true" className="h-5 w-5 shrink-0" style={{ color }} />
                        {skill.name}
                      </li>
                    )
                  })}
                </ul>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}