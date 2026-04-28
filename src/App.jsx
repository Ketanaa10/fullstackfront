import { useState, useEffect } from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import Login from './pages/Login'
import Signup from './pages/Signup'
import Home from './pages/Home'
import UserDashboard from './pages/UserDashboard'
import AdminDashboard from './pages/AdminDashboard'
import './App.css'

export default function App() {
  const [user, setUser] = useState(null)

  useEffect(() => {
    const saved = localStorage.getItem('mindbloom_user')
    if (saved) setUser(JSON.parse(saved))
  }, [])

  const login = (email, password) => {
    const users = JSON.parse(localStorage.getItem('mindbloom_users') || '[]')
    const found = users.find(u => u.email === email && u.password === password)
    if (found) {
      setUser(found)
      localStorage.setItem('mindbloom_user', JSON.stringify(found))
      return { success: true, role: found.role }
    }
    return { success: false, message: 'Invalid credentials' }
  }

  const signup = (name, email, password) => {
    const users = JSON.parse(localStorage.getItem('mindbloom_users') || '[]')
    if (users.find(u => u.email === email)) {
      return { success: false, message: 'Email already exists' }
    }
    const newUser = { id: Date.now(), name, email, password, role: 'user' }
    users.push(newUser)
    localStorage.setItem('mindbloom_users', JSON.stringify(users))
    setUser(newUser)
    localStorage.setItem('mindbloom_user', JSON.stringify(newUser))
    return { success: true }
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem('mindbloom_user')
  }

  // Initialize demo users if not exist
  useEffect(() => {
    if (!localStorage.getItem('mindbloom_users')) {
      const demoUsers = [
        { id: 1, name: 'Dr. Smith', email: 'admin@mindbloom.com', password: 'admin123', role: 'admin' },
        { id: 2, name: 'John Doe', email: 'user@mindbloom.com', password: 'user123', role: 'user' }
      ]
      localStorage.setItem('mindbloom_users', JSON.stringify(demoUsers))
    }
    if (!localStorage.getItem('mindbloom_articles')) {
      localStorage.setItem('mindbloom_articles', JSON.stringify([]))
    }
    if (!localStorage.getItem('mindbloom_exercises')) {
      localStorage.setItem('mindbloom_exercises', JSON.stringify([]))
    }
    if (!localStorage.getItem('mindbloom_sessions')) {
      localStorage.setItem('mindbloom_sessions', JSON.stringify([]))
    }
  }, [])

  return (
    <Routes>
      <Route path="/" element={user ? <Navigate to={user.role === 'admin' ? '/admin' : '/dashboard'} /> : <Home />} />
      <Route path="/login" element={<Login onLogin={login} />} />
      <Route path="/signup" element={<Signup onSignup={signup} />} />
      <Route path="/dashboard" element={user ? <UserDashboard user={user} onLogout={logout} /> : <Navigate to="/login" />} />
      <Route path="/admin" element={user?.role === 'admin' ? <AdminDashboard user={user} onLogout={logout} /> : <Navigate to="/login" />} />
    </Routes>
  )
}