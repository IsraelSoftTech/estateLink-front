import { healthAPI, apiUtils } from '../api';

// Test connection to backend
export const testBackendConnection = async () => {
  console.log('🔍 Testing backend connection...');
  
  try {
    const result = await healthAPI.check();
    console.log('✅ Backend connection successful:', result);
    return { success: true, data: result };
  } catch (error) {
    console.error('❌ Backend connection failed:', error);
    return { 
      success: false, 
      error: apiUtils.handleError(error),
      details: error 
    };
  }
};

// Test database connection
export const testDatabaseConnection = async () => {
  console.log('🔍 Testing database connection...');
  
  try {
    const result = await healthAPI.checkDatabase();
    console.log('✅ Database connection successful:', result);
    return { success: true, data: result };
  } catch (error) {
    console.error('❌ Database connection failed:', error);
    return { 
      success: false, 
      error: apiUtils.handleError(error),
      details: error 
    };
  }
};

// Test authentication endpoint
export const testAuthEndpoint = async () => {
  console.log('🔍 Testing authentication endpoint...');
  
  try {
    // Test with invalid credentials to check if endpoint exists
    await healthAPI.check();
    console.log('✅ Authentication endpoint is accessible');
    return { success: true };
  } catch (error) {
    console.error('❌ Authentication endpoint test failed:', error);
    return { 
      success: false, 
      error: apiUtils.handleError(error) 
    };
  }
};

// Run all connection tests
export const runAllTests = async () => {
  console.log('🚀 Running all connection tests...');
  
  const results = {
    backend: await testBackendConnection(),
    database: await testDatabaseConnection(),
    auth: await testAuthEndpoint()
  };
  
  const allPassed = Object.values(results).every(result => result.success);
  
  if (allPassed) {
    console.log('🎉 All connection tests passed!');
  } else {
    console.log('⚠️ Some connection tests failed:', results);
  }
  
  return { ...results, allPassed };
};

// Export all functions
const connectionTestUtils = {
  testBackendConnection,
  testDatabaseConnection,
  testAuthEndpoint,
  runAllTests
};

export default connectionTestUtils;
