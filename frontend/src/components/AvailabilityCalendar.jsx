import { useMemo, useState, useEffect } from 'react'
import { fetchAvailability } from '../api'

const WEEKDAYS = ['Pn', 'Wt', 'Śr', 'Cz', 'Pt', 'So', 'Nd']

const C = {
  shell: '#1c1c1c',
  cellFree: '#2b2b2b',
  cellFreeText: '#f2f2f2',
  cellBookedBg: '#fdf0d5',
  cellBookedText: '#c08540',
  cellPastBg: '#222222',
  cellPastText: '#5a5a5a',
  weekday: '#8a8a8a',
  title: '#ffffff',
  navBg: '#2b2b2b',
  navFg: '#e8e8e8',
  selectedBand: '#383838',
  outline: '#c9a227',
}

function pad2(n) { return String(n).padStart(2, '0') }
function toKey(y, m, d) { return `${y}-${pad2(m + 1)}-${pad2(d)}` }
function parseKey(key) { const [y, m, d] = key.split('-').map(Number); return new Date(y, m - 1, d) }
function startOfToday() { const t = new Date(); t.setHours(0, 0, 0, 0); return t }
function capitalizeMonth(s) { return s ? s.charAt(0).toUpperCase() + s.slice(1) : '' }

export default function AvailabilityCalendar({ checkIn, checkOut, onDatesChange }) {
  const today = useMemo(() => startOfToday(), [])
  const [cursor, setCursor] = useState(() => new Date(today.getFullYear(), today.getMonth(), 1))
  const [bookedDates, setBookedDates] = useState(new Set())
  const [loading, setLoading] = useState(false)

  const y = cursor.getFullYear()
  const m = cursor.getMonth()

  // Pobierz zajęte daty gdy zmienia się miesiąc
  useEffect(() => {
    const month = `${y}-${pad2(m + 1)}`
    setLoading(true)
    fetchAvailability(month)
      .then(data => setBookedDates(new Set(data.booked_dates)))
      .catch(() => setBookedDates(new Set()))
      .finally(() => setLoading(false))
  }, [y, m])

  const monthWord = capitalizeMonth(
    new Intl.DateTimeFormat('pl-PL', { month: 'long' }).format(cursor)
  )
  const titleText = loading
    ? 'Ładowanie...'
    : `Dostępność — ${monthWord} ${y}`

  const firstDow = new Date(y, m, 1).getDay()
  const leading = (firstDow + 6) % 7
  const daysInMonth = new Date(y, m + 1, 0).getDate()

  const cells = []
  for (let i = 0; i < leading; i++) cells.push(null)
  for (let d = 1; d <= daysInMonth; d++) cells.push(d)

  const go = (delta) => setCursor(new Date(y, m + delta, 1))

  const dayFlags = (d) => {
    const dt = new Date(y, m, d)
    const past = dt < today
    const booked = !past && bookedDates.has(toKey(y, m, d))
    const free = !past && !booked
    return { past, booked, free }
  }

  const isDisabledDay = (d) => !dayFlags(d).free

  const rangeHasBooked = (fromKey, toKey_) => {
    const a = parseKey(fromKey)
    const b = parseKey(toKey_)
    if (b <= a) return true
    for (let t = new Date(a); t < b; t.setDate(t.getDate() + 1)) {
      if (bookedDates.has(t.toISOString().slice(0, 10))) return true
    }
    return false
  }

  const inSelectedRange = (d) => {
    if (!checkIn || !checkOut) return false
    const k = toKey(y, m, d)
    return k >= checkIn && k < checkOut
  }

  const isRangeStart = (d) => checkIn && toKey(y, m, d) === checkIn
  const isRangeEnd = (d) => checkOut && toKey(y, m, d) === checkOut

  const onPick = (d) => {
    if (isDisabledDay(d)) return
    const k = toKey(y, m, d)
    if (!checkIn || (checkIn && checkOut)) { onDatesChange({ checkIn: k, checkOut: '' }); return }
    if (k <= checkIn) { onDatesChange({ checkIn: k, checkOut: '' }); return }
    if (rangeHasBooked(checkIn, k)) { onDatesChange({ checkIn: k, checkOut: '' }); return }
    onDatesChange({ checkIn, checkOut: k })
  }

  return (
    <div style={{
      width: '100%', maxWidth: '288px', background: C.shell,
      borderRadius: '14px', padding: '12px 12px 11px',
      boxSizing: 'border-box', boxShadow: '0 10px 28px rgba(0,0,0,0.18)',
    }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px', marginBottom: '10px' }}>
        <h3 style={{ fontFamily: "'Jost', sans-serif", fontSize: '12px', fontWeight: 600, color: C.title, margin: 0, flex: 1 }}>
          {titleText}
        </h3>
        <div style={{ display: 'flex', gap: '4px' }}>
          <button type="button" onClick={() => go(-1)} style={navBtn}>‹</button>
          <button type="button" onClick={() => go(1)} style={navBtn}>›</button>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: '4px', marginBottom: '10px' }}>
        {WEEKDAYS.map(w => (
          <div key={w} style={{ fontFamily: "'Jost', sans-serif", fontSize: '8px', fontWeight: 500, letterSpacing: '0.06em', textTransform: 'uppercase', color: C.weekday, textAlign: 'center', padding: '2px 0 4px' }}>{w}</div>
        ))}
        {cells.map((d, i) => {
          if (d === null) return <div key={`e-${i}`} aria-hidden />
          const { past, booked, free } = dayFlags(d)
          const sel = free && inSelectedRange(d)
          const start = free && isRangeStart(d)
          const end = free && isRangeEnd(d)
          const isToday = toKey(y, m, d) === toKey(today.getFullYear(), today.getMonth(), today.getDate())

          let background = C.cellFree
          let color = C.cellFreeText
          if (past) { background = C.cellPastBg; color = C.cellPastText }
          else if (booked) { background = C.cellBookedBg; color = C.cellBookedText }
          else if (sel) { background = C.selectedBand; color = '#fff' }

          return (
            <button key={d} type="button" disabled={!free} onClick={() => onPick(d)} style={{
              aspectRatio: '1', minWidth: 0, border: 'none', borderRadius: '6px',
              cursor: free ? 'pointer' : 'default',
              fontFamily: "'Jost', sans-serif", fontSize: '11px', fontWeight: 500,
              padding: 0, lineHeight: 1, background, color,
              outline: start || end ? `2px solid ${C.outline}` : 'none',
              boxShadow: isToday && free ? 'inset 0 0 0 1px rgba(255,255,255,0.35)' : 'none',
            }}>{d}</button>
          )
        })}
      </div>

      <div style={{ display: 'flex', gap: '14px', fontFamily: "'Jost', sans-serif", fontSize: '9px', color: '#b5b5b5' }}>
        <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
          <span style={{ width: '10px', height: '10px', borderRadius: '3px', background: C.cellBookedBg }} />
          Zajęte
        </span>
        <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
          <span style={{ width: '10px', height: '10px', borderRadius: '3px', background: C.cellFree }} />
          Wolne
        </span>
      </div>
    </div>
  )
}

const navBtn = {
  width: '26px', height: '26px', border: 'none', borderRadius: '6px',
  background: C.navBg, color: C.navFg, fontSize: '15px',
  lineHeight: 1, cursor: 'pointer', display: 'flex',
  alignItems: 'center', justifyContent: 'center', padding: 0,
}