import { Link } from 'react-router-dom'

export default function ProjectCard({ project }) {
  const { title, slug, short_description, thumbnail_url, thumbnail_alt, skills = [] } = project

  return (
    <article className="flex flex-col overflow-hidden rounded-xl border border-[#1D2E55] bg-[#0B1630]">
      {thumbnail_url && (
        <img src={thumbnail_url} alt={thumbnail_alt || `Screenshot of ${title}`} loading="lazy" className="aspect-video w-full object-cover" />
      )}
      <div className="flex flex-1 flex-col p-5">
        <h3 className="text-lg font-semibold text-[#FFFFFF]">{title}</h3>
        <p className="mt-2 text-sm text-[#A9B6D3]">{short_description}</p>
        <ul className="mt-4 flex flex-wrap gap-2">
          {skills.map((skill) => (
            <li key={skill.id} className="rounded-md bg-[#132452] px-2 py-1 text-xs text-[#FFFFFF]">{skill.name}</li>
          ))}
        </ul>
        <Link to={`/projects/${slug}`} className="mt-auto pt-5 text-sm font-medium text-[#5B9BFF] hover:underline">
          View details<span className="sr-only"> of {title}</span>
        </Link>
      </div>
    </article>
  )
}