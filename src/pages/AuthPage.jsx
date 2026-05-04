import { useAppContext } from '../context/AppContext'
import { useNavigate } from 'react-router-dom'

function AuthPage() {
  const { setIsAuthenticated } = useAppContext()
  const navigate = useNavigate()

  const handleLogin = () => {
    setIsAuthenticated(true)
    navigate('/')
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-100 px-4 dark:bg-slate-950">
      <div className="w-full max-w-md rounded-2xl bg-white p-8 shadow-lg dark:bg-slate-900">
        <h2 className="text-2xl font-bold">Student Study Planner</h2>
        <p className="mt-2 text-slate-500 dark:text-slate-400">Demo login/signup UI</p>
        <div className="mt-6 space-y-4">
          <input className="w-full rounded-lg border border-slate-300 px-4 py-3 dark:border-slate-700 dark:bg-slate-800" placeholder="Email" />
          <input className="w-full rounded-lg border border-slate-300 px-4 py-3 dark:border-slate-700 dark:bg-slate-800" placeholder="Password" type="password" />
          <button onClick={handleLogin} className="w-full rounded-lg bg-teal-600 px-4 py-3 text-white">Login</button>
        </div>
      </div>
    </div>
  )
}

export default AuthPage
