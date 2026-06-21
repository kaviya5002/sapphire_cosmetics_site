require('dotenv').config()
const mongoose = require('mongoose')
const Product = require('./models/Product')

const products = [
  { name: "Luxury Lipstick", description: "Premium matte lipstick", price: 899, category: "lips", image: "https://images.unsplash.com/photo-1586495777744-4413f21062fa?w=300", stock: 25, brand: "Sapphire", rating: 4.5 },
  { name: "Premium Foundation", description: "Full coverage foundation", price: 1299, category: "face", image: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=300", stock: 15, brand: "Sapphire", rating: 4.8 },
  { name: "Eye Shadow Palette", description: "12-color eyeshadow palette", price: 1599, category: "eyes", image: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=300", stock: 10, brand: "Sapphire", rating: 4.7 },
  { name: "Mascara Premium", description: "Volumizing mascara", price: 799, category: "eyes", image: "https://images.unsplash.com/photo-1631214540242-6b5b0e0b6b0e?w=300", stock: 20, brand: "Sapphire", rating: 4.6 },
  { name: "Blush Palette", description: "Natural blush colors", price: 999, category: "face", image: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=300", stock: 18, brand: "Sapphire", rating: 4.4 }
]

const seedData = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI)
    console.log('✅ MongoDB connected')

    await Product.deleteMany({})
    console.log('🗑️ Existing products cleared')

    await Product.insertMany(products)
    console.log('🌱 Products seeded successfully')

    process.exit(0)
  } catch (error) {
    console.error('❌ Seeding failed:', error)
    process.exit(1)
  }
}

seedData()