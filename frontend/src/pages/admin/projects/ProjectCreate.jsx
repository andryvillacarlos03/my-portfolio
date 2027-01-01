import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { parseApiError } from '@/services/api'
import { createProject } from '@/services/projectService'
import toast from '@/components/common/Toast';


const initial = {
  title: '', slug: '', short_description: '', overview: '', problem_statement: '',
  role_and_contribution: '', features: '', repository_url: '', demo_url: '',
  thumbnail_alt: '', status: 'draft', is_featured: false, sort_order: 0,
}

const focus = 'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B82F6]'
const control = `w-full rounded-xl border border-[#1D2E55] bg-[#0B1630] px-4 py-2.5 text-sm text-white ${focus}`

function Field({ name, label, error, hint, children }) {
  return (
    <div>
      <label htmlFor={name} className="mb-1.5 block text-sm font-medium">{label}</label>
      {children}
      {hint && <p className="mt-1 text-xs text-[#A9B6D3]">{hint}</p>}
      {error && <p role="alert" className="mt-1 text-sm text-[#F87171]">{error}</p>}
    </div>
  )
}

export default function ProjectCreate() {
  const navigate = useNavigate()
  const [values, setValues] = useState(initial)
  const [thumbnail, setThumbnail] = useState(null)
  const [errors, setErrors] = useState({})
  const [message, setMessage] = useState('')
  const [saving, setSaving] = useState(false)

  // Shows the first error for a field, including list items like features.0
  const errorFor = (name) =>
    Object.entries(errors).find(([key]) => key === name || key.startsWith(`${name}.`))?.[1][0]

  const bind = (name) => ({
    id: name,
    value: values[name],
    onChange: (e) => setValues((v) => ({ ...v, [name]: e.target.value })),
    className: control,
  })

  const text = (name, label, props = {}, hint) => (
    <Field name={name} label={label} error={errorFor(name)} hint={hint}>
      <input {...bind(name)} {...props} />
    </Field>
  )

  const area = (name, label, props = {}, hint) => (
    <Field name={name} label={label} error={errorFor(name)} hint={hint}>
      <textarea rows={4} {...bind(name)} {...props} />
    </Field>
  )

  const handleSubmit = async (e) => {
    e.preventDefault()
    setSaving(true)
    setErrors({})
    setMessage('')

    try {
      await createProject({
        ...values,
        features: values.features.split('\n').map((line) => line.trim()).filter(Boolean),
        sort_order: Number(values.sort_order),
        thumbnail: thumbnail ?? undefined,
      })

      toast.success("Project Created");
      navigate('/admin/projects')
    } catch (err) {
      const parsed = parseApiError(err)
      setErrors(parsed.errors)
      setMessage(parsed.message)
      setSaving(false)
    }
  }

  return (
    <main className="min-h-screen w-full bg-[#050B18] px-5 py-10 text-white sm:px-10 lg:px-16">
      <div className="mx-auto max-w-3xl">
        <h1 className="text-4xl font-extrabold tracking-tight">
          Create <span className="text-[#3B82F6]">Project</span>
        </h1>
        <p className="mt-2 text-[#A9B6D3]">Fields marked * are required.</p>

        <form onSubmit={handleSubmit} className="mt-8 space-y-5">
          {text('title', 'Title *', { required: true, maxLength: 150 })}
          {text('slug', 'Slug', { maxLength: 170 }, 'Lowercase words with hyphens. Leave blank to generate it.')}
          {area('short_description', 'Short description *', { required: true, maxLength: 300, rows: 2 })}
          {area('overview', 'Overview', { maxLength: 10000 })}
          {area('problem_statement', 'Problem statement', { maxLength: 5000 })}
          {area('role_and_contribution', 'Your role and contribution', { maxLength: 5000 })}
          {area('features', 'Features', {}, 'One feature per line. List only what is actually built.')}

          <div className="grid gap-5 sm:grid-cols-2">
            {text('repository_url', 'Repository URL', { type: 'url', placeholder: 'https://' })}
            {text('demo_url', 'Demo URL', { type: 'url', placeholder: 'https://' })}
          </div>

          <Field name="thumbnail" label="Thumbnail" error={errorFor('thumbnail')} hint="JPG, PNG or WebP, up to 2 MB.">
            <input
              id="thumbnail"
              type="file"
              accept="image/jpeg,image/png,image/webp"
              onChange={(e) => setThumbnail(e.target.files[0] ?? null)}
              className={control}
            />
          </Field>
          {text('thumbnail_alt', thumbnail ? 'Image description *' : 'Image description', { required: Boolean(thumbnail), maxLength: 255 })}

          <div className="grid gap-5 sm:grid-cols-2">
            <Field name="status" label="Status" error={errorFor('status')}>
              <select {...bind('status')}>
                <option value="draft">Draft</option>
                <option value="published">Published</option>
              </select>
            </Field>
            {text('sort_order', 'Sort order', { type: 'number', min: 0, max: 65535 })}
          </div>

          <label className="flex items-center gap-2 text-sm">
            <input
              type="checkbox"
              checked={values.is_featured}
              onChange={(e) => setValues((v) => ({ ...v, is_featured: e.target.checked }))}
              className={`size-4 accent-[#3B82F6] ${focus}`}
            />
            Feature this project
          </label>

          {message && <p role="alert" className="rounded-xl border border-[#EF4444]/50 p-4 text-sm">{message}</p>}

          <div className="flex justify-end gap-3">
            <Link to="/admin/projects" className={`rounded-full border border-[#1D2E55] px-5 py-2 text-sm ${focus}`}>
              Cancel
            </Link>
            <button type="submit" disabled={saving} className={`rounded-full bg-[#2563EB] px-5 py-2 text-sm font-medium disabled:opacity-50 ${focus}`}>
              {saving ? 'Saving...' : 'Create project'}
            </button>
          </div>
        </form>
      </div>
    </main>
  )
}