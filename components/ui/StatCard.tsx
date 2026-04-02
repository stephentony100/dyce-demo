'use client'

import { motion } from 'framer-motion'
import { LucideIcon } from 'lucide-react'
import AnimatedCounter from './AnimatedCounter'

interface StatCardProps {
  label: string
  value: number
  prefix?: string
  suffix?: string
  decimals?: number
  subLabel?: string
  icon?: LucideIcon
  accent?: 'blue' | 'red' | 'gold' | 'indigo' | 'green'
  size?: 'sm' | 'md' | 'lg'
}

const accentMap = {
  blue: { text: 'text-blue-400', bg: 'bg-blue-500/10', border: 'border-blue-500/20', icon: 'text-blue-500' },
  red: { text: 'text-red-400', bg: 'bg-red-500/10', border: 'border-red-500/20', icon: 'text-red-500' },
  gold: { text: 'text-amber-400', bg: 'bg-amber-500/10', border: 'border-amber-500/20', icon: 'text-amber-500' },
  indigo: { text: 'text-indigo-400', bg: 'bg-indigo-500/10', border: 'border-indigo-500/20', icon: 'text-indigo-500' },
  green: { text: 'text-emerald-400', bg: 'bg-emerald-500/10', border: 'border-emerald-500/20', icon: 'text-emerald-500' },
}

export default function StatCard({
  label,
  value,
  prefix = '',
  suffix = '',
  decimals = 0,
  subLabel,
  icon: Icon,
  accent = 'indigo',
  size = 'md',
}: StatCardProps) {
  const colors = accentMap[accent]
  const valueSize = size === 'lg' ? 'text-4xl' : size === 'sm' ? 'text-xl' : 'text-2xl'

  return (
    <motion.div
      className={`glass rounded-2xl p-4 border ${colors.border} relative overflow-hidden`}
      whileHover={{ scale: 1.02 }}
      transition={{ type: 'spring' as const, stiffness: 400, damping: 25 }}
    >
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{ background: 'linear-gradient(135deg, white, transparent)' }}
      />

      <div className="flex items-start justify-between relative z-10">
        <div className="flex-1">
          <p className="text-xs text-slate-500 uppercase tracking-widest font-display mb-2">
            {label}
          </p>
          <p className={`font-display ${valueSize} font-bold ${colors.text}`}>
            <AnimatedCounter value={value} prefix={prefix} suffix={suffix} decimals={decimals} />
          </p>
          {subLabel && (
            <p className="text-xs text-slate-600 mt-1">{subLabel}</p>
          )}
        </div>
        {Icon && (
          <div className={`p-2 rounded-xl ${colors.bg}`}>
            <Icon size={16} className={colors.icon} />
          </div>
        )}
      </div>
    </motion.div>
  )
}
