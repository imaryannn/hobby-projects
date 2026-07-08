'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { useMuseumStore } from '@/stores/museumStore'
import { roomRegistry } from '@/lib/content'

const timeline: { year: number; label: string; roomId: string }[] = [
  { year: 1990, label: 'Birth of the Web', roomId: 'birth-of-web' },
  { year: 1995, label: 'Search Revolution', roomId: 'search-revolution' },
  { year: 2000, label: 'Flash Era', roomId: 'flash-era' },
]

export default function TimelinePanel() {
  const showTimeline = useMuseumStore((s) => s.showTimeline)
  const toggleTimeline = useMuseumStore((s) => s.toggleTimeline)
  const navigateTo = useMuseumStore((s) => s.navigateTo)

  return (
    <AnimatePresence>
      {showTimeline && (
        <motion.div
          className="fixed inset-0 z-40 flex items-center justify-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4 }}
        >
          <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" onClick={toggleTimeline} />

          <motion.div
            className="relative w-full max-w-2xl mx-4 px-8 py-12 border border-neutral-800 bg-neutral-950/90 backdrop-blur-md"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 30 }}
            transition={{ duration: 0.4, ease: 'easeOut' }}
          >
            <h3 className="text-xs tracking-[0.2em] text-neutral-500 uppercase font-mono mb-8">
              Timeline of the Internet
            </h3>

            <div className="relative">
              {/* Vertical line */}
              <div className="absolute left-4 top-0 bottom-0 w-px bg-neutral-800" />

              {timeline.map((item, i) => (
                <button
                  key={item.year}
                  onClick={() => {
                    toggleTimeline()
                    navigateTo(item.roomId)
                  }}
                  className="relative flex items-center gap-6 w-full text-left group py-4"
                >
                  {/* Dot */}
                  <div className="relative z-10 w-8 h-8 flex items-center justify-center">
                    <div className="w-2 h-2 rounded-full bg-neutral-700 group-hover:bg-white transition-colors duration-300" />
                  </div>

                  {/* Content */}
                  <div>
                    <span className="text-sm font-mono text-neutral-500">{item.year}</span>
                    <h4 className="text-base text-white font-light group-hover:text-neutral-200 transition-colors mt-0.5">
                      {item.label}
                    </h4>
                  </div>

                  <span className="ml-auto text-xs text-neutral-700 group-hover:text-neutral-500 transition-colors font-mono">
                    Visit →
                  </span>
                </button>
              ))}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
