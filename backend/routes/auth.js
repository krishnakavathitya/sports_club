const router  = require('express').Router()
const bcrypt  = require('bcryptjs')
const { read, write } = require('../utils/db')

router.post('/', async (req, res) => {
  const { action, name, email, password } = req.body

  if (action === 'register') {
    const users = read('users.json')
    if (users.find(u => u.email === email))
      return res.json({ error: 'Email already registered' })
    const hash = await bcrypt.hash(password, 10)
    const user = { id: Date.now(), name, email, password: hash }
    users.push(user)
    write('users.json', users)
    const { password: _, ...safe } = user
    return res.json({ success: true, user: safe })
  }

  if (action === 'login') {
    const users = read('users.json')
    const user  = users.find(u => u.email === email)
    if (!user || !(await bcrypt.compare(password, user.password)))
      return res.json({ error: 'Invalid credentials' })
    const { password: _, ...safe } = user
    return res.json({ success: true, user: safe })
  }

  res.json({ error: 'Invalid action' })
})

module.exports = router
