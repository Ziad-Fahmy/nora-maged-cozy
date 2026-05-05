export default function Story() {
  return (
    <section id="story" className="section" style={{ background: 'var(--bg-color)' }}>
      <div className="container">
        <div className="section-header reveal fade-up">
          <h2 className="section-title">Our Story</h2>
          <div className="divider" />
        </div>
        
        <div style={{ position: 'relative', maxWidth: '800px', margin: '0 auto' }}>
          {/* Timeline center line */}
          <div style={{ position: 'absolute', left: '50%', transform: 'translateX(-50%)', top: 0, bottom: 0, width: '1px', background: 'var(--accent-light)' }} className="timeline-line" />
          
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '40px', position: 'relative', paddingBottom: '60px' }}>
            <div className="reveal fade-right" style={{ textAlign: 'right', paddingRight: '40px', position: 'relative' }}>
              <div style={{ position: 'absolute', right: '-25px', top: '24px', width: '10px', height: '10px', borderRadius: '50%', background: 'var(--accent-color)', boxShadow: '0 0 0 4px var(--bg-color)' }} />
              <h3 style={{ fontSize: '1.5rem', marginBottom: '8px' }}>First Meeting</h3>
              <p style={{ color: 'var(--accent-color)', fontSize: '0.9rem', marginBottom: '16px', letterSpacing: '1px', textTransform: 'uppercase' }}>September 15th</p>
              <p style={{ color: 'var(--text-secondary)' }}>Our story started on the 15th of September. We weren't searching for love, but love found us in the most unexpected ways.</p>
            </div>
            <div /> {/* Empty slot for grid */}
            
            <div /> {/* Empty slot for grid */}
            <div className="reveal fade-left" style={{ textAlign: 'left', paddingLeft: '40px', position: 'relative' }}>
              <div style={{ position: 'absolute', left: '-25px', top: '24px', width: '10px', height: '10px', borderRadius: '50%', background: 'var(--accent-color)', boxShadow: '0 0 0 4px var(--bg-color)' }} />
              <h3 style={{ fontSize: '1.5rem', marginBottom: '8px' }}>Katb El-Ketab</h3>
              <p style={{ color: 'var(--accent-color)', fontSize: '0.9rem', marginBottom: '16px', letterSpacing: '1px', textTransform: 'uppercase' }}>July 2, 2026</p>
              <p style={{ color: 'var(--text-secondary)', marginBottom: '20px' }}>Surrounded by our families and loved ones, we embark on our beginning following the words of Allah.</p>
              <div style={{ padding: '24px', background: '#fff', borderRadius: 'var(--radius-sm)', border: '1px solid var(--accent-light)', textAlign: 'center' }}>
                <p style={{ fontFamily: 'var(--font-serif)', fontSize: '1.2rem', color: 'var(--text-primary)', marginBottom: '10px' }}>بِسْمِ اللَّهِ الرَّحْمَنِ الرَّحِيمِ</p>
                <p style={{ fontFamily: 'var(--font-serif)', fontSize: '1.1rem', color: 'var(--text-secondary)', lineHeight: 1.8 }}>وَمِنْ آيَاتِهِ أَنْ خَلَقَ لَكُم مِّنْ أَنفُسِكُمْ أَزْوَاجًا لِّتَسْكُنُوا إِلَيْهَا وَجَعَلَ بَيْنَكُم مَّوَدَّةً وَرَحْمَةً</p>
              </div>
            </div>
          </div>
          
          <style>{`
            @media (max-width: 768px) {
              .timeline-line { left: 20px !important; transform: none !important; }
              .reveal.fade-right, .reveal.fade-left { text-align: left !important; padding: 0 0 0 50px !important; margin-bottom: 40px; }
              .reveal.fade-right > div:first-child, .reveal.fade-left > div:first-child { left: 16px !important; right: auto !important; }
              div[style*="grid-template-columns"] { grid-template-columns: 1fr !important; gap: 0 !important; }
              div[style*="grid-template-columns"] > div:empty { display: none; }
            }
          `}</style>
        </div>
      </div>
    </section>
  )
}
