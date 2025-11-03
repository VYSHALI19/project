import React, { createContext, useState, useEffect } from 'react'

export const AppContext = createContext()

const initialProjects = [
  {
    id: 'p1',
    title: 'Sample Project: Website Redesign',
    description: 'Redesign the landing page and update branding.',
    startDate: '2025-10-01',
    endDate: '2025-12-01',
    members: ['Alice', 'Bob'],
    tasks: [
      { id: 't1', title: 'Wireframes', status: 'Done' },
      { id: 't2', title: 'Design mockups', status: 'In Progress' },
      { id: 't3', title: 'Implement responsive layout', status: 'To-Do' },
    ],
  },
]

const LOCAL_KEY = 'projecthub_v1'

export function AppProvider({ children }) {
  const [user, setUser] = useState(null) // { name, role }
  const [projects, setProjects] = useState([])

  // load from localStorage
  useEffect(() => {
    try {
      const raw = localStorage.getItem(LOCAL_KEY)
      if (raw) {
        const parsed = JSON.parse(raw)
        setProjects(parsed.projects || [])
      } else {
        setProjects(initialProjects)
      }
    } catch (e) {
      console.error('Failed to parse localStorage', e)
      setProjects(initialProjects)
    }
  }, [])

  // persist projects
  useEffect(() => {
    const payload = { projects }
    localStorage.setItem(LOCAL_KEY, JSON.stringify(payload))
  }, [projects])

  // Auth simulation
  function login(name, role) {
    const newUser = { name, role }
    setUser(newUser)
    localStorage.setItem('projecthub_user', JSON.stringify(newUser))
  }

  function logout() {
    setUser(null)
    localStorage.removeItem('projecthub_user')
    // reset projects to initial state for demo (or keep persisted projects?) we'll keep persisted projects
  }

  useEffect(() => {
    try {
      const raw = localStorage.getItem('projecthub_user')
      if (raw) setUser(JSON.parse(raw))
    } catch {}
  }, [])

  // Project CRUD
  function addProject(project) {
    setProjects((p) => [{ ...project, id: 'p' + Date.now() }, ...p])
  }
  function updateProject(id, updates) {
    setProjects((p) => p.map((pr) => (pr.id === id ? { ...pr, ...updates } : pr)))
  }
  function deleteProject(id) {
    setProjects((p) => p.filter((pr) => pr.id !== id))
  }

  // Task CRUD
  function addTask(projectId, task) {
    setProjects((p) =>
      p.map((pr) => (pr.id === projectId ? { ...pr, tasks: [{ ...task, id: 't' + Date.now() }, ...(pr.tasks || [])] } : pr)),
    )
  }
  function updateTask(projectId, taskId, updates) {
    setProjects((p) =>
      p.map((pr) =>
        pr.id === projectId
          ? { ...pr, tasks: pr.tasks.map((t) => (t.id === taskId ? { ...t, ...updates } : t)) }
          : pr,
      ),
    )
  }
  function deleteTask(projectId, taskId) {
    setProjects((p) => p.map((pr) => (pr.id === projectId ? { ...pr, tasks: pr.tasks.filter((t) => t.id !== taskId) } : pr)))
  }

  return (
    <AppContext.Provider
      value={{ user, login, logout, projects, addProject, updateProject, deleteProject, addTask, updateTask, deleteTask }}
    >
      {children}
    </AppContext.Provider>
  )
}
