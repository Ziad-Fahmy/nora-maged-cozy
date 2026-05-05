import { useState, useEffect } from 'react'

export default function Countdown() {
  const [time, setTime] = useState({ days: '—', hours: '—', mins: '—', secs: '—' })

  useEffect(() => {
    function tick() {
      const target = new Date('2026-07-02T19:00:00').getTime()
      const diff = Math.max(0, target - Date.now())
      setTime({
        days:  String(Math.floor(diff / 86400000)),
        hours: String(Math.floor((diff % 86400000) / 3600000)),
        mins:  String(Math.floor((diff % 3600000)  / 60000)),
        secs:  String(Math.floor((diff % 60000)    / 1000)),
      })
    }
    tick()
    const id = setInterval(tick, 1000)
    return () => clearInterval(id)
  }, [])

  const units = [
    { label: 'Days', value: time.days },
    { label: 'Hours', value: time.hours },
    { label: 'Minutes', value: time.mins },
    { label: 'Seconds', value: time.secs },
  ]

  return (
    <section className="section" style={{ background: '#fff' }}>
      <div className="container" style={{ textAlign: 'center' }}>
        <p className="reveal fade-up" style={{ color: 'var(--text-secondary)', fontStyle: 'italic', marginBottom: '40px', fontSize: '1.2rem', fontFamily: 'var(--font-serif)' }}>
          Counting the days to our forever
        </p>
        
        <div style={{ display: 'flex', justifyContent: 'center', gap: '20px', flexWrap: 'wrap' }}>
          {units.map((u, i) => (
            <div key={u.label} className="reveal fade-up" style={{ transitionDelay: `${i * 100}ms` }}>
              <div style={{
                background: 'var(--bg-color)',
                padding: '30px 20px',
                borderRadius: 'var(--radius-md)',
                minWidth: '120px',
                boxShadow: 'var(--shadow-soft)',
                border: '1px solid rgba(193, 154, 107, 0.1)'
              }}>
                <div style={{ fontSize: '2.5rem', fontFamily: 'var(--font-serif)', color: 'var(--accent-color)', lineHeight: 1 }}>{u.value}</div>
                <div style={{ fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '2px', color: 'var(--text-secondary)', marginTop: '12px' }}>{u.label}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
