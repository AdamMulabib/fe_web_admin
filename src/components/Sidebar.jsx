
import { useState, useRef, useEffect } from 'react'
import { NavLink, useNavigate } from 'react-router-dom'
import {
  LayoutDashboard, BookOpen, Languages, BrainCircuit, Users, Settings,
  ArrowUpRight, ChevronDown, UserRound, LogOut, X,
} from 'lucide-react'

const menu = [
  { label: 'Overview', path: '/admin', icon: LayoutDashboard, end: true },
  { label: 'Vocabulary', path: '/admin/vocabulary', icon: BookOpen },
  { label: 'Grammar Library', path: '/admin/grammar', icon: Languages },
  { label: 'AI Insights', path: '/admin/ai-insights', icon: BrainCircuit, tag: 'AI' },
  { label: 'Users', path: '/admin/users', icon: Users },
  { label: 'Settings', path: '/admin/settings', icon: Settings },
]

export default function Sidebar() {
  const navigate = useNavigate()
  const [profileOpen, setProfileOpen] = useState(false)
  const [logoutOpen, setLogoutOpen] = useState(false)
  const profileRef = useRef(null)

  useEffect(() => {
    function handleClickOutside(event) {
      if (profileRef.current && !profileRef.current.contains(event.target)) {
        setProfileOpen(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  return (
    <aside className="sidebar">
      <NavLink className="brand" to="/admin">
        <span className="brand-mark">e.</span>
        <span className="brand-copy">
          <strong>englify</strong>
          <small>LEARNING CONSOLE</small>
        </span>
      </NavLink>

      <div className="side-label">WORKSPACE</div>

      <nav className="side-nav">
        {menu.map(({ label, path, icon: Icon, tag, end }) => (
          <NavLink
            key={path}
            to={path}
            end={end}
            className={({ isActive }) =>
              `side-link ${isActive ? 'selected' : ''}`
            }
          >
            <Icon size={18} strokeWidth={1.8} />
            <span>{label}</span>
            {tag && <span className="nav-tag">{tag}</span>}
          </NavLink>
        ))}
      </nav>

      <div className="sidebar-note">
        <div className="note-icon">
          <BrainCircuit size={18} />
        </div>
        <strong>AI workspace</strong>
        <p>Monitor writing feedback and language model activity.</p>
        <button onClick={() => navigate('/admin/ai-insights')}>
          View insights <ArrowUpRight size={14} />
        </button>
      </div>

      <div className="sidebar-profile-wrapper" ref={profileRef}>
        {profileOpen && (
          <div className="sidebar-profile-menu">
            <div className="profile-menu-heading">
              <div>
                <strong>Administrator</strong>
                <span>Workspace owner</span>
              </div>
              <button
                type="button"
                className="profile-menu-close"
                aria-label="Close profile menu"
                onClick={() => setProfileOpen(false)}
              >
                <X size={16} />
              </button>
            </div>

            <div className="profile-menu-divider" />

            <button
              type="button"
              className="profile-menu-item"
              onClick={() => {
                setProfileOpen(false)
                navigate('/admin/profile')
              }}
            >
              <UserRound size={17} />
              <span>My Profile</span>
            </button>

            <button
              type="button"
              className="profile-menu-item logout-item"
              onClick={() => {
                setProfileOpen(false)
                setLogoutOpen(true)
              }}
            >
              <LogOut size={17} />
              <span>Logout</span>
            </button>
          </div>
        )}

        <button
          type="button"
          className={`sidebar-profile ${profileOpen ? 'profile-active' : ''}`}
          aria-expanded={profileOpen}
          onClick={() => setProfileOpen((open) => !open)}
        >
          <div className="profile-avatar">A</div>
          <div className="profile-copy">
            <strong>Administrator</strong>
            <span>Workspace owner</span>
          </div>
          <ChevronDown
            size={16}
            className={profileOpen ? 'profile-chevron-open' : ''}
          />
        </button>
      </div>

      {logoutOpen && (
        <div
          className="profile-confirm-backdrop"
          onClick={() => setLogoutOpen(false)}
        >
          <div
            className="profile-confirm-dialog"
            role="dialog"
            aria-modal="true"
            aria-labelledby="logout-title"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="logout-dialog-icon">
              <LogOut size={22} />
            </div>
            <h3 id="logout-title">Log out?</h3>
            <p>
              Are you sure you want to log out of the Englify admin panel?
            </p>
            <div className="logout-dialog-actions">
              <button
                type="button"
                className="subtle-button"
                onClick={() => setLogoutOpen(false)}
              >
                Cancel
              </button>
              <button
                type="button"
                className="logout-confirm-button"
                onClick={() => {
                  setLogoutOpen(false)
                  window.alert(
                    'Logout belum terhubung ke sistem autentikasi.'
                  )
                }}
              >
                Log out
              </button>
            </div>
          </div>
        </div>
      )}
    </aside>
  )
}
