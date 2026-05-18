import { useState } from 'react'

const API_BASE_URL = import.meta.env.VITE_API_URL || ''

const inputStyle = {
  width: '100%', padding: '9px 12px',
  background: '#f5f3ef',
  border: '1px solid rgba(176,141,87,0.3)',
  borderRadius: '2px', fontSize: '14px',
  fontFamily: "'Jost', sans-serif",
  color: '#2c2416', outline: 'none',
  boxSizing: 'border-box',
}

const EMPTY_FORM = {
  name: '', email: '', phone: '', guests: 1,
  check_in: '', check_out: '',
}

const STATUS_META = {
  pending: {
    label: 'Oczekuje',
    bg: '#fff3cd',
    color: '#9a6700',
    border: 'rgba(154,103,0,0.18)',
  },
  confirmed: {
    label: 'Potwierdzona',
    bg: '#e8f5ee',
    color: '#2d7a4f',
    border: 'rgba(45,122,79,0.18)',
  },
  cancelled: {
    label: 'Anulowana',
    bg: '#fdecea',
    color: '#c0392b',
    border: 'rgba(192,57,43,0.18)',
  },
}

function normalizeApiError(err, fallbackMessage) {
  if (!err) return fallbackMessage
  if (typeof err.detail === 'string') return err.detail
  if (Array.isArray(err.detail)) {
    const messages = err.detail
      .map((item) => {
        if (typeof item === 'string') return item
        if (item && typeof item.msg === 'string') return item.msg.replace('Value error, ', '')
        return null
      })
      .filter(Boolean)
    if (messages.length > 0) return messages.join(', ')
  }
  return fallbackMessage
}

