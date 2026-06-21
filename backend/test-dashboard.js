import axios from 'axios';
import dotenv from 'dotenv';

dotenv.config();

const testDashboard = async () => {
  try {
    // First, let's test if the server is running
    console.log('Testing server connection...');
    const serverTest = await axios.get('http://localhost:9000/');
    console.log('✅ Server is running:', serverTest.data);

    // Test admin login to get a token
    console.log('\nTesting admin login...');
    const loginResponse = await axios.post('http://localhost:9000/api/admin/login', {
      email: 'admin@sapphire.com', // Adjust this to your admin email
      password: 'admin123' // Adjust this to your admin password
    });
    
    const token = loginResponse.data.token;
    console.log('✅ Admin login successful, token received');

    // Test dashboard endpoint
    console.log('\nTesting dashboard endpoint...');
    const dashboardResponse = await axios.get('http://localhost:9000/api/admin/dashboard', {
      headers: {
        Authorization: `Bearer ${token}`
      }
    });
    
    console.log('✅ Dashboard data:', JSON.stringify(dashboardResponse.data, null, 2));
    
  } catch (error) {
    console.error('❌ Error:', error.response?.data || error.message);
  }
};

testDashboard();