'use client'

import { motion } from 'framer-motion'
import { Share } from '@/store/gameStore'
import { TrendingUp, TrendingDown, ShoppingCart, Tag, ArrowLeftRight } from 'lucide-react'

interface ShareCardProps {
  share: Share
  isOwned: boolean
  onBuy: () => void
  onSell: () => void
  onSwap: () => void
  compact?: boolean
}

function Sparkline({ data, positive }: { data: number[]; positive: boolean }) {
  if (!data.length) return null
  const min = Math.min(...data)
  const max = Math.max(...data)
  const range = max - min || 1
  const w = 80
  const h = 28
  const pts = data.map((v, i) => {
    const x = (i / (data.length - 1)) * w
    const y = h - ((v - min) / range) * (h - 4) - 2
    return `${x},${y}`
  }).join(' ')
  const color = positive ? '#10b981' : '#ef4444'
  return (
    <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} className="overflow-visible">
      <polyline points={pts} fill="none" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export default function ShareCard({ share, isOwned, onBuy, onSell, onSwap, compact = false }: ShareCardProps) {
  const positive = share.change24h >= 0
  const isP1 = share.team === 'P1'

  return (
    <motion.div
      className={`glass rounded-2xl p-4 border transition-all cursor-default relative overflow-hidden
        ${isOwned ? 'border-emerald-500/25' : 'border-white/[0.06]'}
        ${compact ? '' : ''}`}
      whileHover={{ scale: 1.02, borderColor: isOwned ? 'rgba(16,185,129,0.4)' : 'rgba(255,255,255,0.12)' }}
      transition={{ type: 'spring' as const, stiffness: 400, damping: 25 }}
      layout
    >
      {/* Owned indicator */}
      {isOwned && (
        <div className="absolute top-2 right-2">
          <span className="text-[9px] font-display tracking-widest text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2 py-0.5 rounded-full">
            OWNED
          </span>
        </div>
      )}

      {/* Top row */}
      <div className="flex items-start justify-between mb-3">
        <div>
          <p className="font-display text-[10px] text-slate-600 tracking-widest mb-1">
            SHARE #{String(share.id).padStart(4, '0')}
          </p>
          <div className="flex items-center gap-2">
            <span
              className={`text-[9px] font-display tracking-widest px-1.5 py-0.5 rounded font-bold
                ${isP1 ? 'bg-blue-500/15 text-blue-400 border border-blue-500/20' : 'bg-red-500/15 text-red-400 border border-red-500/20'}`}
            >
              {share.team}
            </span>
          </div>
        </div>
        <Sparkline data={share.priceHistory} positive={positive} />
      </div>

      {/* Price */}
      <div className="mb-3">
        <p className="font-display text-xl font-bold text-white">
          ${share.price.toFixed(2)}
        </p>
        <div className={`flex items-center gap-1 mt-0.5 ${positive ? 'text-emerald-400' : 'text-red-400'}`}>
          {positive ? <TrendingUp size={11} /> : <TrendingDown size={11} />}
          <span className="text-xs font-semibold">
            {positive ? '+' : ''}{share.change24h.toFixed(2)}%
          </span>
          <span className="text-xs text-slate-600">24h</span>
        </div>
      </div>

      {/* Volume */}
      <div className="mb-3 pb-3 border-b border-white/[0.04]">
        <p className="text-[10px] text-slate-600">
          VOL <span className="text-slate-400">${share.volume24h.toLocaleString()}</span>
        </p>
      </div>

      {/* Actions */}
      <div className="flex gap-1.5">
        {!isOwned ? (
          <button
            onClick={onBuy}
            className="flex-1 flex items-center justify-center gap-1.5 py-1.5 rounded-lg bg-emerald-600/20 hover:bg-emerald-600/40 border border-emerald-500/20 hover:border-emerald-500/40 text-emerald-400 text-xs font-semibold transition-all"
          >
            <ShoppingCart size={11} />
            Buy
          </button>
        ) : (
          <button
            onClick={onSell}
            className="flex-1 flex items-center justify-center gap-1.5 py-1.5 rounded-lg bg-red-600/20 hover:bg-red-600/40 border border-red-500/20 hover:border-red-500/40 text-red-400 text-xs font-semibold transition-all"
          >
            <Tag size={11} />
            Sell
          </button>
        )}
        <button
          onClick={onSwap}
          className="flex items-center justify-center gap-1 px-2.5 py-1.5 rounded-lg bg-blue-600/15 hover:bg-blue-600/30 border border-blue-500/20 hover:border-blue-500/40 text-blue-400 text-xs font-semibold transition-all"
        >
          <ArrowLeftRight size={11} />
          Swap
        </button>
      </div>
    </motion.div>
  )
}
