import { useState, useRef, useEffect } from 'react'
import './App.css'

const FAQS = [
  { q: "How do I register as a patient?", a: "Fill out the Patient Support form on this page. Our team will contact you within 24–48 hours to confirm your enrollment." },
  { q: "Is this service free?", a: "Yes! MediCare NGO provides all support services completely free to patients who qualify based on need." },
  { q: "Can I volunteer if I'm not a doctor?", a: "Absolutely! We welcome volunteers from all backgrounds — admin, counseling, transport, fundraising, IT, and more." },
  { q: "How long does volunteer onboarding take?", a: "Typically 3–5 business days. You'll receive an email with orientation schedule and next steps." },
  { q: "What documents do I need?", a: "A valid government ID and any medical records you have. We understand not everyone has complete records — bring what you can." },
  { q: "What areas do you serve?", a: "Currently across Maharashtra — 18+ districts. We're expanding soon. Contact us for updates." },
]

function botReply(input) {
  const t = input.toLowerCase()
  if (t.includes('register') || t.includes('enroll') || t.includes('join') || t.includes('how to')) return FAQS[0].a
  if (t.includes('free') || t.includes('cost') || t.includes('fee') || t.includes('charge')) return FAQS[1].a
  if (t.includes('volunteer') && (t.includes('not') || t.includes('background'))) return FAQS[2].a
  if (t.includes('volunteer') || t.includes('onboard')) return FAQS[3].a
  if (t.includes('document') || t.includes('id') || t.includes('record')) return FAQS[4].a
  if (t.includes('area') || t.includes('where') || t.includes('location') || t.includes('city')) return FAQS[5].a
  if (t.includes('urgent') || t.includes('emergency')) return "For medical emergencies call 112 immediately. For urgent NGO support: 1800-XXX-XXXX (9am–6pm, toll-free)."
  return "Thanks for your question! For detailed help, please use our contact form or call 1800-XXX-XXXX. We're here for you 💙"
}

