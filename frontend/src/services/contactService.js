import axios from 'axios'

export function sendMessage(values) {

  return axios.post(`${import.meta.env.VITE_API_BASE_URL}/contact`, values, {
    headers: { Accept: 'application/json' },
  })
  
}