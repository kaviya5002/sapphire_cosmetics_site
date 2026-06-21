require('dotenv').config()
const mongoose = require('mongoose')
const User = require('./models/User')
const Product = require('./models/Product')
const Order = require('./models/Order')

async function checkDatabase() {
  try {
    await mongoose.connect(process.env.MONGO_URI)
    console.log('Connected to MongoDB')
    
    const userCount = await User.countDocuments()
    const productCount = await Product.countDocuments()
    const orderCount = await Order.countDocuments()
    
    console.log(`Users: ${userCount}`)
    console.log(`Products: ${productCount}`)
    console.log(`Orders: ${orderCount}`)
    
    const users = await User.find().select('name email role')
    console.log('\nUsers in database:')
    users.forEach(user => console.log(`- ${user.name} (${user.email}) - ${user.role}`))
    
    process.exit(0)
  } catch (error) {
    console.error('Error:', error)
    process.exit(1)
  }
}

checkDatabase()