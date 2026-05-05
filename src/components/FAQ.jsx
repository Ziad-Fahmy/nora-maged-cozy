import { useState, useRef } from 'react'

const FAQS = [
  { q: 'Is parking available at the venue?', a: 'Parking is available on site at Ain Alhaya Resort with fees.' },
  { q: 'Are children welcome?', a: "Yes, children are warmly welcome! We'd be happy to celebrate with your little ones as part of our special day." },
  { q: 'What is the dress code?', a: 'Soirée and Black Tie.' },
]

function FaqItem({ q, a, i }) {
  const [open, setOpen] = useState(false)
  const innerRef = useRef(null)

  return (
    <div className="reveal fade-up" style={{ transitionDelay: `${i * 100}ms`, marginBottom: '16px', background: '#fff', borderRadius: 'var(--radius-sm)', boxShadow: 'var(--shadow-soft)', overflow: 'hidden' }}>
      <button onClick={() => setOpen(!open)} style={{
        width: '100%', textAlign: 'left', padding: '24px', background: 'transparent', border: 'none',
        display: 'flex', justifyContent: 'space-between', alignItems: 'center', cursor: 'pointer',
        fontSize: '1.1rem', fontFamily: 'var(--font-sans)', color: 'var(--text-primary)', fontWeight: 500
      }}>
        <span>{q}</span>
        <span style={{
          color: 'var(--accent-color)', fontSize: '1.5rem', fontWeight: 300,
          transform: open ? 'rotate(45deg)' : 'rotate(0)', transition: 'transform 0.3s ease'
        }}>+</span>
      </button>
      <div style={{
        maxHeight: open ? innerRef.current?.scrollHeight + 'px' : '0',
        transition: 'max-height 0.4s ease', overflow: 'hidden'
      }}>
        <div ref={innerRef} style={{ padding: '0 24px 24px', color: 'var(--text-secondary)', lineHeight: 1.6 }}>{a}</div>
      </div>
    </div>
  )
}

export default function FAQ() {
  return (
    <section className="section" style={{ background: 'var(--bg-color)' }}>
      <div className="container" style={{ maxWidth: '800px' }}>
        <div className="section-header reveal fade-up">
          <h2 className="section-title">Good to Know</h2>
          <div className="divider" />
        </div>
        <div>
          {FAQS.map((item, i) => (
            <FaqItem key={i} q={item.q} a={item.a} i={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
