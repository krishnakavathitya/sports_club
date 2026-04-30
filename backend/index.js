const express  = require('express')
const corsMiddleware = require('./middleware/cors')

const authRoutes     = require('./routes/auth')
const gamesRoutes    = require('./routes/games')
const bookingsRoutes = require('./routes/bookings')
const paymentsRoutes = require('./routes/payments')

const app = express()
app.use(corsMiddleware)
app.use(express.json())

app.use('/api/auth',     authRoutes)
app.use('/api/games',    gamesRoutes)
app.use('/api/bookings', bookingsRoutes)
app.use('/api/payments', paymentsRoutes)

app.listen(3001, () => console.log('✅ Backend running at http://localhost:3001'))
