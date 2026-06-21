import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Product from './src/models/Product.js';

dotenv.config();

const checkProducts = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('✅ MongoDB connected');

    const products = await Product.find().select('name stock category');
    console.log('All products:');
    products.forEach(product => {
      console.log(`- ${product.name}: ${product.stock} stock`);
    });

    // Update first 4 products to have low stock
    const productsToUpdate = products.slice(0, 4);
    for (let i = 0; i < productsToUpdate.length; i++) {
      await Product.findByIdAndUpdate(productsToUpdate[i]._id, { stock: 3 + i });
    }

    console.log('\n✅ Updated first 4 products to have low stock');

    const lowStockItems = await Product.countDocuments({ stock: { $lt: 10 } });
    console.log(`⚠️ Low Stock Items: ${lowStockItems}`);

    process.exit(0);
  } catch (error) {
    console.error('❌ Error:', error);
    process.exit(1);
  }
};

checkProducts();