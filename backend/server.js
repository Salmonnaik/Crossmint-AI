import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import incomeRoutes from './routes/incomeRoutes.js'
import userRoutes from './routes/userRoutes.js'
import taxRoutes from './routes/taxRoutes.js'
import authRoutes from './routes/authRoutes.js'

dotenv.config()

const app = express()
const PORT = process.env.PORT || 5001

app.use(cors({
  origin: ['http://localhost:3000'],
  credentials: true
}))
app.use(express.json())

// Add request logging middleware
app.use((req, res, next) => {
  console.log(`${req.method} ${req.path}`, req.body)
  next()
})

app.use('/api/auth', authRoutes)
app.use('/api/income', incomeRoutes)
app.use('/api/users', userRoutes)
app.use('/api/tax', taxRoutes)

app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', message: 'Crossmint AI Backend is running' })
})

app.listen(PORT, () => {
  console.log(`Crossmint AI Backend running on port ${PORT}`)
})
