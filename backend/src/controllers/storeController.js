import { query } from '../config/db.js';
import { ApiError } from '../utils/apiError.js';
import { asyncHandler } from '../utils/asyncHandler.js';

function safeSort(sortBy, order) {
  const allowed = {
    name: 's.name',
    address: 's.address',
    rating: 'overallRating'
  };
  const column = allowed[sortBy] || allowed.name;
  const direction = String(order || 'asc').toLowerCase() === 'desc' ? 'DESC' : 'ASC';
  return `${column} ${direction}`;
}

export const listStoresForUsers = asyncHandler(async (req, res) => {
  const { name, address, sortBy, order } = req.query;
  const where = [];
  const params = [];

  if (name) {
    where.push('s.name LIKE ?');
    params.push(`%${name}%`);
  }

  if (address) {
    where.push('s.address LIKE ?');
    params.push(`%${address}%`);
  }

  const userId = req.user.role === 'USER' ? req.user.id : 0;
  params.unshift(userId);

  const whereSql = where.length ? `WHERE ${where.join(' AND ')}` : '';
  const stores = await query(
    `SELECT
      s.id,
      s.name,
      s.address,
      COALESCE(ROUND(AVG(r.rating), 2), 0) AS overallRating,
      COUNT(r.id) AS totalRatings,
      MAX(my.rating) AS myRating
    FROM stores s
    LEFT JOIN ratings r ON r.store_id = s.id
    LEFT JOIN ratings my ON my.store_id = s.id AND my.user_id = ?
    ${whereSql}
    GROUP BY s.id, s.name, s.address
    ORDER BY ${safeSort(sortBy, order)}`,
    params
  );

  res.json({ success: true, stores });
});

export const submitRating = asyncHandler(async (req, res) => {
  const { storeId } = req.params;
  const { rating } = req.body;

  const stores = await query('SELECT id FROM stores WHERE id = ?', [storeId]);
  if (!stores.length) throw new ApiError(404, 'Store not found');

  await query(
    `INSERT INTO ratings (user_id, store_id, rating)
     VALUES (?, ?, ?)
     ON DUPLICATE KEY UPDATE rating = VALUES(rating), updated_at = CURRENT_TIMESTAMP`,
    [req.user.id, storeId, rating]
  );

  const [updated] = await query(
    `SELECT
      s.id,
      COALESCE(ROUND(AVG(r.rating), 2), 0) AS overallRating,
      COUNT(r.id) AS totalRatings,
      MAX(my.rating) AS myRating
    FROM stores s
    LEFT JOIN ratings r ON r.store_id = s.id
    LEFT JOIN ratings my ON my.store_id = s.id AND my.user_id = ?
    WHERE s.id = ?
    GROUP BY s.id`,
    [req.user.id, storeId]
  );

  res.json({ success: true, message: 'Rating saved successfully', store: updated });
});
