import { Link } from 'react-router-dom'
import { ArrowRight, BookOpen, BrainCircuit, Languages } from 'lucide-react'
import './Marketing.css'

export default function MarketingHome() {
 return <main className="marketing-page">
  <nav className="marketing-nav"><a className="marketing-brand" href="/"><span>e.</span> englify</a><div className="marketing-links"><a href="#features">Features</a><a href="#how-it-works">How it works</a></div><Link className="marketing-login" to="/admin">Admin preview <ArrowRight size={15}/></Link></nav>
  <section className="marketing-hero"><div className="marketing-kicker"><span/> ENGLISH, MADE CLEARER</div><h1>Build confidence in<br/><em>every English sentence.</em></h1><p>Grow your vocabulary, understand grammar, and get helpful writing feedback in one learning space.</p><div className="marketing-actions"><a href="#features" className="marketing-primary">Explore features <ArrowRight size={16}/></a><Link to="/admin" className="marketing-secondary">Open admin preview</Link></div><div className="marketing-proof"><span>Vocabulary practice</span><span>Grammar guidance</span><span>NLP writing feedback</span></div></section>
  <section className="marketing-features" id="features"><div className="marketing-section-heading"><span>WHAT YOU CAN LEARN</span><h2>Tools for your next step.</h2><p>A simple learning experience designed to help you practice with purpose.</p></div><div className="marketing-feature-grid"><article><span><BookOpen/></span><h3>Build vocabulary</h3><p>Discover useful words and strengthen your understanding through regular practice.</p></article><article><span><Languages/></span><h3>Understand grammar</h3><p>Review clear explanations of grammar topics, from the basics to more advanced usage.</p></article><article><span><BrainCircuit/></span><h3>Improve your writing</h3><p>Explore AI-assisted grammar correction and feedback on written English.</p></article></div></section>
  <section className="marketing-bottom" id="how-it-works"><div><span>START WITH A SENTENCE</span><h2>Learn, practice, and improve—one step at a time.</h2></div><Link to="/admin">View workspace <ArrowRight size={16}/></Link></section>
  <footer className="marketing-footer"><span>e. englify</span><span>English learning platform · Preview</span></footer>
 </main>
}
