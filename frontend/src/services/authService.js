import api from './api';

export async function login(credentials) {

  const root = import.meta.env.VITE_API_URL.replace(/\/api\/?$/, '');
  await api.get('/sanctum/csrf-cookie', { baseURL: root });

  const response = await api.post('/admin/login', credentials);
  return response.data;
}

export async function getUser() {
  const response = await api.get('/user');
  return response.data;
}

export async function logout() {
  await api.post('/admin/logout');
}