import { useEffect } from 'react'

export default function Hero() {
  useEffect(() => {
    const heroContent = document.getElementById('hero-content')
    const onScroll = () => {
      if (window.scrollY < window.innerHeight && heroContent) {
        heroContent.style.transform = `translateY(${window.scrollY * 0.4}px)`
        heroContent.style.opacity = Math.max(0, 1 - window.scrollY / 500)
      }
    }
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header id="home" style={{
      position: 'relative', height: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center',
      overflow: 'hidden', textAlign: 'center',
      background: 'linear-gradient(135deg, var(--bg-color) 0%, var(--accent-light) 100%)'
    }}>
      {/* Decorative soft circles */}
      <div style={{ position: 'absolute', top: '-10%', left: '-10%', width: '40vw', height: '40vw', background: 'var(--accent-color)', opacity: 0.05, borderRadius: '50%', filter: 'blur(60px)' }} />
      <div style={{ position: 'absolute', bottom: '-10%', right: '-10%', width: '50vw', height: '50vw', background: 'var(--text-secondary)', opacity: 0.03, borderRadius: '50%', filter: 'blur(80px)' }} />
      
      <div id="hero-content" className="reveal fade-up" style={{ zIndex: 1, padding: '0 20px' }}>
        <h3 style={{ fontSize: '1.2rem', color: 'var(--text-secondary)', letterSpacing: '3px', textTransform: 'uppercase', marginBottom: '24px', fontWeight: 400 }}>
          Together with their families
        </h3>
        <h1 style={{ fontSize: 'clamp(4rem, 10vw, 7rem)', margin: '0 0 16px', lineHeight: 1.1, color: 'var(--text-primary)' }}>
          Nora <span style={{ fontFamily: 'var(--font-sans)', color: 'var(--accent-color)', fontSize: '0.7em', fontWeight: 300, margin: '0 10px' }}>&</span> Maged
        </h1>
        <p style={{ fontSize: '1.5rem', color: 'var(--text-secondary)', fontStyle: 'italic', fontFamily: 'var(--font-serif)' }}>
          July 2nd, 2026
        </p>
      </div>
      
      <div style={{ position: 'absolute', bottom: '40px', left: '50%', transform: 'translateX(-50%)', display: 'flex', flexDirection: 'column', alignItems: 'center', opacity: 0.6 }}>
        <span style={{ fontSize: '0.8rem', letterSpacing: '2px', textTransform: 'uppercase', marginBottom: '8px' }}>Scroll</span>
        <div style={{ width: '1px', height: '40px', background: 'linear-gradient(to bottom, var(--text-primary), transparent)' }} />
      </div>
    </header>
  )
}
