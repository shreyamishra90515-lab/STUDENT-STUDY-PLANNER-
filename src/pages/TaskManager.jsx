import TaskForm from '../components/TaskForm'
import TaskList from '../components/TaskList'

function TaskManager() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold">Task Manager</h2>
        <p className="text-slate-500 dark:text-slate-400">Manage assignments, deadlines, and subjects.</p>
      </div>
      <TaskForm />
      <TaskList />
    </div>
  )
}

export default TaskManager
