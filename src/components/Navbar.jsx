import { useLocation } from 'react-router-dom'
import { Search, Bell, Sun, Moon } from 'lucide-react'

const pageNames = {
  '/admin': 'Overview',
  '/admin/vocabulary': 'Vocabulary',
  '/admin/grammar': 'Grammar Library',
  '/admin/ai-insights': 'AI Insights',
  '/admin/users': 'Users',
  '/admin/settings': 'Settings',
}

export default function Navbar({ dark, onToggleTheme }) {
  const { pathname } = useLocation()
  const active = pageNames[pathname] || 'Overview'
  return (
    <header className="topbar">
      <div className="breadcrumbs"><span>Workspace</span><span className="crumb-slash">/</span><strong>{active}</strong></div>
      <div className="top-actions">
        <label className="search-field">
          <Search size={17} /><input placeholder="Search..." aria-label="Search" /><kbd>⌘ K</kbd>
        </label>
        <button className="top-icon" aria-label="Notifications"><Bell size={19} /><i /></button>
        <span className="top-divider" />
        <button className="theme-toggle" onClick={onToggleTheme}
          aria-label={dark ? 'Switch to light mode' : 'Switch to night mode'}
          title={dark ? 'Switch to light mode' : 'Switch to night mode'}>
          {dark ? <Sun size={17} /> : <Moon size={17} />}
          <span>{dark ? 'Light mode' : 'Night mode'}</span>
        </button>
      </div>
    </header>
  )
}
