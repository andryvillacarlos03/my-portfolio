import { BrowserRouter, Routes, Route } from 'react-router-dom'
import PublicLayout from './components/layout/PublicLayout'
import AdminLayout from './components/layout/AdminLayout'
import Home from './pages/Home'
import Login from './pages/Login'
import Dashboard from './pages/admin/Dashboard'
import ProjectManagement from './pages/admin/projects/ProjectManagement'
import ProjectCreate from './pages/admin/projects/ProjectCreate'
import ProjectEdit from './pages/admin/projects/ProjectEdit'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<PublicLayout />}>
          <Route path="/" element={<Home />} />
        </Route>

        <Route
          path="/studio/login"
          element={<Login onSuccess={() => window.location.assign('/admin/dashboard')} />}
        />

          <Route path="/admin" element={<AdminLayout />}>
            <Route path="dashboard" element={<Dashboard />} />
            <Route path="projects" element={<ProjectManagement />} />
            <Route path="projects/create" element={<ProjectCreate />} />
            <Route path="projects/:id/edit" element={<ProjectEdit />} />
          </Route>

      </Routes>
    </BrowserRouter>
  )
}