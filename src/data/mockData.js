export const initialTasks = [
  { id: 1, title: 'Prepare DSA revision', subject: 'Programming', priority: 'high', dueDate: '2026-05-05', completed: false },
  { id: 2, title: 'Complete DBMS notes', subject: 'Database', priority: 'medium', dueDate: '2026-05-07', completed: true },
  { id: 3, title: 'React routing practice', subject: 'Web Dev', priority: 'high', dueDate: '2026-05-09', completed: false },
  { id: 4, title: 'Cybersecurity lab report', subject: 'Security', priority: 'low', dueDate: '2026-05-10', completed: false },
]

export const initialNotes = Array.from({ length: 20 }, (_, i) => ({
  id: i + 1,
  title: `Study Resource ${i + 1}`,
  category: i % 2 === 0 ? 'JavaScript' : 'React',
  description: 'Useful notes and quick revision material for students.',
}))

export const chartData = [
  { name: 'Mon', studyHours: 2, completedTasks: 1 },
  { name: 'Tue', studyHours: 3, completedTasks: 2 },
  { name: 'Wed', studyHours: 4, completedTasks: 2 },
  { name: 'Thu', studyHours: 2.5, completedTasks: 1 },
  { name: 'Fri', studyHours: 5, completedTasks: 3 },
  { name: 'Sat', studyHours: 4.5, completedTasks: 4 },
  { name: 'Sun', studyHours: 3.5, completedTasks: 2 },
]
