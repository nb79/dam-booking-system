const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
require('dotenv').config();

// Import User model
const User = require('./src/models/User');

// Connect to database
const connectDB = async () => {
  try {
    const { 
      MONGODB_PROTOCOL,
      MONGODB_USERNAME,
      MONGODB_PASSWORD,
      MONGODB_CLUSTER,
      MONGODB_DATABASE 
    } = process.env;

    const connectionString = `${MONGODB_PROTOCOL}://${MONGODB_USERNAME}:${MONGODB_PASSWORD}@${MONGODB_CLUSTER}/${MONGODB_DATABASE}?retryWrites=true&w=majority&appName=dam-booking-cluster`;
    
    await mongoose.connect(connectionString);
    console.log('✅ Connected to MongoDB Atlas');
  } catch (error) {
    console.error('❌ MongoDB connection error:', error);
    process.exit(1);
  }
};

// Create users function
const createUsers = async () => {
  try {
    // Check if admin user already exists
    const existingAdmin = await User.findOne({ email: 'admin@dambook.com' });
    if (existingAdmin) {
      console.log('⚠️  Admin user already exists');
    } else {
      // Create Admin User
      const adminUser = await User.create({
        firstName: 'Admin',
        lastName: 'User', 
        email: 'admin@dambook.com',
        password: 'AdminPass123',
        phone: '15550101',
        role: 'admin',
        isActive: true
      });
      console.log('✅ Admin user created:', {
        id: adminUser._id,
        email: adminUser.email,
        role: adminUser.role,
        name: adminUser.getFullName()
      });
    }

    // Check if regular user already exists
    const existingUser = await User.findOne({ email: 'user@dambook.com' });
    if (existingUser) {
      console.log('⚠️  Regular user already exists');
    } else {
      // Create Regular User
      const regularUser = await User.create({
        firstName: 'John',
        lastName: 'Doe',
        email: 'user@dambook.com',
        password: 'UserPass123',
        phone: '15550202',
        role: 'user',
        isActive: true
      });
      console.log('✅ Regular user created:', {
        id: regularUser._id,
        email: regularUser.email,
        role: regularUser.role,
        name: regularUser.getFullName()
      });
    }

    // Display credentials summary
    console.log('\n🔐 USER CREDENTIALS SUMMARY');
    console.log('================================');
    console.log('ADMIN USER:');
    console.log('  Email: admin@dambook.com');
    console.log('  Password: AdminPass123');
    console.log('  Role: admin');
    console.log('  Name: Admin User');
    console.log('  Phone: 1-555-0101');
    console.log('');
    console.log('REGULAR USER:');
    console.log('  Email: user@dambook.com');
    console.log('  Password: UserPass123');
    console.log('  Role: user');
    console.log('  Name: John Doe');
    console.log('  Phone: 1-555-0202');
    console.log('================================');

    // Get user statistics
    const totalUsers = await User.countDocuments();
    const adminCount = await User.countDocuments({ role: 'admin' });
    const userCount = await User.countDocuments({ role: 'user' });
    
    console.log('\n📊 USER STATISTICS');
    console.log('==================');
    console.log(`Total Users: ${totalUsers}`);
    console.log(`Admin Users: ${adminCount}`);
    console.log(`Regular Users: ${userCount}`);

  } catch (error) {
    console.error('❌ Error creating users:', error.message);
    
    if (error.code === 11000) {
      console.log('⚠️  Duplicate email detected - users may already exist');
    }
  }
};

// Main execution
const main = async () => {
  console.log('🚀 Creating Dam Booking System Users...\n');
  
  await connectDB();
  await createUsers();
  
  console.log('\n✅ User creation process completed!');
  console.log('You can now use these credentials to login to the system.');
  
  // Disconnect from database
  await mongoose.disconnect();
  console.log('👋 Disconnected from MongoDB');
  
  process.exit(0);
};

// Run the script
main().catch(error => {
  console.error('🚨 Script execution failed:', error);
  process.exit(1);
});