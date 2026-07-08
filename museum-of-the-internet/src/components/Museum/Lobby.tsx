'use client'

import { motion } from 'framer-motion'
import { useMuseumStore } from '@/stores/museumStore'
import { roomRegistry } from '@/lib/content'
import type { RoomMeta } from '@/types'
import { useEffect, useState } from 'react'

const roomTitles: Record<string, { title: string; years: string; description: string }> = {
  'birth-of-web': {
    title: 'Birth of the Web',
    years: '1990 – 1995',
    description: 'Where it all began — HTML, browsers, and the first websites.',
  },
  'search-revolution': {
    title: 'Search Revolution',
    years: '1995 – 2005',
    description: 'How we learned to find things on the web.',
  },
  'flash-era': {
    title: 'The Flash Era',
    years: '2000 – 2010',
    description: 'Animated, noisy, unapologetic — the web\'s wild teenage years.',
  },
}

export default function Lobby() {
  const navigateTo = useMuseumStore((s) => s.navigateTo)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    setVisible(true)
  }, [])

  return (
    <motion.div
      className="absolute inset-0 flex flex-col items-center justify-center"
      initial={{ opacity: 0 }}
      animate={{ opacity: visible ? 1 : 0 }}
      transition={{ duration: 2, ease: 'easeInOut' }}
    >
      {/* Museum interior atmosphere */}
      <div className="absolute inset-0 bg-gradient-to-b from-neutral-950 via-neutral-900 to-neutral-950" />

      {/* Soft lighting */}
      <div className="absolute inset-0 opacity-30"
        style={{
          background: 'radial-gradient(ellipse at 50% 20%, rgba(200,180,150,0.08) 0%, transparent 60%)'
        }}
      />

      <div className="relative z-10 text-center mb-16">
        <h2 className="text-3xl md:text-4xl font-light tracking-[0.15em] text-white mb-3">
          Welcome
        </h2>
        <p className="text-sm md:text-base text-neutral-500 font-light tracking-[0.08em] max-w-md mx-auto">
          Choose a room to begin your journey through internet history.
        </p>
      </div>

      {/* Room directory */}
      <div className="relative z-10 grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl px-4">
        {roomRegistry.map((id, i) => {
          const info = roomTitles[id]
          if (!info) return null
          return (
            <motion.button
              key={id}
              onClick={() => navigateTo(id)}
              className="relative text-left p-8 border border-neutral-800 bg-neutral-900/20 backdrop-blur-sm
                hover:border-neutral-600 transition-all duration-500 group"
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: visible ? 1 : 0, y: visible ? 0 : 40 }}
              transition={{ duration: 0.8, delay: 0.5 + i * 0.15 }}
              whileHover={{ y: -4 }}
            >
              <span className="text-xs tracking-[0.2em] text-neutral-600 font-mono">
                {info.years}
              </span>
              <h3 className="text-xl font-light text-white tracking-wide mt-2 mb-3 group-hover:text-neutral-200 transition-colors">
                {info.title}
              </h3>
              <p className="text-sm text-neutral-500 font-light leading-relaxed">
                {info.description}
              </p>

              {/* Arrow hint */}
              <div className="mt-6 flex items-center gap-2 text-xs tracking-[0.15em] text-neutral-600 uppercase font-mono group-hover:text-neutral-400 transition-colors">
                <span>Enter</span>
                <span className="text-neutral-700 group-hover:translate-x-1 transition-transform">→</span>
              </div>
            </motion.button>
          )
        })}
      </div>

      {/* Floor glow */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-neutral-900/30 to-transparent pointer-events-none" />
    </motion.div>
  )
}
