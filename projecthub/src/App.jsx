import React from 'react'
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import { AppProvider, AppContext } from './context/AppContext'
import Login from './pages/Login'
import TeacherDashboard from './pages/TeacherDashboard'
import StudentDashboard from './pages/StudentDashboard'
import ProjectPage from './pages/ProjectPage'
import Navbar from './components/Navbar'
import Sidebar from './components/Sidebar'

function ProtectedRoute({ children, roleRequired }) {
  const { user } = React.useContext(AppContext)
  if (!user) return <Navigate to="/login" />
  if (roleRequired && user.role !== roleRequired) return <Navigate to="/login" />
  return children
}

export default function App() {
  return (
    <AppProvider>
      <Router>
        <div className="min-h-screen bg-gray-100 text-gray-900">
          <Navbar />
          <div className="flex">
            <Sidebar />
            <main className="flex-1 p-6">
              <Routes>
                <Route path="/login" element={<Login />} />
                <Route
                  path="/teacher"
                  element={<ProtectedRoute roleRequired="Teacher"><TeacherDashboard /></ProtectedRoute>}
                />
                <Route
                  path="/student"
                  element={<ProtectedRoute roleRequired="Student"><StudentDashboard /></ProtectedRoute>}
                />
                <Route
                  path="/projects/:id"
                  element={<ProtectedRoute><ProjectPage /></ProtectedRoute>}
                />
                <Route path="/" element={<Navigate to="/login" />} />
              </Routes>
            </main>
          </div>
        </div>
      </Router>
    </AppProvider>
  )
}
