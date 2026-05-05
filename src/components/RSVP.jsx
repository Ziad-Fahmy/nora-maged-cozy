import { useState } from 'react'

export default function RSVP() {
  const [submitted, setSubmitted] = useState(false)
  const [sending, setSending]     = useState(false)
  const [form, setForm] = useState({ name: '', attending: 'yes', guests: '1', message: '' })

  const set = (key) => (e) => setForm(f => ({ ...f, [key]: e.target.value }))

  const handleSubmit = async (e) => {
    e.preventDefault()
    setSending(true)
    try {
      const fd = new FormData()
      Object.entries(form).forEach(([k, v]) => fd.append(k, v))
      const res = await fetch('https://formspree.io/f/myklkwdw', {
        method: 'POST', body: fd, headers: { Accept: 'application/json' },
      })
      if (res.ok) setSubmitted(true)
      else throw new Error()
    } catch {
      setSending(false)
      alert('Oops... something went wrong. Please try again.')
    }
  }

  const inputStyle = {
    width: '100%', padding: '16px', marginTop: '8px', border: '1px solid var(--accent-light)',
    borderRadius: 'var(--radius-sm)', background: 'var(--bg-color)', color: 'var(--text-primary)',
    fontFamily: 'inherit', fontSize: '1rem', transition: 'border-color 0.3s'
  }

  return (
    <section id="rsvp" className="section" style={{ background: '#fff' }}>
      <div className="container" style={{ maxWidth: '700px' }}>
        <div className="reveal fade-up" style={{
          padding: '60px 40px', background: 'var(--bg-color)', borderRadius: 'var(--radius-lg)',
          boxShadow: 'var(--shadow-soft)', textAlign: 'center', position: 'relative', overflow: 'hidden'
        }}>
          {/* Decorative accents */}
          <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '4px', background: 'var(--accent-color)' }} />
          
          <h2 className="section-title">RSVP</h2>
          <p style={{ color: 'var(--text-secondary)', marginBottom: '32px', letterSpacing: '1px', textTransform: 'uppercase', fontSize: '0.9rem' }}>
            Please respond by June 15th, 2026
          </p>

          {submitted ? (
            <div style={{ padding: '40px 0', color: 'var(--text-primary)' }}>
              <p style={{ fontSize: '1.5rem', fontFamily: 'var(--font-serif)', marginBottom: '16px' }}>Thank you — your RSVP has been received!</p>
              <span style={{ color: 'var(--text-secondary)' }}>We cannot wait to celebrate with you 🤍</span>
            </div>
          ) : (
            <form onSubmit={handleSubmit} style={{ textAlign: 'left' }}>
              <div style={{ marginBottom: '24px' }}>
                <label style={{ fontWeight: 500, color: 'var(--text-primary)' }}>Guest Name(s)</label>
                <input type="text" placeholder="Mr. & Mrs. ..." required value={form.name} onChange={set('name')} style={inputStyle} />
              </div>

              <div style={{ marginBottom: '24px' }}>
                <label style={{ fontWeight: 500, color: 'var(--text-primary)', display: 'block', marginBottom: '12px' }}>Will you attend?</label>
                <div style={{ display: 'flex', gap: '20px' }}>
                  <label style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer' }}>
                    <input type="radio" name="attending" value="yes" required checked={form.attending === 'yes'} onChange={set('attending')} style={{ accentColor: 'var(--accent-color)' }} />
                    <span style={{ color: 'var(--text-secondary)' }}>Joyfully Accept</span>
                  </label>
                  <label style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer' }}>
                    <input type="radio" name="attending" value="no" checked={form.attending === 'no'} onChange={set('attending')} style={{ accentColor: 'var(--accent-color)' }} />
                    <span style={{ color: 'var(--text-secondary)' }}>Regretfully Decline</span>
                  </label>
                </div>
              </div>

              <div style={{ marginBottom: '24px' }}>
                <label style={{ fontWeight: 500, color: 'var(--text-primary)' }}>Number of Guests</label>
                <select value={form.guests} onChange={set('guests')} style={inputStyle}>
                  <option value="1">Just me (1)</option>
                  <option value="2">2 Guests</option>
                  <option value="3">3 Guests</option>
                  <option value="4">4 Guests</option>
                </select>
              </div>

              <div style={{ marginBottom: '32px' }}>
                <label style={{ fontWeight: 500, color: 'var(--text-primary)' }}>Leave a lovely note or wish 💕</label>
                <input type="text" placeholder="..." value={form.message} onChange={set('message')} style={inputStyle} />
              </div>

              <button type="submit" disabled={sending} style={{
                width: '100%', padding: '16px', background: 'var(--accent-color)', color: '#fff', border: 'none',
                borderRadius: 'var(--radius-sm)', fontSize: '1.1rem', fontWeight: 500, cursor: 'pointer', transition: 'background 0.3s'
              }} onMouseOver={e => e.currentTarget.style.background = '#A58257'} onMouseOut={e => e.currentTarget.style.background = 'var(--accent-color)'}>
                {sending ? 'Sending...' : 'Confirm RSVP'}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  )
}
