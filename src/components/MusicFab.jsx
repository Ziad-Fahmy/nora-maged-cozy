import { useState, useRef, forwardRef, useImperativeHandle } from 'react'

const MusicFab = forwardRef(function MusicFab(props, ref) {
  const [playing, setPlaying] = useState(false)
  const audioRef = useRef(null)

  useImperativeHandle(ref, () => ({
    play() {
      const audio = audioRef.current
      if (!audio) return
      audio.volume = 0.35
      audio.play().catch(() => {})
      setPlaying(true)
    }
  }))

  const toggle = () => {
    const audio = audioRef.current
    if (!audio) return
    if (playing) {
      audio.pause()
      setPlaying(false)
    } else {
      audio.volume = 0.35
      audio.play().catch(() => {})
      setPlaying(true)
    }
  }

  return (
    <>
      <button 
        onClick={toggle} 
        title="Toggle music"
        style={{
          position: 'fixed', bottom: '30px', left: '30px', zIndex: 50,
          width: '50px', height: '50px', borderRadius: '50%',
          background: 'var(--accent-color)', border: 'none',
          boxShadow: 'var(--shadow-soft)', cursor: 'pointer',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          transition: 'transform 0.3s ease, background 0.3s ease'
        }}
        onMouseOver={e => e.currentTarget.style.transform = 'scale(1.1)'}
        onMouseOut={e => e.currentTarget.style.transform = 'scale(1)'}
      >
        <div style={{ display: 'flex', gap: '3px', height: '16px', alignItems: 'flex-end' }}>
          {[1, 2, 3, 4].map(i => (
            <div key={i} style={{
              width: '3px', background: '#fff', borderRadius: '2px',
              animation: playing ? `musicBar ${0.8 + (i * 0.2)}s ease-in-out infinite alternate` : 'none',
              height: playing ? '100%' : '4px', transition: 'height 0.3s ease'
            }} />
          ))}
        </div>
        <style>{`
          @keyframes musicBar {
            0% { height: 4px; }
            100% { height: 16px; }
          }
        `}</style>
      </button>
      <audio ref={audioRef} loop>
        <source src="/muu.mp4" type="audio/mp4" />
      </audio>
    </>
  )
})

export default MusicFab
