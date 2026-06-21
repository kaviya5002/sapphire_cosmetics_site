require('dotenv').config()
const mongoose = require('mongoose')

async function forceClear() {
  try {
    await mongoose.connect(process.env.MONGO_URI)
    console.log('Connected to MongoDB')
    
    // Drop entire collections
    await mongoose.connection.db.collection('users').deleteMany({ role: { $ne: 'admin' } })
    await mongoose.connection.db.collection('orders').deleteMany({})
    
    console.log('✅ Collections cleared')
    process.exit(0)
  } catch (error) {
    console.error('Error:', error)
    process.exit(1)
  }
}

forceClear()