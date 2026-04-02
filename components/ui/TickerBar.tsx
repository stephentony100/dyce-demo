'use client'

import { useGameStore } from '@/store/gameStore'

export default function TickerBar() {
  const events = useGameStore(s => s.feedEvents).slice(0, 8)

  const items = events.map(e => e.detail).join('   ·   ')

  return (
    <div className="bg-navy-900 border-b border-white/[0.04] overflow-hidden h-8 flex items-center">
      <div className="flex-shrink-0 px-3 border-r border-white/[0.06] mr-3">
        <span className="font-display text-[9px] tracking-widest text-indigo-500 uppercase">Live</span>
      </div>
      <div className="overflow-hidden flex-1">
        <div
          className="whitespace-nowrap text-[11px] text-slate-500"
          style={{
            animation: 'ticker 25s linear infinite',
          }}
        >
          <style>{`
            @keyframes ticker {
              from { transform: translateX(100%); }
              to { transform: translateX(-100%); }
            }
          `}</style>
          {items}
        </div>
      </div>
    </div>
  )
}
