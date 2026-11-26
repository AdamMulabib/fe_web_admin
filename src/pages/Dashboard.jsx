import { useNavigate } from 'react-router-dom'
import {
  Users, BookOpen, BrainCircuit, Activity, ArrowUpRight, ChevronDown, Clock3,
} from 'lucide-react'

const activities = [
  { initials: 'AM', name: 'Alex Morgan', detail: 'Subject-verb agreement', type: 'Grammar correction', status: 'Reviewed', time: '2 min ago' },
  { initials: 'SC', name: 'Sarah Chen', detail: 'Article usage', type: 'Writing feedback', status: 'Completed', time: '8 min ago' },
  { initials: 'JW', name: 'James Wilson', detail: 'Verb tense consistency', type: 'Grammar correction', status: 'Processing', time: '14 min ago' },
  { initials: 'ED', name: 'Emma Davis', detail: 'Preposition usage', type: 'Writing feedback', status: 'Completed', time: '21 min ago' },
]

export default function Dashboard() {
  const navigate = useNavigate()
  return (
<main className="workspace">
  <section className="page-heading">
    <div>
      <div className="overline">WEDNESDAY, OCTOBER 28</div>
      <h1>'Good evening, Alex.'</h1>
      <p>
        Here’s an overview of what’s happening across Englify.
      </p>
    </div>
    <button className="date-select"><Clock3 size={15} /> Last 30 days <ChevronDown size={15} /></button>
  </section>

  <section className="metrics-grid">
    <Metric label="Active learners" value="2,840" change="+12.8%" icon={Users} note="from previous month" />
    <Metric label="Vocabulary items" value="1,256" change="+84" icon={BookOpen} note="across all categories" />
    <Metric label="AI corrections" value="8,492" change="+24.5%" icon={BrainCircuit} note="from previous month" />
    <Metric label="Model accuracy" value="94.8%" change="+2.1%" icon={Activity} note="validation benchmark" />
  </section>

  <section className="overview-grid">
    <article className="surface activity-surface">
      <div className="surface-heading">
        <div>
          <h2>Learning activity</h2>
          <p>Engagement across the platform</p>
        </div>
        <button className="subtle-button">Monthly <ChevronDown size={14} /></button>
      </div>

      <div className="chart-key">
        <span><i className="key-learners" /> Active learners</span>
        <span><i className="key-ai" /> AI corrections</span>
      </div>

      <div className="chart-area">
        <div className="chart-y-labels">
          <span>3,000</span><span>2,000</span><span>1,000</span><span>0</span>
        </div>
        <div className="chart-plot">
          {[0, 1, 2, 3].map((n) => <div className="chart-gridline" key={n} />)}
          <svg viewBox="0 0 600 190" preserveAspectRatio="none" className="line-chart" role="img" aria-label="Monthly activity chart">
            <defs>
              <linearGradient id="learners-fill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#b57d84" stopOpacity=".19" />
                <stop offset="100%" stopColor="#b57d84" stopOpacity="0" />
              </linearGradient>
            </defs>
            <path d="M0 145 C35 135 45 120 90 129 S150 100 200 115 S270 82 320 99 S380 64 430 82 S510 45 550 65 S580 38 600 43 L600 190 L0 190 Z" fill="url(#learners-fill)" />
            <path d="M0 145 C35 135 45 120 90 129 S150 100 200 115 S270 82 320 99 S380 64 430 82 S510 45 550 65 S580 38 600 43" fill="none" stroke="#b57d84" strokeWidth="2.5" vectorEffect="non-scaling-stroke" />
            <path d="M0 163 C40 155 60 145 100 153 S165 135 205 145 S270 125 320 138 S385 105 430 122 S500 91 550 108 S580 86 600 90" fill="none" stroke="#4a9d8b" strokeWidth="2.5" vectorEffect="non-scaling-stroke" />
          </svg>
          <div className="chart-x-labels">
            {['May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct'].map((month) => <span key={month}>{month}</span>)}
          </div>
        </div>
      </div>
      <div className="chart-footnote">Activity has grown steadily over the last six months.</div>
    </article>

    <article className="surface ai-surface">
      <div className="surface-heading">
        <div><h2>AI writing assistant</h2><p>Current model performance</p></div>
        <span className="live-label"><i /> Operational</span>
      </div>

      <div className="accuracy-block">
        <div className="accuracy-ring"><div><strong>94.8%</strong><span>Accuracy</span></div></div>
        <div className="accuracy-copy">
          <strong>Grammar model</strong>
          <p>Validation benchmark</p>
          <span className="positive"><ArrowUpRight size={14} /> 2.1% this month</span>
        </div>
      </div>

      <div className="ai-detail">
        <div><span>Corrections processed</span><strong>8,492</strong></div>
        <div><span>Average response</span><strong>1.2 sec</strong></div>
        <div><span>Model version</span><strong>v1.0.0</strong></div>
      </div>
    </article>
  </section>

  <section className="surface recent-surface">
    <div className="surface-heading">
      <div><h2>Recent corrections</h2><p>Latest writing assistant activity</p></div>
      <button className="subtle-button" onClick={() => navigate('/admin/ai-insights')}>View all <ArrowUpRight size={14} /></button>
    </div>

    <div className="table-scroll">
      <table className="activity-table">
        <thead><tr><th>LEARNER</th><th>SUBMISSION</th><th>ACTIVITY</th><th>STATUS</th><th>TIME</th></tr></thead>
        <tbody>
          {activities.map((item) => (
            <tr key={item.name}>
              <td><div className="learner-cell"><span className="learner-avatar">{item.initials}</span><strong>{item.name}</strong></div></td>
              <td>{item.detail}</td>
              <td>{item.type}</td>
              <td><span className={`status status-${item.status.toLowerCase()}`}>{item.status}</span></td>
              <td className="time-cell">{item.time}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </section>

  <footer className="page-footer"><span>Englify · Learning Console</span><span>Dashboard preview · Sample data</span></footer>
</main>
  )
}

function Metric({ label, value, change, icon: Icon, note }) {
  return (
    <article className="metric-card">
      <div className="metric-top">
        <span className="metric-icon"><Icon size={18} strokeWidth={1.8} /></span>
        <span className="metric-change"><ArrowUpRight size={13} /> {change}</span>
      </div>
      <p>{label}</p>
      <strong className="metric-value">{value}</strong>
      <span className="metric-note">{note}</span>
    </article>
  )
}
