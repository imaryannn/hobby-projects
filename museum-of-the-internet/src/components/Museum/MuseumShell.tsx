'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useMuseumStore } from '@/stores/museumStore'
import Entrance from './Entrance'
import Lobby from './Lobby'
import Minimap from './Minimap'
import SearchPanel from './SearchPanel'
import TimelinePanel from './TimelinePanel'
import BirthOfWeb from '@/components/rooms/BirthOfWeb'
import SearchRevolution from '@/components/rooms/SearchRevolution'
import FlashEra from '@/components/rooms/FlashEra'

const roomComponents: Record<string, React.FC> = {
  'birth-of-web': BirthOfWeb,
  'search-revolution': SearchRevolution,
  'flash-era': FlashEra,
}

function TopBar() {
  const toggleMinimap = useMuseumStore((s) => s.toggleMinimap)
  const toggleTimeline = useMuseumStore((s) => s.toggleTimeline)
  const toggleSearch = useMuseumStore((s) => s.toggleSearch)
  const currentRoom = useMuseumStore((s) => s.currentRoom)
  const navigateTo = useMuseumStore((s) => s.navigateTo)
  const visitedRooms = useMuseumStore((s) => s.visitedRooms)
  const isEntered = useMuseumStore((s) => s.isEntered)

  if (!isEntered) return null

  return (
    <motion.header
      className="fixed top-0 left-0 right-0 z-30 px-6 py-4 flex items-center justify-between"
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1, delay: 1.5 }}
    >
      {/* Left: Museum title / back to lobby */}
      <button
        onClick={() => currentRoom && navigateTo('__lobby')}
        className="text-xs tracking-[0.2em] text-neutral-500 hover:text-white transition-colors font-mono"
      >
        {currentRoom ? '← Lobby' : 'Museum of the Internet'}
      </button>

      {/* Right controls */}
      <div className="flex items-center gap-6">
        {/* Visited rooms indicator */}
        <span className="text-[10px] tracking-[0.1em] text-neutral-600 font-mono">
          {visitedRooms.length} / {Object.keys(roomComponents).length} rooms
        </span>

        <button
          onClick={toggleTimeline}
          className="text-[10px] tracking-[0.15em] text-neutral-500 hover:text-white transition-colors uppercase font-mono"
        >
          Timeline
        </button>
        <button
          onClick={toggleSearch}
          className="text-[10px] tracking-[0.15em] text-neutral-500 hover:text-white transition-colors uppercase font-mono"
        >
          Search
        </button>
        <button
          onClick={toggleMinimap}
          className="text-[10px] tracking-[0.15em] text-neutral-500 hover:text-white transition-colors uppercase font-mono"
        >
          Map
        </button>
      </div>
    </motion.header>
  )
}

export default function MuseumShell() {
  const isEntered = useMuseumStore((s) => s.isEntered)
  const isTransitioning = useMuseumStore((s) => s.isTransitioning)
  const currentRoom = useMuseumStore((s) => s.currentRoom)

  // Handle lobby navigation
  const effectiveRoom = currentRoom === '__lobby' ? null : currentRoom
  const RoomComponent = effectiveRoom ? roomComponents[effectiveRoom] : null

  return (
    <>
      <Entrance />

      {isEntered && (
        <div className="fixed inset-0 bg-neutral-950">
          {/* Transition overlay */}
          <AnimatePresence>
            {isTransitioning && (
              <motion.div
                className="absolute inset-0 z-20 bg-black"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.4 }}
              />
            )}
          </AnimatePresence>

          {/* Hallway lighting effect between rooms */}
          <div className="absolute inset-0 pointer-events-none z-0">
            <div
              className="absolute inset-0 opacity-[0.03]"
              style={{
                background: 'repeating-linear-gradient(90deg, transparent 0px, transparent 200px, rgba(255,255,255,0.03) 200px, rgba(255,255,255,0.03) 201px)',
              }}
            />
          </div>

          <TopBar />
          <Minimap />
          <SearchPanel />
          <TimelinePanel />

          {/* Room content */}
          <AnimatePresence mode="wait">
            {!effectiveRoom ? (
              <Lobby key="lobby" />
            ) : RoomComponent ? (
              <RoomComponent key={effectiveRoom} />
            ) : null}
          </AnimatePresence>
        </div>
      )}
    </>
  )
}
