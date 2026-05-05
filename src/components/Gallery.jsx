import { useState, useEffect, useRef, useCallback } from 'react'

const SLIDES = [
  { src: '/photo1.jpg', title: 'Our Moments',  sub: 'A memory to cherish' },
  { src: '/photo2.jpg', title: 'Together',     sub: 'Every step, side by side' },
  { src: '/photo3.jpg', title: 'The Details',  sub: 'Crafted with love' },
  { src: '/photo4.jpg', title: 'In Bloom',     sub: "Nature's finest touch" },
  { src: '/photo5.jpg', title: 'Forever',      sub: 'A love story begins' },
]

export default function Gallery() {
  const [current, setCurrent] = useState(0)
  const timerRef = useRef(null)

  const goTo = useCallback((idx) => {
    setCurrent(((idx % SLIDES.length) + SLIDES.length) % SLIDES.length)
    clearInterval(timerRef.current)
    timerRef.current = setInterval(() => setCurrent(p => (p + 1) % SLIDES.length), 4000)
  }, [])

  useEffect(() => {
    timerRef.current = setInterval(() => setCurrent(p => (p + 1) % SLIDES.length), 4000)
    return () => clearInterval(timerRef.current)
  }, [])

  return (
    <section id="gallery" className="section" style={{ background: 'var(--bg-color)' }}>
      <div className="container">
        <div className="section-header reveal fade-up">
          <h2 className="section-title">Moments</h2>
          <div className="divider" />
        </div>

        <div className="reveal fade-up" style={{
          position: 'relative', width: '100%', maxWidth: '900px', margin: '0 auto',
          borderRadius: 'var(--radius-lg)', overflow: 'hidden', boxShadow: 'var(--shadow-soft)', aspectRatio: '16/9', background: '#e0d8cc'
        }}>
          {SLIDES.map((s, i) => (
            <div key={i} style={{
              position: 'absolute', inset: 0, opacity: i === current ? 1 : 0,
              transition: 'opacity 1s ease', display: 'flex', flexDirection: 'column', justifyContent: 'flex-end'
            }}>
              <img src={s.src} alt={s.title} style={{ width: '100%', height: '100%', objectFit: 'cover', position: 'absolute', inset: 0 }} onError={(e) => { e.target.style.display = 'none' }} />
              <div style={{
                position: 'relative', zIndex: 1, background: 'linear-gradient(to top, rgba(0,0,0,0.7), transparent)',
                padding: '40px 24px 24px', color: '#fff'
              }}>
                <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '2rem', marginBottom: '8px' }}>{s.title}</h3>
                <p style={{ fontFamily: 'var(--font-sans)', fontSize: '1rem', color: 'rgba(255,255,255,0.8)' }}>{s.sub}</p>
              </div>
            </div>
          ))}

          {/* Controls */}
          <div style={{ position: 'absolute', bottom: '24px', right: '24px', zIndex: 2, display: 'flex', gap: '8px' }}>
            <button onClick={() => goTo(current - 1)} style={{ width: '40px', height: '40px', borderRadius: '50%', background: 'rgba(255,255,255,0.2)', backdropFilter: 'blur(4px)', color: '#fff', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.2rem', transition: 'background 0.3s' }} onMouseOver={e => e.currentTarget.style.background = 'rgba(255,255,255,0.4)'} onMouseOut={e => e.currentTarget.style.background = 'rgba(255,255,255,0.2)'}>←</button>
            <button onClick={() => goTo(current + 1)} style={{ width: '40px', height: '40px', borderRadius: '50%', background: 'rgba(255,255,255,0.2)', backdropFilter: 'blur(4px)', color: '#fff', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.2rem', transition: 'background 0.3s' }} onMouseOver={e => e.currentTarget.style.background = 'rgba(255,255,255,0.4)'} onMouseOut={e => e.currentTarget.style.background = 'rgba(255,255,255,0.2)'}>→</button>
          </div>
        </div>
      </div>
    </section>
  )
}
