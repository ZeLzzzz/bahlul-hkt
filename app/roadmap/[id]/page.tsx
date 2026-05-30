import { notFound } from 'next/navigation'
import { getRoadmapWithLevels } from '@/lib/db'
import RoadmapView from '@/components/roadmap/RoadmapView'

export default async function RoadmapPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  const roadmap = getRoadmapWithLevels(id)

  if (!roadmap) notFound()

  return <RoadmapView roadmap={roadmap} />
}
