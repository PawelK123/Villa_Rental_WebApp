import { useMemo, useState } from 'react'
import AvailabilityCalendar from './AvailabilityCalendar'
import { createReservation } from '../api'

function todayISO() {
  const t = new Date()
  return `${t.getFullYear()}-${String(t.getMonth()+1).padStart(2,'0')}-${String(t.getDate()).padStart(2,'0')}`
}
function nextDayISO(iso) {
  const [y,m,d] = iso.split('-').map(Number)
  const t = new Date(y, m-1, d+1)
  return `${t.getFullYear()}-${String(t.getMonth()+1).padStart(2,'0')}-${String(t.getDate()).padStart(2,'0')}`
}

export default function LocationBooking() {
  const [checkIn, setCheckIn] = useState('')
  const [checkOut, setCheckOut] = useState('')
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [guests, setGuests] = useState(1)
  const [status, setStatus] = useState(null) // 'loading' | 'success' | 'error'
  const [errorMsg, setErrorMsg] = useState('')
  const minStay = useMemo(() => todayISO(), [])

  const handleSubmit = async () => {
    if (!checkIn || !checkOut || !name || !email) {
      setStatus('error')
      setErrorMsg('Wypełnij wszystkie wymagane pola i wybierz daty.')
      return
    }
    setStatus('loading')
    try {
      await createReservation({
        name, email, phone, guests: Number(guests),
        check_in: checkIn, check_out: checkOut,
      })
      setStatus('success')
      // Wyczyść formularz
      setCheckIn(''); setCheckOut(''); setName(''); setEmail(''); setPhone(''); setGuests(1)
    } catch (err) {
      setStatus('error')
      setErrorMsg(err.message)
    }
  }

  return (
    <section id="rezerwacja" style={{ padding: '100px 0', background: '#faf8f5' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 48px' }}>

        <div style={{ textAlign: 'center', marginBottom: '40px' }}>
          <p style={{ fontFamily: "'Jost', sans-serif", fontSize: '11px', letterSpacing: '0.22em', textTransform: 'uppercase', color: '#b08d57', marginBottom: '14px' }}>Lokalizacja & Rezerwacja</p>
          <h2 style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", fontSize: 'clamp(36px, 4vw, 52px)', fontWeight: 400, color: '#2c2416' }}>
            Znajdź nas i <em style={{ fontWeight: 300 }}>zarezerwuj pobyt</em>
          </h2>
        </div>

        <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '44px' }}>
          <AvailabilityCalendar
            checkIn={checkIn} checkOut={checkOut}
            onDatesChange={({ checkIn: inD, checkOut: outD }) => { setCheckIn(inD); setCheckOut(outD) }}
          />
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 420px', gap: '48px', alignItems: 'start' }}>
          {/* Lewa kolumna — lokalizacja + mapa */}
          <div>
            <div style={{ marginBottom: '32px' }}>
              <h3 style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", fontSize: '28px', fontWeight: 400, color: '#2c2416', marginBottom: '8px' }}>Nasza lokalizacja</h3>
              <p style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", fontSize: '16px', fontStyle: 'italic', color: '#8a7050', marginBottom: '24px' }}>La Marina El Pinet, 22 km od lotniska Alicante</p>
              {[
                { icon: '🦩', text: '700 m do morza przez wydmy i park z flamingami' },
                { icon: '🥂', text: 'Restauracja 50 m, kilka przy plaży i w miasteczku' },
                { icon: '👙', text: '3,6 km aquapark i SPA' },
                { icon: '✈️', text: '22 km od lotniska Alicante-Elche' },
              ].map((item, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '12px 0', borderBottom: '1px solid rgba(176,141,87,0.15)' }}>
                  <span style={{ fontSize: '18px', width: '28px' }}>{item.icon}</span>
                  <span style={{ fontFamily: "'Jost', sans-serif", fontSize: '14px', fontWeight: 300, color: '#4a3a22' }}>{item.text}</span>
                </div>
              ))}
            </div>
            <div style={{ borderRadius: '2px', overflow: 'hidden', boxShadow: '0 4px 24px rgba(44,36,22,0.1)' }}>
              <iframe
                title="Lokalizacja La Marina"
                src="https://www.google.com/maps?q=38.1557481,-0.6369348&z=17&output=embed"
                width="100%" height="320" style={{ border: 0, display: 'block' }} allowFullScreen loading="lazy"
              />
            </div>
            <p style={{ fontFamily: "'Jost', sans-serif", fontSize: '13px', color: '#8a7050', marginTop: '12px', textAlign: 'center' }}>La Marina El Pinet, Alicante, Hiszpania</p>
          </div>

          {/* Prawa kolumna — formularz */}
          <div style={{ background: '#2c2416', borderRadius: '2px', padding: '40px 36px', boxShadow: '0 20px 60px rgba(44,36,22,0.2)' }}>
            <h3 style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", fontSize: '28px', fontWeight: 400, color: '#fff', marginBottom: '6px' }}>Zarezerwuj pobyt</h3>
            <p style={{ fontFamily: "'Jost', sans-serif", fontSize: '13px', color: 'rgba(255,255,255,0.5)', marginBottom: '32px' }}>Wypełnij formularz — potwierdzimy w ciągu 24h</p>

            {status === 'success' ? (
              <div style={{ textAlign: 'center', padding: '32px 0' }}>
                <div style={{ fontSize: '40px', marginBottom: '16px' }}>✅</div>
                <p style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", fontSize: '22px', color: '#fff', marginBottom: '8px' }}>Rezerwacja przyjęta!</p>
                <p style={{ fontFamily: "'Jost', sans-serif", fontSize: '13px', color: 'rgba(255,255,255,0.5)' }}>Skontaktujemy się z Tobą wkrótce.</p>
                <button onClick={() => setStatus(null)} style={{ marginTop: '24px', background: 'transparent', border: '1px solid rgba(255,255,255,0.2)', color: 'rgba(255,255,255,0.6)', padding: '8px 20px', borderRadius: '2px', cursor: 'pointer', fontFamily: "'Jost', sans-serif", fontSize: '12px' }}>
                  Nowa rezerwacja
                </button>
              </div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                {[
                  { label: 'Przyjazd', type: 'date', value: checkIn, min: minStay, onChange: e => { setCheckIn(e.target.value); if (checkOut && e.target.value >= checkOut) setCheckOut('') } },
                  { label: 'Wyjazd', type: 'date', value: checkOut, min: checkIn ? nextDayISO(checkIn) : minStay, onChange: e => setCheckOut(e.target.value) },
                  { label: 'Imię i nazwisko *', type: 'text', value: name, placeholder: 'Jan Kowalski', onChange: e => setName(e.target.value) },
                  { label: 'Adres e-mail *', type: 'email', value: email, placeholder: 'jan@email.com', onChange: e => setEmail(e.target.value) },
                  { label: 'Telefon', type: 'tel', value: phone, placeholder: '+48 500 000 000', onChange: e => setPhone(e.target.value) },
                ].map((field, i) => (
                  <div key={i}>
                    <label style={{ fontFamily: "'Jost', sans-serif", fontSize: '11px', letterSpacing: '0.14em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.5)', display: 'block', marginBottom: '6px' }}>{field.label}</label>
                    <input type={field.type} value={field.value} placeholder={field.placeholder || ''} min={field.min} onChange={field.onChange} style={{ width: '100%', padding: '11px 14px', background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.12)', borderRadius: '2px', color: '#fff', fontSize: '14px', fontFamily: "'Jost', sans-serif", outline: 'none', boxSizing: 'border-box', colorScheme: 'dark' }} />
                  </div>
                ))}

                <div>
                  <label style={{ fontFamily: "'Jost', sans-serif", fontSize: '11px', letterSpacing: '0.14em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.5)', display: 'block', marginBottom: '6px' }}>Liczba gości</label>
                  <select value={guests} onChange={e => setGuests(e.target.value)} style={{ width: '100%', padding: '11px 14px', background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.12)', borderRadius: '2px', color: '#fff', fontSize: '14px', fontFamily: "'Jost', sans-serif", outline: 'none', boxSizing: 'border-box', colorScheme: 'dark' }}>
                    {[...Array(6)].map((_, i) => (
                      <option
                      key={i+1}
                      value={i+1}
                      style={{ background: '#2c2416', color: '#fff' }}
                    >
                      {i+1} {i === 0 ? 'osoba' : i < 4 ? 'osoby' : 'osób'}
                    </option>
                    ))}
                  </select>
                </div>

                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '16px 0', borderTop: '1px solid rgba(255,255,255,0.1)', borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
                  <span style={{ fontFamily: "'Jost', sans-serif", fontSize: '13px', color: 'rgba(255,255,255,0.5)' }}>Cena za noc</span>
                  <span style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", fontSize: '24px', fontWeight: 500, color: '#b08d57' }}>od € 60</span>
                </div>

                {status === 'error' && (
                  <p style={{ fontFamily: "'Jost', sans-serif", fontSize: '12px', color: '#ff8a8a', margin: 0 }}>⚠ {errorMsg}</p>
                )}

                <button
                  onClick={handleSubmit}
                  disabled={status === 'loading'}
                  style={{ width: '100%', padding: '15px', background: status === 'loading' ? '#8a6e3e' : '#b08d57', border: 'none', borderRadius: '2px', color: '#fff', fontFamily: "'Jost', sans-serif", fontSize: '13px', fontWeight: 500, letterSpacing: '0.14em', textTransform: 'uppercase', cursor: status === 'loading' ? 'wait' : 'pointer' }}
                >
                  {status === 'loading' ? 'Wysyłanie...' : 'Zarezerwuj teraz'}
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
