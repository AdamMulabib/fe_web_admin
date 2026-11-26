import { useState } from 'react'
import { Search, Languages } from 'lucide-react'
import PageShell from '../components/PageShell'
const rules = [
 { title: 'Subject–verb agreement', level: 'A2', desc: 'A verb should agree with its subject in number and person.' },
 { title: 'Present perfect', level: 'B1', desc: 'Use have or has with the past participle for experiences and actions linked to the present.' },
 { title: 'Articles: a, an, the', level: 'A1', desc: 'Choose articles based on whether a noun is general, specific, and on its initial sound.' },
 { title: 'Conditional sentences', level: 'B2', desc: 'Use conditional structures to describe real or hypothetical situations and their results.' },
]
export default function Grammar() {
 const [query,setQuery]=useState('')
 const filtered=rules.filter(r=>`${r.title} ${r.desc} ${r.level}`.toLowerCase().includes(query.toLowerCase()))
 return <PageShell title="Grammar library" description="Review grammar topics and learning guidance.">
  <section className="surface management-panel"><div className="management-toolbar"><label className="local-search"><Search size={16}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search grammar topics..."/></label><span className="muted-count">{filtered.length} topics</span></div>
  <div className="grammar-grid">{filtered.map(r=><article className="grammar-card" key={r.title}><span className="row-icon"><Languages size={18}/></span><span className="pill">{r.level}</span><h2>{r.title}</h2><p>{r.desc}</p><span className="text-link">Grammar reference</span></article>)}</div></section>
 </PageShell>
}
