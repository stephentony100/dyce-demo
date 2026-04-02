'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { useGameStore, FeedEvent } from '@/store/gameStore'
import { ShoppingCart, ArrowLeftRight, Tag, Gift, Zap } from 'lucide-react'

const typeConfig = {
  buy: { icon: ShoppingCart, color: 'text-emerald-400', bg: 'bg-emerald-500/10', dot: 'bg-emerald-400' },
  sell: { icon: Tag, color: 'text-red-400', bg: 'bg-red-500/10', dot: 'bg-red-400' },
  swap: { icon: ArrowLeftRight, color: 'text-blue-400', bg: 'bg-blue-500/10', dot: 'bg-blue-400' },
  referral: { icon: Gift, color: 'text-amber-400', bg: 'bg-amber-500/10', dot: 'bg-amber-400' },
  system: { icon: Zap, color: 'text-indigo-400', bg: 'bg-indigo-500/10', dot: 'bg-indigo-400' },
}

function timeAgo(date: Date): string {
  const secs = Math.floor((Date.now() - date.getTime()) / 1000)
  if (secs < 10) return 'just now'
  if (secs < 60) return `${secs}s ago`
  const mins = Math.floor(secs / 60)
  return `${mins}m ago`
}

function FeedItem({ event }: { event: FeedEvent }) {
  const cfg = typeConfig[event.type]
  const Icon = cfg.icon

  return (
    <motion.div
      layout
      initial={{ opacity: 0, x: -16, height: 0 }}
      animate={{ opacity: 1, x: 0, height: 'auto' }}
      exit={{ opacity: 0, height: 0 }}
      transition={{ type: 'spring' as const, stiffness: 400, damping: 30 }}
      className="flex items-start gap-3 py-2.5 border-b border-white/[0.04] last:border-0"
    >
      <div className={`p-1.5 rounded-lg ${cfg.bg} flex-shrink-0 mt-0.5`}>
        <Icon size={10} className={cfg.color} />
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-xs text-slate-300 leading-relaxed truncate">{event.detail}</p>
        <p className="text-[10px] text-slate-600 mt-0.5">{timeAgo(event.timestamp)}</p>
      </div>
      <div className={`w-1.5 h-1.5 rounded-full ${cfg.dot} flex-shrink-0 mt-1.5`} />
    </motion.div>
  )
}

export default function ActivityFeed({ maxHeight = 'max-h-[420px]' }: { maxHeight?: string }) {
  const events = useGameStore(s => s.feedEvents)

  return (
    <div className="glass rounded-2xl border border-white/[0.06] overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-white/[0.06]">
        <div className="flex items-center gap-2">
          <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
          <span className="font-display text-xs tracking-widest text-slate-400 uppercase">Live Activity</span>
        </div>
        <span className="text-xs text-slate-600">{events.length} events</span>
      </div>

      {/* Feed */}
      <div className={`overflow-y-auto ${maxHeight} px-4`}>
        <AnimatePresence mode="popLayout">
          {events.map(event => (
            <FeedItem key={event.id} event={event} />
          ))}
        </AnimatePresence>
      </div>
    </div>
  )
}
