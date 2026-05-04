import StatCard from '../components/StatCard'
import StudyChart from '../components/StudyChart'
import { useAppContext } from '../context/AppContext'

function Dashboard() {
  const { tasks } = useAppContext()
  const completed = tasks.filter((task) => task.completed).length

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold">Dashboard</h2>
        <p className="text-slate-500 dark:text-slate-400">Track your study progress and productivity.</p>
      </div>
      <div className="grid gap-4 md:grid-cols-3">
        <StatCard title="Total Tasks" value={tasks.length} subtitle="All planned study tasks" />
        <StatCard title="Completed" value={completed} subtitle="Finished tasks this week" />
        <StatCard title="Focus Rate" value="82%" subtitle="Based on session consistency" />
      </div>
      <StudyChart />
    </div>
  )
}

export default Dashboard
