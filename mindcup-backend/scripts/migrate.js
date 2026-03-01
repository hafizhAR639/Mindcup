require('dotenv').config();
const { sequelize, testConnection } = require('../config/database');
const User = require('../models/User')(sequelize);
const Booking = require('../models/Booking')(sequelize);

async function migrate() {
  try {
    console.log('🔄 Starting database migration...');
    
    // Test connection
    await testConnection();
    
    // Sync database (create tables if not exist)
    console.log('📝 Creating tables...');
    await sequelize.sync({ alter: false, force: false });
    
    console.log('✅ Migration completed successfully!');
    console.log('📊 Tables created/updated:');
    console.log('   - users');
    console.log('   - bookings');
    
    process.exit(0);
  } catch (error) {
    console.error('❌ Migration failed:', error.message);
    console.error(error);
    process.exit(1);
  }
}

migrate();
