require('dotenv').config()
const mongoose = require('mongoose')

const checkAtlas = async () => {
  try {
    console.log('🔄 Connecting to MongoDB Atlas...')
    await mongoose.connect(process.env.MONGO_URI)
    console.log('✅ Connected to MongoDB Atlas')

    // Check products
    const productsCollection = mongoose.connection.db.collection('products')
    const productCount = await productsCollection.countDocuments()
    console.log(`\n📦 Products: ${productCount} items`)
    
    if (productCount > 0) {
      const sampleProducts = await productsCollection.find().limit(3).toArray()
      console.log('Sample products:')
      sampleProducts.forEach((product, index) => {
        console.log(`${index + 1}. ${product.name} - ₹${product.price}`)
      })
    }

    // Check users
    const usersCollection = mongoose.connection.db.collection('users')
    const userCount = await usersCollection.countDocuments()
    console.log(`\n👥 Users: ${userCount} items`)
    
    if (userCount > 0) {
      const sampleUsers = await usersCollection.find().limit(3).toArray()
      console.log('Sample users:')
      sampleUsers.forEach((user, index) => {
        console.log(`${index + 1}. ${user.name} - ${user.email} (${user.role})`)
      })
    }

    // Check orders
    const ordersCollection = mongoose.connection.db.collection('orders')
    const orderCount = await ordersCollection.countDocuments()
    console.log(`\n📋 Orders: ${orderCount} items`)

    console.log('\n🎯 Database Summary:')
    console.log(`Products: ${productCount}`)
    console.log(`Users: ${userCount}`)
    console.log(`Orders: ${orderCount}`)

    process.exit(0)
  } catch (error) {
    console.error('❌ Error:', error.message)
    process.exit(1)
  }
}

checkAtlas()