export default function Admin() {
  const [password, setPassword] = useState('')
  const [authed, setAuthed] = useState(false)
  const [reservations, setReservations] = useState([])
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const [form, setForm] = useState(EMPTY_FORM)
  const [formError, setFormError] = useState('')
  const [formSuccess, setFormSuccess] = useState(false)
  const [filter, setFilter] = useState('all')
  const [adminPassword, setAdminPassword] = useState('')

  const login = async () => {
    setLoading(true)
    setError('')
    try {
      const res = await fetch(`${API_BASE_URL}/api/admin/reservations`, {
        headers: { 'x-admin-password': password }
      })
      if (!res.ok) throw new Error()
      const data = await res.json()
      setAdminPassword(password)
      setReservations(data)
      setAuthed(true)
    } catch {
      setError('Nieprawidlowe haslo')
    } finally {
      setLoading(false)
    }
  }

  const handleConfirm = async (id) => {
    try {
      const res = await fetch(`${API_BASE_URL}/api/admin/reservations/${id}/confirm`, {
        method: 'POST',
        headers: { 'x-admin-password': adminPassword }
      })
      if (!res.ok) {
        const err = await res.json()
        throw new Error(normalizeApiError(err, 'Blad potwierdzania'))
      }
      const confirmed = await res.json()
      setReservations((prev) => prev.map((r) => (r.id === id ? confirmed : r)))
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Blad potwierdzania')
    }
  }

  const handleCancel = async (id) => {
    if (!confirm('Anulowac te rezerwacje?')) return
    try {
      const res = await fetch(`${API_BASE_URL}/api/admin/reservations/${id}`, {
        method: 'DELETE',
        headers: { 'x-admin-password': adminPassword }
      })
      if (!res.ok) {
        const err = await res.json()
        throw new Error(normalizeApiError(err, 'Blad anulowania'))
      }
      setReservations((prev) => prev.map((r) => (r.id === id ? { ...r, status: 'cancelled' } : r)))
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Blad anulowania')
    }
  }

  const handleAdd = async () => {
    setFormError('')
    setFormSuccess(false)
    if (!form.name || !form.email || !form.check_in || !form.check_out) {
      setFormError('Wypelnij wszystkie wymagane pola')
      return
    }
    try {
      const res = await fetch(`${API_BASE_URL}/api/admin/reservations`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'x-admin-password': adminPassword },
        body: JSON.stringify({ ...form, guests: Number(form.guests) })
      })
      if (!res.ok) {
        const err = await res.json()
        throw new Error(normalizeApiError(err, 'Blad dodawania'))
      }
      const created = await res.json()
      setReservations((prev) => [...prev, created].sort((a, b) => a.check_in.localeCompare(b.check_in)))
      setForm(EMPTY_FORM)
      setFormSuccess(true)
    } catch (err) {
      setFormError(err instanceof Error ? err.message : 'Blad dodawania')
    }
  }

  const filtered = reservations.filter((r) => filter === 'all' || r.status === filter)

  if (!authed) {
    return (
      <div style={{
        minHeight: '100vh', background: '#faf8f5',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
      }}>
        <div style={{
          background: '#2c2416', borderRadius: '2px',
          padding: '48px 40px', width: '360px',
          boxShadow: '0 20px 60px rgba(44,36,22,0.2)',
        }}>
          <h2 style={{
            fontFamily: "'Cormorant Garamond', Georgia, serif",
            fontSize: '28px', fontWeight: 400, color: '#fff',
            marginBottom: '6px',
          }}>Panel admina</h2>
          <p style={{
            fontFamily: "'Jost', sans-serif",
            fontSize: '13px', color: 'rgba(255,255,255,0.4)',
            marginBottom: '28px',
          }}>Casa Luka · Zarzadzanie rezerwacjami</p>

          <input
            type="password"
            placeholder="Haslo"
            value={password}
            onChange={e => setPassword(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && login()}
            style={{
              ...inputStyle,
              background: 'rgba(255,255,255,0.06)',
              border: '1px solid rgba(255,255,255,0.12)',
              color: '#fff', marginBottom: '12px',
              colorScheme: 'dark',
            }}
          />
          {error && <p style={{ fontFamily: "'Jost', sans-serif", fontSize: '12px', color: '#ff8a8a', marginBottom: '12px' }}>{error}</p>}
          <button
            onClick={login}
            disabled={loading}
            style={{
              width: '100%', padding: '13px',
              background: '#b08d57', border: 'none', borderRadius: '2px',
              color: '#fff', fontFamily: "'Jost', sans-serif",
              fontSize: '13px', fontWeight: 500,
              letterSpacing: '0.12em', textTransform: 'uppercase',
              cursor: 'pointer',
            }}
          >{loading ? 'Logowanie...' : 'Zaloguj'}</button>
        </div>
      </div>
    )
  }

  return (
    <div style={{ minHeight: '100vh', background: '#faf8f5', padding: '48px' }}>
      <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '40px' }}>
          <div>
            <p style={{ fontFamily: "'Jost', sans-serif", fontSize: '11px', letterSpacing: '0.22em', textTransform: 'uppercase', color: '#b08d57', marginBottom: '6px' }}>Panel admina</p>
            <h1 style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", fontSize: '36px', fontWeight: 400, color: '#2c2416' }}>Rezerwacje</h1>
          </div>
          <a href="/" style={{ fontFamily: "'Jost', sans-serif", fontSize: '12px', color: '#8a7050', textDecoration: 'none', letterSpacing: '0.1em' }}>← Wroc do strony</a>
        </div>

        {error && (
          <p style={{ fontFamily: "'Jost', sans-serif", fontSize: '13px', color: '#c0392b', marginBottom: '18px' }}>
            {error}
          </p>
        )}

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '16px', marginBottom: '40px' }}>
          {[
            { label: 'Wszystkie', value: reservations.length, color: '#2c2416' },
            { label: 'Oczekujace', value: reservations.filter(r => r.status === 'pending').length, color: '#9a6700' },
            { label: 'Potwierdzone', value: reservations.filter(r => r.status === 'confirmed').length, color: '#2d7a4f' },
            { label: 'Anulowane', value: reservations.filter(r => r.status === 'cancelled').length, color: '#c0392b' },
          ].map(s => (
            <div key={s.label} style={{ background: '#fff', border: '1px solid rgba(176,141,87,0.2)', borderRadius: '2px', padding: '20px 24px' }}>
              <div style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", fontSize: '36px', fontWeight: 400, color: s.color }}>{s.value}</div>
              <div style={{ fontFamily: "'Jost', sans-serif", fontSize: '11px', letterSpacing: '0.1em', textTransform: 'uppercase', color: '#8a7050', marginTop: '4px' }}>{s.label}</div>
            </div>
          ))}
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 340px', gap: '32px', alignItems: 'start' }}>
          <div>
            <div style={{ display: 'flex', gap: '8px', marginBottom: '16px', flexWrap: 'wrap' }}>
              {['all', 'pending', 'confirmed', 'cancelled'].map(f => (
                <button key={f} onClick={() => setFilter(f)} style={{
                  padding: '6px 16px', borderRadius: '2px', cursor: 'pointer',
                  fontFamily: "'Jost', sans-serif", fontSize: '12px',
                  letterSpacing: '0.1em', textTransform: 'uppercase',
                  background: filter === f ? '#2c2416' : '#fff',
                  color: filter === f ? '#fff' : '#8a7050',
                  border: '1px solid rgba(176,141,87,0.3)',
                }}>
                  {f === 'all' ? 'Wszystkie' : f === 'pending' ? 'Oczekujace' : f === 'confirmed' ? 'Potwierdzone' : 'Anulowane'}
                </button>
              ))}
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              {filtered.length === 0 && (
                <p style={{ fontFamily: "'Jost', sans-serif", fontSize: '14px', color: '#8a7050', padding: '24px 0' }}>Brak rezerwacji</p>
              )}
              {filtered.map(r => {
                const meta = STATUS_META[r.status] || STATUS_META.pending
                return (
                  <div key={r.id} style={{
                    background: '#fff',
                    border: `1px solid ${meta.border}`,
                    borderRadius: '2px', padding: '16px 20px',
                    display: 'grid', gridTemplateColumns: '1fr auto',
                    gap: '12px', alignItems: 'center',
                    opacity: r.status === 'cancelled' ? 0.7 : 1,
                  }}>
                    <div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '4px', flexWrap: 'wrap' }}>
                        <span style={{ fontFamily: "'Jost', sans-serif", fontSize: '14px', fontWeight: 500, color: '#2c2416' }}>{r.name}</span>
                        <span style={{
                          fontFamily: "'Jost', sans-serif", fontSize: '10px',
                          letterSpacing: '0.1em', textTransform: 'uppercase',
                          padding: '2px 8px', borderRadius: '2px',
                          background: meta.bg,
                          color: meta.color,
                        }}>{meta.label}</span>
                      </div>
                      <div style={{ fontFamily: "'Jost', sans-serif", fontSize: '13px', color: '#8a7050' }}>
                        {r.check_in} → {r.check_out} · {r.guests} {r.guests === 1 ? 'osoba' : r.guests < 5 ? 'osoby' : 'osob'}
                      </div>
                      <div style={{ fontFamily: "'Jost', sans-serif", fontSize: '12px', color: '#b08d57', marginTop: '2px' }}>
                        {r.email} {r.phone ? `· ${r.phone}` : ''}
                      </div>
                    </div>
                    <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', justifyContent: 'flex-end' }}>
                      {r.status === 'pending' && (
                        <button onClick={() => handleConfirm(r.id)} style={{
                          padding: '7px 14px', background: '#2d7a4f',
                          border: '1px solid rgba(45,122,79,0.3)', borderRadius: '2px',
                          color: '#fff', fontFamily: "'Jost', sans-serif",
                          fontSize: '11px', letterSpacing: '0.1em', textTransform: 'uppercase',
                          cursor: 'pointer', whiteSpace: 'nowrap',
                        }}>Potwierdz</button>
                      )}
                      {r.status !== 'cancelled' && (
                        <button onClick={() => handleCancel(r.id)} style={{
                          padding: '7px 14px', background: 'transparent',
                          border: '1px solid rgba(192,57,43,0.3)', borderRadius: '2px',
                          color: '#c0392b', fontFamily: "'Jost', sans-serif",
                          fontSize: '11px', letterSpacing: '0.1em', textTransform: 'uppercase',
                          cursor: 'pointer', whiteSpace: 'nowrap',
                        }}>Anuluj</button>
                      )}
                    </div>
                  </div>
                )
              })}
            </div>
          </div>

          <div style={{ background: '#2c2416', borderRadius: '2px', padding: '28px 24px' }}>
            <h3 style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", fontSize: '22px', fontWeight: 400, color: '#fff', marginBottom: '20px' }}>Dodaj rezerwacje</h3>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {[
                { label: 'Imie i nazwisko *', key: 'name', type: 'text', placeholder: 'Jan Kowalski' },
                { label: 'Email *', key: 'email', type: 'email', placeholder: 'jan@email.com' },
                { label: 'Telefon', key: 'phone', type: 'tel', placeholder: '+48 500 000 000' },
                { label: 'Przyjazd *', key: 'check_in', type: 'date' },
                { label: 'Wyjazd *', key: 'check_out', type: 'date' },
              ].map(f => (
                <div key={f.key}>
                  <label style={{ fontFamily: "'Jost', sans-serif", fontSize: '10px', letterSpacing: '0.14em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.45)', display: 'block', marginBottom: '5px' }}>{f.label}</label>
                  <input
                    type={f.type} value={form[f.key]} placeholder={f.placeholder || ''}
                    onChange={e => setForm(prev => ({ ...prev, [f.key]: e.target.value }))}
                    style={{ ...inputStyle, background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.12)', color: '#fff', colorScheme: 'dark' }}
                  />
                </div>
              ))}

              <div>
                <label style={{ fontFamily: "'Jost', sans-serif", fontSize: '10px', letterSpacing: '0.14em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.45)', display: 'block', marginBottom: '5px' }}>Liczba gosci</label>
                <select value={form.guests} onChange={e => setForm(prev => ({ ...prev, guests: e.target.value }))}
                  style={{ ...inputStyle, background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.12)', color: '#fff', colorScheme: 'dark' }}>
                  {[...Array(10)].map((_, i) => (
                    <option key={i + 1} value={i + 1} style={{ background: '#2c2416', color: '#fff' }}>
                      {i + 1} {i === 0 ? 'osoba' : i < 4 ? 'osoby' : 'osob'}
                    </option>
                  ))}
                </select>
              </div>

              {formError && <p style={{ fontFamily: "'Jost', sans-serif", fontSize: '12px', color: '#ff8a8a', margin: 0 }}>{formError}</p>}
              {formSuccess && <p style={{ fontFamily: "'Jost', sans-serif", fontSize: '12px', color: '#7ecfa0', margin: 0 }}>Rezerwacja dodana jako potwierdzona</p>}

              <button onClick={handleAdd} style={{
                width: '100%', padding: '12px', background: '#b08d57',
                border: 'none', borderRadius: '2px', color: '#fff',
                fontFamily: "'Jost', sans-serif", fontSize: '12px', fontWeight: 500,
                letterSpacing: '0.12em', textTransform: 'uppercase', cursor: 'pointer',
              }}>Dodaj rezerwacje</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
