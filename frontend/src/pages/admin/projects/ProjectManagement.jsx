import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Eye, EyeOff, Pencil, Star, Trash2 } from 'lucide-react'
import Button from '@/components/common/Button'
import SearchInput from '@/components/common/SearchInput'
import { parseApiError } from '@/services/api'
import { deleteProject, getProjects, updateProject } from '@/services/projectService'
import toast from '@/components/common/Toast';
import confirmModal from '@/components/common/confirmModal';


const filters = [
  { value: 'all', label: 'All' },
  { value: 'published', label: 'Published' },
  { value: 'draft', label: 'Drafts' },
]

const focus = 'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B82F6]'
const pill = `rounded-full border px-4 py-1.5 text-sm disabled:opacity-40 ${focus}`
const iconButton = `rounded-lg border border-[#1D2E55] p-2 text-[#A9B6D3] hover:border-[#3B82F6] hover:text-white disabled:opacity-40 ${focus}`

const formatDate = (value) =>
  new Date(value).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })

export default function ProjectManagement() {
  const navigate = useNavigate()
  const [query, setQuery] = useState('')
  const [filter, setFilter] = useState('all')
  const [page, setPage] = useState(1)
  const [projects, setProjects] = useState([])
  const [meta, setMeta] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [busyId, setBusyId] = useState(null)
  const [reloadKey, setReloadKey] = useState(0)

  const reload = () => setReloadKey((key) => key + 1)

  useEffect(() => {
    let ignore = false // drops responses from outdated requests

    // The short delay avoids a request on every keystroke.
    const timer = setTimeout(async () => {
      setLoading(true)
      setError('')

      try {
        const result = await getProjects({
          search: query.trim() || undefined,
          status: filter === 'all' ? undefined : filter,
          page,
        })
        if (ignore) return
        setProjects(result.data)
        setMeta(result.meta)
      } catch (err) {
        if (ignore) return
        setProjects([])
        setMeta(null)
        setError(parseApiError(err).message)
      }

      setLoading(false)
    }, 300)

    return () => {
      ignore = true
      clearTimeout(timer)
    }
  }, [query, filter, page, reloadKey])

  const runAction = async (id, action) => {
    setBusyId(id)
    setError('')

    try {
      await action()
      reload()
    } catch (err) {
      setError(parseApiError(err).message)
    } finally {
      setBusyId(null)
    }
  }

  const togglePublish = (p) =>
    runAction(p.id, () =>
      updateProject(p.id, { status: p.status === 'published' ? 'draft' : 'published' }),
    )

  const toggleFeatured = (p) =>
    runAction(p.id, () => updateProject(p.id, { is_featured: !p.is_featured }))

  const handleDelete = async (p) => {
    const confirmed = await confirmModal({
      title: 'Delete project?',
      text: `"${p.title}" will be permanently deleted.`,
      confirmText: 'Delete',
      danger: true,
    })
    if (!confirmed) return

    runAction(p.id, async () => {
      await deleteProject(p.id)
      toast.success('Project deleted')
      if (projects.length === 1 && page > 1) setPage(page - 1)
    })
}

  return (
    <main className="min-h-screen w-full bg-[#050B18] px-5 py-10 text-white sm:px-10 lg:px-16">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-4xl font-extrabold tracking-tight">
            Manage <span className="text-[#3B82F6]">Projects</span>
          </h1>
          <p className="mt-2 text-[#A9B6D3]">Create, publish and organize your portfolio work.</p>
        </div>
        <Button onClick={() => navigate('/admin/projects/create')}>Add project</Button>
      </header>

      <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <SearchInput
          value={query}
          onChange={(value) => {
            setQuery(value)
            setPage(1)
          }}
          label="Search projects"
          placeholder="Search projects"
          maxLength={100}
          className="sm:max-w-xs"
          inputClassName="rounded-full border-[#1D2E55] bg-[#0B1630] text-white"
        />

        <div className="flex gap-2">
          {filters.map((f) => (
            <button
              key={f.value}
              type="button"
              aria-pressed={filter === f.value}
              onClick={() => {
                setFilter(f.value)
                setPage(1)
              }}
              className={`${pill} ${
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

      {error && (
        <div role="alert" className="mt-6 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#EF4444]/50 p-4 text-sm">
          <p>{error}</p>
          <button type="button" onClick={reload} className={`${pill} border-[#1D2E55]`}>
            Try again
          </button>
        </div>
      )}

      <ul aria-busy={loading} className="mt-6 divide-y divide-[#1D2E55] rounded-xl border border-[#1D2E55] bg-[#0B1630]">
        {loading && <li className="p-8 text-center text-[#A9B6D3]">Loading projects...</li>}

        {!loading && !error && projects.length === 0 && (
          <li className="p-8 text-center text-[#A9B6D3]">
            {query || filter !== 'all' ? 'No projects match your search.' : 'No projects yet.'}
          </li>
        )}

        {!loading &&
          projects.map((p) => {
            const published = p.status === 'published'
            const busy = busyId !== null

            return (
              <li key={p.id} className="grid gap-3 p-5 md:grid-cols-[1fr_9rem_8rem_auto] md:items-center md:gap-6">
                <div>
                  <h2 className="font-bold">{p.title}</h2>
                  <p className="mt-1 text-sm text-[#A9B6D3]">{p.short_description}</p>
                  <ul className="mt-3 flex flex-wrap gap-2">
                    {p.skills?.map((skill) => (
                      <li key={skill.id} className="rounded-full border border-[#1D2E55] px-3 py-0.5 text-xs text-[#A9B6D3]">
                        {skill.name}
                      </li>
                    ))}
                  </ul>
                </div>
                <p className="flex items-center gap-2 text-sm">
                  <span className={`h-2.5 w-2.5 rounded-full ${published ? 'bg-[#10B981]' : 'bg-[#F59E0B]'}`} />
                  {published ? 'Published' : 'Draft'}
                </p>
                <p className="text-sm text-[#A9B6D3]">{formatDate(p.updated_at)}</p>
                <div className="flex gap-2">
                  <button type="button" disabled={busy} onClick={() => toggleFeatured(p)} aria-pressed={p.is_featured} aria-label={`Feature ${p.title}`} title="Feature" className={iconButton}>
                    <Star size={16} className={p.is_featured ? 'fill-[#3B82F6] text-[#3B82F6]' : ''} />
                  </button>
                  <button type="button" disabled={busy} onClick={() => togglePublish(p)} aria-label={`${published ? 'Unpublish' : 'Publish'} ${p.title}`} title={published ? 'Unpublish' : 'Publish'} className={iconButton}>
                    {published ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                  <button type="button" disabled={busy} onClick={() => navigate(`/admin/projects/${p.id}/edit`)} aria-label={`Edit ${p.title}`} title="Edit" className={iconButton}>
                    <Pencil size={16} />
                  </button>
                  <button type="button" disabled={busy} onClick={() => handleDelete(p)} aria-label={`Delete ${p.title}`} title="Delete" className={iconButton}>
                    <Trash2 size={16} />
                  </button>
                </div>
              </li>
            )
          })}
      </ul>

      {meta && meta.last_page > 1 && (
        <nav aria-label="Pagination" className="mt-6 flex items-center justify-end gap-3 text-sm">
          <button type="button" disabled={loading || page <= 1} onClick={() => setPage(page - 1)} className={`${pill} border-[#1D2E55]`}>
            Previous
          </button>
          <span className="text-[#A9B6D3]">
            Page {meta.current_page} of {meta.last_page}
          </span>
          <button type="button" disabled={loading || page >= meta.last_page} onClick={() => setPage(page + 1)} className={`${pill} border-[#1D2E55]`}>
            Next
          </button>
        </nav>
      )}
    </main>
  )
}