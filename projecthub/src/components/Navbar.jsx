import React from 'react'
import { AppContext } from '../context/AppContext'

export default function Navbar() {
  const { user, logout } = React.useContext(AppContext)
  return (
    <header className="bg-white shadow-sm">
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
        <div className="text-xl font-semibold">ProjectHub</div>
        <div className="flex items-center space-x-4">
          {user ? (
            <>
              <div className="text-sm">{user.name} — <span className="text-gray-500">{user.role}</span></div>
              <button
                onClick={() => logout()}
                className="px-3 py-1 rounded bg-red-500 text-white text-sm hover:opacity-90"
              >
                Logout
              </button>
            </>
          ) : (
            <div className="text-sm text-gray-500">Not signed in</div>
          )}
        </div>
      </div>
    </header>
  )
}
