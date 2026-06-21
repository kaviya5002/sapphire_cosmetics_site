const path = require('path')
require('dotenv').config({ path: path.join(__dirname, '.env') })
const mongoose = require('mongoose')
const Product = require('./models/Product')

const products = [
  // Lipsticks
  { name: "Matte Liquid Lipstick - Ruby Red", price: 899, category: "lipstick", stock: 25, description: "Long-lasting matte finish" },
  { name: "Glossy Lip Tint - Pink Blush", price: 699, category: "lipstick", stock: 30, description: "Natural glossy finish" },
  { name: "Classic Red Lipstick", price: 799, category: "lipstick", stock: 20, description: "Timeless red shade" },
  { name: "Nude Matte Lipstick", price: 849, category: "lipstick", stock: 15, description: "Perfect nude shade" },
  { name: "Berry Crush Lipstick", price: 759, category: "lipstick", stock: 22, description: "Rich berry color" },
  
  // Foundations
  { name: "Full Coverage Foundation - Ivory", price: 1299, category: "foundation", stock: 18, description: "24-hour coverage" },
  { name: "BB Cream - Natural Beige", price: 999, category: "foundation", stock: 25, description: "Light coverage with SPF" },
  { name: "Liquid Foundation - Honey", price: 1199, category: "foundation", stock: 20, description: "Buildable coverage" },
  { name: "Mineral Foundation - Fair", price: 1399, category: "foundation", stock: 12, description: "Natural mineral formula" },
  { name: "Tinted Moisturizer - Medium", price: 899, category: "foundation", stock: 28, description: "Hydrating with light coverage" },
  
  // Skincare
  { name: "Vitamin C Serum", price: 1599, category: "skincare", stock: 35, description: "Brightening antioxidant serum" },
  { name: "Hyaluronic Acid Moisturizer", price: 1299, category: "skincare", stock: 40, description: "Deep hydration formula" },
  { name: "Gentle Foaming Cleanser", price: 799, category: "skincare", stock: 45, description: "Daily gentle cleanser" },
  { name: "Anti-Aging Night Cream", price: 1899, category: "skincare", stock: 22, description: "Overnight repair cream" },
  { name: "Exfoliating Face Scrub", price: 699, category: "skincare", stock: 30, description: "Weekly exfoliation" },
  { name: "Rose Water Toner", price: 599, category: "skincare", stock: 38, description: "Refreshing floral toner" },
  { name: "Sunscreen SPF 50", price: 999, category: "skincare", stock: 32, description: "Broad spectrum protection" },
  { name: "Eye Cream - Dark Circles", price: 1199, category: "skincare", stock: 25, description: "Reduces dark circles" },
  
  // Eye Makeup
  { name: "Waterproof Mascara - Black", price: 899, category: "eyes", stock: 35, description: "Long-lasting volume" },
  { name: "Eyeshadow Palette - Neutral", price: 1499, category: "eyes", stock: 20, description: "12 versatile shades" },
  { name: "Liquid Eyeliner - Black", price: 699, category: "eyes", stock: 40, description: "Precise application" },
  { name: "Eyebrow Pencil - Brown", price: 599, category: "eyes", stock: 45, description: "Natural brow definition" },
  { name: "Eye Primer", price: 799, category: "eyes", stock: 28, description: "Long-lasting eye makeup base" },
  
  // Face Products
  { name: "Blush - Peachy Pink", price: 899, category: "face", stock: 30, description: "Natural flush of color" },
  { name: "Highlighter - Golden Glow", price: 1099, category: "face", stock: 25, description: "Radiant highlighting powder" },
  { name: "Bronzer - Sun Kissed", price: 999, category: "face", stock: 22, description: "Natural bronzing powder" },
  { name: "Setting Powder - Translucent", price: 1199, category: "face", stock: 35, description: "Oil-control setting powder" },
  { name: "Contour Kit", price: 1599, category: "face", stock: 18, description: "Complete contouring palette" },
  
  // Special Items
  { name: "Makeup Remover Wipes", price: 399, category: "skincare", stock: 50, description: "Gentle makeup removal" },
  { name: "Beauty Blender Set", price: 799, category: "tools", stock: 40, description: "Professional makeup sponges" }
]

async function addProducts() {
  try {
    await mongoose.connect(process.env.MONGO_URI)
    console.log('Connected to MongoDB')
    
    // Clear existing products
    await Product.deleteMany({})
    console.log('Cleared existing products')
    
    // Add new products
    await Product.insertMany(products)
    console.log(`✅ Added ${products.length} products successfully`)
    
    const count = await Product.countDocuments()
    console.log(`Total products in database: ${count}`)
    
    process.exit(0)
  } catch (error) {
    console.error('❌ Error:', error)
    process.exit(1)
  }
}

addProducts()