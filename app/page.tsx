import { getAllRoadmaps } from '@/lib/db'
import RoadmapCard from '@/components/RoadmapCard'
import UploadButton from '@/components/UploadButton'

export default function Home() {
  const roadmaps = getAllRoadmaps()

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <div className="max-w-2xl mx-auto px-4 py-12">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-xl font-bold">bahlullearner</h1>
          <UploadButton />
        </div>

        <p className="text-xs text-slate-500 uppercase tracking-widest mb-4">Roadmap Kamu</p>

        {roadmaps.length === 0 ? (
          <div className="text-center py-16 text-slate-600">
            <p className="text-sm">Belum ada roadmap. Upload PDF untuk mulai.</p>
          </div>
        ) : (
          <div className="flex flex-col gap-3">
            {roadmaps.map((r) => (
              <RoadmapCard
                key={r.id}
                id={r.id}
                title={r.title}
                total_levels={r.total_levels}
                completed_levels={r.completed_levels ?? 0}
                created_at={r.created_at}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
