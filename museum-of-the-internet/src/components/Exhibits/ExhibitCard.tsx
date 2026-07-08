'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import type { Exhibit } from '@/types'
import { getCategoryLabel } from '@/lib/content'

interface ExhibitCardProps {
  exhibit: Exhibit
}

export default function ExhibitCard({ exhibit }: ExhibitCardProps) {
  const [isOpen, setIsOpen] = useState(false)

  const yearLabel = Array.isArray(exhibit.year)
    ? `${exhibit.year[0]} – ${exhibit.year[1]}`
    : String(exhibit.year)

  return (
    <>
      <motion.button
        onClick={() => setIsOpen(true)}
        className="relative w-full text-left group"
        whileHover={{ y: -2 }}
        transition={{ duration: 0.3 }}
      >
        <div
          className="relative p-6 border border-neutral-800 bg-neutral-900/40 backdrop-blur-sm
            hover:border-neutral-600 transition-colors duration-500"
        >
          {/* Category badge */}
          <span className="inline-block text-[10px] tracking-[0.15em] uppercase text-neutral-500 font-mono mb-3">
            {getCategoryLabel(exhibit.category)}
          </span>

          <h3 className="text-lg font-light text-white tracking-wide mb-2 group-hover:text-neutral-200 transition-colors">
            {exhibit.title}
          </h3>

          <p className="text-sm text-neutral-400 font-light leading-relaxed line-clamp-3">
            {exhibit.description}
          </p>

          {/* Year */}
          <span className="inline-block mt-4 text-xs font-mono text-neutral-600">
            {yearLabel}
          </span>

          {/* Subtle hover glow */}
          <div
            className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none"
            style={{
              background: 'linear-gradient(135deg, rgba(255,255,255,0.02) 0%, transparent 50%)',
            }}
          />
        </div>
      </motion.button>

      {/* Expanded exhibit modal */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="fixed inset-0 z-40 flex items-center justify-center p-4 md:p-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
          >
            {/* Backdrop */}
            <motion.div
              className="absolute inset-0 bg-black/80 backdrop-blur-sm"
              onClick={() => setIsOpen(false)}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            />

            {/* Modal */}
            <motion.div
              className="relative w-full max-w-2xl max-h-[80vh] overflow-y-auto border border-neutral-800 bg-neutral-950 p-8 md:p-12"
              initial={{ opacity: 0, y: 40, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 40, scale: 0.97 }}
              transition={{ duration: 0.5, ease: [0.65, 0, 0.35, 1] }}
            >
              <button
                onClick={() => setIsOpen(false)}
                className="absolute top-6 right-6 text-neutral-500 hover:text-white transition-colors text-lg"
              >
                ✕
              </button>

              <span className="text-[10px] tracking-[0.15em] uppercase text-neutral-500 font-mono">
                {getCategoryLabel(exhibit.category)}
              </span>

              <h2 className="text-2xl md:text-3xl font-light text-white tracking-wide mt-3 mb-2">
                {exhibit.title}
              </h2>

              <span className="text-sm font-mono text-neutral-600">{yearLabel}</span>

              <p className="mt-6 text-sm md:text-base text-neutral-300 font-light leading-relaxed">
                {exhibit.description}
              </p>

              {/* Fun facts */}
              {exhibit.funFacts.length > 0 && (
                <div className="mt-8">
                  <h4 className="text-xs tracking-[0.15em] uppercase text-neutral-500 font-mono mb-4">
                    Fun Facts
                  </h4>
                  <ul className="space-y-3">
                    {exhibit.funFacts.map((fact, i) => (
                      <li key={i} className="flex gap-3 text-sm text-neutral-400 font-light">
                        <span className="text-neutral-600 mt-0.5">✦</span>
                        {fact}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Tags */}
              <div className="mt-8 flex flex-wrap gap-2">
                {exhibit.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-[10px] tracking-[0.1em] uppercase px-3 py-1 border border-neutral-800 text-neutral-500 font-mono"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
