const express = require('express')
const bcrypt = require('bcryptjs')
const jwt = require('jsonwebtoken')
const router = express.Router()

const User = require('../models/User')
const Product = require('../models/Product')
const Order = require('../models/Order')

// POST /api/admin/login
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body
    const User = require('../models/User')
    
    const admin = await User.findOne({ email, role: 'admin' })
    if (!admin) {
      return res.status(400).json({ message: 'Invalid admin credentials' })
    }
    
    const isMatch = await bcrypt.compare(password, admin.password)
    if (!isMatch) {
      return res.status(400).json({ message: 'Invalid admin credentials' })
    }
    
    const token = jwt.sign({ id: admin._id, role: admin.role }, process.env.JWT_SECRET || 'secret', { expiresIn: '24h' })
    
    res.json({
      token,
      admin: { id: admin._id, name: admin.name, email: admin.email, role: admin.role }
    })
  } catch (error) {
    res.status(500).json({ message: 'Server error' })
  }
})

// POST /api/admin/signup
router.post('/signup', async (req, res) => {
  try {
    const { name, email, password } = req.body
    
    if (!name || !email || !password) {
      return res.status(400).json({ message: 'All fields are required' })
    }
    
    const existingUser = await User.findOne({ email })
    if (existingUser) {
      return res.status(400).json({ message: 'User already exists' })
    }
    
    const hashedPassword = await bcrypt.hash(password, 10)
    
    await User.create({
      name,
      email,
      password: hashedPassword,
      role: 'admin'
    })
    
    res.json({ message: 'Admin account created successfully' })
  } catch (error) {
    res.status(500).json({ message: 'Server error' })
  }
})

// GET /api/admin/users
router.get('/users', async (req, res) => {
  try {
    const users = await User.find().select('-password').sort({ createdAt: -1 })
    res.json({ users })
  } catch (error) {
    res.status(500).json({ message: 'Error fetching users', error: error.message })
  }
})

// PUT /api/admin/users/:id
router.put('/users/:id', async (req, res) => {
  try {
    const { id } = req.params
    const updatedUser = await User.findByIdAndUpdate(id, req.body, { new: true }).select('-password')
    
    if (!updatedUser) {
      return res.status(404).json({ message: 'User not found' })
    }
    
    res.json({ message: 'User updated successfully', user: updatedUser })
  } catch (error) {
    res.status(500).json({ message: 'Error updating user', error: error.message })
  }
})

// DELETE /api/admin/users/:id
router.delete('/users/:id', async (req, res) => {
  try {
    const { id } = req.params
    const deletedUser = await User.findByIdAndDelete(id)
    
    if (!deletedUser) {
      return res.status(404).json({ message: 'User not found' })
    }
    
    res.json({ message: 'User deleted successfully' })
  } catch (error) {
    res.status(500).json({ message: 'Error deleting user', error: error.message })
  }
})

