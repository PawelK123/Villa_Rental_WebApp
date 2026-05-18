import { useState, useEffect } from 'react'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const scrollTo = (id) => {
    const el = document.getElementById(id)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  const navStyle = {
    position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100,
    display: 'flex', alignItems: 'center', justifyContent: 'space-between',
    padding: '20px 48px',
    transition: 'all 0.4s ease',
    background: scrolled ? 'rgba(250,248,245,0.96)' : 'transparent',
    backdropFilter: scrolled ? 'blur(12px)' : 'none',
    borderBottom: scrolled ? '1px solid rgba(180,160,120,0.2)' : 'none',
  }

  const logoStyle = {
    fontFamily: "'Cormorant Garamond', Georgia, serif",
    fontSize: '22px', fontWeight: 600, letterSpacing: '0.04em',
    color: scrolled ? '#2c2416' : '#fff',
    display: 'flex', alignItems: 'center', gap: '10px',
    cursor: 'pointer', background: 'none', border: 'none', padding: 0,
  }

  const linkStyle = {
    fontFamily: "'Jost', sans-serif",
    fontSize: '13px', fontWeight: 400, letterSpacing: '0.12em',
    textTransform: 'uppercase',
    color: scrolled ? '#5a4a2e' : 'rgba(255,255,255,0.85)',
    cursor: 'pointer', transition: 'color 0.2s',
    background: 'none', border: 'none', padding: 0,
  }

  const links = [
    { name: 'Home', id: 'home' },
    { name: 'O apartamencie', id: 'o-apartamencie' },
    { name: 'Galeria', id: 'galeria' },
    { name: 'Kontakt', id: 'rezerwacja' },
  ]

  return (
    <nav style={navStyle}>
      <button onClick={() => scrollTo('home')} style={logoStyle}>
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M3 9.5L12 3l9 6.5V21H3V9.5z"/>
          <path d="M9 21V12h6v9"/>
        </svg>
        La Marina El Pinet
      </button>

      <div style={{ display: 'flex', gap: '36px', alignItems: 'center' }}>
        {links.map(item => (
          <button key={item.id} onClick={() => scrollTo(item.id)} style={linkStyle}>
            {item.name}
          </button>
        ))}
        <button
          onClick={() => scrollTo('rezerwacja')}
          style={{
            ...linkStyle,
            color: '#fff',
            background: scrolled ? '#b08d57' : 'rgba(255,255,255,0.15)',
            border: '1px solid rgba(255,255,255,0.4)',
            padding: '8px 22px',
            borderRadius: '2px',
            backdropFilter: 'blur(4px)',
          }}
        >Rezerwuj</button>
      </div>
    </nav>
  )
}
