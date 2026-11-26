import { Activity, BrainCircuit, CheckCircle2, Clock3 } from 'lucide-react'
import PageShell from '../components/PageShell'
export default function AIInsights() {
 return <PageShell title="AI insights" description="Monitor writing assistance and model performance.">
  <section className="metrics-grid">
   {[{label:'Corrections processed',value:'8,492',icon:BrainCircuit,note:'Sample total'},{label:'Validation accuracy',value:'94.8%',icon:CheckCircle2,note:'Benchmark preview'},{label:'Average response',value:'1.2 sec',icon:Clock3,note:'Sample latency'},{label:'Model status',value:'Operational',icon:Activity,note:'Demo status'}].map(x=><article className="metric-card" key={x.label}><div className="metric-top"><span className="metric-icon"><x.icon size={18}/></span></div><p>{x.label}</p><strong className="metric-value insight-value">{x.value}</strong><span className="metric-note">{x.note}</span></article>)}
  </section>
  <section className="surface insight-panel"><h2>Model activity</h2><p>When the NLP model is connected, this page can display real correction volume, response times, and evaluation metrics. Current values are placeholders for the interface.</p><div className="insight-status"><span className="status status-completed">Preview data</span><span>Connect model analytics before using these figures as real results.</span></div></section>
 </PageShell>
}
