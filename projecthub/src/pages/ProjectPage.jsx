import React, { useState } from 'react'
import { useParams } from 'react-router-dom'
import { AppContext } from '../context/AppContext'
import TaskCard from '../components/TaskCard'

export default function ProjectPage() {
  const { id } = useParams()
  const { projects, addTask, updateProject, deleteProject } = React.useContext(AppContext)
  const project = projects.find((p) => p.id === id)
  const [taskTitle, setTaskTitle] = useState('')

  if (!project) return <div>Project not found</div>

  function handleAddTask(e) {
    e.preventDefault()
    if (!taskTitle) return
    addTask(project.id, { title: taskTitle, status: 'To-Do' })
    setTaskTitle('')
  }

  return (
    <div>
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">{project.title}</h1>
        <div className="text-sm text-gray-500">{project.startDate} — {project.endDate}</div>
      </div>
      <p className="text-gray-600 mt-2">{project.description}</p>

      <div className="mt-6">
        <h3 className="font-semibold">Tasks</h3>
        <form onSubmit={handleAddTask} className="flex gap-2 mt-3">
          <input value={taskTitle} onChange={(e)=>setTaskTitle(e.target.value)} className="flex-1 border rounded px-3 py-2" placeholder="New task title" />
          <button className="px-3 py-2 bg-blue-600 text-white rounded">Add</button>
        </form>
        <div className="mt-4 space-y-2">
          {project.tasks.map((t) => (
            <TaskCard key={t.id} task={t} projectId={project.id} />
          ))}
        </div>
      </div>
    </div>
  )
}
