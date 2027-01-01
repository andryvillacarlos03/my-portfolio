import { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { parseApiError } from '@/services/api'
import {
  addProjectImage,
  getProject,
  removeProjectImage,
  updateProject,
} from '@/services/projectService'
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

export default function ProjectEdit() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [values, setValues] = useState(initial)
  const [thumbnail, setThumbnail] = useState(null)
  const [errors, setErrors] = useState({})
  const [message, setMessage] = useState('')
  const [saving, setSaving] = useState(false)
  const [project, setProject] = useState(null)
  const [loadError, setLoadError] = useState('')
  const [image, setImage] = useState(null)
  const [altText, setAltText] = useState('')
  const [imageError, setImageError] = useState('')
  const [imageBusy, setImageBusy] = useState(false)
  const [inputKey, setInputKey] = useState(0) // resets the gallery file input

  useEffect(() => {
    let ignore = false
    getProject(id)
      .then((data) => {
        if (ignore) return
        const form = Object.fromEntries(
          Object.keys(initial).map((key) => [key, data[key] ?? initial[key]]),
        )
        setValues({ ...form, features: (data.features ?? []).join('\n') })
        setProject(data)
      })
      .catch((err) => {
        if (!ignore) setLoadError(parseApiError(err).message)
      })

    return () => {
      ignore = true
    }
  }, [id])

  // Refreshes the images without overwriting unsaved form changes.
  const changeImages = async (action) => {
    setImageBusy(true)
    setImageError('')

    try {
      await action()
      const { images } = await getProject(id)
      setProject((p) => ({ ...p, images }))
    } catch (err) {
      const parsed = parseApiError(err)
      setImageError(Object.values(parsed.errors)[0]?.[0] ?? parsed.message)
    } finally {
      setImageBusy(false)
    }
  }
  
  const handleUpload = () =>
    changeImages(async () => {
      await addProjectImage(id, image, altText.trim())
      setImage(null)
      setAltText('')
      setInputKey((key) => key + 1)
    })

  const handleRemove = (imageId) => {
    if (!window.confirm('Remove this image?')) return
    changeImages(() => removeProjectImage(id, imageId))
  }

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
      await updateProject(id, {
        ...values,
        features: values.features.split('\n').map((line) => line.trim()).filter(Boolean),
        sort_order: Number(values.sort_order),
        thumbnail: thumbnail ?? undefined,
      })

      toast.success("Changes saved");
      navigate('/admin/projects')
    } catch (err) {
      const parsed = parseApiError(err)
      setErrors(parsed.errors)
      setMessage(parsed.message)
      setSaving(false)
    }
  }

  if (loadError) {
    return (
      <p role="alert">
        {loadError} <Link to="/admin/projects" className="underline">Back to projects</Link>
      </p>
    )
  }

  if (!project) return <p>Loading project...</p>

  return (
    <div className="w-full">
      <div className="mx-auto max-w-3xl">
        <h1 className="text-4xl font-extrabold tracking-tight">
          Edit <span className="text-[#3B82F6]">Project</span>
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

          {project.thumbnail_url && (
            <img src={project.thumbnail_url} alt={project.thumbnail_alt ?? ''} className="h-32 rounded-xl object-cover" />
          )}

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
              {saving ? 'Saving...' : 'Save changes'}
            </button>
          </div>
        </form>

        <section className="mt-12 space-y-4 border-t border-[#1D2E55] pt-8">
          <h2 className="text-xl font-bold">Gallery images</h2>
          <p className="text-sm text-[#A9B6D3]">Uploads and removals save immediately.</p>

          <ul className="grid gap-4 sm:grid-cols-3">
            {project.images?.map((item) => (
              <li key={item.id} className="rounded-xl border border-[#1D2E55] p-2">
                <img src={item.url} alt={item.alt_text} className="aspect-video w-full rounded-lg object-cover" />
                <button type="button" disabled={imageBusy} onClick={() => handleRemove(item.id)} className={`mt-2 text-sm text-[#F87171] disabled:opacity-50 ${focus}`}>
                  Remove
                </button>
              </li>
            ))}
          </ul>

          <input
            key={inputKey}
            type="file"
            aria-label="Gallery image"
            accept="image/jpeg,image/png,image/webp"
            onChange={(e) => setImage(e.target.files[0] ?? null)}
            className={control}
          />
          <input
            type="text"
            aria-label="Gallery image description"
            placeholder="Image description"
            maxLength={255}
            value={altText}
            onChange={(e) => setAltText(e.target.value)}
            className={control}
          />
          {imageError && <p role="alert" className="text-sm text-[#F87171]">{imageError}</p>}
          <button type="button" disabled={imageBusy || !image || !altText.trim()} onClick={handleUpload} className={`rounded-full border border-[#1D2E55] px-5 py-2 text-sm disabled:opacity-50 ${focus}`}>
            {imageBusy ? 'Working...' : 'Upload image'}
          </button>
        </section>
      </div>
    </div>
  )
}