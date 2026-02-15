// Database migration script
const { Client } = require('pg');
const fs = require('fs');
const path = require('path');

async function runMigrations() {
  const client = new Client({
    host: process.env.POSTGRES_HOST || 'localhost',
    port: process.env.POSTGRES_PORT || 5432,
    database: process.env.POSTGRES_DB || 'skillswap',
    user: process.env.POSTGRES_USER || 'skillswap_user',
    password: process.env.POSTGRES_PASSWORD || 'password'
  });

  try {
    await client.connect();
    console.log('Connected to database');

    const sqlFile = path.join(__dirname, '../infrastructure/sql/init.sql');
    const sql = fs.readFileSync(sqlFile, 'utf8');

    await client.query(sql);
    console.log('✅ Database migrations completed successfully');

  } catch (error) {
    console.error('❌ Migration failed:', error);
    process.exit(1);
  } finally {
    await client.end();
  }
}

runMigrations();
