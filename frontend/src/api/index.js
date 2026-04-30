const BASE = 'http://localhost:3001/api'

async function request(endpoint, options = {}) {
  try {
    const res = await fetch(`${BASE}/${endpoint}`, {
      headers: { 'Content-Type': 'application/json' },
      ...options,
    })
    const text = await res.text()
    try { return JSON.parse(text) }
    catch { console.error('Non-JSON response:', text); return { error: 'Server error' } }
  } catch (e) {
    console.error('Request failed:', e)
    return { error: 'Cannot connect to server' }
  }
}

export const authAPI = {
  register: (data) => request('auth', { method: 'POST', body: JSON.stringify({ action: 'register', ...data }) }),
  login:    (data) => request('auth', { method: 'POST', body: JSON.stringify({ action: 'login',    ...data }) }),
}

export const gamesAPI = {
  getAll: ()   => request('games'),
  getOne: (id) => request(`games/${id}`),
}

export const bookingsAPI = {
  getByUser: (userId) => request(`bookings?user_id=${userId}`),
  create:    (data)   => request('bookings', { method: 'POST',   body: JSON.stringify(data) }),
  cancel:    (id)     => request('bookings', { method: 'DELETE', body: JSON.stringify({ id }) }),
}

export const paymentsAPI = {
  pay: (data) => request('payments', { method: 'POST', body: JSON.stringify(data) }),
}
