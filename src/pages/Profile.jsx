
import { useState } from 'react'
import {
  UserRound,
  Mail,
  Phone,
  ShieldCheck,
  CalendarDays,
  Pencil,
  Camera,
  LockKeyhole,
  Bell,
  Save,
  X,
  CheckCircle2,
} from 'lucide-react'

const initialProfile = {
  name: 'Administrator',
  email: 'admin@englify.com',
  phone: '',
  role: 'Workspace owner',
  bio: 'Managing the Englify learning platform.',
}

export default function Profile() {
  const [profile, setProfile] = useState(initialProfile)
  const [editing, setEditing] = useState(false)
  const [saved, setSaved] = useState(false)

  function handleChange(event) {
    const { name, value } = event.target
    setProfile((current) => ({ ...current, [name]: value }))
    setSaved(false)
  }

  function handleCancel() {
    setProfile(initialProfile)
    setEditing(false)
    setSaved(false)
  }

  function handleSave(event) {
    event.preventDefault()
    setEditing(false)
    setSaved(true)
  }

  return (
    <main className="workspace">
      <section className="page-heading">
        <div>
          <div className="overline">ACCOUNT MANAGEMENT</div>
          <h1>My profile</h1>
          <p>Manage your personal information and account preferences.</p>
        </div>

        {!editing && (
          <button
            className="profile-edit-button"
            onClick={() => {
              setEditing(true)
              setSaved(false)
            }}
          >
            <Pencil size={15} />
            Edit profile
          </button>
        )}
      </section>

      {saved && (
        <div className="profile-success">
          <CheckCircle2 size={17} />
          Profile updated for this session.
        </div>
      )}

      <section className="profile-page-grid">
        <aside className="profile-card">
          <div className="profile-card-cover">
            <span className="profile-cover-mark">e.</span>
          </div>

          <div className="profile-card-content">
            <div className="profile-photo-wrap">
              <div className="profile-photo">
                <UserRound size={39} strokeWidth={1.5} />
              </div>
              <span className="profile-photo-status" />
              <button
                type="button"
                className="profile-camera-button"
                title="Profile picture (coming soon)"
                onClick={() =>
                  window.alert('Upload foto profil belum tersedia.')
                }
              >
                <Camera size={14} />
              </button>
            </div>

            <h2>{profile.name || 'Your name'}</h2>
            <p className="profile-role-text">{profile.role}</p>

            <div className="profile-account-badge">
              <ShieldCheck size={14} />
              Administrator
            </div>

            <div className="profile-card-divider" />

            <div className="profile-info-line">
              <Mail size={16} />
              <span>{profile.email}</span>
            </div>

            <div className="profile-info-line">
              <CalendarDays size={16} />
              <span>Englify workspace</span>
            </div>

            <div className="profile-card-footer">
              <span className="profile-status-dot" />
              Account active
            </div>
          </div>
        </aside>

        <div className="profile-content-column">
          <section className="profile-panel">
            <div className="profile-panel-heading">
              <div className="profile-heading-icon">
                <UserRound size={18} />
              </div>
              <div>
                <h2>Personal information</h2>
                <p>Update the information associated with your account.</p>
              </div>
            </div>

            <form onSubmit={handleSave}>
              <div className="profile-fields-grid">
                <label className="profile-field">
                  Full name
                  <input
                    name="name"
                    value={profile.name}
                    onChange={handleChange}
                    disabled={!editing}
                    placeholder="Enter your full name"
                    required
                  />
                </label>

                <label className="profile-field">
                  Email address
                  <input
                    type="email"
                    name="email"
                    value={profile.email}
                    onChange={handleChange}
                    disabled={!editing}
                    placeholder="Enter your email"
                    required
                  />
                </label>

                <label className="profile-field">
                  Phone number
                  <div className="profile-input-with-icon">
                    <Phone size={16} />
                    <input
                      type="tel"
                      name="phone"
                      value={profile.phone}
                      onChange={handleChange}
                      disabled={!editing}
                      placeholder="Add phone number"
                    />
                  </div>
                </label>

                <label className="profile-field">
                  Role
                  <input value={profile.role} disabled readOnly />
                </label>

                <label className="profile-field profile-field-wide">
                  About
                  <textarea
                    name="bio"
                    value={profile.bio}
                    onChange={handleChange}
                    disabled={!editing}
                    rows={4}
                    placeholder="Write a short introduction"
                  />
                </label>
              </div>

              {editing && (
                <div className="profile-form-footer">
                  <span>Changes are currently saved in this session only.</span>
                  <div>
                    <button
                      type="button"
                      className="profile-cancel-button"
                      onClick={handleCancel}
                    >
                      <X size={15} />
                      Cancel
                    </button>
                    <button type="submit" className="profile-save-button">
                      <Save size={15} />
                      Save changes
                    </button>
                  </div>
                </div>
              )}
            </form>
          </section>

          <section className="profile-panel">
            <div className="profile-panel-heading">
              <div className="profile-heading-icon">
                <ShieldCheck size={18} />
              </div>
              <div>
                <h2>Account & security</h2>
                <p>Manage your account access and preferences.</p>
              </div>
            </div>

            <div className="profile-option-row">
              <div className="profile-option-icon">
                <LockKeyhole size={18} />
              </div>
              <div className="profile-option-copy">
                <strong>Password & security</strong>
                <p>Keep your account secure.</p>
              </div>
              <span className="profile-coming-soon">Coming soon</span>
            </div>

            <div className="profile-option-row">
              <div className="profile-option-icon">
                <Bell size={18} />
              </div>
              <div className="profile-option-copy">
                <strong>Notifications</strong>
                <p>Manage your notification preferences.</p>
              </div>
              <span className="profile-coming-soon">Coming soon</span>
            </div>
          </section>
        </div>
      </section>

      <footer className="page-footer">
        <span>Englify · Learning Console</span>
        <span>My profile · Sample data</span>
      </footer>
    </main>
  )
}
