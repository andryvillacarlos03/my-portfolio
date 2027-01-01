import { useState } from 'react'
import { Pencil, Search, Star, Trash2 } from 'lucide-react'
import Button from '../../components/common/Button'

// Sample data only. Replace with API data and verify every detail before publishing.
const sampleProjects = [
  { id: 1, title: 'Relief Assistance Management System', summary: 'Academic capstone for relief assistance operations.', tech: ['Laravel', 'React', 'MySQL'], status: 'published', featured: true, updated: 'Dec 20, 2026' },
  { id: 2, title: 'Inventory Management System', summary: 'Product and stock tracking application.', tech: ['Laravel', 'React', 'Tailwind CSS'], status: 'published', featured: false, updated: 'Dec 14, 2026' },
  { id: 3, title: 'Real-Time Web Messaging', summary: 'One-to-one chat built with Laravel Reverb.', tech: ['Laravel', 'Reverb'], status: 'draft', featured: false, updated: 'Dec 8, 2026' },
]

const filters = [
  { value: 'all', label: 'All' },
  { value: 'published', label: 'Published' },
  { value: 'draft', label: 'Drafts' },
]

const focus = 'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B82F6]'
const iconButton = `rounded-lg border border-[#1D2E55] p-2 text-[#A9B6D3] hover:border-[#3B82F6] hover:text-white ${focus}`

export default function ProjectManagement() {
  const [query, setQuery] = useState('')
  const [filter, setFilter] = useState('all')

  const visible = sampleProjects.filter(
    (p) =>
      (filter === 'all' || p.status === filter) &&
      p.title.toLowerCase().includes(query.trim().toLowerCase()),
  )

  return (
    <main className="min-h-screen w-full bg-[#050B18] px-5 py-10 text-white sm:px-10 lg:px-16">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-4xl font-extrabold tracking-tight">
            Manage <span className="text-[#3B82F6]">Projects</span>
          </h1>
          <p className="mt-2 text-[#A9B6D3]">Create, publish and organize your portfolio work.</p>
        </div>
        <Button>Add project</Button>
      </header>

      <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <label className="relative block w-full sm:max-w-xs">
          <span className="sr-only">Search projects</span>
          <Search size={18} aria-hidden="true" className="absolute left-4 top-1/2 -translate-y-1/2 text-[#A9B6D3]" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search projects"
            className={`w-full rounded-full border border-[#1D2E55] bg-[#0B1630] py-2.5 pl-11 pr-4 text-sm text-white placeholder:text-[#A9B6D3] ${focus}`}
          />
        </label>

        <div className="flex gap-2">
          {filters.map((f) => (
            <button
              key={f.value}
              type="button"
              aria-pressed={filter === f.value}
              onClick={() => setFilter(f.value)}
              className={`rounded-full border px-4 py-1.5 text-sm ${focus} ${
                filter === f.value
                  ? 'border-[#3B82F6] bg-[#3B82F6]/15 text-white'
                  : 'border-[#1D2E55] text-[#A9B6D3] hover:text-white'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      <ul className="mt-6 divide-y divide-[#1D2E55] rounded-xl border border-[#1D2E55] bg-[#0B1630]">
        {visible.map((p) => (
          <li key={p.id} className="grid gap-3 p-5 md:grid-cols-[1fr_9rem_8rem_auto] md:items-center md:gap-6">
            <div>
              <h2 className="flex items-center gap-2 font-bold">
                {p.title}
                {p.featured && (
                  <Star size={16} role="img" aria-label="Featured" className="shrink-0 fill-[#3B82F6] text-[#3B82F6]" />
                )}
              </h2>
              <p className="mt-1 text-sm text-[#A9B6D3]">{p.summary}</p>
              <ul className="mt-3 flex flex-wrap gap-2">
                {p.tech.map((t) => (
                  <li key={t} className="rounded-full border border-[#1D2E55] px-3 py-0.5 text-xs text-[#A9B6D3]">{t}</li>
                ))}
              </ul>
            </div>
            <p className="flex items-center gap-2 text-sm">
              <span className={`h-2.5 w-2.5 rounded-full ${p.status === 'published' ? 'bg-[#10B981]' : 'bg-[#F59E0B]'}`} />
              {p.status === 'published' ? 'Published' : 'Draft'}
            </p>
            <p className="text-sm text-[#A9B6D3]">{p.updated}</p>
            <div className="flex gap-2">
              <button type="button" aria-label={`Edit ${p.title}`} className={iconButton}>
                <Pencil size={16} />
              </button>
              <button type="button" aria-label={`Delete ${p.title}`} className={iconButton}>
                <Trash2 size={16} />
              </button>
            </div>
          </li>
        ))}
        {visible.length === 0 && (
          <li className="p-8 text-center text-[#A9B6D3]">No projects match. Clear the search or choose All.</li>
        )}
      </ul>
    </main>
  )
}