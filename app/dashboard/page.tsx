'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { useGameStore } from '@/store/gameStore'
import PotCard from '@/components/ui/PotCard'
import StatCard from '@/components/ui/StatCard'
import TradePanel from '@/components/ui/TradePanel'
import ActivityFeed from '@/components/ui/ActivityFeed'
import CharacterGuide from '@/components/ui/CharacterGuide'
import AnimatedCounter from '@/components/ui/AnimatedCounter'
import Link from 'next/link'
import { Wallet, TrendingUp, Coins, Users, Gift, Zap, ArrowRight, Timer } from 'lucide-react'

function CountdownTimer() {
  const [secs, setSecs] = useState(14400)
  const h = String(Math.floor(secs / 3600)).padStart(2, '0')
  const m = String(Math.floor((secs % 3600) / 60)).padStart(2, '0')
  const s = String(secs % 60).padStart(2, '0')

  return (
    <div className="glass rounded-2xl p-5 border border-amber-500/20 glow-gold relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none"
        style={{ background: 'radial-gradient(ellipse at 50% 0%, rgba(245,158,11,0.06), transparent 70%)' }}
      />
      <div className="flex items-center gap-2 mb-3">
        <Timer size={14} className="text-amber-400" />
        <span className="font-display text-[10px] tracking-widest text-amber-500 uppercase">Crank Fires In</span>
      </div>
      <div className="font-display text-3xl font-black tracking-widest text-amber-400 text-glow-gold">
        {h}:{m}:{s}
      </div>
      <Link href="/crank" className="flex items-center gap-1 text-xs text-amber-600 hover:text-amber-400 mt-2 transition-colors">
        <span>Go to settlement</span>
        <ArrowRight size={10} />
      </Link>
    </div>
  )
}

function WalletPanel() {
  const { wallet, shares } = useGameStore()
  const myShares = wallet.connected ? shares.filter(s => s.owner === wallet.address) : []
  const totalValue = myShares.reduce((a, s) => a + s.price, 0)
  const p1Shares = myShares.filter(s => s.team === 'P1').length
  const p2Shares = myShares.filter(s => s.team === 'P2').length

  if (!wallet.connected) {
    return (
      <div className="glass rounded-2xl p-6 border border-white/[0.06] text-center">
        <div className="w-12 h-12 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center mx-auto mb-4">
          <Wallet size={20} className="text-indigo-400" />
        </div>
        <p className="font-display text-xs tracking-widest text-slate-400 uppercase mb-1">No Wallet</p>
        <p className="text-xs text-slate-600 mb-4">Connect to see your portfolio</p>
        <p className="text-xs text-slate-600">Use the Connect button in the nav ↗</p>
      </div>
    )
  }

  return (
    <div className="glass rounded-2xl p-5 border border-emerald-500/20">
      <div className="flex items-center gap-3 mb-4 pb-4 border-b border-white/[0.05]">
        <div className="w-9 h-9 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center">
          <div className="w-2 h-2 rounded-full bg-emerald-400" />
        </div>
        <div>
          <p className="font-display text-xs text-emerald-400 tracking-wider">{wallet.name}</p>
          <p className="text-[10px] text-slate-600 font-mono">{wallet.address}</p>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3 mb-4">
        <div className="bg-white/[0.03] rounded-xl p-3">
          <p className="text-[10px] text-slate-600 uppercase tracking-wider mb-1">Shares</p>
          <p className="font-display text-xl font-bold text-white">{myShares.length}</p>
        </div>
        <div className="bg-white/[0.03] rounded-xl p-3">
          <p className="text-[10px] text-slate-600 uppercase tracking-wider mb-1">Value</p>
          <p className="font-display text-xl font-bold text-emerald-400">
            <AnimatedCounter value={totalValue} prefix="$" decimals={2} />
          </p>
        </div>
      </div>

      <div className="flex gap-2">
        <div className="flex-1 bg-blue-500/10 border border-blue-500/20 rounded-xl p-2 text-center">
          <p className="font-display text-sm font-bold text-blue-400">{p1Shares}</p>
          <p className="text-[9px] text-blue-600 uppercase tracking-wider">P1 shares</p>
        </div>
        <div className="flex-1 bg-red-500/10 border border-red-500/20 rounded-xl p-2 text-center">
          <p className="font-display text-sm font-bold text-red-400">{p2Shares}</p>
          <p className="text-[9px] text-red-600 uppercase tracking-wider">P2 shares</p>
        </div>
      </div>
    </div>
  )
}

