'use client'

import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useMuseumStore } from '@/stores/museumStore'

export default function Entrance() {
  const enter = useMuseumStore((s) => s.enter)
  const isEntered = useMuseumStore((s) => s.isEntered)
  const [showContent, setShowContent] = useState(false)
  const [doorOpen, setDoorOpen] = useState(false)
  const [transitioning, setTransitioning] = useState(false)

  useEffect(() => {
    const t = setTimeout(() => setShowContent(true), 800)
    return () => clearTimeout(t)
  }, [])

  const handleEnter = () => {
    setDoorOpen(true)
    setTransitioning(true)
    setTimeout(() => enter(), 1200)
  }

  return (
    <AnimatePresence>
      {!isEntered && (
        <motion.div
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-black"
          exit={{ opacity: 0 }}
          transition={{ duration: 1, ease: 'easeInOut' }}
        >
          {/* Ambient light glow */}
          <div
            className="absolute inset-0 opacity-20 transition-opacity duration-[2000ms]"
            style={{
              background: 'radial-gradient(ellipse at 50% 40%, rgba(180,150,100,0.3) 0%, transparent 70%)',
              opacity: showContent ? 0.2 : 0,
            }}
          />

          {/* Museum Doors */}
          <div className="relative mb-8" style={{ width: 320, height: 420, perspective: 1000 }}>
            <div className="relative w-full h-full">
              <motion.div
                className="absolute left-0 top-0 w-1/2 h-full origin-left"
                animate={doorOpen ? { rotateY: -120 } : { rotateY: 0 }}
                transition={{ duration: 1.2, ease: [0.65, 0, 0.35, 1] }}
                style={{ transformStyle: 'preserve-3d', backfaceVisibility: 'hidden' }}
              >
                <div
                  className="w-full h-full border border-neutral-800"
                  style={{
                    background: 'linear-gradient(135deg, #0a0a0a 0%, #141412 50%, #0a0a0a 100%)',
                    boxShadow: 'inset 0 0 60px rgba(0,0,0,0.8), 0 0 20px rgba(180,150,100,0.03)',
                  }}
                >
                  <div className="absolute right-5 top-1/2 -translate-y-1/2 w-[3px] h-10 rounded-full bg-neutral-800" />
                  <div className="absolute inset-4 border border-neutral-900/50" />
                  <div className="absolute inset-8 border border-neutral-900/30" />
                </div>
              </motion.div>

              <motion.div
                className="absolute right-0 top-0 w-1/2 h-full origin-right"
                animate={doorOpen ? { rotateY: 120 } : { rotateY: 0 }}
                transition={{ duration: 1.2, ease: [0.65, 0, 0.35, 1] }}
                style={{ transformStyle: 'preserve-3d', backfaceVisibility: 'hidden' }}
              >
                <div
                  className="w-full h-full border border-neutral-800"
                  style={{
                    background: 'linear-gradient(225deg, #0a0a0a 0%, #141412 50%, #0a0a0a 100%)',
                    boxShadow: 'inset 0 0 60px rgba(0,0,0,0.8), 0 0 20px rgba(180,150,100,0.03)',
                  }}
                >
                  <div className="absolute left-5 top-1/2 -translate-y-1/2 w-[3px] h-10 rounded-full bg-neutral-800" />
                  <div className="absolute inset-4 border border-neutral-900/50" />
                  <div className="absolute inset-8 border border-neutral-900/30" />
                </div>
              </motion.div>
            </div>

            <div className="absolute -inset-3 border border-neutral-800/20" />
          </div>

          {/* Title and Enter button */}
          <AnimatePresence>
            {showContent && (
              <motion.div
                className="text-center relative"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 2, ease: 'easeOut' }}
              >
                <h1 className="text-4xl md:text-6xl font-light tracking-[0.2em] text-white mb-3">
                  The Museum of the Internet
                </h1>
                <p className="text-sm md:text-base font-light tracking-[0.15em] text-neutral-500 mb-10">
                  Walk through the history of the web.
                </p>

                {transitioning ? (
                  <div className="text-sm tracking-[0.3em] text-neutral-600 uppercase animate-pulse">
                    Entering...
                  </div>
                ) : (
                  <motion.button
                    onClick={handleEnter}
                    type="button"
                    className="relative px-12 py-4 text-sm tracking-[0.3em] text-white uppercase border border-neutral-700 
                      hover:border-neutral-500 transition-colors duration-500"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <span className="relative z-10">Enter</span>
                    <motion.div
                      className="absolute inset-0 bg-white/[0.03]"
                      initial={{ scaleX: 0 }}
                      whileHover={{ scaleX: 1 }}
                      transition={{ duration: 0.5 }}
                      style={{ originX: 0 }}
                    />
                  </motion.button>
                )}
              </motion.div>
            )}
          </AnimatePresence>

          {/* Floor */}
          <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-neutral-900/20 to-transparent" />
        </motion.div>
      )}
    </AnimatePresence>
  )
}
