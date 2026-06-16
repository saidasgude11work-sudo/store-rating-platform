import app from './app.js';
import { env } from './config/env.js';
import { pool } from './config/db.js';

async function startServer() {
  try {
    await pool.query('SELECT 1');
    console.log('✅ MySQL connected');
    app.listen(env.port, () => {
      console.log(`🚀 API running on http://localhost:${env.port}`);
    });
  } catch (error) {
    console.error('❌ Unable to start server:', error.message);
    process.exit(1);
  }
}

startServer();
