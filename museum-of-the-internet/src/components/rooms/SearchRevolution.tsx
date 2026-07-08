'use client'

import { useEffect } from 'react'
import Room from '@/components/Museum/Room'
import { useMuseumStore } from '@/stores/museumStore'
import searchRevolutionData from '@/data/exhibits/search-revolution.json'

export default function SearchRevolution() {
  const roomData = searchRevolutionData as any
  const currentRoom = useMuseumStore((s) => s.currentRoom)
  const visitRoom = useMuseumStore((s) => s.visitRoom)
  const isActive = currentRoom === 'search-revolution'

  useEffect(() => {
    if (isActive) visitRoom('search-revolution')
  }, [isActive, visitRoom])

  return <Room roomData={roomData} />
}
