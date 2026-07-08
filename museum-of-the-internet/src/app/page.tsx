'use client'

import dynamic from 'next/dynamic'

const MuseumShell = dynamic(() => import('@/components/Museum/MuseumShell'), { ssr: false })

export default function Home() {
  return <MuseumShell />
}
