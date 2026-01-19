const { MongoClient } = require('mongodb');
const bcrypt = require('bcrypt');

const uri = 'mongodb+srv://hammadmalick:p7oPYQsoUhB4ZNea@personal.rbxrw3k.mongodb.net/portfolio?retryWrites=true&w=majority&appName=Personal';

async function checkAndFixAdmin() {
  const client = new MongoClient(uri);
  
  try {
    console.log('🔌 Connecting to MongoDB...');
    await client.connect();
    console.log('✅ Connected successfully!\n');
    
    const db = client.db('portfolio');
    const usersCollection = db.collection('users');
    
    // Check if admin exists
    console.log('🔍 Checking for admin user...');
    const existingAdmin = await usersCollection.findOne({ email: 'admin@portfolio.com' });
    
    if (existingAdmin) {
      console.log('✅ Admin user found:', {
        email: existingAdmin.email,
        role: existingAdmin.role,
        hasPassword: !!existingAdmin.password
      });
      
      // Delete and recreate with fresh password
      console.log('\n🗑️  Deleting old admin...');
      await usersCollection.deleteOne({ email: 'admin@portfolio.com' });
      console.log('✅ Old admin deleted');
    }
    
    // Create fresh admin with hashed password
    console.log('\n🔐 Creating fresh admin user...');
    const password = 'Admin@123456';
    const hashedPassword = await bcrypt.hash(password, 10);
    
    await usersCollection.insertOne({
      email: 'admin@portfolio.com',
      password: hashedPassword,
      role: 'admin',
      createdAt: new Date(),
      updatedAt: new Date()
    });
    
    console.log('✅ Fresh admin user created!');
    console.log('\n🎉 Login Credentials:');
    console.log('   Email: admin@portfolio.com');
    console.log('   Password: Admin@123456');
    console.log('\n📝 Test login at: http://localhost:3000/api/auth/login');
    
  } catch (error) {
    console.error('❌ Error:', error.message);
  } finally {
    await client.close();
    console.log('\n🔌 Connection closed');
  }
}

checkAndFixAdmin();
