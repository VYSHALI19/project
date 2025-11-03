import React from 'react'
import { AppContext } from '../context/AppContext'
import TaskCard from '../components/TaskCard'

export default function StudentDashboard() {
  const { projects } = React.useContext(AppContext)
  const assigned = projects.filter((p) => p.members && p.members.length > 0)

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Student Dashboard</h1>
      <div className="space-y-4">
        {assigned.map((p) => (
          <div key={p.id} className="bg-white p-4 rounded shadow">
            <h3 className="font-semibold">{p.title}</h3>
            <div className="mt-2 grid gap-2">
              {p.tasks.map((t) => (
                <TaskCard key={t.id} task={t} projectId={p.id} />
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
