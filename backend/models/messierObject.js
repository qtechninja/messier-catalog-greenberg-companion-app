function getAll(db, { search, type } = {}) {
  let query = 'SELECT * FROM messier_objects WHERE 1=1';
  const params = {};

  if (search) {
    query += ` AND (
      messier_id LIKE '%' || @search || '%' OR
      common_name LIKE '%' || @search || '%' OR
      constellation LIKE '%' || @search || '%' OR
      object_type LIKE '%' || @search || '%'
    )`;
    params.search = search;
  }

  if (type) {
    query += ' AND object_type = @type';
    params.type = type;
  }

  query += ' ORDER BY CAST(SUBSTR(messier_id, 2) AS INTEGER)';

  return db.prepare(query).all(params);
}

function getById(db, messier_id) {
  return db.prepare('SELECT * FROM messier_objects WHERE messier_id = ?').get(messier_id);
}

function getTypes(db) {
  return db.prepare(
    'SELECT DISTINCT object_type FROM messier_objects ORDER BY object_type'
  ).all().map((r) => r.object_type);
}

module.exports = { getAll, getById, getTypes };
