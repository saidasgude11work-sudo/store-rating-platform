import bcrypt from 'bcryptjs';
import { pool, query } from '../config/db.js';

const demoUsers = [
  {
    name: 'System Administrator Account',
    email: 'admin@demo.com',
    password: 'Admin@123',
    address: 'Admin Office Address Pune Maharashtra India',
    role: 'ADMIN'
  },
  {
    name: 'Normal User Demo Account',
    email: 'user@demo.com',
    password: 'User@123',
    address: 'Normal User Address Pune Maharashtra India',
    role: 'USER'
  },
  {
    name: 'Store Owner Demo Account',
    email: 'owner@demo.com',
    password: 'Owner@123',
    address: 'Store Owner Address Pune Maharashtra India',
    role: 'OWNER'
  }
];

async function seed() {
  console.log('🌱 Seeding demo data...');

  for (const user of demoUsers) {
    const exists = await query('SELECT id FROM users WHERE email = ?', [user.email]);
    if (!exists.length) {
      const hash = await bcrypt.hash(user.password, 10);
      await query(
        'INSERT INTO users (name, email, password_hash, address, role) VALUES (?, ?, ?, ?, ?)',
        [user.name, user.email, hash, user.address, user.role]
      );
    }
  }

  const [owner] = await query('SELECT id FROM users WHERE email = ?', ['owner@demo.com']);
  const stores = [
    {
      name: 'Sai Premium Electronics Store',
      email: 'electronics@demo.com',
      address: 'Main Market Road Shirur Pune Maharashtra India',
      ownerId: owner.id
    },
    {
      name: 'Fresh Daily Grocery Superstore',
      email: 'grocery@demo.com',
      address: 'Near Bus Stand Pune Maharashtra India',
      ownerId: owner.id
    }
  ];

  for (const store of stores) {
    const exists = await query('SELECT id FROM stores WHERE email = ?', [store.email]);
    if (!exists.length) {
      await query(
        'INSERT INTO stores (name, email, address, owner_id) VALUES (?, ?, ?, ?)',
        [store.name, store.email, store.address, store.ownerId]
      );
    }
  }

  const [user] = await query('SELECT id FROM users WHERE email = ?', ['user@demo.com']);
  const createdStores = await query('SELECT id FROM stores ORDER BY id ASC LIMIT 2');
  for (const [index, store] of createdStores.entries()) {
    await query(
      `INSERT INTO ratings (user_id, store_id, rating)
       VALUES (?, ?, ?)
       ON DUPLICATE KEY UPDATE rating = VALUES(rating)`,
      [user.id, store.id, index === 0 ? 5 : 4]
    );
  }

  console.log('✅ Seed completed');
  console.table([
    { role: 'ADMIN', email: 'admin@demo.com', password: 'Admin@123' },
    { role: 'USER', email: 'user@demo.com', password: 'User@123' },
    { role: 'OWNER', email: 'owner@demo.com', password: 'Owner@123' }
  ]);
}

seed()
  .catch((error) => {
    console.error('❌ Seed failed:', error.message);
    process.exit(1);
  })
  .finally(async () => {
    await pool.end();
  });
