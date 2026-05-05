export default function Details() {
  return (
    <section id="details" className="section" style={{ background: '#fff' }}>
      <div className="container">
        <div className="section-header reveal fade-up">
          <h2 className="section-title">When & Where</h2>
          <div className="divider" />
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '40px', alignItems: 'center' }}>
          <div className="reveal fade-right">
            <div style={{ padding: '40px', background: 'var(--bg-color)', borderRadius: 'var(--radius-lg)', textAlign: 'center', boxShadow: 'var(--shadow-soft)' }}>
              <h3 style={{ fontSize: '2rem', marginBottom: '20px' }}>Wedding Party</h3>
              <p style={{ color: 'var(--accent-color)', fontWeight: 500, fontSize: '1.2rem', marginBottom: '10px' }}>July 2, 2026</p>
              <p style={{ color: 'var(--text-secondary)', marginBottom: '24px' }}>Katb El-Ketab at 7:00 PM<br/>Wedding at 8:00 PM</p>
              
              <div style={{ height: '1px', background: 'var(--accent-light)', margin: '24px 0' }} />
              
              <p style={{ fontSize: '1.2rem', marginBottom: '8px' }}>Ain Alhaya Resort — عين الحياة</p>
              <p style={{ color: 'var(--text-secondary)', marginBottom: '30px' }}>Cairo – Al-Fustat</p>
              
              <a href="https://maps.app.goo.gl/ChHKkZomJrkpk8Tu9" target="_blank" rel="noopener noreferrer" style={{
                display: 'inline-block', padding: '14px 32px', background: 'var(--text-primary)', color: '#fff',
                borderRadius: '30px', fontWeight: 500, transition: 'all 0.3s ease', letterSpacing: '1px', textTransform: 'uppercase', fontSize: '0.9rem'
              }} onMouseOver={e => e.currentTarget.style.background = 'var(--accent-color)'} onMouseOut={e => e.currentTarget.style.background = 'var(--text-primary)'}>
                Get Directions
              </a>
            </div>
          </div>
          
          <div className="reveal fade-left" style={{ height: '100%', minHeight: '400px', borderRadius: 'var(--radius-lg)', overflow: 'hidden', boxShadow: 'var(--shadow-soft)' }}>
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3456.4!2d31.2297!3d29.9979!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x14584587a3b2d8d7%3A0xabcdef!2sAin%20Alhaya%20Resort!5e0!3m2!1sen!2seg"
              width="100%" height="100%" style={{ border: 0, minHeight: '400px' }} allowFullScreen loading="lazy" referrerPolicy="no-referrer-when-downgrade" title="Venue Map"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
