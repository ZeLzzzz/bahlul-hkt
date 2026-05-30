'use client'

import LevelNode from './LevelNode'
import type { Level } from '@/lib/types'

interface Props {
  levels: Level[]
  onLevelClick: (level: Level) => void
}

export default function RoadmapHighway({ levels, onLevelClick }: Props) {
  return (
    <div className="flex flex-col items-center w-full max-w-sm mx-auto">
      {levels.map((level, i) => {
        const isLast = i === levels.length - 1
        const nextCompleted = !isLast && levels[i + 1]?.is_completed === 1
        const connectorColor = level.is_completed === 1 && nextCompleted
          ? '#22c55e'
          : level.is_completed === 1
          ? '#6366f1'
          : '#334155'
        const isDashed = level.is_completed !== 1 || !nextCompleted

        return (
          <div key={level.id} className="w-full flex flex-col items-center">
            <LevelNode level={level} onClick={onLevelClick} />
            {!isLast && (
              <svg width="8" height="32" className="shrink-0">
                <line
                  x1="4" y1="0" x2="4" y2="32"
                  stroke={connectorColor}
                  strokeWidth="3"
                  strokeDasharray={isDashed ? '5 4' : undefined}
                />
              </svg>
            )}
          </div>
        )
      })}
    </div>
  )
}
