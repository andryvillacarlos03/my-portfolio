import { useEffect, useState } from 'react';
import { Navigate, NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom';
import { LayoutDashboard, FolderKanban, Wrench, User, GraduationCap, Mail, Settings, LogOut, Menu, X } from 'lucide-react';
import { getUser, logout } from '../../services/authService';

const links = [
  { to: '/admin/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/admin/projects', label: 'Projects', icon: FolderKanban },
  { to: '/admin/skills', label: 'Skills', icon: Wrench },
  { to: '/admin/profile', label: 'Profile', icon: User },
  { to: '/admin/journey', label: 'Journey', icon: GraduationCap },
  { to: '/admin/messages', label: 'Messages', icon: Mail },
  { to: '/admin/settings', label: 'Settings', icon: Settings },
];

export default function AdminLayout() {
  const [user, setUser] = useState(undefined); // undefined means still checking
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const title = links.find((l) => pathname.startsWith(l.to))?.label ?? 'Admin';

  useEffect(() => {
    getUser().then(setUser).catch(() => setUser(null));
  }, []);

  async function handleLogout() {
    try {
      await logout();
      navigate('/studio/login', { replace: true });
    } catch {
      window.alert('Could not log out. Try again.');
    }
  }

  if (user === undefined) return <p className="min-h-screen bg-[#050B1E] p-6 text-white">Loading…</p>;
  if (user === null) return <Navigate to="/studio/login" replace />;

  return (
    <div className="min-h-screen bg-[#050B1E] text-white">
      {open && <div className="fixed inset-0 z-20 bg-black/60 lg:hidden" onClick={() => setOpen(false)} />}

      <aside className={`fixed inset-y-0 left-0 z-30 flex w-64 flex-col border-r border-[#1E2A4A] bg-[#081028] p-4
        ${open ? '' : 'max-lg:invisible max-lg:-translate-x-full'}`}>
        <div className="flex items-center justify-between px-3 py-2">
          <span className="text-2xl font-extrabold">ANDRY.</span>
          <button className="lg:hidden" onClick={() => setOpen(false)} aria-label="Close menu"><X size={20} /></button>
        </div>

        <nav className="mt-6 space-y-1">
          {links.map(({ to, label, icon: Icon }) => (
            <NavLink key={to} to={to} onClick={() => setOpen(false)}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium
                ${isActive ? 'bg-[#2168FF] text-white' : 'text-[#94A3C3] hover:bg-[#0B1430] hover:text-white'}`}>
              <Icon size={18} /> {label}
            </NavLink>
          ))}
        </nav>
      </aside>

      <div className="lg:pl-64">
        <header className="sticky top-0 z-10 flex h-16 items-center gap-3 border-b border-[#1E2A4A] bg-[#050B1E] px-4 lg:px-8">
          <button className="lg:hidden" onClick={() => setOpen(true)} aria-label="Open menu"><Menu size={22} /></button>
          <h1 className="text-lg font-bold">{title}</h1>
          <span className="ml-auto text-sm text-[#94A3C3]">{user.username}</span>
          <button onClick={handleLogout}
            className="flex items-center gap-2 rounded-full border border-[#1E2A4A] px-4 py-2 text-sm hover:bg-[#0B1430]">
            <LogOut size={16} /> Log out
          </button>
        </header>

        <main className="p-4 lg:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}