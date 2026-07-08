'use client'

import { useEffect, useState, useRef } from 'react'
import { motion } from 'framer-motion'
import Room from '@/components/Museum/Room'
import { useMuseumStore } from '@/stores/museumStore'
import birthOfWebData from '@/data/exhibits/birth-of-web.json'

const MODEM_SOUNDS = [
  800, 1000, 1200, 1400, 1600, 1800, 2000, 2200, 2400
]

export default function BirthOfWeb() {
  const roomData = birthOfWebData as unknown as typeof birthOfWebData & { meta: { color: string; ambientColor: string; accentColor: string } }
  const currentRoom = useMuseumStore((s) => s.currentRoom)
  const visitRoom = useMuseumStore((s) => s.visitRoom)
  const isActive = currentRoom === 'birth-of-web'
  const audioCtxRef = useRef<AudioContext | null>(null)
  const [dialupActive, setDialupActive] = useState(false)
  const [htmlCode, setHtmlCode] = useState('<html>\n  <head>\n    <title>My Page</title>\n  </head>\n  <body>\n    Hello, web!\n  </body>\n</html>')
  const [crtFlicker, setCrtFlicker] = useState(false)
  const [modemPhase, setModemPhase] = useState(0)

  useEffect(() => {
    if (isActive) visitRoom('birth-of-web')
  }, [isActive, visitRoom])

  // CRT flicker effect
  useEffect(() => {
    if (!isActive) return
    const interval = setInterval(() => {
      setCrtFlicker(Math.random() > 0.95)
    }, 100)
    return () => clearInterval(interval)
  }, [isActive])

  const playDialupSound = () => {
    if (!audioCtxRef.current) {
      audioCtxRef.current = new AudioContext()
    }
    const ctx = audioCtxRef.current
    setDialupActive(true)
    setModemPhase(0)

    // Generate dial-up handshake sequence using oscillators
    const totalDuration = 3
    const startTime = ctx.currentTime

    MODEM_SOUNDS.forEach((freq, i) => {
      const osc = ctx.createOscillator()
      const gain = ctx.createGain()
      osc.type = 'sine'
      osc.frequency.value = freq
      gain.gain.setValueAtTime(0.08, startTime + i * (totalDuration / MODEM_SOUNDS.length))
      gain.gain.exponentialRampToValueAtTime(0.001, startTime + (i + 1) * (totalDuration / MODEM_SOUNDS.length))
      osc.connect(gain)
      gain.connect(ctx.destination)
      osc.start(startTime + i * (totalDuration / MODEM_SOUNDS.length))
      osc.stop(startTime + (i + 1) * (totalDuration / MODEM_SOUNDS.length) + 0.05)
    })

    // Noise burst (data negotiation)
    const bufferSize = ctx.sampleRate * 0.5
    const noiseBuffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate)
    const data = noiseBuffer.getChannelData(0)
    for (let i = 0; i < bufferSize; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / bufferSize, 2)
    }
    const noise = ctx.createBufferSource()
    noise.buffer = noiseBuffer
    const noiseGain = ctx.createGain()
    noiseGain.gain.setValueAtTime(0, startTime + 0.3)
    noiseGain.gain.linearRampToValueAtTime(0.12, startTime + 0.8)
    noiseGain.gain.exponentialRampToValueAtTime(0.001, startTime + 2.5)
    noise.connect(noiseGain)
    noiseGain.connect(ctx.destination)
    noise.start(startTime + 0.3)
    noise.stop(startTime + 2.5)

    setTimeout(() => setDialupActive(false), totalDuration * 1000 + 500)
  }

  return (
    <Room roomData={roomData as any}>
      {/* CRT Monitor exhibit */}
      <div className="absolute bottom-12 left-12 md:left-16 z-20">
        <motion.div
          className="relative"
          initial={{ opacity: 0 }}
          animate={{ opacity: isActive ? 1 : 0 }}
          transition={{ duration: 1.5, delay: 1 }}
        >
          {/* CRT frame */}
          <div
            className="relative w-64 h-48 border-2 border-neutral-700 rounded-sm overflow-hidden cursor-pointer group"
            style={{
              background: '#0a0a0a',
              boxShadow: 'inset 0 0 40px rgba(0,0,0,0.8), 0 4px 20px rgba(0,0,0,0.5)',
            }}
            onClick={playDialupSound}
          >
            {/* Screen content */}
            <div className={`absolute inset-2 border border-neutral-800 p-3 font-mono text-xs leading-relaxed transition-opacity duration-100 ${
              crtFlicker ? 'opacity-80' : 'opacity-100'
            }`}
              style={{ color: '#33ff33' }}
            >
              <div className="text-[10px] text-green-500/50 mb-2">info.cern.ch — The First Web Page</div>
              <div className="space-y-1">
                <p className="text-green-400/80">World Wide Web</p>
                <p className="text-green-500/60 text-[10px]">The WorldWideWeb (W3) is a wide-area</p>
                <p className="text-green-500/60 text-[10px]">hypermedia information retrieval</p>
                <p className="text-green-500/60 text-[10px]">initiative aiming to give universal</p>
                <p className="text-green-500/60 text-[10px]">access to a large universe of documents.</p>
                <div className="mt-3 text-green-500/40 text-[10px]">____________________________</div>
                <div className="mt-2 text-green-500/40 text-[10px]">Click to hear dial-up [waiting]</div>
              </div>
            </div>

            {/* Scan lines overlay */}
            <div className="absolute inset-0 pointer-events-none opacity-10"
              style={{
                background: 'repeating-linear-gradient(0deg, transparent 0px, transparent 2px, rgba(0,0,0,0.3) 2px, rgba(0,0,0,0.3) 4px)',
              }}
            />

            {/* Glow effect */}
            <div className="absolute inset-0 pointer-events-none opacity-20"
              style={{
                background: 'radial-gradient(ellipse at center, rgba(51,255,51,0.05) 0%, transparent 70%)',
              }}
            />

            {/* Label */}
            <div className="absolute -bottom-8 left-0 text-[10px] tracking-[0.15em] text-neutral-600 font-mono whitespace-nowrap">
              info.cern.ch — Click to connect
            </div>
          </div>
        </motion.div>
      </div>

      {/* Dial-up indicator */}
      {dialupActive && (
        <motion.div
          className="fixed bottom-8 right-8 z-30 flex items-center gap-3 px-4 py-2 border border-neutral-800 bg-neutral-950/90 backdrop-blur-sm"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 10 }}
        >
          <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
          <span className="text-xs tracking-[0.1em] text-green-500/70 font-mono">CONNECTING 56k...</span>
        </motion.div>
      )}

      {/* HTML Playground — hidden until scrolled */}
      <div className="absolute bottom-12 right-12 md:right-16 z-20">
        <motion.div
          className="w-72"
          initial={{ opacity: 0 }}
          animate={{ opacity: isActive ? 1 : 0 }}
          transition={{ duration: 1.5, delay: 1.5 }}
        >
          <div className="border border-neutral-800 bg-neutral-900/80 backdrop-blur-sm">
            <div className="px-4 py-2 border-b border-neutral-800 flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-red-500/50" />
              <div className="w-2 h-2 rounded-full bg-yellow-500/50" />
              <div className="w-2 h-2 rounded-full bg-green-500/50" />
              <span className="ml-2 text-[10px] tracking-[0.1em] text-neutral-600 font-mono">index.html</span>
            </div>
            <textarea
              value={htmlCode}
              onChange={(e) => setHtmlCode(e.target.value)}
              className="w-full h-32 bg-transparent text-xs font-mono text-green-400/80 p-3 resize-none focus:outline-none"
              spellCheck={false}
            />
          </div>

          {/* Live preview */}
          <div className="mt-2 border border-neutral-800 bg-white/5 p-3 min-h-[60px]">
            <div className="text-xs text-neutral-400 font-mono">
              {htmlCode.replace(/<[^>]*>/g, '').trim() || ' '}
            </div>
          </div>

          <div className="mt-2 text-[10px] tracking-[0.15em] text-neutral-600 font-mono">
            EARLY HTML PLAYGROUND — EDIT THE CODE
          </div>
        </motion.div>
      </div>

      {/* Modem connection indicator line */}
      {dialupActive && (
        <div className="fixed bottom-0 left-0 right-0 h-0.5 z-30">
          <motion.div
            className="h-full bg-green-500/50"
            initial={{ width: '0%' }}
            animate={{ width: '100%' }}
            transition={{ duration: 3, ease: 'easeInOut' }}
          />
        </div>
      )}
    </Room>
  )
}
