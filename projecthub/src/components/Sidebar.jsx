import React from 'react'
import { Link } from 'react-router-dom'
import { AppContext } from '../context/AppContext'

export default function Sidebar() {
  const { user } = React.useContext(AppContext)
  return (
    <aside className="w-64 bg-gray-50 border-r hidden md:block">
      <nav className="p-4">
        <Link className="block py-2 px-3 rounded hover:bg-white" to={user?.role === 'Teacher' ? '/teacher' : '/student'}>Dashboard</Link>
        <Link className="block py-2 px-3 rounded hover:bg-white" to="/">Projects</Link>
        <Link className="block py-2 px-3 rounded hover:bg-white" to="/">Settings</Link>
      </nav>
    </aside>
  )
}
