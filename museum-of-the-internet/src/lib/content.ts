import type { Exhibit, ExhibitCategory, RoomData } from '@/types'

const roomModules: Record<string, () => Promise<RoomData>> = {
  'birth-of-web': () => import('@/data/exhibits/birth-of-web.json').then((m) => (m.default || m) as unknown as RoomData),
  'search-revolution': () => import('@/data/exhibits/search-revolution.json').then((m) => (m.default || m) as unknown as RoomData),
  'flash-era': () => import('@/data/exhibits/flash-era.json').then((m) => (m.default || m) as unknown as RoomData),
}

export const roomRegistry = Object.keys(roomModules)

export function getRoomMeta(roomId: string) {
  return roomModules[roomId]?.()
}

export function getAllExhibits(): Exhibit[] {
  return []
}

export function searchExhibits(query: string, allExhibits: Exhibit[]): Exhibit[] {
  const q = query.toLowerCase()
  return allExhibits.filter(
    (e) =>
      e.title.toLowerCase().includes(q) ||
      e.description.toLowerCase().includes(q) ||
      e.tags.some((t) => t.toLowerCase().includes(q)) ||
      e.category.toLowerCase().includes(q)
  )
}

export function getCategoryLabel(cat: ExhibitCategory): string {
  const labels: Record<ExhibitCategory, string> = {
    people: 'People',
    technology: 'Technology',
    browser: 'Browser',
    company: 'Company',
    website: 'Website',
    phenomenon: 'Phenomenon',
    concept: 'Concept',
    language: 'Language',
  }
  return labels[cat]
}
