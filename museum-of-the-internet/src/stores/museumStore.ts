import { create } from 'zustand'
import type { MuseumState, Exhibit } from '@/types'

export const useMuseumStore = create<MuseumState>((set, get) => ({
  currentRoom: null,
  previousRoom: null,
  isEntered: false,
  isTransitioning: false,
  showMinimap: false,
  showTimeline: false,
  showSearch: false,
  achievements: [],
  discoveredEasterEggs: [],
  visitedRooms: [],
  searchQuery: '',
  searchResults: [],

  enter: () => set({ isEntered: true }),

  navigateTo: (roomId: string) => {
    const { currentRoom } = get()
    set({ isTransitioning: true, previousRoom: currentRoom })
    setTimeout(() => {
      set({ currentRoom: roomId, isTransitioning: false })
    }, 800)
  },

  setTransitioning: (v) => set({ isTransitioning: v }),

  toggleMinimap: () => set((s) => ({ showMinimap: !s.showMinimap })),
  toggleTimeline: () => set((s) => ({ showTimeline: !s.showTimeline })),
  toggleSearch: () => set((s) => ({ showSearch: !s.showSearch })),

  visitRoom: (roomId) => {
    const { visitedRooms } = get()
    if (!visitedRooms.includes(roomId)) {
      const next = [...visitedRooms, roomId]
      const achievements = [...get().achievements]
      if (next.length === 1) achievements.push('first-steps')
      set({ visitedRooms: next, achievements })
    }
  },

  unlockAchievement: (id) => {
    const { achievements } = get()
    if (!achievements.includes(id)) {
      set({ achievements: [...achievements, id] })
    }
  },

  discoverEasterEgg: (id) => {
    const { discoveredEasterEggs, achievements } = get()
    if (!discoveredEasterEggs.includes(id)) {
      const eggs = [...discoveredEasterEggs, id]
      const ach = [...achievements]
      if (eggs.length === 1) ach.push('egg-hunter')
      set({ discoveredEasterEggs: eggs, achievements: ach })
    }
  },

  setSearchQuery: (q) => set({ searchQuery: q }),
  setSearchResults: (r) => set({ searchResults: r }),
}))
