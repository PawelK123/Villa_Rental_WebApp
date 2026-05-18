import { useState } from 'react'

const photos = [
  { src: '/images/img7.jpg', span: 2 },
  { src: '/images/img8.jpg', span: 1 },
  { src: '/images/img4.jpg', span: 1 },
  { src: '/images/img5.jpg', span: 1 },
  { src: '/images/img3.jpg', span: 1 },
  { src: '/images/img11.jpg', span: 1 },
  { src: '/images/img1.jpg', span: 2 },
]

export default function Gallery() {
  const [hovered, setHovered] = useState(null)
  const [lightbox, setLightbox] = useState(null)

  return (
    <section id="galeria" style={{
      padding: '100px 0',
      background: '#f2ede6',
    }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 48px' }}>
        <div style={{ textAlign: 'center', marginBottom: '56px' }}>
          <p style={{
            fontFamily: "'Jost', sans-serif",
            fontSize: '11px', letterSpacing: '0.22em', textTransform: 'uppercase',
            color: '#b08d57', marginBottom: '14px',
          }}>Galeria</p>
          <h2 style={{
            fontFamily: "'Cormorant Garamond', Georgia, serif",
            fontSize: 'clamp(36px, 4vw, 52px)',
            fontWeight: 400, color: '#2c2416',
          }}>
            Odkryj <em style={{ fontWeight: 300 }}>piękno apartamentu</em>
          </h2>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(3, 1fr)',
          gap: '12px',
        }}>
          {photos.map((p, i) => (
            <div
              key={i}
              onClick={() => setLightbox(p.src)}
              onMouseEnter={() => setHovered(i)}
              onMouseLeave={() => setHovered(null)}
              style={{
                gridColumn: p.span === 2 ? 'span 2' : 'span 1',
                height: '260px',
                overflow: 'hidden',
                borderRadius: '2px',
                cursor: 'zoom-in',
                position: 'relative',
              }}
            >
              <img
                src={p.src}
                alt={`Zdjęcie ${i + 1}`}
                style={{
                  width: '100%', height: '100%',
                  objectFit: 'cover',
                  transition: 'transform 0.6s ease',
                  transform: hovered === i ? 'scale(1.06)' : 'scale(1)',
                }}
              />
              <div style={{
                position: 'absolute', inset: 0,
                background: 'rgba(44,36,22,0.0)',
                transition: 'background 0.3s',
                ...(hovered === i ? { background: 'rgba(44,36,22,0.15)' } : {}),
              }} />
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {lightbox && (
        <div
          onClick={() => setLightbox(null)}
          style={{
            position: 'fixed', inset: 0, zIndex: 1000,
            background: 'rgba(10,8,5,0.92)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            cursor: 'zoom-out',
          }}
        >
          <img
            src={lightbox}
            alt="Lightbox"
            style={{
              maxWidth: '90vw', maxHeight: '90vh',
              objectFit: 'contain', borderRadius: '2px',
              boxShadow: '0 20px 80px rgba(0,0,0,0.5)',
            }}
          />
          <button
            onClick={() => setLightbox(null)}
            style={{
              position: 'fixed', top: '24px', right: '32px',
              background: 'none', border: '1px solid rgba(255,255,255,0.3)',
              color: '#fff', fontSize: '20px', width: '40px', height: '40px',
              borderRadius: '50%', cursor: 'pointer',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}
          >×</button>
        </div>
      )}
    </section>
  )
}
