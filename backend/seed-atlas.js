require('dotenv').config()
const mongoose = require('mongoose')
const Product = require('./models/Product')

const products = [
  { name: "Luxury Lipstick", description: "Premium matte lipstick with long-lasting formula", price: 899, category: "lips", image: "https://images.unsplash.com/photo-1586495777744-4413f21062fa?w=300", stock: 25, brand: "Sapphire", rating: 4.5 },
  { name: "Premium Foundation", description: "Full coverage foundation for all skin types", price: 1299, category: "face", image: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=300", stock: 15, brand: "Sapphire", rating: 4.8 },
  { name: "Eye Shadow Palette", description: "12-color eyeshadow palette with shimmer and matte shades", price: 1599, category: "eyes", image: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=300", stock: 10, brand: "Sapphire", rating: 4.7 },
  { name: "Mascara Premium", description: "Volumizing mascara for dramatic lashes", price: 799, category: "eyes", image: "https://images.unsplash.com/photo-1631214540242-6b5b0e0b6b0e?w=300", stock: 20, brand: "Sapphire", rating: 4.6 },
  { name: "Blush Palette", description: "Natural blush colors for a healthy glow", price: 999, category: "face", image: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=300", stock: 18, brand: "Sapphire", rating: 4.4 },
  { name: "Concealer Pro", description: "High coverage concealer", price: 699, category: "face", image: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=300", stock: 30, brand: "Sapphire", rating: 4.3 },
  { name: "Eyeliner Precision", description: "Waterproof precision eyeliner", price: 599, category: "eyes", image: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=300", stock: 40, brand: "Sapphire", rating: 4.2 },
  { name: "Lip Gloss Shine", description: "High-shine lip gloss", price: 499, category: "lips", image: "https://images.unsplash.com/photo-1586495777744-4413f21062fa?w=300", stock: 35, brand: "Sapphire", rating: 4.1 }
]

const seedAtlas = async () => {
  try {
    console.log('🔄 Connecting to MongoDB Atlas...')
    await mongoose.connect(process.env.MONGO_URI)
    console.log('✅ Connected to MongoDB Atlas')

    console.log('🗑️ Clearing existing products...')
    await Product.deleteMany({})

    console.log('🌱 Adding products to Atlas...')
    await Product.insertMany(products)

    console.log(`✅ Successfully added ${products.length} products to Atlas!`)
    
    const count = await Product.countDocuments()
    console.log(`📦 Total products in database: ${count}`)

    process.exit(0)
  } catch (error) {
    console.error('❌ Error:', error.message)
    process.exit(1)
  }
}

seedAtlas()