export default function Footer() {
  const scrollTo = (id) => {
    const el = document.getElementById(id)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <footer style={{
      background: '#1a1208',
      padding: '48px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      flexWrap: 'wrap',
      gap: '24px',
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#b08d57" strokeWidth="1.5">
          <path d="M3 9.5L12 3l9 6.5V21H3V9.5z"/>
          <path d="M9 21V12h6v9"/>
        </svg>
        <span style={{
          fontFamily: "'Cormorant Garamond', Georgia, serif",
          fontSize: '20px', fontWeight: 500, color: '#fff',
        }}>La Marina El Pinet</span>
      </div>

      <div style={{ display: 'flex', gap: '32px' }}>
        {[
          { name: 'Home', id: 'home' },
          { name: 'O apartamencie', id: 'o-apartamencie' },
          { name: 'Galeria', id: 'galeria' },
          { name: 'Rezerwacja', id: 'rezerwacja' },
        ].map(item => (
          <a
            key={item.id}
            href={`#${item.id}`}
            onClick={(e) => { e.preventDefault(); scrollTo(item.id) }}
            style={{
              fontFamily: "'Jost', sans-serif",
              fontSize: '12px', letterSpacing: '0.12em', textTransform: 'uppercase',
              color: 'rgba(255,255,255,0.4)', textDecoration: 'none',
              cursor: 'pointer', transition: 'color 0.2s',
            }}
            onMouseEnter={e => e.target.style.color = 'rgba(255,255,255,0.8)'}
            onMouseLeave={e => e.target.style.color = 'rgba(255,255,255,0.4)'}
          >
            {item.name}
          </a>
        ))}
      </div>

      <p style={{
        fontFamily: "'Jost', sans-serif",
        fontSize: '12px', color: 'rgba(255,255,255,0.3)',
      }}>
        © 2025 La Marina El Pinet · Alicante, Hiszpania
      </p>
    </footer>
  )
}
