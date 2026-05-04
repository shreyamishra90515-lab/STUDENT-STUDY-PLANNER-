import { useAppContext } from '../context/AppContext'

function TaskList() {
  const {
    filteredTasks,
    toggleTaskStatus,
    deleteTask,
    searchTerm,
    setSearchTerm,
    filterPriority,
    setFilterPriority,
    sortBy,
    setSortBy,
  } = useAppContext()

  return (
    <div className="rounded-2xl bg-white p-5 shadow-sm dark:bg-slate-900">
      <div className="mb-4 grid gap-3 md:grid-cols-4">
        <input
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          placeholder="Search by title or subject"
          className="rounded-lg border border-slate-300 px-3 py-2 dark:border-slate-700 dark:bg-slate-800"
        />
        <select value={filterPriority} onChange={(e) => setFilterPriority(e.target.value)} className="rounded-lg border border-slate-300 px-3 py-2 dark:border-slate-700 dark:bg-slate-800">
          <option value="all">All priorities</option>
          <option value="high">High</option>
          <option value="medium">Medium</option>
          <option value="low">Low</option>
        </select>
        <select value={sortBy} onChange={(e) => setSortBy(e.target.value)} className="rounded-lg border border-slate-300 px-3 py-2 dark:border-slate-700 dark:bg-slate-800">
          <option value="dueDate">Sort by due date</option>
          <option value="priority">Sort by priority</option>
          <option value="newest">Sort by newest</option>
        </select>
      </div>
      <div className="space-y-3">
        {filteredTasks.map((task) => (
          <div key={task.id} className="flex flex-col gap-3 rounded-xl border border-slate-200 p-4 dark:border-slate-800 md:flex-row md:items-center md:justify-between">
            <div>
              <h3 className={`font-semibold ${task.completed ? 'line-through text-slate-400' : ''}`}>{task.title}</h3>
              <p className="text-sm text-slate-500">{task.subject} • {task.priority} • Due {task.dueDate}</p>
            </div>
            <div className="flex gap-2">
              <button onClick={() => toggleTaskStatus(task.id)} className="rounded-lg bg-emerald-600 px-3 py-2 text-sm text-white">Toggle</button>
              <button onClick={() => deleteTask(task.id)} className="rounded-lg bg-rose-600 px-3 py-2 text-sm text-white">Delete</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default TaskList
