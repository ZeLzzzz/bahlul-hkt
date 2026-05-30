import type { NextRequest } from 'next/server'
import { getRoadmapWithLevels } from '@/lib/db'

export async function GET(_req: NextRequest, ctx: { params: Promise<{ id: string }> }) {
  const { id } = await ctx.params
  const roadmap = getRoadmapWithLevels(id)

  if (!roadmap) {
    return Response.json({ error: 'Roadmap tidak ditemukan' }, { status: 404 })
  }

  return Response.json(roadmap)
}
