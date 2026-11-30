const db = require("../config/db");

const getOwnerStore = async (ownerId) => {
  
  const [rows] = await db.execute(
    `SELECT id, name, email, address, owner_id
     FROM stores
     WHERE owner_id = ?`,
    [ownerId]
  );

  return rows;
};

const getAverageRating = async (storeId) => {
  const [[row]] = await db.execute(
    `SELECT
        COALESCE(ROUND(AVG(r.rating), 2), 0) AS averageRating
     FROM ratings r
     WHERE r.store_id = ?`,
    [storeId]
  );

  return row.averageRating;
};

const getUsersWhoRated = async (ownerId) => {
  const [rows] = await db.execute(
    `SELECT
        r.id AS ratingId,
        u.id,
        u.name,
        u.email,
        s.name AS storeName,
        r.rating,
        r.created_at
     FROM ratings r
     INNER JOIN users u
        ON u.id = r.user_id
     INNER JOIN stores s
        ON s.id = r.store_id
     WHERE s.owner_id = ?
     ORDER BY r.created_at DESC`,
    [ownerId]
  );

  return rows;
};

module.exports = {
  getOwnerStore,
  getAverageRating,
  getUsersWhoRated,
};
