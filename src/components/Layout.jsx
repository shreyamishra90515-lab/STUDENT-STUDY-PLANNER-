import { NavLink, Outlet } from 'react-router-dom'
import { BookOpen, Calendar, ChartColumn, FileText, LayoutDashboard, Settings, SquareCheckBig, Moon, Sun } from 'lucide-react'
import { useAppContext } from '../context/AppContext'

const links = [
  { to: '/', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/study-sessions', label: 'Study Sessions', icon: BookOpen },
  { to: '/tasks', label: 'Tasks', icon: SquareCheckBig },
  { to: '/notes', label: 'Notes', icon: FileText },
  { to: '/calendar', label: 'Calendar', icon: Calendar },
  { to: '/analytics', label: 'Analytics', icon: ChartColumn },
  { to: '/settings', label: 'Settings', icon: Settings },
]

function Layout() {
  const { darkMode, setDarkMode } = useAppContext()

  return (
    <div className="min-h-screen bg-slate-100 dark:bg-slate-950">
      <div className="grid min-h-screen lg:grid-cols-[260px_1fr]">
        <aside className="border-r border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
          <div className="mb-8 flex items-center justify-between">
            <h1 className="text-xl font-bold text-teal-700 dark:text-teal-400">Study Planner</h1>
            <button
              onClick={() => setDarkMode(!darkMode)}
              className="rounded-full bg-slate-200 p-2 dark:bg-slate-800"
            >
              {darkMode ? <Sun size={18} /> : <Moon size={18} />}
            </button>
          </div>
          <nav className="space-y-2">
            {links.map(({ to, label, icon: Icon }) => (
              <NavLink
                key={to}
                to={to}
                end={to === '/'}
                className={({ isActive }) =>
                  `flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition ${
                    isActive
                      ? 'bg-teal-600 text-white'
                      : 'text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800'
                  }`
                }
              >
                <Icon size={18} />
                {label}
              </NavLink>
            ))}
          </nav>
        </aside>
        <main className="p-4 md:p-6">
          <Outlet />
        </main>
      </div>
    </div>
  )
}

export default Layout
