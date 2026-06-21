require('dotenv').config()
const express = require('express')
const mongoose = require('mongoose')
const cors = require('cors')
const app = express()

// Middleware
app.use(cors())
app.use(express.json())

// Routes
app.use('/api/auth', require('./routes/auth'))
app.use('/api/products', require('./routes/products'))
app.use('/api/admin', require('./routes/admin'))
app.use('/api/orders', require('./routes/orders'))

// Root route
app.get('/', (req, res) => {
  res.send('🚀 Sapphire Cosmetics API is running...')
})

// MongoDB connection
mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/sapphire_cosmetics')
  .then(() => console.log('✅ MongoDB connected successfully'))
  .catch(err => {
    console.error('❌ MongoDB connection error:', err.message)
    console.log('⚠️  Server running without database connection')
  })

const PORT = process.env.PORT || 5000
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`)
  console.log(`📡 API available at http://localhost:${PORT}`)
})