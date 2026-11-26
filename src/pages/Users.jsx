import { useState } from 'react'
import { Search, UserRound } from 'lucide-react'
import PageShell from '../components/PageShell'
const users = [
 {name:'Alex Morgan',email:'alex@example.com',role:'Administrator',status:'Active'},
 {name:'Sarah Chen',email:'sarah@example.com',role:'Learner',status:'Active'},
 {name:'James Wilson',email:'james@example.com',role:'Learner',status:'Pending'},
 {name:'Emma Davis',email:'emma@example.com',role:'Learner',status:'Active'},
]
export default function UsersPage() {
 const [query,setQuery]=useState('')
 const filtered=users.filter(u=>`${u.name} ${u.email} ${u.role}`.toLowerCase().includes(query.toLowerCase()))
 return <PageShell title="Users" description="View learner accounts and workspace access.">
  <section className="surface management-panel"><div className="management-toolbar"><label className="local-search"><Search size={16}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search users..."/></label><span className="muted-count">{filtered.length} accounts</span></div>
  <div className="table-scroll"><table className="activity-table"><thead><tr><th>USER</th><th>EMAIL</th><th>ROLE</th><th>STATUS</th></tr></thead><tbody>{filtered.map(u=><tr key={u.email}><td><div className="learner-cell"><span className="learner-avatar"><UserRound size={15}/></span><strong>{u.name}</strong></div></td><td>{u.email}</td><td>{u.role}</td><td><span className={`status ${u.status==='Active'?'status-completed':'status-processing'}`}>{u.status}</span></td></tr>)}</tbody></table></div></section>
 </PageShell>
}
