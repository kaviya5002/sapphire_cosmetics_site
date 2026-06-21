import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Product from './src/models/Product.js';

dotenv.config();

const updateStock = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('✅ MongoDB connected');

    // Update some products to have low stock
    await Product.updateMany(
      { name: { $in: ['Eye Shadow Palette', 'Blush Palette'] } },
      { $set: { stock: 5 } }
    );

    await Product.updateMany(
      { name: { $in: ['Luxury Lipstick', 'Premium Foundation'] } },
      { $set: { stock: 8 } }
    );

    console.log('✅ Stock updated for low stock alerts');

    // Check the results
    const lowStockItems = await Product.countDocuments({ stock: { $lt: 10 } });
    console.log(`⚠️ Low Stock Items: ${lowStockItems}`);

    const lowStockProducts = await Product.find({ stock: { $lt: 10 } })
      .select('name stock category');
    
    console.log('Low stock products:');
    lowStockProducts.forEach(product => {
      console.log(`- ${product.name}: ${product.stock} left`);
    });

    process.exit(0);
  } catch (error) {
    console.error('❌ Error updating stock:', error);
    process.exit(1);
  }
};

updateStock();