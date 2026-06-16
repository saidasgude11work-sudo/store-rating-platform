import bcrypt from 'bcryptjs';
import { query } from '../config/db.js';
import { ApiError } from '../utils/apiError.js';
import { asyncHandler } from '../utils/asyncHandler.js';

function buildLikeFilters(source, allowedFields, alias = '') {
  const where = [];
  const params = [];

  allowedFields.forEach((field) => {
    if (source[field]) {
      where.push(`${alias}${field} LIKE ?`);
      params.push(`%${source[field]}%`);
    }
  });

  return { where, params };
}

function safeSort(sortBy, order, allowed, fallback) {
  const column = allowed[sortBy] || allowed[fallback];
  const direction = String(order || 'asc').toLowerCase() === 'desc' ? 'DESC' : 'ASC';
  return `${column} ${direction}`;
}

export const dashboard = asyncHandler(async (req, res) => {
  const [users] = await query('SELECT COUNT(*) AS totalUsers FROM users');
  const [stores] = await query('SELECT COUNT(*) AS totalStores FROM stores');
  const [ratings] = await query('SELECT COUNT(*) AS totalRatings FROM ratings');

  res.json({
    success: true,
    data: {
      totalUsers: users.totalUsers,
      totalStores: stores.totalStores,
      totalRatings: ratings.totalRatings
    }
  });
});

export const createUser = asyncHandler(async (req, res) => {
  const { name, email, password, address, role } = req.body;
  const existing = await query('SELECT id FROM users WHERE email = ?', [email]);
  if (existing.length) throw new ApiError(409, 'Email already registered');

  const passwordHash = await bcrypt.hash(password, 10);
  const result = await query(
    'INSERT INTO users (name, email, password_hash, address, role) VALUES (?, ?, ?, ?, ?)',
    [name, email, passwordHash, address, role]
  );

  const rows = await query('SELECT id, name, email, address, role, created_at FROM users WHERE id = ?', [result.insertId]);
  res.status(201).json({ success: true, user: rows[0] });
});

export const listUsers = asyncHandler(async (req, res) => {
  const { role, sortBy, order } = req.query;
  const { where, params } = buildLikeFilters(req.query, ['name', 'email', 'address'], 'u.');

  if (role) {
    where.push('u.role = ?');
    params.push(role);
  }

  const whereSql = where.length ? `WHERE ${where.join(' AND ')}` : '';
  const orderSql = safeSort(sortBy, order, {
    name: 'u.name',
    email: 'u.email',
    address: 'u.address',
    role: 'u.role',
    created_at: 'u.created_at'
  }, 'created_at');

  const users = await query(
    `SELECT
      u.id, u.name, u.email, u.address, u.role, u.created_at,
      COALESCE(ROUND(AVG(r.rating), 2), 0) AS rating
    FROM users u
    LEFT JOIN stores s ON s.owner_id = u.id
    LEFT JOIN ratings r ON r.store_id = s.id
    ${whereSql}
    GROUP BY u.id, u.name, u.email, u.address, u.role, u.created_at
    ORDER BY ${orderSql}`,
    params
  );

  res.json({ success: true, users });
});

export const getUserDetails = asyncHandler(async (req, res) => {
  const [user] = await query(
    `SELECT
      u.id, u.name, u.email, u.address, u.role, u.created_at,
      COALESCE(ROUND(AVG(r.rating), 2), 0) AS rating
    FROM users u
    LEFT JOIN stores s ON s.owner_id = u.id
    LEFT JOIN ratings r ON r.store_id = s.id
    WHERE u.id = ?
    GROUP BY u.id, u.name, u.email, u.address, u.role, u.created_at`,
    [req.params.id]
  );

  if (!user) throw new ApiError(404, 'User not found');

  const ownedStores = user.role === 'OWNER'
    ? await query(
      `SELECT s.id, s.name, s.email, s.address, COALESCE(ROUND(AVG(r.rating), 2), 0) AS rating
       FROM stores s
       LEFT JOIN ratings r ON r.store_id = s.id
       WHERE s.owner_id = ?
       GROUP BY s.id, s.name, s.email, s.address`,
      [user.id]
    )
    : [];

  res.json({ success: true, user: { ...user, ownedStores } });
});

export const createStore = asyncHandler(async (req, res) => {
  const { name, email, address, ownerId } = req.body;

  const existing = await query('SELECT id FROM stores WHERE email = ?', [email]);
  if (existing.length) throw new ApiError(409, 'Store email already exists');

  let normalizedOwnerId = ownerId || null;
  if (normalizedOwnerId) {
    const owners = await query('SELECT id, role FROM users WHERE id = ?', [normalizedOwnerId]);
    if (!owners.length) throw new ApiError(404, 'Owner user not found');
    if (owners[0].role !== 'OWNER') throw new ApiError(400, 'Selected user must have OWNER role');
  }

  const result = await query(
    'INSERT INTO stores (name, email, address, owner_id) VALUES (?, ?, ?, ?)',
    [name, email, address, normalizedOwnerId]
  );

  const [store] = await query(
    `SELECT s.id, s.name, s.email, s.address, s.owner_id AS ownerId, u.name AS ownerName, 0 AS rating
     FROM stores s
     LEFT JOIN users u ON u.id = s.owner_id
     WHERE s.id = ?`,
    [result.insertId]
  );

  res.status(201).json({ success: true, store });
});

export const listStores = asyncHandler(async (req, res) => {
  const { sortBy, order } = req.query;
  const { where, params } = buildLikeFilters(req.query, ['name', 'email', 'address'], 's.');
  const whereSql = where.length ? `WHERE ${where.join(' AND ')}` : '';
  const orderSql = safeSort(sortBy, order, {
    name: 's.name',
    email: 's.email',
    address: 's.address',
    rating: 'rating',
    created_at: 's.created_at'
  }, 'created_at');

  const stores = await query(
    `SELECT
      s.id, s.name, s.email, s.address, s.owner_id AS ownerId,
      u.name AS ownerName,
      COALESCE(ROUND(AVG(r.rating), 2), 0) AS rating,
      COUNT(r.id) AS totalRatings,
      s.created_at
    FROM stores s
    LEFT JOIN users u ON u.id = s.owner_id
    LEFT JOIN ratings r ON r.store_id = s.id
    ${whereSql}
    GROUP BY s.id, s.name, s.email, s.address, s.owner_id, u.name, s.created_at
    ORDER BY ${orderSql}`,
    params
  );

  res.json({ success: true, stores });
});
