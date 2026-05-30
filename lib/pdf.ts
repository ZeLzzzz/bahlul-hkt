import 'server-only'
import { extractText } from 'unpdf'

export async function parsePdf(buffer: ArrayBuffer): Promise<string> {
  const { text } = await extractText(new Uint8Array(buffer), { mergePages: true })
  return text.trim()
}

export function truncateForLlm(text: string, maxChars = 8000): string {
  return Array.from(text).slice(0, maxChars).join('')
}
