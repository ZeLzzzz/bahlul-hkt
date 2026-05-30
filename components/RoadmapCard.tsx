'use client'

import Link from 'next/link'
import { DocumentTextIcon, ChevronRightIcon } from '@heroicons/react/24/outline'

interface Props {
  id: string
  title: string
  pdf_filename: string
  total_levels: number
  completed_levels: number
  created_at: number
}

export default function RoadmapCard({ id, title, total_levels, completed_levels, created_at }: Props) {
  const percent = total_levels > 0 ? Math.round((completed_levels / total_levels) * 100) : 0
  const date = new Date(created_at).toLocaleDateString('id-ID', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  })

  return (
    <Link
      href={`/roadmap/${id}`}
      className="flex items-center justify-between rounded-xl bg-slate-800 border border-slate-700 px-4 py-3 hover:border-slate-500 transition-colors"
    >
      <div className="flex items-center gap-3">
        <DocumentTextIcon className="w-5 h-5 text-slate-400 shrink-0" />
        <div>
          <p className="text-sm font-semibold text-slate-100">{title}</p>
          <p className="text-xs text-slate-500 mt-0.5">
            {completed_levels}/{total_levels} level &bull; {date}
          </p>
        </div>
      </div>
      <div className="flex items-center gap-3">
        <span className="text-xs font-medium text-indigo-400 bg-indigo-950 rounded-full px-2.5 py-0.5">
          {percent}%
        </span>
        <ChevronRightIcon className="w-4 h-4 text-slate-500" />
      </div>
    </Link>
  )
}
