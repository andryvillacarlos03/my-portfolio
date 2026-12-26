export default function SkillGroup({ category, skills }) {
  return (
    <div>
      <h3 className="mb-3 font-semibold text-[#FFFFFF]">{category}</h3>
      <ul className="flex flex-wrap gap-2">
        {skills.map((skill) => (
          <li key={skill.id} className="rounded-lg border border-[#1D2E55] bg-[#0B1630] px-3 py-1.5 text-sm text-[#FFFFFF]">
            {skill.name}
          </li>
        ))}
      </ul>
    </div>
  )
}