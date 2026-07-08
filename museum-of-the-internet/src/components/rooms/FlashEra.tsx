'use client'

import { useEffect } from 'react'
import Room from '@/components/Museum/Room'
import { useMuseumStore } from '@/stores/museumStore'
import flashEraData from '@/data/exhibits/flash-era.json'

export default function FlashEra() {
  const roomData = flashEraData as any
  const currentRoom = useMuseumStore((s) => s.currentRoom)
  const visitRoom = useMuseumStore((s) => s.visitRoom)
  const isActive = currentRoom === 'flash-era'

  useEffect(() => {
    if (isActive) visitRoom('flash-era')
  }, [isActive, visitRoom])

  return <Room roomData={roomData} />
}
