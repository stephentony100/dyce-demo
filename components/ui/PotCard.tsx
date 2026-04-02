'use client'

import { motion, useSpring, useTransform } from 'framer-motion'
import { useEffect } from 'react'
import AnimatedCounter from './AnimatedCounter'
import { TrendingUp, Users } from 'lucide-react'

interface PotCardProps {
  team: 'P1' | 'P2'
  value: number
  totalValue: number
  shareCount: number
  large?: boolean
}

export default function PotCard({ team, value, totalValue, shareCount, large = false }: PotCardProps) {
  const isP1 = team === 'P1'
  const pct = totalValue > 0 ? (value / totalValue) * 100 : 50

  const springPct = useSpring(pct, { stiffness: 60, damping: 20 })

  useEffect(() => {
    springPct.set(pct)
  }, [pct, springPct])

  const fillWidth = useTransform(springPct, v => `${Math.min(100, Math.max(0, v))}%`)

  const color = isP1 ? '#3b82f6' : '#ef4444'
  const colorDim = isP1 ? 'rgba(59,130,246,0.15)' : 'rgba(239,68,68,0.15)'
  const gradient = isP1
    ? 'from-blue-600 to-blue-500'
    : 'from-red-600 to-red-500'
  const borderColor = isP1 ? 'border-blue-500/30' : 'border-red-500/30'
  const pulseClass = isP1 ? 'pot-pulse-blue' : 'pot-pulse-red'
  const glowClass = isP1 ? 'glow-blue' : 'glow-red'
  const textColor = isP1 ? 'text-blue-400' : 'text-red-400'
  const bgAccent = isP1 ? 'bg-blue-500/10' : 'bg-red-500/10'
  const label = isP1 ? 'TEAM BLUE' : 'TEAM RED'

  return (
    <motion.div
      className={`glass rounded-2xl ${borderColor} border ${pulseClass} ${glowClass} relative overflow-hidden ${large ? 'p-6' : 'p-4'}`}
      whileHover={{ scale: 1.01 }}
      transition={{ type: 'spring' as const, stiffness: 300, damping: 25 }}
    >
      {/* Subtle background gradient */}
      <div
        className="absolute inset-0 opacity-5 pointer-events-none"
        style={{ background: `radial-gradient(ellipse at 50% 0%, ${color}, transparent 70%)` }}
      />

      {/* Header */}
      <div className="flex items-center justify-between mb-4 relative z-10">
        <div className="flex items-center gap-2">
          <div
            className="w-3 h-3 rounded-full"
            style={{ background: color, boxShadow: `0 0 8px ${color}` }}
          />
          <span className={`font-display text-xs font-semibold tracking-widest ${textColor}`}>
            {label}
          </span>
          <span
            className={`text-xs px-2 py-0.5 rounded-full font-semibold ${bgAccent} ${textColor}`}
          >
            {team}
          </span>
        </div>
        <div className="flex items-center gap-1 text-slate-500">
          <Users size={12} />
          <span className="text-xs">{shareCount.toLocaleString()} shares</span>
        </div>
      </div>

      {/* Value */}
      <div className={`${large ? 'mb-5' : 'mb-4'} relative z-10`}>
        <div className={`font-display ${large ? 'text-4xl' : 'text-2xl'} font-bold ${textColor}`}>
          <AnimatedCounter value={value} prefix="$" decimals={2} />
        </div>
        <div className="text-xs text-slate-500 mt-1 flex items-center gap-1">
          <TrendingUp size={10} />
          <span>{pct.toFixed(1)}% of total pot</span>
        </div>
      </div>

      {/* Fill bar */}
      <div className="relative z-10">
        <div className="flex justify-between text-xs text-slate-600 mb-1.5">
          <span>0%</span>
          <span className={`font-semibold ${textColor}`}>{pct.toFixed(1)}%</span>
          <span>100%</span>
        </div>
        <div
          className="h-2 rounded-full overflow-hidden"
          style={{ background: colorDim }}
        >
          <motion.div
            className={`h-full rounded-full bg-gradient-to-r ${gradient}`}
            style={{ width: fillWidth }}
          />
        </div>
      </div>

      {/* Decorative corner */}
      <div
        className="absolute top-0 right-0 w-16 h-16 opacity-10 pointer-events-none"
        style={{
          background: `radial-gradient(circle at top right, ${color}, transparent 70%)`,
        }}
      />
    </motion.div>
  )
}
