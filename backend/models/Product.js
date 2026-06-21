const mongoose = require('mongoose')

const productSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    description: {
      type: String,
      required: false,
    },
    price: {
      type: Number,
      required: true,
      min: 0,
    },
    category: {
      type: String,
      required: true,
      trim: true,
    },
    image: {
      type: String,
      required: false,
      default: 'https://via.placeholder.com/300x300?text=Product+Image'
    },
    img: {
      type: String,
      required: false,
      default: 'https://via.placeholder.com/300x300?text=Product+Image'
    },
    stock: {
      type: Number,
      required: true,
      min: 0,
      default: 0,
    },
    brand: {
      type: String,
      default: 'Sapphire',
    },
    rating: {
      type: Number,
      default: 4.0,
      min: 0,
      max: 5
    },
  },
  { timestamps: true }
)

module.exports = mongoose.model("Product", productSchema)