const router = require('express').Router()
const { read } = require('../utils/db')

router.get('/', (req, res) => {
  const games = read('games.json')
  res.json(games.map(({ trainers, ...g }) => g))
})

router.get('/:id', (req, res) => {
  const games = read('games.json')
  const game  = games.find(g => g.id == req.params.id)
  if (!game) return res.json({ error: 'Not found' })
  res.json(game)
})

module.exports = router
