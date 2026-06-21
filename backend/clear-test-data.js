require('dotenv').config()
const mongoose = require('mongoose')
const User = require('./models/User')
const Product = require('./models/Product')
const Order = require('./models/Order')

async function clearTestData() {
  try {
    await mongoose.connect(process.env.MONGO_URI)
    console.log('Connected to MongoDB')
    
    // Remove test users (keep admin accounts)
    await User.deleteMany({ role: { $ne: 'admin' } })
    console.log('✅ Test users cleared')
    
    // Remove test orders
    await Order.deleteMany({})
    console.log('✅ Test orders cleared')
    
    // Optionally clear products (uncomment if needed)
    // await Product.deleteMany({})
    // console.log('✅ Test products cleared')
    
    console.log('🎉 Test data cleared successfully')
    process.exit(0)
  } catch (error) {
    console.error('❌ Error:', error)
    process.exit(1)
  }
}

clearTestData()