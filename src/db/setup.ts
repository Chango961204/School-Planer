import { db } from "./sqlite"

export function initLocalDb() {
    db.execSync(`
    PRAGMA foreign_keys = ON;

    CREATE TABLE IF NOT EXISTS local_courses (
      id TEXT PRIMARY KEY,
      title TEXT NOT NULL,
      role TEXT NOT NULL,       -- rol del usuario en ese curso (student/teacher)
      updated_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS local_assessments (
      id TEXT PRIMARY KEY,
      course_id TEXT NOT NULL,
      title TEXT NOT NULL,
      type TEXT NOT NULL,
      weight_pct INTEGER NOT NULL,
      due_at TEXT,
      max_score REAL NOT NULL,
      is_published INTEGER NOT NULL,
      updated_at TEXT NOT NULL,
      FOREIGN KEY (course_id) REFERENCES local_courses(id) ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS local_tasks (
      id TEXT PRIMARY KEY,
      course_id TEXT NOT NULL,
      title TEXT NOT NULL,
      description TEXT,
      due_at TEXT,
      is_published INTEGER NOT NULL,
      updated_at TEXT NOT NULL,
      FOREIGN KEY (course_id) REFERENCES local_courses(id) ON DELETE CASCADE
    );
  `)
}
