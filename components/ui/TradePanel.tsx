'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useGameStore } from '@/store/gameStore'
import { ShoppingCart, Tag, ArrowLeftRight, ChevronDown } from 'lucide-react'
import SplitVisualizer from './SplitVisualizer'

type TabType = 'buy' | 'sell' | 'swap'

const tabs: { id: TabType; label: string; icon: typeof ShoppingCart }[] = [
  { id: 'buy', label: 'Buy', icon: ShoppingCart },
  { id: 'sell', label: 'Sell', icon: Tag },
  { id: 'swap', label: 'Swap', icon: ArrowLeftRight },
]

export default function TradePanel() {
  const [activeTab, setActiveTab] = useState<TabType>('buy')
  const [selectedShare, setSelectedShare] = useState<number | ''>('')
  const [swapTo, setSwapTo] = useState<number | ''>('')
  const [splitAmt, setSplitAmt] = useState<number | null>(null)

  const { wallet, shares, buyShare, sellShare, swapShares } = useGameStore()

  const myShares = wallet.connected ? shares.filter(s => s.owner === wallet.address) : []
  const availableShares = shares.filter(s => s.owner !== wallet.address).slice(0, 80)

  const selectedShareData = shares.find(s => s.id === Number(selectedShare))

  const handleAction = () => {
    if (!wallet.connected || !selectedShare) return

    if (activeTab === 'buy') {
      const share = shares.find(s => s.id === Number(selectedShare))
      if (share) {
        setSplitAmt(share.price)
        buyShare(Number(selectedShare))
        setSelectedShare('')
      }
    } else if (activeTab === 'sell') {
      sellShare(Number(selectedShare))
      setSelectedShare('')
    } else if (activeTab === 'swap' && swapTo) {
      const share = shares.find(s => s.id === Number(selectedShare))
      if (share) setSplitAmt(share.price)
      swapShares(Number(selectedShare), Number(swapTo))
      setSelectedShare('')
      setSwapTo('')
    }
  }

  const canAction = wallet.connected && selectedShare && (activeTab !== 'swap' || swapTo)

  return (
    <>
      <AnimatePresence>
        {splitAmt && (
          <SplitVisualizer amount={splitAmt} onClose={() => setSplitAmt(null)} />
        )}
      </AnimatePresence>

      <div className="glass rounded-2xl border border-white/[0.06] overflow-hidden">
        {/* Tabs */}
        <div className="flex border-b border-white/[0.06]">
          {tabs.map(tab => {
            const Icon = tab.icon
            const isActive = activeTab === tab.id
            return (
              <button
                key={tab.id}
                onClick={() => { setActiveTab(tab.id); setSelectedShare(''); setSwapTo('') }}
                className={`flex-1 flex items-center justify-center gap-2 py-3 text-xs font-display tracking-wider uppercase transition-all relative
                  ${isActive ? 'text-white' : 'text-slate-600 hover:text-slate-400'}`}
              >
                <Icon size={12} />
                {tab.label}
                {isActive && (
                  <motion.div
                    layoutId="tradeTabIndicator"
                    className="absolute bottom-0 left-0 right-0 h-0.5 bg-indigo-500"
                  />
                )}
              </button>
            )
          })}
        </div>

        <div className="p-5">
          {/* Share selector */}
          <div className="mb-4">
            <label className="text-[10px] font-display tracking-widest text-slate-500 uppercase block mb-2">
              {activeTab === 'buy' ? 'Select Share to Buy' : activeTab === 'sell' ? 'Select Your Share' : 'Share to Give Up'}
            </label>
            <div className="relative">
              <select
                value={selectedShare}
                onChange={e => setSelectedShare(e.target.value ? Number(e.target.value) : '')}
                className="w-full bg-navy-800 border border-white/[0.08] rounded-xl px-4 py-2.5 text-sm text-slate-200 appearance-none cursor-pointer focus:outline-none focus:border-indigo-500/50 pr-8"
                style={{ backgroundColor: '#0d1526' }}
              >
                <option value="">— select share —</option>
                {(activeTab === 'sell' ? myShares : availableShares).map(s => (
                  <option key={s.id} value={s.id}>
                    #{String(s.id).padStart(4,'0')} · ${s.price.toFixed(2)} · {s.team}
                    {s.owner === wallet.address ? ' (yours)' : ` · ${s.owner}`}
                  </option>
                ))}
              </select>
              <ChevronDown size={14} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 pointer-events-none" />
            </div>
          </div>

          {/* Swap target */}
          {activeTab === 'swap' && (
            <div className="mb-4">
              <label className="text-[10px] font-display tracking-widest text-slate-500 uppercase block mb-2">
                Share to Receive
              </label>
              <div className="relative">
                <select
                  value={swapTo}
                  onChange={e => setSwapTo(e.target.value ? Number(e.target.value) : '')}
                  className="w-full bg-navy-800 border border-white/[0.08] rounded-xl px-4 py-2.5 text-sm text-slate-200 appearance-none cursor-pointer focus:outline-none focus:border-indigo-500/50 pr-8"
                  style={{ backgroundColor: '#0d1526' }}
                >
                  <option value="">— select target —</option>
                  {availableShares.filter(s => s.id !== Number(selectedShare)).map(s => (
                    <option key={s.id} value={s.id}>
                      #{String(s.id).padStart(4,'0')} · ${s.price.toFixed(2)} · {s.team}
                    </option>
                  ))}
                </select>
                <ChevronDown size={14} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 pointer-events-none" />
              </div>
            </div>
          )}

          {/* Split preview */}
          {selectedShareData && activeTab !== 'sell' && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              className="mb-4 p-3 rounded-xl bg-slate-900/60 border border-white/[0.05]"
            >
              <p className="text-[10px] font-display tracking-widest text-slate-600 mb-2 uppercase">Trade Split Preview</p>
              <div className="flex gap-px h-1.5 rounded-full overflow-hidden mb-2">
                <div className="bg-emerald-500" style={{ width: '50%' }} />
                <div className="bg-blue-500" style={{ width: '35%' }} />
                <div className="bg-indigo-500" style={{ width: '13%' }} />
                <div className="bg-amber-500" style={{ width: '2%' }} />
              </div>
              <div className="grid grid-cols-2 gap-1 text-xs">
                <span className="text-slate-500">Seller (50%)</span>
                <span className="text-right text-emerald-400 font-display">${(selectedShareData.price * 0.5).toFixed(2)}</span>
                <span className="text-slate-500">Pot (35%)</span>
                <span className="text-right text-blue-400 font-display">${(selectedShareData.price * 0.35).toFixed(2)}</span>
                <span className="text-slate-500">Platform (13%)</span>
                <span className="text-right text-indigo-400 font-display">${(selectedShareData.price * 0.13).toFixed(2)}</span>
                <span className="text-slate-500">Referrer (2%)</span>
                <span className="text-right text-amber-400 font-display">${(selectedShareData.price * 0.02).toFixed(2)}</span>
              </div>
              {activeTab === 'swap' && (
                <p className="text-[10px] text-slate-600 mt-2">
                  + 15% liquidity fee: <span className="text-amber-500">${(selectedShareData.price * 0.15).toFixed(2)}</span>
                </p>
              )}
            </motion.div>
          )}

          {/* CTA */}
          {!wallet.connected ? (
            <div className="text-center py-3 text-xs text-slate-600 font-display tracking-wider">
              Connect wallet to trade
            </div>
          ) : (
            <motion.button
              onClick={handleAction}
              disabled={!canAction}
              whileHover={canAction ? { scale: 1.02 } : {}}
              whileTap={canAction ? { scale: 0.98 } : {}}
              className={`w-full py-3 rounded-xl font-display text-xs tracking-widest uppercase transition-all
                ${canAction
                  ? activeTab === 'buy'
                    ? 'bg-emerald-600 hover:bg-emerald-500 text-white'
                    : activeTab === 'sell'
                      ? 'bg-red-600 hover:bg-red-500 text-white'
                      : 'bg-blue-600 hover:bg-blue-500 text-white'
                  : 'bg-white/[0.04] text-slate-600 cursor-not-allowed'
                }`}
            >
              {activeTab === 'buy' ? '⚡ Execute Buy' : activeTab === 'sell' ? '↗ Execute Sell' : '⇄ Execute Swap'}
            </motion.button>
          )}
        </div>
      </div>
    </>
  )
}
