import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Product from './src/models/Product.js';
import User from './src/models/User.js';
import Order from './src/models/Order.js';

dotenv.config();

const finalSetup = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('✅ MongoDB connected');

    // Update some products to have low stock (less than 10)
    await Product.findOneAndUpdate(
      { name: 'Acne Moist' },
      { stock: 5 }
    );
    
    await Product.findOneAndUpdate(
      { name: 'hand cream' },
      { stock: 3 }
    );
    
    await Product.findOneAndUpdate(
      { name: 'Ocean Breeze Perfume' },
      { stock: 7 }
    );
    
    await Product.findOneAndUpdate(
      { name: 'Matte Liquid Lipstick - Ruby Red' },
      { stock: 2 }
    );

    console.log('✅ Updated products to have low stock');

    // Test dashboard data
    const totalUsers = await User.countDocuments();
    const totalProducts = await Product.countDocuments();
    const totalOrders = await Order.countDocuments();
    const lowStockItems = await Product.countDocuments({ stock: { $lt: 10 } });
    
    const recentUsers = await User.find()
      .select('name email createdAt')
      .sort({ createdAt: -1 })
      .limit(5);
    
    const recentOrders = await Order.find()
      .populate('user', 'name')
      .sort({ createdAt: -1 })
      .limit(5);
    
    const lowStockProducts = await Product.find({ stock: { $lt: 10 } })
      .select('name stock category')
      .limit(5);

    console.log('\n📊 Final Dashboard Stats:');
    console.log(`👥 Total Users: ${totalUsers}`);
    console.log(`📦 Total Products: ${totalProducts}`);
    console.log(`🛒 Total Orders: ${totalOrders}`);
    console.log(`⚠️ Low Stock Items: ${lowStockItems}`);
    
    console.log('\n📋 Recent Users:');
    recentUsers.forEach(user => {
      console.log(`- ${user.name} (${user.email})`);
    });
    
    console.log('\n📋 Recent Orders:');
    recentOrders.forEach(order => {
      console.log(`- Order #${order._id.toString().slice(-6)} - ${order.user?.name || 'Unknown'} - ₹${order.totalAmount}`);
    });
    
    console.log('\n📋 Low Stock Products:');
    lowStockProducts.forEach(product => {
      console.log(`- ${product.name}: ${product.stock} left`);
    });

    console.log('\n✅ Dashboard is ready! The data should now appear correctly.');
    console.log('🔑 Admin Login: admin@sapphire.com / admin123');
    
    process.exit(0);
  } catch (error) {
    console.error('❌ Error:', error);
    process.exit(1);
  }
};

finalSetup();