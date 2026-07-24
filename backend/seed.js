const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const dotenv = require('dotenv');

dotenv.config();

const User = require('./models/User');
const Admin = require('./models/Admin');
const connectDB = require('./config/database');

const seedDatabase = async () => {
  try {
    // Connect to database
    await connectDB();
    console.log('Connected to MongoDB');

    // Clear existing data
    await User.deleteMany({});
    await Admin.deleteMany({});
    console.log('Cleared existing data');

    // Create test users
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash('password123', salt);
    const hashedAdminPassword = await bcrypt.hash('admin123', salt);

    const testUsers = [
      {
        username: 'john_doe',
        email: 'user@example.com',
        password_hash: hashedPassword,
        address: '123 Main St',
        city: 'New York',
        state: 'NY',
        zip_code: '10001',
        phone_number: '555-1234',
      },
      {
        username: 'jane_smith',
        email: 'jane@example.com',
        password_hash: hashedPassword,
        address: '456 Oak Ave',
        city: 'Los Angeles',
        state: 'CA',
        zip_code: '90001',
        phone_number: '555-5678',
      },
    ];

    const testAdmins = [
      {
        admin_username: 'admin1',
        admin_role: 'SuperAdmin',
        password_hash: hashedAdminPassword,
      },
      {
        admin_username: 'admin2',
        admin_role: 'Admin',
        password_hash: hashedAdminPassword,
      },
      {
        admin_username: 'manager1',
        admin_role: 'Manager',
        password_hash: hashedAdminPassword,
      },
    ];

    // Insert users
    const createdUsers = await User.insertMany(testUsers);
    console.log(`Created ${createdUsers.length} test users`);
    console.log('Users:');
    createdUsers.forEach(user => {
      console.log(`  - Email: ${user.email}, Password: password123`);
    });

    // Insert admins
    const createdAdmins = await Admin.insertMany(testAdmins);
    console.log(`\nCreated ${createdAdmins.length} test admins`);
    console.log('Admins:');
    createdAdmins.forEach(admin => {
      console.log(`  - Username: ${admin.admin_username}, Role: ${admin.admin_role}, Password: admin123`);
    });

    console.log('\n✅ Database seeding completed successfully!');
    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding database:', error);
    process.exit(1);
  }
};

seedDatabase();
