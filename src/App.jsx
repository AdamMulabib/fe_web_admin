import { useState } from 'react'
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import Sidebar from './components/Sidebar'
import Navbar from './components/Navbar'
import Dashboard from './pages/Dashboard'
import Vocabulary from './pages/Vocabulary'
import Grammar from './pages/Grammar'
import AIInsights from './pages/AIInsights'
import UsersPage from './pages/Users'
import SettingsPage from './pages/Settings'
import MarketingHome from './marketing/MarketingHome'
import './App.css'
import Profile from './pages/Profile'

function AdminLayout() {
  const [dark, setDark] = useState(() => localStorage.getItem('englify-theme') === 'dark')
  function toggleTheme() {
    const next = !dark
    setDark(next)
    localStorage.setItem('englify-theme', next ? 'dark' : 'light')
  }
  return (
    <div className={`admin-shell ${dark ? 'theme-dark' : 'theme-light'}`}>
      <Sidebar />
      <div className="app-column">
        <Navbar dark={dark} onToggleTheme={toggleTheme} />
        <Routes>
          <Route index element={<Dashboard />} />
          <Route path="/admin/vocabulary" element={<Vocabulary />} />
          <Route path="/admin/grammar" element={<Grammar />} />
          <Route path="/admin/ai-insights" element={<AIInsights />} />
          <Route path="profile" element={<Profile />} />
          <Route path="/admin/users" element={<UsersPage />} />
          <Route path="/admin/settings" element={<SettingsPage />} />
        </Routes>
      </div>
    </div>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<MarketingHome />} />
        <Route path="/admin/*" element={<AdminLayout />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  )
}
