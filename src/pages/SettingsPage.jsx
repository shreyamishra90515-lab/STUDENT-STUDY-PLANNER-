import { useAppContext } from '../context/AppContext'

function SettingsPage() {
  const { darkMode, setDarkMode, setIsAuthenticated } = useAppContext()

  return (
    <div className="rounded-2xl bg-white p-6 shadow-sm dark:bg-slate-900">
      <h2 className="text-2xl font-bold">Settings</h2>
      <div className="mt-4 flex flex-col gap-4">
        <button onClick={() => setDarkMode(!darkMode)} className="w-fit rounded-lg bg-teal-600 px-4 py-2 text-white">
          Toggle Theme
        </button>
        <button onClick={() => setIsAuthenticated(false)} className="w-fit rounded-lg bg-rose-600 px-4 py-2 text-white">
          Logout
        </button>
      </div>
    </div>
  )
}

export default SettingsPage
