const BASE_URL = import.meta.env.VITE_API_URL || ''
const ADMIN_PASSWORD = import.meta.env.VITE_ADMIN_PASSWORD || ''

function normalizeApiError(err, fallbackMessage) {
  if (!err) return fallbackMessage

  if (typeof err.detail === 'string') {
    return err.detail
  }

  if (Array.isArray(err.detail)) {
    const messages = err.detail
      .map((item) => {
        if (typeof item === 'string') return item
        if (item && typeof item.msg === 'string') {
          return item.msg.replace('Value error, ', '')
        }
        return null
      })
      .filter(Boolean)

    if (messages.length > 0) {
      return messages.join(', ')
    }
  }

  return fallbackMessage
}

export async function fetchAvailability(month) {
  const res = await fetch(`${BASE_URL}/api/availability?month=${month}`)
  if (!res.ok) throw new Error('Blad pobierania dostepnosci')
  return res.json()
}

export async function createReservation(data) {
  const res = await fetch(`${BASE_URL}/api/reservations`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  })
  if (!res.ok) {
    const err = await res.json()
    throw new Error(normalizeApiError(err, 'Blad rezerwacji'))
  }
  return res.json()
}

export async function fetchAdminReservations() {
  const res = await fetch(`${BASE_URL}/api/admin/reservations`, {
    headers: { 'x-admin-password': ADMIN_PASSWORD }
  })
  if (!res.ok) throw new Error('Brak dostepu')
  return res.json()
}

export async function cancelReservation(id) {
  const res = await fetch(`${BASE_URL}/api/admin/reservations/${id}`, {
    method: 'DELETE',
    headers: { 'x-admin-password': ADMIN_PASSWORD }
  })
  if (!res.ok) throw new Error('Blad anulowania')
  return res.json()
}

export async function addAdminReservation(data) {
  const res = await fetch(`${BASE_URL}/api/admin/reservations`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-admin-password': ADMIN_PASSWORD
    },
    body: JSON.stringify(data),
  })
  if (!res.ok) {
    const err = await res.json()
    throw new Error(normalizeApiError(err, 'Blad dodawania'))
  }
  return res.json()
}
