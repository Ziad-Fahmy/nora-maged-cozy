import { useState, useEffect, useRef } from 'react'
import Hero from './components/Hero.jsx'
import Countdown from './components/Countdown.jsx'
import Story from './components/Story.jsx'
import Details from './components/Details.jsx'
import Gallery from './components/Gallery.jsx'
import FAQ from './components/FAQ.jsx'
import RSVP from './components/RSVP.jsx'
import Footer from './components/Footer.jsx'
import MusicFab from './components/MusicFab.jsx'

/* Scroll-reveal observer */
function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll('.reveal')
    const obs = new IntersectionObserver(
      entries => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('active') }),
      { threshold: 0.13 }
    )
    els.forEach(el => obs.observe(el))
    document.querySelectorAll('.hero .reveal').forEach(el => el.classList.add('active'))
    return () => obs.disconnect()
  })
}

/* Entrance Animation Overlay */
function EntranceOverlay({ onComplete }) {
  const [fading, setFading] = useState(false)

  useEffect(() => {
    const timer1 = setTimeout(() => setFading(true), 2000) // Show entrance for 2s
    const timer2 = setTimeout(() => onComplete(), 3000) // Unmount after fade out
    return () => { clearTimeout(timer1); clearTimeout(timer2) }
  }, [onComplete])

  return (
    <div style={{
      position: 'fixed', inset: 0, backgroundColor: 'var(--bg-color)',
      display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
      zIndex: 9999, transition: 'opacity 1s ease, visibility 1s',
      opacity: fading ? 0 : 1, visibility: fading ? 'hidden' : 'visible'
    }}>
      <div style={{
        fontFamily: 'var(--font-serif)', fontSize: '2rem', color: 'var(--text-primary)',
        animation: 'pulse 2s infinite ease-in-out'
      }}>
        N <span style={{ color: 'var(--accent-color)', fontSize: '1.5rem', margin: '0 10px' }}>&</span> M
      </div>
      <style>{`
        @keyframes pulse {
          0%, 100% { opacity: 0.7; transform: scale(0.98); }
          50% { opacity: 1; transform: scale(1.02); }
        }
      `}</style>
    </div>
  )
}

export default function App() {
  const [entered, setEntered] = useState(false)
  const musicFabRef = useRef(null)
  useReveal()

  const handleEntranceComplete = () => {
    setEntered(true)
    if (musicFabRef.current) musicFabRef.current.play()
  }

  return (
    <>
      {!entered && <EntranceOverlay onComplete={handleEntranceComplete} />}
      
      <div style={{ opacity: entered ? 1 : 0, transition: 'opacity 1.5s ease', visibility: entered ? 'visible' : 'hidden' }}>
        <Hero />
        <Countdown />
        <Story />
        <Details />
        <Gallery />
        <FAQ />
        <RSVP />
        <Footer />
        <MusicFab ref={musicFabRef} />
      </div>
    </>
  )
}
