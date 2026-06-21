// Temporary mock API service
const mockProducts = [
  { id: 1, _id: '1', name: 'Luxury Lipstick', price: 899, category: 'lips', brand: 'Sapphire', rating: 4.5, stock: 25, img: 'https://images.unsplash.com/photo-1586495777744-4413f21062fa?w=300', image: 'https://images.unsplash.com/photo-1586495777744-4413f21062fa?w=300' },
  { id: 2, _id: '2', name: 'Premium Foundation', price: 1299, category: 'face', brand: 'Sapphire', rating: 4.8, stock: 15, img: 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=300', image: 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=300' },
  { id: 3, _id: '3', name: 'Eye Shadow Palette', price: 1599, category: 'eyes', brand: 'Sapphire', rating: 4.7, stock: 10, img: 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=300', image: 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=300' },
  { id: 4, _id: '4', name: 'Mascara Premium', price: 799, category: 'eyes', brand: 'Sapphire', rating: 4.6, stock: 20, img: 'https://images.unsplash.com/photo-1631214540242-6b5b0e0b6b0e?w=300', image: 'https://images.unsplash.com/photo-1631214540242-6b5b0e0b6b0e?w=300' },
  { id: 5, _id: '5', name: 'Blush Palette', price: 999, category: 'face', brand: 'Sapphire', rating: 4.4, stock: 18, img: 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=300', image: 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=300' },
  { id: 6, _id: '6', name: 'Concealer Pro', price: 699, category: 'face', brand: 'Sapphire', rating: 4.3, stock: 30, img: 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=300', image: 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=300' },
  { id: 7, _id: '7', name: 'Eyeliner Waterproof', price: 549, category: 'eyes', brand: 'Sapphire', rating: 4.5, stock: 22, img: 'https://images.unsplash.com/photo-1631214540242-6b5b0e0b6b0e?w=300', image: 'https://images.unsplash.com/photo-1631214540242-6b5b0e0b6b0e?w=300' },
  { id: 8, _id: '8', name: 'Lip Gloss Set', price: 1199, category: 'lips', brand: 'Sapphire', rating: 4.6, stock: 12, img: 'https://images.unsplash.com/photo-1586495777744-4413f21062fa?w=300', image: 'https://images.unsplash.com/photo-1586495777744-4413f21062fa?w=300' },
  { id: 9, _id: '9', name: 'Face Serum', price: 1899, category: 'skincare', brand: 'Sapphire', rating: 4.8, stock: 8, img: 'https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=300', image: 'https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=300' },
  { id: 10, _id: '10', name: 'Moisturizer Cream', price: 1399, category: 'skincare', brand: 'Sapphire', rating: 4.7, stock: 16, img: 'https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=300', image: 'https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=300' }
]

const mockUsers = [
  { _id: '1', name: 'Sarah Johnson', email: 'sarah@email.com', phone: '9876543210', role: 'user', status: true, createdAt: '2024-01-15' },
  { _id: '2', name: 'Admin User', email: 'admin@sapphire.com', phone: '9876543211', role: 'admin', status: true, createdAt: '2024-01-10' },
  { _id: '3', name: 'Emma Davis', email: 'emma@email.com', phone: '9876543212', role: 'user', status: true, createdAt: '2024-01-12' },
  { _id: '4', name: 'Lisa Chen', email: 'lisa@email.com', phone: '9876543213', role: 'user', status: true, createdAt: '2024-01-14' },
  { _id: '5', name: 'Mike Wilson', email: 'mike@email.com', phone: '9876543214', role: 'user', status: true, createdAt: '2024-01-13' }
]

const mockOrders = [
  { _id: '1', customerName: 'Sarah Johnson', customerEmail: 'sarah@email.com', totalAmount: 1299, status: 'completed', items: [{ name: 'Luxury Lipstick', quantity: 1 }], createdAt: '2024-01-15' },
  { _id: '2', customerName: 'Emma Davis', customerEmail: 'emma@email.com', totalAmount: 899, status: 'processing', items: [{ name: 'Premium Foundation', quantity: 1 }], createdAt: '2024-01-14' },
  { _id: '3', customerName: 'Lisa Chen', customerEmail: 'lisa@email.com', totalAmount: 1599, status: 'shipped', items: [{ name: 'Eye Shadow Palette', quantity: 1 }], createdAt: '2024-01-13' }
]

