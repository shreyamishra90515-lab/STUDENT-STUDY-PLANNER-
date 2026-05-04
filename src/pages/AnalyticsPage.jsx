import StudyChart from '../components/StudyChart'

function AnalyticsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold">Analytics</h2>
        <p className="text-slate-500 dark:text-slate-400">Visual study insights with charts.</p>
      </div>
      <StudyChart />
    </div>
  )
}

export default AnalyticsPage
