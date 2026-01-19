const { MongoClient } = require('mongodb');

// MongoDB connection URI
const uri = 'mongodb+srv://hammadmalick:p7oPYQsoUhB4ZNea@personal.rbxrw3k.mongodb.net/portfolio?retryWrites=true&w=majority&appName=Personal';

async function resetDatabase() {
  const client = new MongoClient(uri);
  
  try {
    console.log('🔌 Connecting to MongoDB...');
    await client.connect();
    console.log('✅ Connected successfully!');
    
    const db = client.db('portfolio');
    
    // Drop collections if they exist
    console.log('\n🗑️  Dropping existing collections...');
    try {
      await db.collection('users').drop();
      console.log('✅ Users collection dropped');
    } catch (e) {
      console.log('ℹ️  Users collection does not exist');
    }
    
    try {
      await db.collection('portfolios').drop();
      console.log('✅ Portfolios collection dropped');
    } catch (e) {
      console.log('ℹ️  Portfolios collection does not exist');
    }
    
    console.log('\n✨ Database reset complete!');
    console.log('📝 Restart your backend server to auto-seed with fresh data');
    console.log('   Command: npm run start:dev');
    console.log('\n🔐 Default Admin Credentials:');
    console.log('   Email: admin@portfolio.com');
    console.log('   Password: Admin@123456');
    
  } catch (error) {
    console.error('❌ Error:', error.message);
  } finally {
    await client.close();
    console.log('\n🔌 Connection closed');
  }
}

resetDatabase();