// GET /api/admin/seed-products
router.get('/seed-products', async (req, res) => {
  try {
    const products = [
      { name: "Matte Liquid Lipstick - Ruby Red", price: 899, category: "lips", stock: 25, description: "Long-lasting matte finish", brand: "Sapphire", rating: 4.5, img: "https://images.unsplash.com/photo-1586495777744-4413f21062fa?w=300&h=300&fit=crop" },
      { name: "Glossy Lip Tint - Pink Blush", price: 699, category: "lips", stock: 30, description: "Natural glossy finish", brand: "Sapphire", rating: 4.2, img: "https://images.unsplash.com/photo-1631214540242-3cd8c4b0b3b8?w=300&h=300&fit=crop" },
      { name: "Classic Red Lipstick", price: 799, category: "lips", stock: 20, description: "Timeless red shade", brand: "Sapphire", rating: 4.7, img: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=300&h=300&fit=crop" },
      { name: "Nude Matte Lipstick", price: 849, category: "lips", stock: 15, description: "Perfect nude shade", brand: "Sapphire", rating: 4.3, img: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=300&h=300&fit=crop" },
      { name: "Berry Crush Lipstick", price: 759, category: "lips", stock: 22, description: "Rich berry color", brand: "Sapphire", rating: 4.4, img: "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=300&h=300&fit=crop" },
      { name: "Full Coverage Foundation - Ivory", price: 1299, category: "face", stock: 18, description: "24-hour coverage", brand: "Sapphire", rating: 4.6, img: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=300&h=300&fit=crop" },
      { name: "BB Cream - Natural Beige", price: 999, category: "face", stock: 25, description: "Light coverage with SPF", brand: "Sapphire", rating: 4.1, img: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=300&h=300&fit=crop" },
      { name: "Liquid Foundation - Honey", price: 1199, category: "face", stock: 20, description: "Buildable coverage", brand: "Sapphire", rating: 4.5, img: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=300&h=300&fit=crop" },
      { name: "Mineral Foundation - Fair", price: 1399, category: "face", stock: 12, description: "Natural mineral formula", brand: "Sapphire", rating: 4.3, img: "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=300&h=300&fit=crop" },
      { name: "Tinted Moisturizer - Medium", price: 899, category: "face", stock: 28, description: "Hydrating with light coverage", brand: "Sapphire", rating: 4.2, img: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=300&h=300&fit=crop" },
      { name: "Vitamin C Serum", price: 1599, category: "skincare", stock: 35, description: "Brightening antioxidant serum", brand: "Sapphire", rating: 4.8, img: "https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=300&h=300&fit=crop" },
      { name: "Hyaluronic Acid Moisturizer", price: 1299, category: "skincare", stock: 40, description: "Deep hydration formula", brand: "Sapphire", rating: 4.7, img: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=300&h=300&fit=crop" },
      { name: "Gentle Foaming Cleanser", price: 799, category: "skincare", stock: 45, description: "Daily gentle cleanser", brand: "Sapphire", rating: 4.4, img: "https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=300&h=300&fit=crop" },
      { name: "Anti-Aging Night Cream", price: 1899, category: "skincare", stock: 22, description: "Overnight repair cream", brand: "Sapphire", rating: 4.6, img: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=300&h=300&fit=crop" },
      { name: "Exfoliating Face Scrub", price: 699, category: "skincare", stock: 30, description: "Weekly exfoliation", brand: "Sapphire", rating: 4.3, img: "https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=300&h=300&fit=crop" },
      { name: "Rose Water Toner", price: 599, category: "skincare", stock: 38, description: "Refreshing floral toner", brand: "Sapphire", rating: 4.2, img: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=300&h=300&fit=crop" },
      { name: "Sunscreen SPF 50", price: 999, category: "skincare", stock: 32, description: "Broad spectrum protection", brand: "Sapphire", rating: 4.5, img: "https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=300&h=300&fit=crop" },
      { name: "Eye Cream - Dark Circles", price: 1199, category: "skincare", stock: 25, description: "Reduces dark circles", brand: "Sapphire", rating: 4.4, img: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=300&h=300&fit=crop" },
      { name: "Waterproof Mascara - Black", price: 899, category: "eyes", stock: 35, description: "Long-lasting volume", brand: "Sapphire", rating: 4.6, img: "https://images.unsplash.com/photo-1631214540242-3cd8c4b0b3b8?w=300&h=300&fit=crop" },
      { name: "Eyeshadow Palette - Neutral", price: 1499, category: "eyes", stock: 20, description: "12 versatile shades", brand: "Sapphire", rating: 4.7, img: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=300&h=300&fit=crop" },
      { name: "Liquid Eyeliner - Black", price: 699, category: "eyes", stock: 40, description: "Precise application", brand: "Sapphire", rating: 4.3, img: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=300&h=300&fit=crop" },
      { name: "Eyebrow Pencil - Brown", price: 599, category: "eyes", stock: 45, description: "Natural brow definition", brand: "Sapphire", rating: 4.2, img: "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=300&h=300&fit=crop" },
      { name: "Eye Primer", price: 799, category: "eyes", stock: 28, description: "Long-lasting eye makeup base", brand: "Sapphire", rating: 4.4, img: "https://images.unsplash.com/photo-1631214540242-3cd8c4b0b3b8?w=300&h=300&fit=crop" },
      { name: "Blush - Peachy Pink", price: 899, category: "face", stock: 30, description: "Natural flush of color", brand: "Sapphire", rating: 4.3, img: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=300&h=300&fit=crop" },
      { name: "Highlighter - Golden Glow", price: 1099, category: "face", stock: 25, description: "Radiant highlighting powder", brand: "Sapphire", rating: 4.5, img: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=300&h=300&fit=crop" },
      { name: "Bronzer - Sun Kissed", price: 999, category: "face", stock: 22, description: "Natural bronzing powder", brand: "Sapphire", rating: 4.4, img: "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=300&h=300&fit=crop" },
      { name: "Setting Powder - Translucent", price: 1199, category: "face", stock: 35, description: "Oil-control setting powder", brand: "Sapphire", rating: 4.6, img: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=300&h=300&fit=crop" },
      { name: "Contour Kit", price: 1599, category: "face", stock: 18, description: "Complete contouring palette", brand: "Sapphire", rating: 4.7, img: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=300&h=300&fit=crop" },
      { name: "Makeup Remover Wipes", price: 399, category: "skincare", stock: 50, description: "Gentle makeup removal", brand: "Sapphire", rating: 4.1, img: "https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=300&h=300&fit=crop" },
      { name: "Beauty Blender Set", price: 799, category: "face", stock: 40, description: "Professional makeup sponges", brand: "Sapphire", rating: 4.5, img: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=300&h=300&fit=crop" }
    ]
    
    await Product.deleteMany({})
    await Product.insertMany(products)
    
    res.json({ message: `Successfully added ${products.length} products`, count: products.length })
  } catch (error) {
    res.status(500).json({ message: 'Error seeding products', error: error.message })
  }
})

// GET /api/admin/dashboard
router.get('/dashboard', async (req, res) => {
  try {
    const Product = require('../models/Product')
    const Order = require('../models/Order')
    
    const totalUsers = await User.countDocuments()
    const totalProducts = await Product.countDocuments()
    const totalOrders = await Order.countDocuments()
    const lowStockItems = await Product.countDocuments({ stock: { $lt: 10 } })
    
    const recentUsers = await User.find()
      .select('name email createdAt')
      .sort({ createdAt: -1 })
      .limit(5)
    
    const recentOrders = await Order.find()
      .sort({ createdAt: -1 })
      .limit(5)
    
    const lowStockProducts = await Product.find({ stock: { $lt: 10 } })
      .select('name stock category')
      .limit(5)
    
    res.json({
      stats: {
        totalUsers,
        totalProducts,
        totalOrders,
        lowStockItems
      },
      recentUsers,
      recentOrders,
      lowStockProducts
    })
  } catch (error) {
    console.error('Dashboard error:', error)
    res.status(500).json({ message: 'Error fetching dashboard data', error: error.message })
  }
})

module.exports = router