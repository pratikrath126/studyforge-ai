/* eslint-disable @typescript-eslint/no-explicit-any */
let store: Record<string, any[]> = {
  notes: [],
  sessions: [],
};

export function getStore() {
  return store;
}

let useDb = false;
let db: any = null;

try {
  if (process.env.NODE_ENV !== 'production' || process.env.USE_SQLITE === 'true') {
    // eslint-disable-next-line @typescript-eslint/no-require-imports
    const Database = require('better-sqlite3');
    const path = require('path');
    db = new Database(path.join(process.cwd(), 'studyforge.db'));
    db.pragma('journal_mode = WAL');
    db.exec(`
      CREATE TABLE IF NOT EXISTS notes (id TEXT PRIMARY KEY, title TEXT NOT NULL, content TEXT NOT NULL, subject TEXT DEFAULT 'General', created_at TEXT DEFAULT (datetime('now')), updated_at TEXT DEFAULT (datetime('now')));
      CREATE TABLE IF NOT EXISTS study_sessions (id TEXT PRIMARY KEY, subject TEXT NOT NULL, duration_minutes INTEGER NOT NULL, notes TEXT DEFAULT '', created_at TEXT DEFAULT (datetime('now')));
    `);
    useDb = true;
  }
} catch {
  useDb = false;
}

export function isUsingDb() { return useDb; }
export function getDb() { return db; }
