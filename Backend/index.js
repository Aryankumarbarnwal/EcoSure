const express = require('express')
const cors = require('cors')
const mongoose = require('mongoose')
require('dotenv').config()

const app = express()

// Middleware
app.use(cors())
app.use(express.json())
app.use(express.urlencoded({ extended: true }))

// Database connection
mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/onecert')
  .then(() => console.log('MongoDB connected successfully'))
  .catch(err => console.error('MongoDB connection error:', err))

// Basic route
app.get('/', (req, res) => {
  res.json({ message: 'OneCert International API', version: '1.0.0' })
})

// API Routes
app.use('/api/contact', require('./routes/contactRoutes'))
app.use('/api/services', require('./routes/serviceRoutes'))
app.use('/api/testimonials', require('./routes/testimonialRoutes'))

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack)
  res.status(500).json({ error: 'Something went wrong!' })
})

const PORT = process.env.PORT || 5000
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`)
})