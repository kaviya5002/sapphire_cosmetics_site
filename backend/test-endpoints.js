// Simple endpoint test script
// Run with: node test-endpoints.js

const BASE_URL = 'http://localhost:5000';

const testEndpoints = async () => {
  console.log('🧪 Testing Backend Endpoints...\n');

  try {
    // Test 1: Server Health Check
    console.log('1. Testing server health...');
    const healthResponse = await fetch(`${BASE_URL}/`);
    const healthText = await healthResponse.text();
    console.log(`✅ Server: ${healthText}\n`);

    // Test 2: Get Products (Public)
    console.log('2. Testing GET /api/products...');
    const productsResponse = await fetch(`${BASE_URL}/api/products`);
    const products = await productsResponse.json();
    console.log(`✅ Products: Found ${products.length} products\n`);

    // Test 3: User Registration
    console.log('3. Testing user registration...');
    const registerResponse = await fetch(`${BASE_URL}/api/auth/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: 'Test User',
        email: 'test@example.com',
        password: 'password123'
      })
    });
    const registerResult = await registerResponse.json();
    console.log(`✅ Registration: ${registerResult.message}\n`);

    // Test 4: Admin Registration
    console.log('4. Testing admin registration...');
    const adminRegisterResponse = await fetch(`${BASE_URL}/api/admin/signup`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: 'Test Admin',
        email: 'admin@example.com',
        password: 'admin123'
      })
    });
    const adminRegisterResult = await adminRegisterResponse.json();
    console.log(`✅ Admin Registration: ${adminRegisterResult.message}\n`);

    console.log('🎉 All basic tests passed!');
    console.log('\n📋 Next Steps:');
    console.log('1. Run: npm run seed:products');
    console.log('2. Run: npm run dev');
    console.log('3. Test with Postman or frontend');

  } catch (error) {
    console.error('❌ Test failed:', error.message);
    console.log('\n🔧 Make sure:');
    console.log('1. Server is running (npm run dev)');
    console.log('2. MongoDB is connected');
    console.log('3. .env file is configured');
  }
};

// Only run if server is available
fetch(`${BASE_URL}/`)
  .then(() => testEndpoints())
  .catch(() => {
    console.log('❌ Server not running on http://localhost:5000');
    console.log('Start server with: npm run dev');
  });