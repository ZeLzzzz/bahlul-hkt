import { nanoid } from 'nanoid'
import { parsePdf, truncateForLlm } from '@/lib/pdf'
import { groq, MODEL, ROADMAP_PROMPT } from '@/lib/groq'
import { saveRoadmapWithLevels } from '@/lib/db'

export async function POST(request: Request) {
  const formData = await request.formData()
  const file = formData.get('pdf') as File | null

  if (!file || file.type !== 'application/pdf') {
    return Response.json({ error: 'File PDF diperlukan' }, { status: 400 })
  }

  if (file.size > 20 * 1024 * 1024) {
    return Response.json({ error: 'File terlalu besar (maksimum 20MB)' }, { status: 413 })
  }

  const buffer = await file.arrayBuffer()
  const rawText = await parsePdf(buffer)
  const pdfText = truncateForLlm(rawText)

  const prompt = ROADMAP_PROMPT.replace(/\{pdf_text\}/g, pdfText)

  const completion = await groq.chat.completions.create({
    model: MODEL,
    messages: [{ role: 'user', content: prompt }],
    temperature: 0.7,
    max_completion_tokens: 4096,
  })

  const raw = completion.choices[0]?.message?.content ?? ''

  let levels: { title: string; description: string }[]
  try {
    const start = raw.indexOf('[')
    const end = raw.lastIndexOf(']')
    if (start === -1 || end === -1 || end <= start) throw new Error('No JSON array found')
    levels = JSON.parse(raw.slice(start, end + 1))
  } catch {
    return Response.json({ error: 'LLM tidak menghasilkan roadmap valid' }, { status: 500 })
  }

  if (!Array.isArray(levels) || levels.length === 0) {
    return Response.json({ error: 'LLM tidak menghasilkan roadmap valid' }, { status: 500 })
  }

  const validLevels = levels.filter(
    (l) => typeof l.title === 'string' && l.title.trim() && typeof l.description === 'string'
  )

  if (validLevels.length === 0) {
    return Response.json({ error: 'LLM tidak menghasilkan level yang valid' }, { status: 500 })
  }

  const roadmapId = nanoid()
  const title = file.name.replace(/\.pdf$/i, '')

  saveRoadmapWithLevels({
    roadmapId,
    title,
    pdfFilename: file.name,
    levels: validLevels,
  })

  return Response.json({ id: roadmapId })
}
