'use client'

import { motion } from 'framer-motion'
import type { RoomData } from '@/types'
import { useMuseumStore } from '@/stores/museumStore'
import ExhibitCard from '@/components/Exhibits/ExhibitCard'

interface RoomProps {
  roomData: RoomData
  children?: React.ReactNode
}

export default function Room({ roomData, children }: RoomProps) {
  const { meta, exhibits } = roomData
  const currentRoom = useMuseumStore((s) => s.currentRoom)

  const isActive = currentRoom === meta.id

  return (
    <motion.div
      className="absolute inset-0 flex flex-col"
      initial={{ opacity: 0 }}
      animate={{ opacity: isActive ? 1 : 0 }}
      transition={{ duration: 1, ease: 'easeInOut' }}
    >
      {/* Room atmosphere */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: `radial-gradient(ellipse at 50% 30%, ${meta.ambientColor}08 0%, transparent 70%)`,
        }}
      />

      {/* Room header */}
      <div className="relative z-10 px-8 md:px-16 pt-24 pb-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: isActive ? 1 : 0, y: isActive ? 0 : 30 }}
          transition={{ duration: 1, delay: 0.3 }}
        >
          <div className="flex items-center gap-4 mb-3">
            <span className="text-xs tracking-[0.2em] text-neutral-500 uppercase font-mono">
              {meta.years[0]} – {meta.years[1]}
            </span>
            <div className="h-px flex-1 bg-gradient-to-r from-neutral-700/50 to-transparent" />
          </div>
          <h2
            className="text-3xl md:text-5xl font-light tracking-[0.08em]"
            style={{ color: meta.color }}
          >
            {meta.title}
          </h2>
          <p className="mt-4 text-sm md:text-base text-neutral-400 max-w-2xl font-light leading-relaxed">
            {meta.description}
          </p>
        </motion.div>
      </div>

      {/* Exhibits grid */}
      <div className="relative z-10 flex-1 overflow-y-auto px-8 md:px-16 pb-32">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl">
          {exhibits.map((exhibit, i) => (
            <motion.div
              key={exhibit.id}
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: isActive ? 1 : 0, y: isActive ? 0 : 40 }}
              transition={{ duration: 0.8, delay: 0.4 + i * 0.08 }}
            >
              <ExhibitCard exhibit={exhibit} />
            </motion.div>
          ))}
        </div>
      </div>

      {/* Interactive elements */}
      {children}

      {/* Floor glow */}
      <div
        className="absolute bottom-0 left-0 right-0 h-48 pointer-events-none"
        style={{
          background: `linear-gradient(to top, ${meta.ambientColor}15 0%, transparent 100%)`,
        }}
      />
    </motion.div>
  )
}
