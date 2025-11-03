import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { AppContext } from '../context/AppContext'

export default function Login() {
  const navigate = useNavigate()
  const { login } = React.useContext(AppContext)
  const [name, setName] = useState('')
  const [role, setRole] = useState('Student')

  function handleSubmit(e) {
    e.preventDefault()
    if (!name) return alert('Please enter a name')
    login(name, role)
    if (role === 'Teacher') navigate('/teacher')
    else navigate('/student')
  }

  return (
    <div className="max-w-md mx-auto bg-white p-6 rounded shadow">
      <h2 className="text-2xl font-semibold mb-4">Sign In / Sign Up</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <input className="w-full border rounded px-3 py-2" placeholder="Your name" value={name} onChange={(e) => setName(e.target.value)} />
        <div>
          <label className="mr-3">Role:</label>
          <label className="mr-3"><input type="radio" checked={role==='Student'} onChange={()=>setRole('Student')} /> Student</label>
          <label><input type="radio" checked={role==='Teacher'} onChange={()=>setRole('Teacher')} /> Teacher</label>
        </div>
        <div className="flex justify-end">
          <button className="bg-blue-600 text-white px-4 py-2 rounded">Enter</button>
        </div>
      </form>
    </div>
  )
}
