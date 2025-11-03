import React from 'react'
import { AppContext } from '../context/AppContext'
import ProjectCard from '../components/ProjectCard'

export default function TeacherDashboard() {
  const { projects, addProject } = React.useContext(AppContext)

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Teacher Dashboard</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="p-4 bg-white rounded shadow">
          <h3 className="font-semibold">Quick Actions</h3>
          <p className="text-sm text-gray-500">Create projects, assign members, and track progress.</p>
        </div>
        <div className="p-4 bg-white rounded shadow col-span-2">
          <h3 className="font-semibold mb-3">All Projects</h3>
          <div className="space-y-3">
            {projects.map((p) => (
              <ProjectCard key={p.id} project={p} />
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
