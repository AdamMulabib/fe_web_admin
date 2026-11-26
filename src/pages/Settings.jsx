import { useState } from 'react'
import { Save, UserRound, Bell, ShieldCheck } from 'lucide-react'
import PageShell from '../components/PageShell'
export default function SettingsPage() {
 const [name,setName]=useState('Administrator')
 const [email,setEmail]=useState('admin@englify.app')
 const [notifications,setNotifications]=useState(true)
 const [saved,setSaved]=useState(false)
 function submit(e){e.preventDefault();setSaved(true)}
 return <PageShell title="Settings" description="Manage workspace profile and preferences.">
  <form className="surface settings-panel" onSubmit={submit}><section className="settings-section"><div className="settings-section-icon"><UserRound size={18}/></div><div className="settings-section-body"><h2>Workspace profile</h2><p>Basic details for the administrator account.</p><label className="field-label">Display name<input value={name} onChange={e=>{setName(e.target.value);setSaved(false)}}/></label><label className="field-label">Email address<input type="email" value={email} onChange={e=>{setEmail(e.target.value);setSaved(false)}}/></label></div></section>
  <section className="settings-section"><div className="settings-section-icon"><Bell size={18}/></div><div className="settings-section-body"><h2>Notifications</h2><p>Choose whether to show workspace notification preferences.</p><label className="switch-row"><span>Enable notifications</span><input type="checkbox" checked={notifications} onChange={e=>setNotifications(e.target.checked)}/></label></div></section>
  <section className="settings-section"><div className="settings-section-icon"><ShieldCheck size={18}/></div><div className="settings-section-body"><h2>Privacy and security</h2><p>Authentication and role permissions can be connected when the backend is ready.</p></div></section>
  <div className="settings-actions"><span className="save-message">{saved?'Changes saved for this preview.':''}</span><button className="primary-button" type="submit"><Save size={15}/> Save changes</button></div></form>
 </PageShell>
}
