'use client'

import { useEffect, useRef, useState } from 'react'

interface AnimatedCounterProps {
  value: number
  prefix?: string
  suffix?: string
  decimals?: number
  duration?: number
  className?: string
  flash?: boolean
}

export default function AnimatedCounter({
  value,
  prefix = '',
  suffix = '',
  decimals = 2,
  duration = 800,
  className = '',
  flash = true,
}: AnimatedCounterProps) {
  const [display, setDisplay] = useState(value)
  const [isFlashing, setIsFlashing] = useState(false)
  const prevValue = useRef(value)
  const frameRef = useRef<number | undefined>(undefined)
  const startRef = useRef<number | undefined>(undefined)
  const startValueRef = useRef(value)

  useEffect(() => {
    if (value === prevValue.current) return

    if (flash) {
      setIsFlashing(true)
      setTimeout(() => setIsFlashing(false), 600)
    }

    startValueRef.current = prevValue.current
    prevValue.current = value

    const animate = (timestamp: number) => {
      if (!startRef.current) startRef.current = timestamp
      const elapsed = timestamp - startRef.current
      const progress = Math.min(elapsed / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      const current = startValueRef.current + (value - startValueRef.current) * eased
      setDisplay(current)

      if (progress < 1) {
        frameRef.current = requestAnimationFrame(animate)
      } else {
        startRef.current = undefined
        setDisplay(value)
      }
    }

    if (frameRef.current) cancelAnimationFrame(frameRef.current)
    startRef.current = undefined
    frameRef.current = requestAnimationFrame(animate)

    return () => {
      if (frameRef.current) cancelAnimationFrame(frameRef.current)
    }
  }, [value, duration, flash])

  const formatted = display.toLocaleString('en-US', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  })

  return (
    <span
      className={`transition-colors duration-300 ${isFlashing ? 'text-yellow-400' : ''} ${className}`}
    >
      {prefix}{formatted}{suffix}
    </span>
  )
}
