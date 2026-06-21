require('dotenv').config()
const mongoose = require('mongoose')

const testConnection = async () => {
  try {
    console.log('🔄 Testing MongoDB connection...')
    console.log('URI:', process.env.MONGO_URI ? 'Found in .env' : 'Not found - using default')
    
    await mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/sapphire_cosmetics')
    console.log('✅ MongoDB connected successfully!')
    
    // Test database operations
    const collections = await mongoose.connection.db.listCollections().toArray()
    console.log('📊 Available collections:', collections.map(c => c.name))
    
    process.exit(0)
  } catch (error) {
    console.error('❌ MongoDB connection failed:', error.message)
    console.log('\n🔧 To fix:')
    console.log('1. Update MONGO_URI in .env file')
    console.log('2. Format: mongodb+srv://username:password@cluster.mongodb.net/database')
    console.log('3. Or use local: mongodb://localhost:27017/sapphire_cosmetics')
    process.exit(1)
  }
}

testConnection()