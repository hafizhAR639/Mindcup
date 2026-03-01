require('dotenv').config();
const bcrypt = require('bcryptjs');
const { sequelize, testConnection } = require('../config/database');
const User = require('../models/User')(sequelize);
const Booking = require('../models/Booking')(sequelize);

async function seed() {
  try {
    console.log('🌱 Starting database seeding...');
    
    // Test connection
    await testConnection();
    
    // Clear existing data (optional - comment out if you want to keep data)
    // await User.destroy({ where: {} });
    // await Booking.destroy({ where: {} });
    
    // Hash passwords
    const hashedPassword = await bcrypt.hash('password123', 10);
    
    // Create demo users
    console.log('👤 Creating demo users...');
    const users = await User.bulkCreate([
      {
        email: 'user@mindcup.com',
        password: hashedPassword,
        name: 'Demo User',
        role: 'user',
        verified: true,
      },
      {
        email: 'psychologist@mindcup.com',
        password: hashedPassword,
        name: 'Dr. Demo Psychologist',
        role: 'psychologist',
        specialization: 'Anxiety & Burnout',
        tier: 'Senior',
        bio: 'Experienced psychologist specializing in Gen Z mental health.',
        verified: true,
      },
    ], { 
      ignoreDuplicates: true 
    });
    
    console.log(`✅ Seeding completed successfully!`);
    console.log(`📊 Demo data created:`);
    console.log(`   - 2 users`);
    console.log(`\n🔐 Demo Credentials:`);
    console.log(`   Email: user@mindcup.com`);
    console.log(`   Email: psychologist@mindcup.com`);
    console.log(`   Password: password123`);
    
    process.exit(0);
  } catch (error) {
    console.error('❌ Seeding failed:', error.message);
    console.error(error);
    process.exit(1);
  }
}

seed();
