import React from 'react'
import { Link } from 'react-router-dom'

function progressFromTasks(tasks = []) {
  if (!tasks.length) return 0
  const done = tasks.filter((t) => t.status === 'Done').length
  return Math.round((done / tasks.length) * 100)
}

export default function ProjectCard({ project }) {
  const progress = progressFromTasks(project.tasks)
  return (
    <div className="bg-white p-4 rounded shadow flex justify-between items-center">
      <div>
        <Link to={`/projects/${project.id}`} className="font-semibold text-lg hover:underline">{project.title}</Link>
        <div className="text-sm text-gray-500">{project.startDate} — {project.endDate}</div>
      </div>
      <div className="w-48">
        <div className="text-sm text-gray-600 mb-1">Progress: {progress}%</div>
        <div className="w-full h-3 bg-gray-200 rounded">
          <div className="h-3 bg-gradient-to-r from-blue-400 to-green-400 rounded" style={{ width: `${progress}%` }} />
        </div>
      </div>
    </div>
  )
}
