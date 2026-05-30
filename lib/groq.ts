import 'server-only'

if (!process.env.GROQ_API_KEY) {
  throw new Error('GROQ_API_KEY environment variable is required')
}

import Groq from 'groq-sdk'

export const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY,
})

export const MODEL = 'openai/gpt-oss-20b'

export const ROADMAP_PROMPT = `Kamu adalah asisten pembelajaran. Berdasarkan konten PDF berikut, buat roadmap pembelajaran yang terstruktur.
Return HANYA JSON array dengan format berikut, tanpa teks lain:
[{"title": "...", "description": "...2-3 kalimat tentang apa yang dipelajari di level ini..."}]
Buat 5-10 level yang logis dan progresif.

KONTEN PDF:
{pdf_text}`

export const SUMMARY_PROMPT = `Buat ringkasan pembelajaran yang jelas dan mudah dipahami untuk topik berikut.
Tulis dalam 3-4 paragraf, bahasa Indonesia, tanpa poin-poin bullet.

TOPIK: {level_title}
DESKRIPSI: {level_description}`
