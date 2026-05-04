import { useState } from 'react'
import { useAppContext } from '../context/AppContext'

function TaskForm() {
  const { addTask } = useAppContext()
  const [formData, setFormData] = useState({
    title: '',
    subject: '',
    priority: 'medium',
    dueDate: '',
    completed: false,
  })

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!formData.title || !formData.subject || !formData.dueDate) return
    addTask(formData)
    setFormData({ title: '', subject: '', priority: 'medium', dueDate: '', completed: false })
  }

  return (
    <form onSubmit={handleSubmit} className="grid gap-3 rounded-2xl bg-white p-5 shadow-sm dark:bg-slate-900 md:grid-cols-4">
      <input className="rounded-lg border border-slate-300 px-3 py-2 dark:border-slate-700 dark:bg-slate-800" placeholder="Task title" value={formData.title} onChange={(e) => setFormData({ ...formData, title: e.target.value })} />
      <input className="rounded-lg border border-slate-300 px-3 py-2 dark:border-slate-700 dark:bg-slate-800" placeholder="Subject" value={formData.subject} onChange={(e) => setFormData({ ...formData, subject: e.target.value })} />
      <select className="rounded-lg border border-slate-300 px-3 py-2 dark:border-slate-700 dark:bg-slate-800" value={formData.priority} onChange={(e) => setFormData({ ...formData, priority: e.target.value })}>
        <option value="high">High</option>
        <option value="medium">Medium</option>
        <option value="low">Low</option>
      </select>
      <div className="flex gap-2">
        <input type="date" className="w-full rounded-lg border border-slate-300 px-3 py-2 dark:border-slate-700 dark:bg-slate-800" value={formData.dueDate} onChange={(e) => setFormData({ ...formData, dueDate: e.target.value })} />
        <button className="rounded-lg bg-teal-600 px-4 py-2 text-white">Add</button>
      </div>
    </form>
  )
}

export default TaskForm
