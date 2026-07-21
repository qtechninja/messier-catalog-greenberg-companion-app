function createSchema(db) {
  db.exec(`
    CREATE TABLE IF NOT EXISTS messier_objects (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      messier_id TEXT NOT NULL UNIQUE,
      common_name TEXT,
      object_type TEXT NOT NULL,
      constellation TEXT NOT NULL,
      distance TEXT,
      description TEXT,
      messiers_comment TEXT,
      external_link_wikipedia TEXT,
      external_link_seds TEXT,
      image_filename TEXT,
      created_at TEXT DEFAULT (datetime('now'))
    )
  `);
}

module.exports = { createSchema };
