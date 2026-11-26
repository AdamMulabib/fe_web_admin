import { useState } from 'react'
import { Plus, Search, BookOpen } from 'lucide-react'
import PageShell from '../components/PageShell'
const initialWords = [
 { word: 'Abundant', meaning: 'Existing in large quantities; plentiful.', level: 'B1', category: 'General' },
 { word: 'Acquire', meaning: 'To gain or obtain something.', level: 'B1', category: 'Academic' },
 { word: 'Fluent', meaning: 'Able to express oneself easily and accurately.', level: 'B2', category: 'Communication' },
]
export default function Vocabulary() {
 const [query, setQuery] = useState('')
 const [words, setWords] = useState(initialWords)
 const [word, setWord] = useState('')
 const [meaning, setMeaning] = useState('')
 const filtered = words.filter(x => `${x.word} ${x.meaning} ${x.category}`.toLowerCase().includes(query.toLowerCase()))
 function addWord(e) { e.preventDefault(); if (!word.trim() || !meaning.trim()) return; setWords([...words, { word: word.trim(), meaning: meaning.trim(), level: 'A2', category: 'General' }]); setWord(''); setMeaning('') }
 return <PageShell title="Vocabulary library" description="Manage the words available for learners.">
  <section className="surface management-panel"><div className="management-toolbar"><label className="local-search"><Search size={16}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search vocabulary..."/></label><span className="muted-count">{filtered.length} words</span></div>
  <form className="inline-add-form" onSubmit={addWord}><input value={word} onChange={e=>setWord(e.target.value)} placeholder="New word" aria-label="New word"/><input value={meaning} onChange={e=>setMeaning(e.target.value)} placeholder="Meaning" aria-label="Meaning"/><button className="primary-button" type="submit"><Plus size={15}/> Add word</button></form>
  <div className="data-list">{filtered.map((item,i)=><article className="data-row" key={`${item.word}-${i}`}><span className="row-icon"><BookOpen size={17}/></span><div className="row-main"><strong>{item.word}</strong><p>{item.meaning}</p></div><span className="pill">{item.level}</span><span className="category-label">{item.category}</span></article>)}</div></section>
 </PageShell>
}
