// Database seed script for development
const { Client } = require('pg');

async function seedDatabase() {
  const client = new Client({
    host: process.env.POSTGRES_HOST || 'localhost',
    port: process.env.POSTGRES_PORT || 5432,
    database: process.env.POSTGRES_DB || 'skillswap',
    user: process.env.POSTGRES_USER || 'skillswap_user',
    password: process.env.POSTGRES_PASSWORD || 'password'
  });

  try {
    await client.connect();
    console.log('Connected to database for seeding');

    // Add more seed data here as needed
    console.log('✅ Database seeded successfully');

  } catch (error) {
    console.error('❌ Seeding failed:', error);
    process.exit(1);
  } finally {
    await client.end();
  }
}

seedDatabase();
