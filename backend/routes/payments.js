const router = require('express').Router()
const { read, write } = require('../utils/db')

router.post('/', (req, res) => {
  const { booking_id, amount, method = 'card' } = req.body
  const payments = read('payments.json')
  payments.push({ id: Date.now(), booking_id, amount, method, status: 'completed', paid_at: new Date().toISOString() })
  write('payments.json', payments)

  const bookings = read('bookings.json')
  const idx = bookings.findIndex(b => b.id == booking_id)
  if (idx !== -1) bookings[idx].payment_status = 'paid'
  write('bookings.json', bookings)

  res.json({ success: true, message: 'Payment successful' })
})

module.exports = router
