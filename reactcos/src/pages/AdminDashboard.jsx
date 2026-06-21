import React, { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import API from '../services/api'

export default function AdminDashboard() {
  const [stats, setStats] = useState({
    totalUsers: 0,
    totalProducts: 0,
    totalOrders: 0,
    lowStockItems: 0
  })
  const [recentUsers, setRecentUsers] = useState([])
  const [recentOrders, setRecentOrders] = useState([])
  const [lowStockProducts, setLowStockProducts] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  
  const navigate = useNavigate()

  useEffect(() => {
    const checkAuth = () => {
      const userRole = localStorage.getItem('role')
      const token = localStorage.getItem('token')
      
      if (!token || userRole !== 'admin') {
        navigate('/login')
      } else {
        fetchDashboardData()
      }
    }
    
    checkAuth()
    
    // Refresh data when component mounts or when returning from other pages
    const handleFocus = () => {
      fetchDashboardData()
    }
    
    window.addEventListener('focus', handleFocus)
    return () => window.removeEventListener('focus', handleFocus)
  }, [navigate])

  const fetchDashboardData = async () => {
    try {
      const response = await API.get('/admin/dashboard')
      const data = response.data || {}
      
      setStats(data.stats || { totalUsers: 0, totalProducts: 0, totalOrders: 0, lowStockItems: 0 })
      setRecentUsers(data.recentUsers || [])
      setRecentOrders(data.recentOrders || [])
      setLowStockProducts(data.lowStockProducts || [])
    } catch (error) {
      console.error('Error fetching dashboard data:', error)
      // Set default values on error
      setStats({ totalUsers: 0, totalProducts: 0, totalOrders: 0, lowStockItems: 0 })
      setRecentUsers([])
      setRecentOrders([])
      setLowStockProducts([])
    } finally {
      setIsLoading(false)
    }
  }

  if (isLoading) {
    return (
      <div className="admin-dashboard">
        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh' }}>
          <div>Loading...</div>
        </div>
      </div>
    )
  }



  const handleLogout = () => {
    localStorage.removeItem('token')
    localStorage.removeItem('user')
    localStorage.removeItem('role')
    navigate('/login')
  }

  return (
    <div className="admin-dashboard">
      {/* Header */}
      <header className="admin-header">
        <div className="admin-nav">
          <div className="admin-logo">
            <h2>🛡️ Admin Panel</h2>
          </div>
          <div className="admin-user">
            <span>Welcome, Admin</span>
            <button onClick={handleLogout} className="logout-btn">Logout</button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="admin-main">
        <div className="admin-container">
          <h1 className="dashboard-title">Dashboard Overview</h1>

          {/* Stats Cards */}
          <div className="stats-grid">
            <div className="stat-card">
              <div className="stat-icon">👥</div>
              <div className="stat-info">
                <h3>{stats.totalUsers}</h3>
                <p>Total Users</p>
              </div>
            </div>
            <div className="stat-card">
              <div className="stat-icon">📦</div>
              <div className="stat-info">
                <h3>{stats.totalProducts}</h3>
                <p>Total Products</p>
              </div>
            </div>
            <div className="stat-card">
              <div className="stat-icon">🛒</div>
              <div className="stat-info">
                <h3>{stats.totalOrders}</h3>
                <p>Total Orders</p>
              </div>
            </div>
            <div className="stat-card alert">
              <div className="stat-icon">⚠️</div>
              <div className="stat-info">
                <h3>{stats.lowStockItems}</h3>
                <p>Low Stock Alerts</p>
              </div>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="quick-actions">
            <h2>Quick Actions</h2>
            <div className="actions-grid">
              <Link to="/admin/users" className="action-btn">
                <span className="action-icon">👥</span>
                <span className="action-title">Manage Users</span>
              </Link>
              <Link to="/admin/products" className="action-btn">
                <span className="action-icon">📦</span>
                <span className="action-title">Manage Products</span>
              </Link>
              <Link to="/admin/orders" className="action-btn">
                <span className="action-icon">🛒</span>
                <span className="action-title">View Orders</span>
              </Link>
              <Link to="/products" className="action-btn">
                <span className="action-icon">🌐</span>
                <span className="action-title">View Website</span>
              </Link>
            </div>
          </div>

          {/* Recent Activities */}
          <div className="recent-activities">
            <div className="activity-section">
              <h3>Recent User Signups</h3>
              <div className="activity-list">
                {recentUsers.map(user => (
                  <div key={user._id} className="activity-item">
                    <div className="activity-info">
                      <strong>{user.name}</strong>
                      <span>{user.email}</span>
                    </div>
                    <span className="activity-date">{new Date(user.createdAt).toLocaleDateString()}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="activity-section">
              <h3>Recent Orders</h3>
              <div className="activity-list">
                {recentOrders.map(order => (
                  <div key={order._id} className="activity-item">
                    <div className="activity-info">
                      <strong>#{order._id.slice(-6)}</strong>
                      <span>{order.customerName} - ₹{order.totalAmount}</span>
                    </div>
                    <span className={`order-status ${order.status.toLowerCase()}`}>
                      {order.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="activity-section">
              <h3>Low Stock Products</h3>
              <div className="activity-list">
                {lowStockProducts.map((product) => (
                  <div key={product._id} className="activity-item">
                    <div className="activity-info">
                      <strong>{product.name}</strong>
                      <span>{product.category}</span>
                    </div>
                    <span className="stock-alert">{product.stock} left</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}