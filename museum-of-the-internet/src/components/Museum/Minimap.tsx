'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { useMuseumStore } from '@/stores/museumStore'
import { roomRegistry } from '@/lib/content'

const roomPositions: Record<string, { x: number; y: number }> = {
  'birth-of-web': { x: 10, y: 50 },
  'search-revolution': { x: 30, y: 50 },
  'flash-era': { x: 50, y: 50 },
}

const roomLabels: Record<string, string> = {
  'birth-of-web': '1990',
  'search-revolution': '1995',
  'flash-era': '2000',
}

export default function Minimap() {
  const showMinimap = useMuseumStore((s) => s.showMinimap)
  const currentRoom = useMuseumStore((s) => s.currentRoom)
  const navigateTo = useMuseumStore((s) => s.navigateTo)
  const visitedRooms = useMuseumStore((s) => s.visitedRooms)

  return (
    <AnimatePresence>
      {showMinimap && (
        <motion.div
          className="fixed bottom-6 right-6 z-30 w-48 h-36 border border-neutral-800 bg-neutral-950/90 backdrop-blur-md p-4"
          initial={{ opacity: 0, scale: 0.95, y: 10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 10 }}
          transition={{ duration: 0.3, ease: 'easeOut' }}
        >
          <div className="text-[10px] tracking-[0.15em] text-neutral-500 uppercase font-mono mb-3">
            Museum Map
          </div>

          <div className="relative w-full h-24">
            {/* Room nodes */}
            {roomRegistry.map((id) => {
              const pos = roomPositions[id]
              if (!pos) return null
              const isActive = currentRoom === id
              const visited = visitedRooms.includes(id)

              return (
                <button
                  key={id}
                  onClick={() => navigateTo(id)}
                  className="absolute group"
                  style={{ left: `${pos.x}%`, top: `${pos.y}%`, transform: 'translate(-50%, -50%)' }}
                >
                  {/* Connecting line */}
                  <div
                    className="absolute top-1/2 w-8 h-px"
                    style={{
                      background: visited
                        ? 'linear-gradient(to right, rgba(255,255,255,0.1), rgba(255,255,255,0.3))'
                        : 'linear-gradient(to right, rgba(255,255,255,0.03), rgba(255,255,255,0.08))',
                      left: '100%',
                    }}
                  />

                  {/* Node */}
                  <div
                    className={`w-2 h-2 rounded-full transition-all duration-500 ${
                      isActive
                        ? 'bg-white scale-150'
                        : visited
                          ? 'bg-neutral-400'
                          : 'bg-neutral-700'
                    }`}
                  />
                  <span className={`absolute left-4 top-1/2 -translate-y-1/2 text-[8px] font-mono whitespace-nowrap ${
                    isActive ? 'text-white' : 'text-neutral-600'
                  }`}>
                    {roomLabels[id]}
                  </span>
                </button>
              )
            })}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
