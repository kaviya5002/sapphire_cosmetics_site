const express = require('express')
const router = express.Router()
const Order = require('../models/Order')

// GET /api/orders
router.get('/', async (req, res) => {
  try {
    const orders = await Order.find().populate('products.product').sort({ createdAt: -1 })
    res.json({ orders })
  } catch (error) {
    res.status(500).json({ message: 'Error fetching orders', error: error.message })
  }
})

// POST /api/orders
router.post('/', async (req, res) => {
  try {
    const { customerInfo, items, total, name, email, products } = req.body
    
    const newOrder = new Order({
      customerName: customerInfo?.name || name || 'Guest',
      customerEmail: customerInfo?.email || email || 'guest@example.com',
      totalAmount: total || 0,
      status: 'pending',
      products: products || items || []
    })
    
    const savedOrder = await newOrder.save()
    res.json({ message: 'Order created successfully', order: savedOrder })
  } catch (error) {
    res.status(500).json({ message: 'Error creating order', error: error.message })
  }
})

// PUT /api/orders/:id
router.put('/:id', async (req, res) => {
  try {
    const { id } = req.params
    const updatedOrder = await Order.findByIdAndUpdate(id, req.body, { new: true })
    
    if (!updatedOrder) {
      return res.status(404).json({ message: 'Order not found' })
    }
    
    res.json({ message: 'Order updated successfully', order: updatedOrder })
  } catch (error) {
    res.status(500).json({ message: 'Error updating order', error: error.message })
  }
})

module.exports = router