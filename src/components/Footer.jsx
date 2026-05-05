export default function Footer() {
  return (
    <footer style={{ background: 'var(--text-primary)', color: 'var(--accent-light)', padding: '60px 0 30px', textAlign: 'center' }}>
      <div className="container">
        <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: '2.5rem', marginBottom: '16px', color: '#fff' }}>
          Nora <span style={{ fontFamily: 'var(--font-sans)', color: 'var(--accent-color)', fontSize: '0.8em', margin: '0 10px' }}>&</span> Maged
        </h2>
        <p style={{ letterSpacing: '2px', textTransform: 'uppercase', fontSize: '0.8rem', marginBottom: '40px', opacity: 0.7 }}>
          July 2nd, 2026
        </p>
        
        <div style={{ height: '1px', background: 'rgba(255,255,255,0.1)', margin: '0 auto 30px', maxWidth: '300px' }} />
        
        <p style={{ fontSize: '0.8rem', opacity: 0.5 }}>Made with love.</p>
      </div>
    </footer>
  )
}
