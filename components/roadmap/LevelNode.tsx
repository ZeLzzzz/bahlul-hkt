'use client'

import { LockClosedIcon, CheckCircleIcon } from '@heroicons/react/24/solid'
import type { Level } from '@/lib/types'

interface Props {
  level: Level
  onClick: (level: Level) => void
}

export default function LevelNode({ level, onClick }: Props) {
  const isCompleted = level.is_completed === 1
  const isUnlocked = level.is_unlocked === 1
  const isLocked = !isUnlocked

  function handleClick() {
    if (!isLocked) onClick(level)
  }

  return (
    <button
      onClick={handleClick}
      disabled={isLocked}
      className={[
        'w-full rounded-xl px-4 py-3 text-sm font-semibold text-left transition-all',
        isCompleted
          ? 'bg-green-500 text-black shadow-[0_0_16px_rgba(34,197,94,0.3)]'
          : isUnlocked
          ? 'bg-indigo-600 text-white shadow-[0_0_20px_rgba(99,102,241,0.4)] cursor-pointer hover:bg-indigo-500'
          : 'bg-slate-800 text-slate-500 border border-dashed border-slate-700 cursor-not-allowed',
      ].join(' ')}
    >
      <div className="flex items-center justify-between gap-2">
        <span className="truncate">
          Level {level.order_index + 1}: {level.title}
        </span>
        {isCompleted && <CheckCircleIcon className="w-4 h-4 shrink-0" />}
        {isLocked && <LockClosedIcon className="w-4 h-4 shrink-0" />}
      </div>
    </button>
  )
}
