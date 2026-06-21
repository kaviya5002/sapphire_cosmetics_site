import mongoose from "mongoose";
import Product from "../models/Product.js";
import dotenv from "dotenv";

dotenv.config();

const products = [
  { name: "Luxury Lipstick", description: "Premium matte lipstick with long-lasting formula", price: 899, category: "lips", image: "https://images.unsplash.com/photo-1586495777744-4413f21062fa?w=300", stock: 25 },
  { name: "Premium Foundation", description: "Full coverage foundation for all skin types", price: 1299, category: "face", image: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=300", stock: 15 },
  { name: "Eye Shadow Palette", description: "12-color eyeshadow palette with shimmer and matte shades", price: 1599, category: "eyes", image: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=300", stock: 10 },
  { name: "Mascara Premium", description: "Volumizing mascara for dramatic lashes", price: 799, category: "eyes", image: "https://images.unsplash.com/photo-1631214540242-6b5b0e0b6b0e?w=300", stock: 20 },
  { name: "Blush Palette", description: "Natural blush colors for a healthy glow", price: 999, category: "face", image: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=300", stock: 18 }
];

const seedProducts = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("MongoDB connected");

    await Product.deleteMany({});
    console.log("Existing products cleared");

    await Product.insertMany(products);
    console.log("Products seeded successfully");

    process.exit(0);
  } catch (error) {
    console.error("Seeding failed:", error);
    process.exit(1);
  }
};

seedProducts();