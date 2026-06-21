import mongoose from "mongoose";
import dotenv from "dotenv";
import Product from "../models/Product.js";

dotenv.config();

const products = [
  {
    name: "Rose Gold Lipstick",
    description: "Long lasting matte lipstick",
    price: 599,
    image: "https://picsum.photos/300?random=1",
    category: "Makeup",
    stock: 50,
  },
  {
    name: "Hydrating Face Serum",
    description: "Glowing skin serum",
    price: 899,
    image: "https://picsum.photos/300?random=2",
    category: "Skincare",
    stock: 40,
  },
  {
    name: "Luxury Perfume",
    description: "Premium fragrance",
    price: 1999,
    image: "https://picsum.photos/300?random=3",
    category: "Fragrance",
    stock: 25,
  },
];

// 🔁 expand to 25 products automatically
while (products.length < 25) {
  products.push({
    ...products[products.length % 3],
    name: `${products.length + 1} - ${products[products.length % 3].name}`,
    image: `https://picsum.photos/300?random=${products.length + 4}`,
  });
}

const seedProducts = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("MongoDB connected");

    await Product.deleteMany();
    console.log("Existing products deleted");

    await Product.insertMany(products);
    console.log("25 products inserted successfully");

    process.exit();
  } catch (error) {
    console.error(error);
    process.exit(1);
  }
};

seedProducts();
