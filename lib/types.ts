export interface Roadmap {
  id: string
  title: string
  pdf_filename: string
  created_at: number
}

export interface Level {
  id: string
  roadmap_id: string
  order_index: number
  title: string
  description: string
  summary: string | null
  is_unlocked: number
  is_completed: number
}

export interface RoadmapWithLevels extends Roadmap {
  levels: Level[]
}
