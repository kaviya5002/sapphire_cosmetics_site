require('dotenv').config()
const mongoose = require('mongoose')

async function testEverything() {
  try {
    // Test MongoDB connection
    console.log('🔗 Testing MongoDB connection...')
    await mongoose.connect(process.env.MONGO_URI)
    console.log('✅ MongoDB connected successfully')

    // Test models
    const User = require('./models/User')
    const Product = require('./models/Product')
    const Order = require('./models/Order')

    console.log('\n📊 Database Statistics:')
    const userCount = await User.countDocuments()
    const productCount = await Product.countDocuments()
    const orderCount = await Order.countDocuments()
    
    console.log(`👥 Users: ${userCount}`)
    console.log(`📦 Products: ${productCount}`)
    console.log(`🛒 Orders: ${orderCount}`)

    // Test admin users
    console.log('\n👨‍💼 Admin Users:')
    const admins = await User.find({ role: 'admin' }).select('name email')
    admins.forEach(admin => {
      console.log(`  - ${admin.name} (${admin.email})`)
    })

    // Test sample products
    console.log('\n📦 Sample Products:')
    const sampleProducts = await Product.find().limit(5).select('name price category stock')
    sampleProducts.forEach(product => {
      console.log(`  - ${product.name} - ₹${product.price} (${product.category}) - Stock: ${product.stock}`)
    })

    console.log('\n✅ All tests passed! Database is ready.')
    process.exit(0)
  } catch (error) {
    console.error('❌ Test failed:', error.message)
    process.exit(1)
  }
}

testEverything()