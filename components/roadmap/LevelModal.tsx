'use client'

import { useEffect, useRef, useState } from 'react'
import { XMarkIcon } from '@heroicons/react/24/outline'
import type { Level } from '@/lib/types'

interface Props {
  level: Level
  roadmapId: string
  onComplete: (levelId: string) => void
  onClose: () => void
}

export default function LevelModal({ level, roadmapId, onComplete, onClose }: Props) {
  const [summary, setSummary] = useState('')
  const [streaming, setStreaming] = useState(true)
  const [completing, setCompleting] = useState(false)
  const bodyRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    setSummary('')
    setStreaming(true)

    fetch(`/api/roadmap/${roadmapId}/level/${level.id}/summary`, { method: 'POST' })
      .then(async (res) => {
        const reader = res.body?.getReader()
        const decoder = new TextDecoder()
        if (!reader) return

        while (true) {
          const { done, value } = await reader.read()
          if (done) break
          setSummary((prev) => prev + decoder.decode(value, { stream: true }))
          if (bodyRef.current) {
            bodyRef.current.scrollTop = bodyRef.current.scrollHeight
          }
        }
        setStreaming(false)
      })
      .catch(() => setStreaming(false))
  }, [level.id, roadmapId])

  async function handleComplete() {
    setCompleting(true)
    await fetch(`/api/roadmap/${roadmapId}/level/${level.id}/complete`, { method: 'POST' })
    onComplete(level.id)
  }

  const alreadyCompleted = level.is_completed === 1

  return (
    <div className="fixed inset-0 bg-black/70 flex items-end sm:items-center justify-center z-50 p-4">
      <div className="bg-slate-800 rounded-2xl border border-slate-700 w-full max-w-lg flex flex-col max-h-[85vh]">
        {/* Header */}
        <div className="flex items-start justify-between p-5 border-b border-slate-700 shrink-0">
          <div>
            <p className="text-xs text-slate-500 mb-0.5">Level {level.order_index + 1}</p>
            <h2 className="text-base font-semibold text-slate-100">{level.title}</h2>
          </div>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-200 ml-3 shrink-0 mt-0.5">
            <XMarkIcon className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div
          ref={bodyRef}
          className="flex-1 overflow-y-auto p-5 text-sm text-slate-300 leading-relaxed whitespace-pre-wrap"
        >
          {summary}
          {streaming && (
            <span className="inline-block w-0.5 h-4 bg-indigo-400 animate-pulse ml-0.5 align-middle" />
          )}
        </div>

        {/* Footer */}
        <div className="p-5 border-t border-slate-700 shrink-0">
          {alreadyCompleted ? (
            <p className="text-center text-sm text-green-400 font-medium">
              Level ini sudah selesai
            </p>
          ) : (
            <button
              onClick={handleComplete}
              disabled={streaming || completing}
              className="w-full bg-indigo-600 hover:bg-indigo-500 disabled:opacity-40 disabled:cursor-not-allowed text-white text-sm font-semibold py-2.5 rounded-xl transition-colors"
            >
              {completing ? 'Menyimpan...' : 'Saya Mengerti — Lanjut'}
            </button>
          )}
        </div>
      </div>
    </div>
  )
}
