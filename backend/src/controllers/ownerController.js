import { query } from '../config/db.js';
import { asyncHandler } from '../utils/asyncHandler.js';

export const ownerDashboard = asyncHandler(async (req, res) => {
  const ownerId = req.user.id;

  const stores = await query(
    `SELECT
      s.id,
      s.name,
      s.email,
      s.address,
      COALESCE(ROUND(AVG(r.rating), 2), 0) AS averageRating,
      COUNT(r.id) AS totalRatings
    FROM stores s
    LEFT JOIN ratings r ON r.store_id = s.id
    WHERE s.owner_id = ?
    GROUP BY s.id, s.name, s.email, s.address
    ORDER BY s.created_at DESC`,
    [ownerId]
  );

  const ratings = await query(
    `SELECT
      r.id,
      r.rating,
      r.created_at AS submittedAt,
      r.updated_at AS updatedAt,
      u.id AS userId,
      u.name AS userName,
      u.email AS userEmail,
      u.address AS userAddress,
      s.id AS storeId,
      s.name AS storeName
    FROM ratings r
    INNER JOIN users u ON u.id = r.user_id
    INNER JOIN stores s ON s.id = r.store_id
    WHERE s.owner_id = ?
    ORDER BY r.updated_at DESC`,
    [ownerId]
  );

  res.json({ success: true, data: { stores, ratings } });
});
