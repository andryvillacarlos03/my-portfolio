import { BrowserRouter, Routes, Route } from 'react-router-dom'
import PublicLayout from './components/layout/PublicLayout'
import Home from './pages/Home'
import Login from './pages/Login'
import AdminLayout from './components/layout/AdminLayout';
import Dashboard from './pages/admin/Dashboard';
import ProjectManagement from './pages/admin/ProjectManagement';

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
          <Route path="projects" element={<ProjectManagement/>}/>
        </Route>
      </Routes>
    </BrowserRouter>
  )
}