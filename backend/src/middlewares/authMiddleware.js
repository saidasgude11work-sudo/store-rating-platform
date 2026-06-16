import jwt from 'jsonwebtoken';
import { env } from '../config/env.js';
import { query } from '../config/db.js';
import { ApiError } from '../utils/apiError.js';
import { asyncHandler } from '../utils/asyncHandler.js';

export const protect = asyncHandler(async (req, res, next) => {
  const authHeader = req.headers.authorization || '';
  const token = authHeader.startsWith('Bearer ') ? authHeader.split(' ')[1] : null;

  if (!token) {
    throw new ApiError(401, 'Authentication token missing');
  }

  try {
    const decoded = jwt.verify(token, env.jwt.secret);
    const rows = await query(
      'SELECT id, name, email, address, role, created_at FROM users WHERE id = ?',
      [decoded.id]
    );

    if (!rows.length) {
      throw new ApiError(401, 'User no longer exists');
    }

    req.user = rows[0];
    next();
  } catch (error) {
    if (error instanceof ApiError) throw error;
    throw new ApiError(401, 'Invalid or expired token');
  }
});

export const authorize = (...roles) => (req, res, next) => {
  if (!roles.includes(req.user?.role)) {
    return next(new ApiError(403, 'You do not have permission to access this resource'));
  }
  next();
};
