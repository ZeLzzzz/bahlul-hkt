'use client'

import { useState } from 'react'
import Link from 'next/link'
import { ArrowLeftIcon } from '@heroicons/react/24/outline'
import RoadmapHighway from './RoadmapHighway'
import LevelModal from './LevelModal'
import type { Level, RoadmapWithLevels } from '@/lib/types'

interface Props {
  roadmap: RoadmapWithLevels
}

export default function RoadmapView({ roadmap: initial }: Props) {
  const [levels, setLevels] = useState(initial.levels)
  const [selected, setSelected] = useState<Level | null>(null)

  const completed = levels.filter((l) => l.is_completed).length
  const total = levels.length
  const allDone = completed === total && total > 0
  const percent = total > 0 ? Math.round((completed / total) * 100) : 0

  function handleComplete(levelId: string) {
    setLevels((prev) => {
      const completedLevel = prev.find((l) => l.id === levelId)
      return prev.map((l) => {
        if (l.id === levelId) return { ...l, is_completed: 1 }
        if (completedLevel && l.order_index === completedLevel.order_index + 1) {
          return { ...l, is_unlocked: 1 }
        }
        return l
      })
    })
    setSelected(null)
  }

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <div className="max-w-2xl mx-auto px-4 py-10">
        {/* Back */}
        <Link href="/" className="inline-flex items-center gap-1.5 text-slate-500 hover:text-slate-300 text-sm mb-8 transition-colors">
          <ArrowLeftIcon className="w-4 h-4" />
          Semua Roadmap
        </Link>

        {/* Header */}
        <div className="mb-8">
          <h1 className="text-xl font-bold mb-1">{initial.title}</h1>
          <p className="text-sm text-slate-500 mb-3">{completed}/{total} level selesai</p>
          <div className="h-1.5 bg-slate-800 rounded-full overflow-hidden">
            <div
              className="h-full bg-indigo-500 rounded-full transition-all duration-500"
              style={{ width: `${percent}%` }}
            />
          </div>
        </div>

        {/* Completion banner */}
        {allDone && (
          <div className="mb-6 rounded-xl bg-green-950 border border-green-800 px-4 py-3 text-center text-sm text-green-400 font-medium">
            Roadmap Selesai
          </div>
        )}

        {/* Highway */}
        <RoadmapHighway levels={levels} onLevelClick={setSelected} />
      </div>

      {/* Modal */}
      {selected && (
        <LevelModal
          level={selected}
          roadmapId={initial.id}
          onComplete={handleComplete}
          onClose={() => setSelected(null)}
        />
      )}
    </div>
  )
}
