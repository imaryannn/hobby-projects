export interface Exhibit {
  id: string
  title: string
  description: string
  year: number | number[]
  category: ExhibitCategory
  image?: string
  video?: string
  funFacts: string[]
  references: string[]
  tags: string[]
}

export type ExhibitCategory =
  | 'people'
  | 'technology'
  | 'browser'
  | 'company'
  | 'website'
  | 'phenomenon'
  | 'concept'
  | 'language'

export interface RoomMeta {
  id: string
  title: string
  years: number[]
  slug: string
  description: string
  color: string
  ambientColor: string
  accentColor: string
}

export interface RoomData {
  meta: RoomMeta
  exhibits: Exhibit[]
  interactive: InteractiveElement[]
}

export interface InteractiveElement {
  id: string
  type: 'model' | 'simulation' | 'timeline' | 'comparison' | 'gallery'
  title: string
  description: string
  config: Record<string, unknown>
}

export interface MuseumState {
  currentRoom: string | null
  previousRoom: string | null
  isEntered: boolean
  isTransitioning: boolean
  showMinimap: boolean
  showTimeline: boolean
  showSearch: boolean
  achievements: string[]
  discoveredEasterEggs: string[]
  visitedRooms: string[]
  searchQuery: string
  searchResults: Exhibit[]

  enter: () => void
  navigateTo: (roomId: string) => void
  setTransitioning: (v: boolean) => void
  toggleMinimap: () => void
  toggleTimeline: () => void
  toggleSearch: () => void
  visitRoom: (roomId: string) => void
  unlockAchievement: (id: string) => void
  discoverEasterEgg: (id: string) => void
  setSearchQuery: (q: string) => void
  setSearchResults: (r: Exhibit[]) => void
}

export interface RoomComponentProps {
  roomData: RoomData
  onExhibitClick?: (exhibit: Exhibit) => void
}
