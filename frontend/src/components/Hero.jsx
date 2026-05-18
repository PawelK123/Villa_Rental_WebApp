import { useEffect, useState } from 'react'

export default function Hero() {
  const [scrollY, setScrollY] = useState(0)

  useEffect(() => {
    const onScroll = () => setScrollY(window.scrollY)
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const vh = typeof window !== 'undefined' ? window.innerHeight : 800
  const heroHeight = vh * 0.65
  const scrollProgress = Math.min(scrollY / (heroHeight * 0.95), 1)

  const overlayAlpha = 0.42 + scrollProgress * 0.06

 return (
  <section
    id="home"
    style={{
      position: 'relative',
      height: '65vh',
      minHeight: '480px',
      overflow: 'hidden',
      isolation: 'isolate',
    }}
  >
      <div style={{ position: 'absolute', inset: 0, overflow: 'hidden', zIndex: 0 }}>
        <div
          className="hero-bg-ken"
          style={{
          position: 'absolute',
          inset: '0',
          backgroundImage: "url('/images/img6.jpg')",
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          filter: 'brightness(0.9)',
        }}
              />
      </div>

      <div
        aria-hidden
        className="hero-ambient-drift hero-ambient-under"
        style={{
          position: 'absolute',
          inset: '-28%',
          zIndex: 0,
          pointerEvents: 'none',
          mixBlendMode: 'soft-light',
          background: `
            radial-gradient(ellipse 88% 58% at 16% 26%, rgba(176,141,87,0.42) 0%, transparent 54%),
            radial-gradient(ellipse 72% 48% at 86% 58%, rgba(130,175,255,0.36) 0%, transparent 50%),
            radial-gradient(ellipse 52% 38% at 52% 88%, rgba(255,200,140,0.32) 0%, transparent 56%)
          `,
          opacity: 1,
        }}
      />

      <div style={{
        position: 'absolute', inset: 0,
        zIndex: 0,
        background: `linear-gradient(to bottom, rgba(12,24,48,${overlayAlpha * 0.6}) 0%, rgba(8,18,42,${overlayAlpha * 0.92}) 100%)`,
      }} />

      <div
        aria-hidden
        className="hero-ambient-drift hero-ambient-over"
        style={{
          position: 'absolute',
          inset: '-22%',
          zIndex: 1,
          pointerEvents: 'none',
          mixBlendMode: 'screen',
          background: `
            radial-gradient(ellipse 92% 62% at 14% 22%, rgba(255,210,160,0.95) 0%, transparent 58%),
            radial-gradient(ellipse 78% 52% at 88% 52%, rgba(200,225,255,0.85) 0%, transparent 52%),
            radial-gradient(ellipse 58% 42% at 48% 92%, rgba(255,220,185,0.75) 0%, transparent 58%)
          `,
        }}
      />

      <div style={{
        position: 'relative', zIndex: 4,
        display: 'flex', flexDirection: 'column',
        alignItems: 'center', justifyContent: 'center',
        height: '100%', textAlign: 'center', padding: '0 24px',
      }}>
        <p style={{
          fontFamily: "'Jost', sans-serif",
          fontSize: '11px', letterSpacing: '0.25em', textTransform: 'uppercase',
          color: 'rgba(200,220,255,0.75)', marginBottom: '16px',
          animation: 'fadeUp 0.8s ease both',
        }}>La Marina El Pinet · Alicante · Hiszpania</p>

        <h1 style={{
          fontFamily: "'Cormorant Garamond', Georgia, serif",
          fontSize: 'clamp(48px, 7vw, 82px)',
          fontWeight: 300, lineHeight: 1.05,
          color: '#fff', marginBottom: '10px',
          animation: 'fadeUp 0.8s ease 0.15s both',
        }}>Casa Luka</h1>

        <p style={{
          fontFamily: "'Cormorant Garamond', Georgia, serif",
          fontSize: 'clamp(16px, 2vw, 22px)',
          fontStyle: 'italic', fontWeight: 300,
          color: 'rgba(255,240,210,0.85)', marginBottom: '32px',
          animation: 'fadeUp 0.8s ease 0.25s both',
        }}>Komfortowy apartament z basenem przy morzu — Twój wypoczynek na Costa Blanca</p>

        <div style={{ display: 'flex', marginBottom: '36px', animation: 'fadeUp 0.8s ease 0.35s both' }}>
          {[
            { num: '2', label: 'Sypialnie' },
            { num: '6', label: 'Gości' },
            { num: '700 m', label: 'Do morza' },
            { num: '70 m²', label: 'Apartament' },
          ].map((s, i) => (
            <div key={i} style={{
              textAlign: 'center', padding: '0 24px',
              borderRight: i < 3 ? '1px solid rgba(255,255,255,0.2)' : 'none',
            }}>
              <div style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", fontSize: '26px', fontWeight: 500, color: '#fff', lineHeight: 1 }}>{s.num}</div>
              <div style={{ fontFamily: "'Jost', sans-serif", fontSize: '10px', letterSpacing: '0.12em', textTransform: 'uppercase', color: 'rgba(200,210,230,0.65)', marginTop: '4px' }}>{s.label}</div>
            </div>
          ))}
        </div>

        <a href="#rezerwacja" style={{
          fontFamily: "'Jost', sans-serif",
          fontSize: '12px', letterSpacing: '0.14em', textTransform: 'uppercase',
          color: '#fff', background: '#b08d57',
          padding: '13px 36px', borderRadius: '2px', textDecoration: 'none',
          animation: 'fadeUp 0.8s ease 0.45s both',
        }}>Sprawdź dostępność</a>
      </div>

      <div style={{
        position: 'absolute', bottom: '20px', left: '50%',
        transform: 'translateX(-50%)',
        zIndex: 4,
        opacity: Math.max(0, 1 - scrollProgress * 2.8),
      }}>
        <div style={{
          width: '1px', height: '36px', margin: '0 auto',
          background: 'linear-gradient(to bottom, rgba(255,255,255,0.5), transparent)',
          animation: 'scrollLine 1.5s ease infinite',
        }} />
      </div>

      <style>{`
        @keyframes heroKen {
          0% { transform: scale(1) translate3d(0%, 0%, 0); }
          100% { transform: scale(1.14) translate3d(-2.8%, -2.2%, 0); }
        }
        @keyframes heroAmbient {
          0% { transform: translate3d(-3.5%, -2.5%, 0) rotate(0deg); }
          100% { transform: translate3d(3.5%, 3%, 0) rotate(2deg); }
        }
        @keyframes heroAmbientOver {
          0% { transform: translate3d(2%, -2%, 0) rotate(0deg); opacity: 0.34; }
          100% { transform: translate3d(-3%, 2.5%, 0) rotate(-1.5deg); opacity: 0.52; }
        }
        .hero-bg-ken {
          animation: heroKen 26s ease-in-out infinite alternate;
          will-change: transform;
        }
        .hero-ambient-under {
          animation: heroAmbient 20s ease-in-out infinite alternate;
          will-change: transform;
        }
        .hero-ambient-over {
          animation: heroAmbientOver 24s ease-in-out infinite alternate;
          will-change: transform, opacity;
        }
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes scrollLine {
          0%,100% { opacity: 0.3; } 50% { opacity: 1; }
        }
        @media (prefers-reduced-motion: reduce) {
          .hero-bg-ken, .hero-ambient-under, .hero-ambient-over { animation: none !important; }
          .hero-bg-ken { transform: scale(1.06) translate3d(-1%, -0.8%, 0); }
          .hero-ambient-over { opacity: 0.4; transform: none; }
        }
      `}</style>
    </section>
  )
}