export const mockAPI = {
  get: (url) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        console.log('Mock API GET:', url)
        if (url === '/products') {
          resolve({ data: { products: mockProducts } })
        } else if (url === '/admin/users') {
          resolve({ data: { users: mockUsers } })
        } else if (url === '/orders') {
          resolve({ data: { orders: mockOrders } })
        } else if (url === '/admin/dashboard') {
          const lowStockProducts = mockProducts.filter(p => p.stock <= 10)
          const recentUsers = mockUsers.slice(-3).reverse()
          const recentOrders = mockOrders.slice(-3).reverse()
          
          resolve({ 
            data: {
              stats: {
                totalUsers: mockUsers.length,
                totalProducts: mockProducts.length,
                totalOrders: mockOrders.length,
                lowStockItems: lowStockProducts.length
              },
              recentUsers,
              recentOrders,
              lowStockProducts
            }
          })
        } else {
          resolve({ data: [] })
        }
      }, 300)
    })
  },
  
  post: (url, data) => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        console.log('Mock API POST:', url, data)
        
        if (url === '/auth/login') {
          if (data.email && data.password) {
            resolve({ 
              data: { 
                token: 'mock-jwt-token-user', 
                user: { 
                  id: 1,
                  name: data.name || 'Test User', 
                  email: data.email, 
                  role: 'user' 
                }
              }
            })
          } else {
            reject({ response: { data: { message: 'Invalid credentials' } } })
          }
        } else if (url === '/admin/login') {
          if (data.email && data.password) {
            resolve({ 
              data: { 
                token: 'mock-jwt-token-admin', 
                admin: { 
                  id: 2,
                  name: data.name || 'Admin User', 
                  email: data.email, 
                  role: 'admin' 
                }
              }
            })
          } else {
            reject({ response: { data: { message: 'Invalid admin credentials' } } })
          }
        } else if (url === '/auth/register' || url === '/admin/signup') {
          if (data.name && data.email && data.password) {
            const newUser = {
              _id: (mockUsers.length + 1).toString(),
              name: data.name,
              email: data.email,
              phone: data.phone || 'N/A',
              role: url.includes('admin') ? 'admin' : 'user',
              status: true,
              createdAt: new Date().toISOString().split('T')[0]
            }
            mockUsers.push(newUser)
            resolve({ data: { message: 'Account created successfully' } })
          } else {
            reject({ response: { data: { message: 'All fields are required' } } })
          }
        } else if (url === '/products') {
          const newProduct = {
            id: mockProducts.length + 1,
            _id: (mockProducts.length + 1).toString(),
            name: data.name,
            category: data.category.toLowerCase(),
            price: parseInt(data.price),
            stock: parseInt(data.stock),
            brand: data.brand || 'Sapphire',
            rating: data.rating || 4.0,
            img: data.image || 'https://via.placeholder.com/300',
            image: data.image || 'https://via.placeholder.com/300'
          }
          mockProducts.push(newProduct)
          resolve({ data: { message: 'Product added successfully', product: newProduct } })
        } else if (url === '/orders') {
          const newOrder = {
            _id: (mockOrders.length + 1).toString(),
            customerName: data.customerInfo?.name || 'Customer',
            customerEmail: data.customerInfo?.email || 'customer@email.com',
            totalAmount: data.total || 0,
            status: 'pending',
            items: data.items || [],
            createdAt: new Date().toISOString().split('T')[0]
          }
          mockOrders.push(newOrder)
          resolve({ data: { message: 'Order created successfully', order: newOrder } })
        } else {
          resolve({ data: { success: true } })
        }
      }, 500)
    })
  },
  
  put: (url, data) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        console.log('Mock API PUT:', url, data)
        
        if (url.startsWith('/products/')) {
          const id = url.split('/')[2]
          const productIndex = mockProducts.findIndex(p => p._id === id || p.id.toString() === id)
          if (productIndex !== -1) {
            mockProducts[productIndex] = { ...mockProducts[productIndex], ...data }
            resolve({ data: { message: 'Product updated successfully', product: mockProducts[productIndex] } })
          } else {
            resolve({ data: { message: 'Product not found' } })
          }
        } else if (url.startsWith('/admin/users/')) {
          const id = url.split('/')[3]
          const userIndex = mockUsers.findIndex(u => u._id === id)
          if (userIndex !== -1) {
            mockUsers[userIndex] = { ...mockUsers[userIndex], ...data }
            resolve({ data: { message: 'User updated successfully', user: mockUsers[userIndex] } })
          } else {
            resolve({ data: { message: 'User not found' } })
          }
        } else if (url.startsWith('/orders/')) {
          const id = url.split('/')[2]
          const orderIndex = mockOrders.findIndex(o => o._id === id)
          if (orderIndex !== -1) {
            mockOrders[orderIndex] = { ...mockOrders[orderIndex], ...data }
            resolve({ data: { message: 'Order updated successfully', order: mockOrders[orderIndex] } })
          } else {
            resolve({ data: { message: 'Order not found' } })
          }
        } else {
          resolve({ data: { success: true } })
        }
      }, 300)
    })
  },
  
  delete: (url) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        console.log('Mock API DELETE:', url)
        
        if (url.startsWith('/products/')) {
          const id = url.split('/')[2]
          const initialLength = mockProducts.length
          mockProducts.splice(0, mockProducts.length, ...mockProducts.filter(p => p._id !== id && p.id.toString() !== id))
          resolve({ data: { message: mockProducts.length < initialLength ? 'Product deleted successfully' : 'Product not found' } })
        } else if (url.startsWith('/admin/users/')) {
          const id = url.split('/')[3]
          const initialLength = mockUsers.length
          mockUsers.splice(0, mockUsers.length, ...mockUsers.filter(u => u._id !== id))
          resolve({ data: { message: mockUsers.length < initialLength ? 'User deleted successfully' : 'User not found' } })
        } else {
          resolve({ data: { success: true } })
        }
      }, 300)
    })
  }
}