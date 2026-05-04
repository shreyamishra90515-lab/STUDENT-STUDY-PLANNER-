import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { initialTasks, initialNotes, chartData } from '../data/mockData'

const AppContext = createContext()

export function AppProvider({ children }) {
  const [isAuthenticated, setIsAuthenticated] = useState(true)
  const [darkMode, setDarkMode] = useState(false)
  const [tasks, setTasks] = useState(initialTasks)
  const [notes] = useState(initialNotes)
  const [analytics] = useState(chartData)
  const [searchTerm, setSearchTerm] = useState('')
  const [filterPriority, setFilterPriority] = useState('all')
  const [sortBy, setSortBy] = useState('dueDate')

  useEffect(() => {
    document.documentElement.classList.toggle('dark', darkMode)
  }, [darkMode])

  const addTask = (task) => {
    setTasks((prev) => [{ ...task, id: Date.now() }, ...prev])
  }

  const toggleTaskStatus = (id) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    )
  }

  const deleteTask = (id) => {
    setTasks((prev) => prev.filter((task) => task.id !== id))
  }

  const filteredTasks = useMemo(() => {
    const filtered = tasks.filter((task) => {
      const matchesSearch = task.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        task.subject.toLowerCase().includes(searchTerm.toLowerCase())
      const matchesPriority = filterPriority === 'all' || task.priority === filterPriority
      return matchesSearch && matchesPriority
    })

    return [...filtered].sort((a, b) => {
      if (sortBy === 'priority') return a.priority.localeCompare(b.priority)
      if (sortBy === 'newest') return b.id - a.id
      return new Date(a.dueDate) - new Date(b.dueDate)
    })
  }, [tasks, searchTerm, filterPriority, sortBy])

  const value = {
    isAuthenticated,
    setIsAuthenticated,
    darkMode,
    setDarkMode,
    tasks,
    notes,
    analytics,
    searchTerm,
    setSearchTerm,
    filterPriority,
    setFilterPriority,
    sortBy,
    setSortBy,
    addTask,
    toggleTaskStatus,
    deleteTask,
    filteredTasks,
  }

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}

export function useAppContext() {
  return useContext(AppContext)
}
