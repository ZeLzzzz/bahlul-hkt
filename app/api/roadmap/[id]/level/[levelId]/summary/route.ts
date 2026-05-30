import type { NextRequest } from 'next/server'
import { getLevelById, saveLevelSummary } from '@/lib/db'
import { groq, MODEL, SUMMARY_PROMPT } from '@/lib/groq'

export async function POST(_req: NextRequest, ctx: { params: Promise<{ id: string; levelId: string }> }) {
  const { levelId } = await ctx.params
  const level = getLevelById(levelId)

  if (!level) {
    return Response.json({ error: 'Level tidak ditemukan' }, { status: 404 })
  }

  if (!level.is_unlocked) {
    return Response.json({ error: 'Level belum terbuka' }, { status: 403 })
  }

  if (level.summary) {
    return new Response(level.summary, {
      headers: { 'Content-Type': 'text/plain; charset=utf-8' },
    })
  }

  const prompt = SUMMARY_PROMPT
    .replace(/\{level_title\}/g, level.title)
    .replace(/\{level_description\}/g, level.description)

  const stream = await groq.chat.completions.create({
    model: MODEL,
    messages: [{ role: 'user', content: prompt }],
    temperature: 1,
    max_completion_tokens: 8192,
    stream: true,
  })

  let fullText = ''

  const readableStream = new ReadableStream({
    async start(controller) {
      try {
        for await (const chunk of stream) {
          const text = chunk.choices[0]?.delta?.content ?? ''
          if (text) {
            fullText += text
            controller.enqueue(new TextEncoder().encode(text))
          }
        }
        if (fullText) saveLevelSummary(levelId, fullText)
        controller.close()
      } catch (err) {
        controller.error(err)
      }
    },
  })

  return new Response(readableStream, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  })
}
