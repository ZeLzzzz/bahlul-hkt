import type { NextRequest } from 'next/server'
import { getLevelById, completeLevel } from '@/lib/db'

export async function POST(_req: NextRequest, ctx: { params: Promise<{ id: string; levelId: string }> }) {
  const { levelId } = await ctx.params
  const level = getLevelById(levelId)

  if (!level) {
    return Response.json({ error: 'Level tidak ditemukan' }, { status: 404 })
  }

  if (!level.is_unlocked) {
    return Response.json({ error: 'Level belum terbuka' }, { status: 403 })
  }

  completeLevel(levelId)
  return Response.json({ ok: true })
}
