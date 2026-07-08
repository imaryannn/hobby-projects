'use client'

import { useState, useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useMuseumStore } from '@/stores/museumStore'
import type { Exhibit } from '@/types'
import { getCategoryLabel } from '@/lib/content'

import birthOfWebData from '@/data/exhibits/birth-of-web.json'
import searchRevolutionData from '@/data/exhibits/search-revolution.json'
import flashEraData from '@/data/exhibits/flash-era.json'

const roomExhibits: { roomId: string; roomTitle: string; exhibits: Exhibit[] }[] = [
  { roomId: 'birth-of-web', roomTitle: 'Birth of the Web', exhibits: (birthOfWebData as any).exhibits || [] },
  { roomId: 'search-revolution', roomTitle: 'Search Revolution', exhibits: (searchRevolutionData as any).exhibits || [] },
  { roomId: 'flash-era', roomTitle: 'Flash Era', exhibits: (flashEraData as any).exhibits || [] },
]

export default function SearchPanel() {
  const showSearch = useMuseumStore((s) => s.showSearch)
  const toggleSearch = useMuseumStore((s) => s.toggleSearch)
  const navigateTo = useMuseumStore((s) => s.navigateTo)
  const [query, setQuery] = useState('')

  const results = useMemo(() => {
    if (!query.trim()) return []
    const q = query.toLowerCase()
    const out: { exhibit: Exhibit; roomId: string; roomTitle: string }[] = []
    for (const room of roomExhibits) {
      for (const ex of room.exhibits) {
        if (
          ex.title.toLowerCase().includes(q) ||
          ex.description.toLowerCase().includes(q) ||
          ex.tags.some((t) => t.toLowerCase().includes(q)) ||
          ex.category.toLowerCase().includes(q)
        ) {
          out.push({ exhibit: ex, roomId: room.roomId, roomTitle: room.roomTitle })
        }
      }
    }
    return out
  }, [query])

  const handleSelect = (roomId: string) => {
    setQuery('')
    toggleSearch()
    navigateTo(roomId)
  }

  return (
    <AnimatePresence>
      {showSearch && (
        <motion.div
          className="fixed inset-0 z-40 flex items-start justify-center pt-24"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
        >
          <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" onClick={toggleSearch} />

          <motion.div
            className="relative w-full max-w-lg mx-4"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
          >
            <input
              autoFocus
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search people, companies, technologies..."
              className="w-full px-6 py-4 bg-neutral-900 border border-neutral-700 text-white text-sm 
                placeholder:text-neutral-600 focus:outline-none focus:border-neutral-500 transition-colors font-mono"
            />

            {results.length > 0 && (
              <div className="mt-2 border border-neutral-800 bg-neutral-950 max-h-80 overflow-y-auto">
                {results.map(({ exhibit, roomId, roomTitle }) => (
                  <button
                    key={exhibit.id}
                    className="w-full text-left px-6 py-4 hover:bg-neutral-900 transition-colors border-b border-neutral-800/50 last:border-0"
                    onClick={() => handleSelect(roomId)}
                  >
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-[10px] tracking-[0.15em] uppercase text-neutral-600 font-mono">
                        {getCategoryLabel(exhibit.category)}
                      </span>
                      <span className="text-[10px] text-neutral-700">·</span>
                      <span className="text-[10px] text-neutral-700 font-mono">{roomTitle}</span>
                    </div>
                    <h4 className="text-sm text-white">{exhibit.title}</h4>
                    <p className="text-xs text-neutral-500 mt-1 line-clamp-1">{exhibit.description}</p>
                  </button>
                ))}
              </div>
            )}

            {query && results.length === 0 && (
              <div className="mt-2 px-6 py-8 text-center text-sm text-neutral-600 font-mono">
                No results found for &ldquo;{query}&rdquo;
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
