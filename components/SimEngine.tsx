'use client'

import { useEffect } from 'react'
import { useGameStore } from '@/store/gameStore'

export default function SimEngine() {
  const simulateTick = useGameStore(s => s.simulateTick)

  useEffect(() => {
    const interval = setInterval(() => {
      simulateTick()
    }, 3500 + Math.random() * 2500)

    return () => clearInterval(interval)
  }, [simulateTick])

  return null
}