export default function App() {
  const [tab, setTab] = useState('patient')
  const [chatOpen, setChatOpen] = useState(false)
  const [msgs, setMsgs] = useState([{ from: 'bot', text: "Hi! I'm MediBot 💙 Ask me about registration, volunteering, costs, or services!" }])
  const [input, setInput] = useState('')
  const [typing, setTyping] = useState(false)
  const [done, setDone] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const endRef = useRef(null)

  useEffect(() => { endRef.current?.scrollIntoView({ behavior: 'smooth' }) }, [msgs, typing])

  function send() {
    const t = input.trim(); if (!t) return
    setMsgs(m => [...m, { from: 'user', text: t }])
    setInput(''); setTyping(true)
    setTimeout(() => {
      setMsgs(m => [...m, { from: 'bot', text: botReply(t) }])
      setTyping(false)
    }, 800 + Math.random() * 500)
  }

  function submit(e) {
    e.preventDefault(); setDone(true)
    setTimeout(() => setDone(false), 4500)
  }

  return (
    <div className="app">
      {/* NAV */}
      <nav className="nav">
        <div className="nav-in">
          <div className="brand">
            <div className="brand-icon">✚</div>
            <span>MediCare <em>NGO</em></span>
          </div>
          <div className={`nav-links ${menuOpen ? 'open' : ''}`}>
            <a href="#home" onClick={() => setMenuOpen(false)}>Home</a>
            <a href="#support" onClick={() => setMenuOpen(false)}>Support</a>
            <a href="#faq" onClick={() => setMenuOpen(false)}>FAQ</a>
            <a href="#support" className="nav-cta" onClick={() => setMenuOpen(false)}>Get Help</a>
          </div>
          <button className="hamburger" onClick={() => setMenuOpen(o => !o)}>
            {menuOpen ? '✕' : '☰'}
          </button>
        </div>
      </nav>

      {/* HERO */}
      <section className="hero" id="home">
        <div className="hero-blob b1" />
        <div className="hero-blob b2" />
        <div className="hero-blob b3" />
        <div className="hero-text">
          <div className="hero-badge">🏥 Free Healthcare for All</div>
          <h1>Quality Care,<br /><em>No Cost.</em></h1>
          <p>Free medical support, patient advocacy, and volunteer programs for underserved communities across Maharashtra.</p>
          <div className="hero-btns">
            <a href="#support" className="btn-blue">Get Support →</a>
            <a href="#support" className="btn-ghost" onClick={() => setTab('volunteer')}>Become a Volunteer</a>
          </div>
        </div>
        <div className="hero-cards">
          <div className="hcard">
            <span className="hcard-icon">👥</span>
            <span className="hcard-num">12,000+</span>
            <span className="hcard-label">Patients Helped</span>
          </div>
          <div className="hcard hcard-accent">
            <span className="hcard-icon">🌿</span>
            <span className="hcard-num">340+</span>
            <span className="hcard-label">Volunteers</span>
          </div>
          <div className="hcard">
            <span className="hcard-icon">📍</span>
            <span className="hcard-num">18</span>
            <span className="hcard-label">Districts</span>
          </div>
        </div>
      </section>

      {/* FORM */}
      <section className="form-sec" id="support">
        <div className="sec-label">How Can We Help?</div>
        <h2>Reach Out to <em>Us</em></h2>

        <div className="tabs">
          {[['patient','🏥','Patient Support'],['volunteer','🌿','Volunteer'],['contact','✉️','Contact Us']].map(([id,icon,label]) => (
            <button key={id} className={`tab ${tab===id?'active':''}`} onClick={() => setTab(id)}>
              {icon} {label}
            </button>
          ))}
        </div>

        <div className="card">
          {done && (
            <div className="success">
              <span>✅</span>
              <div><strong>Submitted!</strong><p>We'll get back to you within 24–48 hours. Thank you 💙</p></div>
            </div>
          )}

          {tab === 'patient' && (
            <form onSubmit={submit} className="form">
              <div className="grid2">
                <div className="field"><label>Full Name *</label><input required placeholder="Your full name" /></div>
                <div className="field"><label>Age *</label><input type="number" required placeholder="Your age" /></div>
                <div className="field"><label>Phone *</label><input required placeholder="+91 XXXXXXXXXX" /></div>
                <div className="field"><label>City / District *</label><input required placeholder="e.g. Pune, Nagpur" /></div>
              </div>
              <div className="field"><label>Medical Condition / Support Needed *</label><textarea required rows="3" placeholder="Describe the support you need..." /></div>
              <div className="field"><label>Do you have medical records?</label>
                <select><option value="">Select...</option><option>Yes</option><option>Partial</option><option>No records</option></select>
              </div>
              <button type="submit" className="btn-submit">Submit Patient Request →</button>
            </form>
          )}

          {tab === 'volunteer' && (
            <form onSubmit={submit} className="form">
              <div className="grid2">
                <div className="field"><label>Full Name *</label><input required placeholder="Your full name" /></div>
                <div className="field"><label>Email *</label><input type="email" required placeholder="you@email.com" /></div>
                <div className="field"><label>Phone *</label><input required placeholder="+91 XXXXXXXXXX" /></div>
                <div className="field"><label>City *</label><input required placeholder="Your city" /></div>
              </div>
              <div className="field"><label>Area of Expertise *</label>
                <select required>
                  <option value="">Select...</option>
                  <option>Medical (Doctor/Nurse)</option>
                  <option>Counseling / Mental Health</option>
                  <option>Administration</option>
                  <option>Fundraising / Outreach</option>
                  <option>IT / Tech</option>
                  <option>Transport / Logistics</option>
                  <option>Other</option>
                </select>
              </div>
              <div className="field"><label>Availability</label>
                <select><option value="">Select...</option><option>2–5 hrs/week</option><option>5–10 hrs/week</option><option>10+ hrs/week</option><option>Weekends only</option></select>
              </div>
              <div className="field"><label>Why do you want to volunteer?</label><textarea rows="3" placeholder="Tell us your motivation..." /></div>
              <button type="submit" className="btn-submit">Submit Application →</button>
            </form>
          )}

          {tab === 'contact' && (
            <form onSubmit={submit} className="form">
              <div className="grid2">
                <div className="field"><label>Name *</label><input required placeholder="Your name" /></div>
                <div className="field"><label>Email *</label><input type="email" required placeholder="you@email.com" /></div>
              </div>
              <div className="field"><label>Subject *</label><input required placeholder="What is your enquiry about?" /></div>
              <div className="field"><label>Message *</label><textarea required rows="5" placeholder="Write your message..." /></div>
              <button type="submit" className="btn-submit">Send Message →</button>
            </form>
          )}
        </div>

        {/* AI idea box */}
        <div className="ai-box">
          <div className="ai-icon">🤖</div>
          <div>
            <strong>AI Feature: Smart Auto-Triage</strong>
            <p>When a patient submits a form, AI reads the condition and <b>auto-classifies urgency</b> (Low/Medium/High), suggests the right specialist, and sends a summary to the NGO coordinator — saving hours of manual work daily.</p>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="faq-sec" id="faq">
        <div className="sec-label" style={{color:'var(--blue-light)'}}>Common Questions</div>
        <h2 style={{color:'white'}}>Frequently Asked <em>Questions</em></h2>
        <div className="faq-grid">
          {FAQS.map((f,i) => <FAQCard key={i} q={f.q} a={f.a} />)}
        </div>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <div className="brand" style={{justifyContent:'center',marginBottom:'0.6rem'}}>
          <div className="brand-icon">✚</div>
          <span style={{color:'white',fontSize:'1.1rem'}}>MediCare <em>NGO</em></span>
        </div>
        <p style={{color:'rgba(255,255,255,0.5)',fontSize:'0.85rem'}}>Free healthcare support across Maharashtra • Helpline: 1800-XXX-XXXX</p>
        <p style={{color:'rgba(255,255,255,0.3)',fontSize:'0.75rem',marginTop:'0.5rem'}}>© 2026 MediCare NGO. All rights reserved.</p>
      </footer>

      {/* CHATBOT */}
      <div className="chat-wrap">
        {chatOpen && (
          <div className="chat-win">
            <div className="chat-head">
              <div className="chat-av">💙</div>
              <div><strong>MediBot</strong><span>AI Assistant • Online</span></div>
              <button onClick={() => setChatOpen(false)}>✕</button>
            </div>
            <div className="chat-msgs">
              {msgs.map((m,i) => (
                <div key={i} className={`msg ${m.from}`}><p>{m.text}</p></div>
              ))}
              {typing && <div className="msg bot"><p className="dots"><span/><span/><span/></p></div>}
              <div ref={endRef}/>
            </div>
            <div className="pills">
              {["Is it free?","How to register?","Volunteer?","Which areas?"].map(q => (
                <button key={q} onClick={() => setInput(q)} className="pill">{q}</button>
              ))}
            </div>
            <div className="chat-inp">
              <input value={input} onChange={e=>setInput(e.target.value)} onKeyDown={e=>e.key==='Enter'&&send()} placeholder="Ask anything..."/>
              <button onClick={send}>↑</button>
            </div>
          </div>
        )}
        <button className="fab" onClick={() => setChatOpen(o=>!o)}>
          {chatOpen ? '✕' : '💬'}
        </button>
      </div>
    </div>
  )
}

function FAQCard({ q, a }) {
  const [open, setOpen] = useState(false)
  return (
    <div className={`faq-card ${open?'open':''}`} onClick={() => setOpen(o=>!o)}>
      <div className="faq-q"><span>{q}</span><span className="faq-arr">{open?'▲':'▼'}</span></div>
      {open && <p className="faq-a">{a}</p>}
    </div>
  )
}
