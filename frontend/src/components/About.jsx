const amenities = [
  { icon: '🏊', label: 'Basen dla mieszkańców kompleksu' },
  { icon: '📶', label: 'Szybkie WiFi i Netflix' },
  { icon: '❄️', label: 'Klimatyzacja lub wentylatory' },
  { icon: '🅿️', label: 'Bezpłatny parking' },
  { icon: '🍳', label: 'W pełni wyposażona kuchnia' },
  { icon: '🦩', label: '700 m do morza' },
  { icon: '☀️', label: 'Taras + taras słoneczny' },
  { icon: '🧺', label: 'Akcesoria plażowe' },
]

export default function About() {
  return (
    <section id="o-apartamencie" style={{
      padding: '100px 0',
      background: '#faf8f5',
    }}>
      <div style={{
        maxWidth: '1200px', margin: '0 auto',
        padding: '0 48px',
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        gap: '80px',
        alignItems: 'center',
      }}>
        {/* Left: text */}
        <div>
          <p style={{
            fontFamily: "'Jost', sans-serif",
            fontSize: '11px', letterSpacing: '0.22em', textTransform: 'uppercase',
            color: '#b08d57', marginBottom: '16px',
          }}>O apartamencie</p>

          <h2 style={{
            fontFamily: "'Cormorant Garamond', Georgia, serif",
            fontSize: 'clamp(36px, 4vw, 52px)',
            fontWeight: 400, lineHeight: 1.15,
            color: '#2c2416', marginBottom: '10px',
          }}>
            Twój komfortowy<br />
            <em style={{ fontWeight: 300 }}>apartament nad morzem</em>
          </h2>

          <div style={{
            width: '40px', height: '1px',
            background: '#b08d57', margin: '24px 0',
          }} />

          <p style={{
            fontFamily: "'Jost', sans-serif",
            fontSize: '15px', fontWeight: 300, lineHeight: 1.85,
            color: '#5a4a2e', marginBottom: '16px',
          }}>
            Komfortowy apartament 70 m² w La Marina El Pinet, 22 km od lotniska Alicante.
            Dwie sypialnie oraz salon z rozkładaną sofą zapewniają wygodne spanie dla maksymalnie 6 osób.
          </p>

          <p style={{
            fontFamily: "'Jost', sans-serif",
            fontSize: '15px', fontWeight: 300, lineHeight: 1.85,
            color: '#5a4a2e', marginBottom: '36px',
          }}>
            Na miejscu czeka taras z komfortowym wypoczynkiem, taras słoneczny na dachu,
            basen dla mieszkańców kompleksu oraz spokojna, bezpieczna wakacyjna enklawa blisko morza,
            wydm i parku z flamingami.
          </p>

          {/* Amenities grid */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(2, 1fr)',
            gap: '12px',
          }}>
            {amenities.map((a) => (
              <div key={a.label} style={{
                display: 'flex', alignItems: 'center', gap: '10px',
                padding: '10px 14px',
                background: '#fff',
                border: '1px solid rgba(176,141,87,0.15)',
                borderRadius: '2px',
              }}>
                <span style={{ fontSize: '18px' }}>{a.icon}</span>
                <span style={{
                  fontFamily: "'Jost', sans-serif",
                  fontSize: '13px', fontWeight: 400,
                  color: '#4a3a22',
                }}>{a.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Right: image collage */}
        <div style={{ position: 'relative', height: '520px' }}>
          <img
            src="/images/img9.jpg"
            alt="Salon"
            style={{
              position: 'absolute', top: 0, left: 0,
              width: '78%', height: '72%',
              objectFit: 'cover', borderRadius: '2px',
              boxShadow: '8px 8px 40px rgba(44,36,22,0.15)',
            }}
          />
          <img
            src="/images/img2.jpg"
            alt="Taras"
            style={{
              position: 'absolute', bottom: 0, right: 0,
              width: '58%', height: '48%',
              objectFit: 'cover', borderRadius: '2px',
              boxShadow: '8px 8px 40px rgba(44,36,22,0.15)',
              border: '4px solid #faf8f5',
            }}
          />
          {/* Accent block */}
          <div style={{
            position: 'absolute', bottom: '30px', left: '-20px',
            background: '#b08d57',
            padding: '20px 24px',
            borderRadius: '2px',
          }}>
            <div style={{
              fontFamily: "'Cormorant Garamond', Georgia, serif",
              fontSize: '32px', fontWeight: 500, color: '#fff', lineHeight: 1,
            }}>2 + 1</div>
            <div style={{
              fontFamily: "'Jost', sans-serif",
              fontSize: '11px', letterSpacing: '0.12em',
              color: 'rgba(255,255,255,0.8)', marginTop: '4px',
            }}>Sypialnie + salon</div>
          </div>
        </div>
      </div>
    </section>
  )
}
