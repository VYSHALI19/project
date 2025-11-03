import React from 'react'
import { AppContext } from '../context/AppContext'

const statusColors = {
  'To-Do': 'bg-gray-200 text-gray-800',
  'In Progress': 'bg-blue-100 text-blue-800',
  'Done': 'bg-green-100 text-green-800',
}

export default function TaskCard({ task, projectId }) {
  const { updateTask, deleteTask } = React.useContext(AppContext)

  function cycleStatus() {
    const order = ['To-Do', 'In Progress', 'Done']
    const next = order[(order.indexOf(task.status) + 1) % order.length]
    updateTask(projectId, task.id, { status: next })
  }

  return (
    <div className="flex items-center justify-between bg-white p-3 rounded shadow-sm">
      <div>
        <div className="font-medium">{task.title}</div>
        <div className={`text-xs inline-block px-2 py-1 rounded ${statusColors[task.status] || statusColors['To-Do']}`}>{task.status}</div>
      </div>
      <div className="flex items-center gap-2">
        <button onClick={cycleStatus} className="px-2 py-1 bg-blue-500 text-white rounded text-sm">Next</button>
        <button onClick={()=>deleteTask(projectId, task.id)} className="px-2 py-1 bg-red-500 text-white rounded text-sm">Delete</button>
      </div>
    </div>
  )
}
