import api from './api'

// Builds multipart data in the shape Laravel expects.
function toFormData(data) {
  const form = new FormData()

  Object.entries(data).forEach(([key, value]) => {
    if (value === undefined) return

    if (Array.isArray(value)) {
      if (value.length === 0) form.append(key, '') // clears the list
      else value.forEach((item) => form.append(`${key}[]`, item))
    } else if (typeof value === 'boolean') {
      form.append(key, value ? '1' : '0')
    } else {
      form.append(key, value ?? '')
    }
  })

  return form
}

// Public
export const getPublicProjects = async (params) =>
  (await api.get('/projects', { params })).data

export const getPublicProject = async (slug) =>
  (await api.get(`/projects/${slug}`)).data.data

// Admin
export const getProjects = async (params) =>
  (await api.get('/admin/projects', { params })).data // { data, links, meta }

export const getProject = async (id) =>
  (await api.get(`/admin/projects/${id}`)).data.data

export const createProject = async (data) =>
  (await api.post('/admin/projects', toFormData(data))).data.data

// POST with _method, because PHP cannot read files sent with PUT.
export const updateProject = async (id, data) =>
  (await api.post(`/admin/projects/${id}`, toFormData({ ...data, _method: 'PUT' }))).data.data

export const deleteProject = (id) => api.delete(`/admin/projects/${id}`)

export const addProjectImage = async (id, image, altText) =>
  (await api.post(`/admin/projects/${id}/images`, toFormData({ image, alt_text: altText }))).data.data

export const removeProjectImage = (id, imageId) =>
  api.delete(`/admin/projects/${id}/images/${imageId}`)