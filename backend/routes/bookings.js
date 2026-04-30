const router = require('express').Router()
const { read, write } = require('../utils/db')

router.get('/', (req, res) => {
  const { user_id } = req.query
  const bookings = read('bookings.json')
  const games    = read('games.json')

  const result = bookings
    .filter(b => b.user_id == user_id)
    .map(b => {
      const game    = games.find(g => g.id == b.game_id) || {}
      const trainer = (game.trainers || []).find(t => t.id == b.trainer_id) || {}
      return { ...b, game_name: game.name, trainer_name: trainer.name || null, specialty: trainer.specialty || null }
    })
    .sort((a, b) => b.id - a.id)

  res.json(result)
})

router.post('/', (req, res) => {
  const { user_id, game_id, trainer_id, booking_date, booking_time } = req.body
  const bookings = read('bookings.json')

  const conflict = bookings.find(b =>
    b.game_id == game_id &&
    b.booking_date === booking_date &&
    b.booking_time === booking_time &&
    b.status !== 'cancelled'
  )
  if (conflict) return res.json({ error: 'This slot is already booked' })

  const booking = {
    id: Date.now(), user_id, game_id,
    trainer_id: trainer_id || null,
    booking_date, booking_time,
    status: 'confirmed',
    payment_status: 'unpaid',
    created_at: new Date().toISOString(),
  }
  bookings.push(booking)
  write('bookings.json', bookings)

  const games = read('games.json')
  const game  = games.find(g => g.id == game_id)
  if (game && game.available_slots > 0) { game.available_slots--; write('games.json', games) }

  res.json({ success: true, booking_id: booking.id })
})

router.delete('/', (req, res) => {
  const bookings = read('bookings.json')
  const idx = bookings.findIndex(b => b.id == req.body.id)
  if (idx !== -1) bookings[idx].status = 'cancelled'
  write('bookings.json', bookings)
  res.json({ success: true })
})

module.exports = router
