'use client'

import { useState, useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useGameStore } from '@/store/gameStore'
import ShareCard from '@/components/ui/ShareCard'
import SplitVisualizer from '@/components/ui/SplitVisualizer'
import CharacterGuide from '@/components/ui/CharacterGuide'
import { Search, SlidersHorizontal, TrendingUp, TrendingDown } from 'lucide-react'

type FilterType = 'all' | 'p1' | 'p2' | 'mine' | 'trending'
type SortType = 'price-asc' | 'price-desc' | 'change-asc' | 'change-desc' | 'volume'

const FILTERS: { id: FilterType; label: string }[] = [
  { id: 'all', label: 'All Shares' },
  { id: 'p1', label: 'Team P1' },
  { id: 'p2', label: 'Team P2' },
  { id: 'mine', label: 'My Shares' },
  { id: 'trending', label: 'Trending ↑' },
]

export default function MarketPage() {
  const { shares, wallet, buyShare, sellShare, swapShares } = useGameStore()
  const [filter, setFilter] = useState<FilterType>('all')
  const [sort, setSort] = useState<SortType>('volume')
  const [search, setSearch] = useState('')
  const [page, setPage] = useState(0)
  const [splitAmt, setSplitAmt] = useState<number | null>(null)
  const [swapModal, setSwapModal] = useState<number | null>(null)

  const PER_PAGE = 24

  const filtered = useMemo(() => {
    let result = [...shares]

    if (filter === 'p1') result = result.filter(s => s.team === 'P1')
    else if (filter === 'p2') result = result.filter(s => s.team === 'P2')
    else if (filter === 'mine') result = result.filter(s => s.owner === wallet.address)
    else if (filter === 'trending') result = result.filter(s => s.change24h > 5)

    if (search) result = result.filter(s =>
      String(s.id).includes(search) || s.owner.toLowerCase().includes(search.toLowerCase())
    )

    if (sort === 'price-asc') result.sort((a, b) => a.price - b.price)
    else if (sort === 'price-desc') result.sort((a, b) => b.price - a.price)
    else if (sort === 'change-asc') result.sort((a, b) => a.change24h - b.change24h)
    else if (sort === 'change-desc') result.sort((a, b) => b.change24h - a.change24h)
    else if (sort === 'volume') result.sort((a, b) => b.volume24h - a.volume24h)

    return result
  }, [shares, filter, sort, search, wallet.address])

  const paged = filtered.slice(page * PER_PAGE, (page + 1) * PER_PAGE)
  const totalPages = Math.ceil(filtered.length / PER_PAGE)

  const handleBuy = (id: number) => {
    const share = shares.find(s => s.id === id)
    if (share) { setSplitAmt(share.price); buyShare(id) }
  }

  const handleSell = (id: number) => { sellShare(id) }

  const handleSwap = (id: number) => {
    const share = shares.find(s => s.id === id)
    const isOwned = share?.owner === wallet.address
    if (isOwned) {
      const target = shares.find(s => s.owner !== wallet.address && s.id !== id)
      if (target) { setSplitAmt(share!.price * 0.15); swapShares(id, target.id) }
    } else {
      const myShare = shares.find(s => s.owner === wallet.address)
      if (myShare) { setSplitAmt(share!.price * 0.15); swapShares(myShare.id, id) }
    }
  }

  const totalVolume = shares.reduce((a, s) => a + s.volume24h, 0)
  const avgPrice = (shares.reduce((a, s) => a + s.price, 0) / shares.length).toFixed(2)
  const gainers = shares.filter(s => s.change24h > 0).length

  return (
    <>
      <AnimatePresence>
        {splitAmt && <SplitVisualizer amount={splitAmt} onClose={() => setSplitAmt(null)} />}
      </AnimatePresence>

      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Header */}
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="mb-6">
          <p className="font-display text-[10px] tracking-widest text-indigo-500 uppercase mb-1">Exchange</p>
          <h1 className="font-display text-2xl font-bold text-white">Share Marketplace</h1>
        </motion.div>

        {/* Market stats */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6"
        >
          {[
            { label: 'Total Shares', value: '500', sub: 'in this view' },
            { label: 'Avg Price', value: `$${avgPrice}`, sub: 'USDC' },
            { label: '24h Volume', value: `$${(totalVolume/1000).toFixed(0)}K`, sub: 'USDC' },
            { label: 'Gainers', value: `${gainers}`, sub: `of 500 shares` },
          ].map(stat => (
            <div key={stat.label} className="glass rounded-2xl p-4 border border-white/[0.06]">
              <p className="text-[10px] font-display tracking-widest text-slate-600 uppercase mb-1">{stat.label}</p>
              <p className="font-display text-xl font-bold text-white">{stat.value}</p>
              <p className="text-xs text-slate-600 mt-0.5">{stat.sub}</p>
            </div>
          ))}
        </motion.div>

        {/* Controls */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          className="flex flex-col sm:flex-row gap-3 mb-6"
        >
          {/* Search */}
          <div className="relative flex-1 max-w-xs">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-600" />
            <input
              type="text"
              placeholder="Search by ID or owner..."
              value={search}
              onChange={e => { setSearch(e.target.value); setPage(0) }}
              className="w-full bg-navy-800 border border-white/[0.08] rounded-xl pl-9 pr-4 py-2.5 text-sm text-slate-200 placeholder-slate-700 focus:outline-none focus:border-indigo-500/40"
              style={{ backgroundColor: '#0d1526' }}
            />
          </div>

          {/* Filters */}
          <div className="flex gap-1.5 flex-wrap">
            {FILTERS.map(f => (
              <button
                key={f.id}
                onClick={() => { setFilter(f.id); setPage(0) }}
                className={`px-3 py-2 rounded-xl text-xs font-display tracking-wider uppercase transition-all
                  ${filter === f.id
                    ? 'bg-indigo-600 text-white'
                    : 'glass border border-white/[0.06] text-slate-500 hover:text-slate-300 hover:border-white/10'}`}
              >
                {f.label}
              </button>
            ))}
          </div>

          {/* Sort */}
          <div className="flex items-center gap-2 ml-auto">
            <SlidersHorizontal size={14} className="text-slate-600" />
            <select
              value={sort}
              onChange={e => setSort(e.target.value as SortType)}
              className="bg-navy-800 border border-white/[0.08] rounded-xl px-3 py-2 text-xs text-slate-300 focus:outline-none"
              style={{ backgroundColor: '#0d1526' }}
            >
              <option value="volume">Sort: Volume</option>
              <option value="price-desc">Sort: Price ↓</option>
              <option value="price-asc">Sort: Price ↑</option>
              <option value="change-desc">Sort: Gainers</option>
              <option value="change-asc">Sort: Losers</option>
            </select>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Share grid */}
          <div className="lg:col-span-3">
            {paged.length === 0 ? (
              <div className="text-center py-24 text-slate-600">
                <p className="font-display text-xs tracking-widest uppercase mb-2">No shares found</p>
                <p className="text-sm">Try a different filter or search term</p>
              </div>
            ) : (
              <motion.div
                className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-3 xl:grid-cols-4 gap-3"
                layout
              >
                <AnimatePresence mode="popLayout">
                  {paged.map((share, i) => (
                    <motion.div
                      key={share.id}
                      layout
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      transition={{ delay: i * 0.02 }}
                    >
                      <ShareCard
                        share={share}
                        isOwned={share.owner === wallet.address}
                        onBuy={() => handleBuy(share.id)}
                        onSell={() => handleSell(share.id)}
                        onSwap={() => handleSwap(share.id)}
                      />
                    </motion.div>
                  ))}
                </AnimatePresence>
              </motion.div>
            )}

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="flex items-center justify-center gap-2 mt-8">
                <button
                  onClick={() => setPage(p => Math.max(0, p - 1))}
                  disabled={page === 0}
                  className="px-4 py-2 glass rounded-xl border border-white/[0.06] text-xs text-slate-400 disabled:opacity-30 hover:border-white/10 transition-all font-display tracking-wider"
                >
                  Prev
                </button>
                <span className="font-display text-xs text-slate-600 tracking-wider px-3">
                  {page + 1} / {totalPages}
                </span>
                <button
                  onClick={() => setPage(p => Math.min(totalPages - 1, p + 1))}
                  disabled={page >= totalPages - 1}
                  className="px-4 py-2 glass rounded-xl border border-white/[0.06] text-xs text-slate-400 disabled:opacity-30 hover:border-white/10 transition-all font-display tracking-wider"
                >
                  Next
                </button>
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-4">
            <CharacterGuide
              character="trader"
              message={`${gainers} of 500 shares are gaining right now. P1 shares dominate volume this session. Watch the pot ratio — when P1 exceeds 55% total, late buyers often overcrowd.`}
            />

            {/* Top movers */}
            <div className="glass rounded-2xl p-4 border border-white/[0.06]">
              <p className="font-display text-[10px] tracking-widest text-slate-500 uppercase mb-3">Top Movers</p>
              <div className="space-y-2">
                {[...shares].sort((a, b) => Math.abs(b.change24h) - Math.abs(a.change24h)).slice(0, 5).map(s => (
                  <div key={s.id} className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className={`text-[9px] px-1.5 py-0.5 rounded font-display font-bold
                        ${s.team === 'P1' ? 'bg-blue-500/15 text-blue-400' : 'bg-red-500/15 text-red-400'}`}>
                        {s.team}
                      </span>
                      <span className="font-display text-xs text-slate-400">#{String(s.id).padStart(4,'0')}</span>
                    </div>
                    <div className={`flex items-center gap-1 text-xs font-semibold ${s.change24h >= 0 ? 'text-emerald-400' : 'text-red-400'}`}>
                      {s.change24h >= 0 ? <TrendingUp size={10} /> : <TrendingDown size={10} />}
                      {s.change24h >= 0 ? '+' : ''}{s.change24h.toFixed(1)}%
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Filter summary */}
            <div className="glass rounded-2xl p-4 border border-white/[0.06]">
              <p className="font-display text-[10px] tracking-widest text-slate-500 uppercase mb-3">Showing</p>
              <p className="font-display text-2xl font-bold text-white">{filtered.length}</p>
              <p className="text-xs text-slate-600 mt-1">shares match your filters</p>
              {wallet.connected && (
                <div className="mt-3 pt-3 border-t border-white/[0.05]">
                  <p className="text-xs text-slate-600">
                    You own <span className="text-emerald-400 font-semibold">
                      {shares.filter(s => s.owner === wallet.address).length}
                    </span> shares
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
