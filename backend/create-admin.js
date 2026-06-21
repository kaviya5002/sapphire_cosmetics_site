require('dotenv').config()
const mongoose = require('mongoose')
const bcrypt = require('bcryptjs')
const User = require('./models/User')

const createAdmin = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI)
    console.log('✅ MongoDB connected')

    const existingAdmin = await User.findOne({ email: 'admin@sapphire.com' })
    if (existingAdmin) {
      console.log('👤 Admin user already exists')
      process.exit(0)
    }

    const hashedPassword = await bcrypt.hash('admin123', 10)
    
    await User.create({
      name: 'Admin User',
      email: 'admin@sapphire.com',
      password: hashedPassword,
      role: 'admin'
    })

    console.log('✅ Admin user created successfully')
    console.log('📧 Email: admin@sapphire.com')
    console.log('🔑 Password: admin123')
    
    process.exit(0)
  } catch (error) {
    console.error('❌ Error creating admin:', error)
    process.exit(1)
  }
}

createAdmin()