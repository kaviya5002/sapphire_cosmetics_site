// Quick API test script
const testAPI = async () => {
  const BASE_URL = 'http://localhost:5000';
  
  console.log('🧪 Testing Backend APIs...\n');
  
  try {
    // Test server health
    const health = await fetch(`${BASE_URL}/`);
    console.log('✅ Server:', await health.text());
    
    // Test products endpoint
    const products = await fetch(`${BASE_URL}/api/products`);
    const productData = await products.json();
    console.log('✅ Products:', productData.length || productData.products?.length || 0, 'items');
    
    // Test auth endpoint
    const auth = await fetch(`${BASE_URL}/api/auth/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: 'Test User',
        email: 'test@example.com',
        password: 'password123'
      })
    });
    const authResult = await auth.json();
    console.log('✅ Auth:', authResult.message || 'Working');
    
  } catch (error) {
    console.log('❌ Error:', error.message);
    console.log('Make sure server is running on port 5000');
  }
};

testAPI();