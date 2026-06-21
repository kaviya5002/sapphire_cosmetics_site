import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import dotenv from 'dotenv';
import User from './src/models/User.js';
import Product from './src/models/Product.js';
import Order from './src/models/Order.js';

dotenv.config();

const setupDashboardData = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('✅ MongoDB connected');

    // 1. Create admin user if doesn't exist
    let admin = await User.findOne({ email: 'admin@sapphire.com' });
    if (!admin) {
      const hashedPassword = await bcrypt.hash('admin123', 10);
      admin = await User.create({
        name: 'Admin User',
        email: 'admin@sapphire.com',
        password: hashedPassword,
        role: 'admin'
      });
      console.log('✅ Admin user created');
    } else {
      console.log('👤 Admin user already exists');
    }

    // 2. Create sample regular users
    const existingUsers = await User.countDocuments({ role: 'user' });
    if (existingUsers < 5) {
      const sampleUsers = [
        { name: 'Sarah Johnson', email: 'sarah@example.com', password: await bcrypt.hash('password123', 10) },
        { name: 'Emily Davis', email: 'emily@example.com', password: await bcrypt.hash('password123', 10) },
        { name: 'Jessica Wilson', email: 'jessica@example.com', password: await bcrypt.hash('password123', 10) },
        { name: 'Amanda Brown', email: 'amanda@example.com', password: await bcrypt.hash('password123', 10) },
        { name: 'Michelle Taylor', email: 'michelle@example.com', password: await bcrypt.hash('password123', 10) }
      ];

      for (const userData of sampleUsers) {
        const existingUser = await User.findOne({ email: userData.email });
        if (!existingUser) {
          await User.create(userData);
        }
      }
      console.log('✅ Sample users created');
    }

    // 3. Create sample products
    const existingProducts = await Product.countDocuments();
    if (existingProducts < 5) {
      const sampleProducts = [
        { 
          name: 'Luxury Lipstick', 
          description: 'Premium matte lipstick with long-lasting formula', 
          price: 899, 
          category: 'lips', 
          image: 'https://images.unsplash.com/photo-1586495777744-4413f21062fa?w=300', 
          stock: 25 
        },
        { 
          name: 'Premium Foundation', 
          description: 'Full coverage foundation for all skin types', 
          price: 1299, 
          category: 'face', 
          image: 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=300', 
          stock: 15 
        },
        { 
          name: 'Eye Shadow Palette', 
          description: '12-color eyeshadow palette with shimmer and matte shades', 
          price: 1599, 
          category: 'eyes', 
          image: 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=300', 
          stock: 8 // Low stock for testing
        },
        { 
          name: 'Mascara Premium', 
          description: 'Volumizing mascara for dramatic lashes', 
          price: 799, 
          category: 'eyes', 
          image: 'https://images.unsplash.com/photo-1631214540242-6b5b0e0b6b0e?w=300', 
          stock: 20 
        },
        { 
          name: 'Blush Palette', 
          description: 'Natural blush colors for a healthy glow', 
          price: 999, 
          category: 'face', 
          image: 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=300', 
          stock: 5 // Low stock for testing
        }
      ];

      for (const productData of sampleProducts) {
        const existingProduct = await Product.findOne({ name: productData.name });
        if (!existingProduct) {
          await Product.create(productData);
        }
      }
      console.log('✅ Sample products created');
    }

    // 4. Create sample orders
    const existingOrders = await Order.countDocuments();
    if (existingOrders < 3) {
      const users = await User.find({ role: 'user' }).limit(3);
      const products = await Product.find().limit(3);

      if (users.length > 0 && products.length > 0) {
        const sampleOrders = [
          {
            user: users[0]._id,
            products: [{ product: products[0]._id, quantity: 2 }],
            totalAmount: products[0].price * 2,
            status: 'pending'
          },
          {
            user: users[1]._id,
            products: [{ product: products[1]._id, quantity: 1 }],
            totalAmount: products[1].price,
            status: 'processing'
          },
          {
            user: users[2]._id,
            products: [{ product: products[2]._id, quantity: 1 }],
            totalAmount: products[2].price,
            status: 'delivered'
          }
        ];

        for (const orderData of sampleOrders) {
          await Order.create(orderData);
        }
        console.log('✅ Sample orders created');
      }
    }

    // 5. Test dashboard stats
    console.log('\n📊 Dashboard Stats:');
    const totalUsers = await User.countDocuments();
    const totalProducts = await Product.countDocuments();
    const totalOrders = await Order.countDocuments();
    const lowStockItems = await Product.countDocuments({ stock: { $lt: 10 } });

    console.log(`👥 Total Users: ${totalUsers}`);
    console.log(`📦 Total Products: ${totalProducts}`);
    console.log(`🛒 Total Orders: ${totalOrders}`);
    console.log(`⚠️ Low Stock Items: ${lowStockItems}`);

    console.log('\n✅ Dashboard data setup complete!');
    console.log('🔑 Admin Login: admin@sapphire.com / admin123');
    
    process.exit(0);
  } catch (error) {
    console.error('❌ Error setting up dashboard data:', error);
    process.exit(1);
  }
};

setupDashboardData();