export default function DashboardPage() {
  const { pot1, pot2, shares, wallet, totalPlayers, referralEarnings } = useGameStore()
  const totalPot = pot1 + pot2
  const myShares = wallet.connected ? shares.filter(s => s.owner === wallet.address) : []
  const p1ShareCount = shares.filter(s => s.team === 'P1').length
  const p2ShareCount = shares.filter(s => s.team === 'P2').length

  const delta = (totalPot * 0.9) / 10000
  const estimatedPayout = myShares.length * delta

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      {/* Page header */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <p className="font-display text-[10px] tracking-widest text-indigo-500 uppercase mb-1">Game Dashboard</p>
        <h1 className="font-display text-2xl font-bold text-white">Live Arena</h1>
      </motion.div>

      {/* Top stat strip */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6"
      >
        <StatCard label="Total Pot" value={totalPot} prefix="$" decimals={2} icon={Coins} accent="gold" />
        <StatCard label="Active Players" value={totalPlayers} icon={Users} accent="indigo" />
        <StatCard label="Est. Dividend" value={delta} prefix="$" decimals={4} subLabel="per share" icon={TrendingUp} accent="green" />
        <StatCard label="Referral Earned" value={referralEarnings} prefix="$" decimals={2} icon={Gift} accent="blue" />
      </motion.div>

      {/* Main grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

        {/* Left col */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.15 }}
          className="space-y-4"
        >
          <WalletPanel />
          <CountdownTimer />

          {wallet.connected && myShares.length > 0 && (
            <div className="glass rounded-2xl p-5 border border-indigo-500/20">
              <p className="font-display text-[10px] tracking-widest text-slate-500 uppercase mb-3">Your Est. Payout</p>
              <p className="font-display text-3xl font-bold text-indigo-400">
                <AnimatedCounter value={estimatedPayout} prefix="$" decimals={4} />
              </p>
              <p className="text-xs text-slate-600 mt-1">{myShares.length} shares × ${delta.toFixed(4)}/share</p>
            </div>
          )}

          <CharacterGuide
            character="operator"
            message="All fund movements are enforced by the on-chain program. The pot is a PDA vault — no one can withdraw until The Crank executes settlement."
          />
        </motion.div>

        {/* Center col */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="space-y-4"
        >
          {/* Pots */}
          <div>
            <p className="font-display text-[10px] tracking-widest text-slate-600 uppercase mb-3">Live Pots</p>
            <div className="space-y-3">
              <PotCard team="P1" value={pot1} totalValue={totalPot} shareCount={p1ShareCount} large />
              <PotCard team="P2" value={pot2} totalValue={totalPot} shareCount={p2ShareCount} large />
            </div>
          </div>

          {/* Trade Panel */}
          <div>
            <p className="font-display text-[10px] tracking-widest text-slate-600 uppercase mb-3">Trade</p>
            <TradePanel />
          </div>
        </motion.div>

        {/* Right col */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.25 }}
          className="space-y-4"
        >
          <div>
            <p className="font-display text-[10px] tracking-widest text-slate-600 uppercase mb-3">Activity</p>
            <ActivityFeed />
          </div>

          <CharacterGuide
            character="trader"
            message="P1 is up 24% vs P2 this session. Consider positioning before The Crank — timing your entry relative to the pot ratio is the key edge."
          />

          <Link href="/market">
            <motion.div
              whileHover={{ scale: 1.02 }}
              className="glass rounded-2xl p-4 border border-indigo-500/20 cursor-pointer flex items-center justify-between"
            >
              <div>
                <p className="font-display text-xs text-indigo-400 tracking-widest uppercase">Browse Market</p>
                <p className="text-xs text-slate-600 mt-1">500 shares available</p>
              </div>
              <ArrowRight size={16} className="text-indigo-500" />
            </motion.div>
          </Link>
        </motion.div>
      </div>
    </div>
  )
}
