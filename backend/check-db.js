require('dotenv').config()
const mongoose = require('mongoose')
const Product = require('./models/Product')
const User = require('./models/User')

const checkDatabase = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI)
    console.log('✅ MongoDB connected')

    const productCount = await Product.countDocuments()
    const userCount = await User.countDocuments()
    
    console.log(`📦 Products in database: ${productCount}`)
    console.log(`👥 Users in database: ${userCount}`)
    
    if (productCount > 0) {
      const sampleProducts = await Product.find().limit(3)
      console.log('\n📋 Sample products:')
      sampleProducts.forEach(p => console.log(`- ${p.name} (₹${p.price})`))
    }
    
    process.exit(0)
  } catch (error) {
    console.error('❌ Database check failed:', error.message)
    process.exit(1)
  }
}

checkDatabase()