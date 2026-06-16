import bcrypt from 'bcryptjs';
import { query } from '../config/db.js';
import { ApiError } from '../utils/apiError.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { createToken } from '../utils/tokens.js';

const publicUserSelect = 'id, name, email, address, role, created_at';

export const signup = asyncHandler(async (req, res) => {
  const { name, email, password, address } = req.body;

  const existing = await query('SELECT id FROM users WHERE email = ?', [email]);
  if (existing.length) throw new ApiError(409, 'Email already registered');

  const passwordHash = await bcrypt.hash(password, 10);
  const result = await query(
    'INSERT INTO users (name, email, password_hash, address, role) VALUES (?, ?, ?, ?, ?)',
    [name, email, passwordHash, address, 'USER']
  );

  const rows = await query(`SELECT ${publicUserSelect} FROM users WHERE id = ?`, [result.insertId]);
  const user = rows[0];

  res.status(201).json({ success: true, user, token: createToken(user) });
});

export const login = asyncHandler(async (req, res) => {
  const { email, password } = req.body;
  const rows = await query('SELECT * FROM users WHERE email = ?', [email]);

  if (!rows.length) throw new ApiError(401, 'Invalid email or password');

  const userRecord = rows[0];
  const isMatch = await bcrypt.compare(password, userRecord.password_hash);
  if (!isMatch) throw new ApiError(401, 'Invalid email or password');

  const user = {
    id: userRecord.id,
    name: userRecord.name,
    email: userRecord.email,
    address: userRecord.address,
    role: userRecord.role,
    created_at: userRecord.created_at
  };

  res.json({ success: true, user, token: createToken(user) });
});

export const getMe = asyncHandler(async (req, res) => {
  res.json({ success: true, user: req.user });
});

export const updatePassword = asyncHandler(async (req, res) => {
  const { oldPassword, newPassword } = req.body;
  const rows = await query('SELECT id, password_hash FROM users WHERE id = ?', [req.user.id]);

  if (!rows.length) throw new ApiError(404, 'User not found');

  const isMatch = await bcrypt.compare(oldPassword, rows[0].password_hash);
  if (!isMatch) throw new ApiError(400, 'Old password is incorrect');

  const newHash = await bcrypt.hash(newPassword, 10);
  await query('UPDATE users SET password_hash = ? WHERE id = ?', [newHash, req.user.id]);

  res.json({ success: true, message: 'Password updated successfully' });
});
