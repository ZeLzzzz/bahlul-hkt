import 'server-only'
import Database from 'better-sqlite3'
import path from 'path'
import type { Roadmap, Level, RoadmapWithLevels } from './types'

const db = new Database(path.join(process.cwd(), 'data.db'))
db.pragma('journal_mode = WAL')
db.pragma('foreign_keys = ON')

db.exec(`
  CREATE TABLE IF NOT EXISTS roadmaps (
    id           TEXT PRIMARY KEY,
    title        TEXT NOT NULL,
    pdf_filename TEXT NOT NULL,
    created_at   INTEGER NOT NULL
  );

  CREATE TABLE IF NOT EXISTS levels (
    id           TEXT PRIMARY KEY,
    roadmap_id   TEXT NOT NULL REFERENCES roadmaps(id) ON DELETE CASCADE,
    order_index  INTEGER NOT NULL,
    title        TEXT NOT NULL,
    description  TEXT NOT NULL,
    summary      TEXT,
    is_unlocked  INTEGER NOT NULL DEFAULT 0,
    is_completed INTEGER NOT NULL DEFAULT 0
  );
`)

export function getAllRoadmaps(): (Roadmap & { total_levels: number; completed_levels: number })[] {
  return db.prepare(`
    SELECT r.*,
      COUNT(l.id) AS total_levels,
      SUM(l.is_completed) AS completed_levels
    FROM roadmaps r
    LEFT JOIN levels l ON l.roadmap_id = r.id
    GROUP BY r.id
    ORDER BY r.created_at DESC
  `).all() as (Roadmap & { total_levels: number; completed_levels: number })[]
}

export function createRoadmap(data: { id: string; title: string; pdf_filename: string }): void {
  db.prepare(`
    INSERT INTO roadmaps (id, title, pdf_filename, created_at)
    VALUES (@id, @title, @pdf_filename, @created_at)
  `).run({ ...data, created_at: Date.now() })
}

export function createLevel(data: {
  id: string
  roadmap_id: string
  order_index: number
  title: string
  description: string
  is_unlocked: number
}): void {
  db.prepare(`
    INSERT INTO levels (id, roadmap_id, order_index, title, description, is_unlocked)
    VALUES (@id, @roadmap_id, @order_index, @title, @description, @is_unlocked)
  `).run(data)
}

export function getRoadmapWithLevels(id: string): RoadmapWithLevels | undefined {
  const roadmap = db.prepare('SELECT * FROM roadmaps WHERE id = ?').get(id) as Roadmap | undefined
  if (!roadmap) return undefined
  const levels = db.prepare(
    'SELECT * FROM levels WHERE roadmap_id = ? ORDER BY order_index ASC'
  ).all(id) as Level[]
  return { ...roadmap, levels }
}

export function getLevelById(id: string): Level | undefined {
  return db.prepare('SELECT * FROM levels WHERE id = ?').get(id) as Level | undefined
}

export function saveLevelSummary(levelId: string, summary: string): void {
  db.prepare('UPDATE levels SET summary = ? WHERE id = ?').run(summary, levelId)
}

export function completeLevel(levelId: string): void {
  const level = getLevelById(levelId)
  if (!level) return

  db.prepare('UPDATE levels SET is_completed = 1 WHERE id = ?').run(levelId)

  const next = db.prepare(`
    SELECT id FROM levels
    WHERE roadmap_id = ? AND order_index = ?
  `).get(level.roadmap_id, level.order_index + 1) as { id: string } | undefined

  if (next) {
    db.prepare('UPDATE levels SET is_unlocked = 1 WHERE id = ?').run(next.id)
  }
}
