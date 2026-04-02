'use client'

import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useGameStore } from '@/store/gameStore'
import AnimatedCounter from '@/components/ui/AnimatedCounter'
import Link from 'next/link'
import { Zap, Trophy, RotateCcw, ArrowRight } from 'lucide-react'

function Confetti() {
  const pieces = Array.from({ length: 60 }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    color: ['#6366f1', '#3b82f6', '#f59e0b', '#10b981', '#ef4444', '#8b5cf6'][Math.floor(Math.random() * 6)],
    size: Math.random() * 8 + 4,
    duration: Math.random() * 3 + 2,
    delay: Math.random() * 2,
    rotation: Math.random() * 360,
  }))

  return (
    <div className="fixed inset-0 pointer-events-none z-30 overflow-hidden">
      {pieces.map(p => (
        <motion.div
          key={p.id}
          className="absolute rounded-sm"
          style={{
            left: `${p.x}%`,
            top: -20,
            width: p.size,
            height: p.size,
            background: p.color,
            rotate: p.rotation,
          }}
          animate={{
            y: ['0vh', '110vh'],
            rotate: [p.rotation, p.rotation + 720],
            opacity: [1, 1, 0],
          }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            ease: 'linear',
          }}
        />
      ))}
    </div>
  )
}

function CountdownSequence({ onComplete }: { onComplete: () => void }) {
  const [count, setCount] = useState(3)

  useEffect(() => {
    if (count <= 0) { onComplete(); return }
    const t = setTimeout(() => setCount(c => c - 1), 900)
    return () => clearTimeout(t)
  }, [count, onComplete])

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-40 flex items-center justify-center">
      <AnimatePresence mode="wait">
        <motion.div
          key={count}
          initial={{ scale: 2, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.5, opacity: 0 }}
          transition={{ duration: 0.4 }}
          className="text-center"
        >
          {count > 0 ? (
            <p className="font-display text-[160px] font-black text-white leading-none"
              style={{ textShadow: '0 0 60px rgba(99,102,241,0.8)' }}>
              {count}
            </p>
          ) : (
            <motion.div
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
            >
              <p className="font-display text-6xl font-black text-amber-400"
                style={{ textShadow: '0 0 40px rgba(245,158,11,0.8)' }}>
                ⚡ CRANK!
              </p>
            </motion.div>
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  )
}

function SettlementReveal() {
  const { pot1, pot2, wallet, shares, settlementData, crankWinner, resetCrank } = useGameStore()
  const myShares = wallet.connected ? shares.filter(s => s.owner === wallet.address) : []
  const isP1Winner = crankWinner === 'P1'
  const winning = Math.max(pot1, pot2)
  const losing = Math.min(pot1, pot2)
  const { delta = 0, userPayout = 0, dTotal = 0 } = settlementData || {}

  const winColor = isP1Winner ? 'text-blue-400' : 'text-red-400'
  const winGlow = isP1Winner ? 'glow-blue' : 'glow-red'
  const winBorder = isP1Winner ? 'border-blue-500/30' : 'border-red-500/30'
  const winBg = isP1Winner ? 'bg-blue-500/10' : 'bg-red-500/10'

  return (
    <div className="relative min-h-screen flex flex-col items-center justify-center px-4 py-16 crank-bg">
      <AnimatePresence>{settlementData && <Confetti />}</AnimatePresence>

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ type: 'spring', stiffness: 80, damping: 18 }}
        className="max-w-2xl w-full mx-auto text-center"
      >
        {/* Winner badge */}
        <motion.div
          initial={{ scale: 0, rotate: -10 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
          className="mb-8"
        >
          <div className={`inline-flex items-center gap-3 glass rounded-full px-6 py-3 border ${winBorder} ${winGlow}`}>
            <Trophy size={20} className={winColor} />
            <span className={`font-display text-lg font-bold tracking-widest uppercase ${winColor}`}>
              Team {crankWinner} Wins
            </span>
            <Trophy size={20} className={winColor} />
          </div>
        </motion.div>

        {/* Big delta */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="mb-10"
        >
          <p className="font-display text-[10px] tracking-widest text-slate-500 uppercase mb-3">Dividend Per Share</p>
          <p className="font-display text-7xl font-black text-emerald-400 mb-2"
            style={{ textShadow: '0 0 40px rgba(16,185,129,0.5)' }}>
            $<AnimatedCounter value={delta} decimals={4} duration={2000} />
          </p>
          <p className="text-slate-500 text-sm">USDC per share</p>
        </motion.div>

        {/* Math breakdown */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="glass rounded-3xl p-6 border border-white/[0.06] mb-6 text-left"
        >
          <p className="font-display text-[10px] tracking-widest text-slate-500 uppercase mb-5 text-center">Settlement Math</p>

          <div className="space-y-4">
            {[
              {
                label: `Winning Pot (${crankWinner})`,
                value: `$${winning.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`,
                color: winColor,
                sub: 'Full amount retained',
              },
              {
                label: `Losing Pot (${isP1Winner ? 'P2' : 'P1'}) × 80%`,
                value: `$${(losing * 0.8).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`,
                color: 'text-amber-400',
                sub: '20% penalty applied',
              },
              {
                label: 'Total Distributable',
                value: `$${dTotal.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`,
                color: 'text-emerald-400',
                sub: `÷ 10,000 shares = $${delta} each`,
                divider: true,
              },
            ].map((row, i) => (
              <div key={row.label}>
                {row.divider && <div className="border-t border-white/[0.06] pt-4" />}
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-sm text-slate-300">{row.label}</p>
                    <p className="text-xs text-slate-600 mt-0.5">{row.sub}</p>
                  </div>
                  <p className={`font-display text-base font-bold ${row.color} text-right flex-shrink-0`}>{row.value}</p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* User payout */}
        {wallet.connected && myShares.length > 0 && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.9, type: 'spring', stiffness: 200 }}
            className="glass rounded-2xl p-6 border border-emerald-500/30 mb-6 glow-gold"
          >
            <p className="font-display text-[10px] tracking-widest text-emerald-500 uppercase mb-3">Your Payout</p>
            <p className="font-display text-5xl font-black text-emerald-400 mb-2"
              style={{ textShadow: '0 0 30px rgba(16,185,129,0.5)' }}>
              $<AnimatedCounter value={userPayout} decimals={4} duration={2500} />
            </p>
            <p className="text-sm text-slate-500">{myShares.length} shares × ${delta} USDC</p>
          </motion.div>
        )}

        {/* Next game CTA */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="flex flex-col sm:flex-row gap-3 justify-center"
        >
          <button
            onClick={resetCrank}
            className="flex items-center justify-center gap-2 glass border border-white/10 hover:border-white/20 text-slate-300 font-display text-xs tracking-widest uppercase px-6 py-3 rounded-xl transition-all"
          >
            <RotateCcw size={14} />
            New Game
          </button>
          <Link href="/market">
            <button className="flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-500 text-white font-display text-xs tracking-widest uppercase px-6 py-3 rounded-xl transition-colors">
              <ArrowRight size={14} />
              Trade Next Round
            </button>
          </Link>
        </motion.div>
      </motion.div>
    </div>
  )
}

export default function CrankPage() {
  const { crankFired, fireCrank, pot1, pot2, wallet, shares } = useGameStore()
  const [counting, setCounting] = useState(false)

  const myShares = wallet.connected ? shares.filter(s => s.owner === wallet.address) : []
  const totalPot = pot1 + pot2
  const p1Pct = ((pot1 / totalPot) * 100).toFixed(1)
  const p2Pct = ((pot2 / totalPot) * 100).toFixed(1)

  const handleFireCrank = () => {
    setCounting(true)
  }

  const handleCountdownComplete = () => {
    setCounting(false)
    fireCrank()
  }

  if (crankFired) return <SettlementReveal />

  return (
    <div className="relative min-h-screen flex items-center justify-center px-4 crank-bg overflow-hidden">
      {counting && <CountdownSequence onComplete={handleCountdownComplete} />}

      {/* Background glow orbs */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <motion.div
          animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.6, 0.3] }}
          transition={{ duration: 4, repeat: Infinity }}
          className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full"
          style={{ background: 'radial-gradient(circle, rgba(59,130,246,0.15), transparent 70%)' }}
        />
        <motion.div
          animate={{ scale: [1, 1.15, 1], opacity: [0.3, 0.5, 0.3] }}
          transition={{ duration: 5, repeat: Infinity, delay: 1 }}
          className="absolute bottom-1/4 right-1/4 w-96 h-96 rounded-full"
          style={{ background: 'radial-gradient(circle, rgba(239,68,68,0.12), transparent 70%)' }}
        />
      </div>

      <div className="relative z-10 max-w-2xl w-full mx-auto text-center">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}>
          {/* Icon */}
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
            className="w-20 h-20 rounded-3xl bg-indigo-600/20 border border-indigo-500/30 flex items-center justify-center mx-auto mb-6"
          >
            <Zap size={36} className="text-indigo-400" />
          </motion.div>

          <p className="font-display text-[10px] tracking-widest text-indigo-500 uppercase mb-3">Settlement Event</p>
          <h1 className="font-display text-5xl sm:text-6xl font-black text-white mb-4">
            THE CRANK
          </h1>
          <p className="text-slate-400 mb-10 max-w-md mx-auto">
            When fired, the winning pot takes everything. The losing pot gets an 80% contribution applied. Dividends are distributed to all 10,000 share holders.
          </p>

          {/* Pot battle display */}
          <div className="glass rounded-3xl p-6 border border-white/[0.06] mb-8">
            <div className="grid grid-cols-2 gap-6 mb-6">
              <div className="text-center">
                <motion.div
                  animate={{ opacity: [0.7, 1, 0.7] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  <p className="font-display text-3xl font-bold text-blue-400 text-glow-blue">
                    ${pot1.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                  </p>
                </motion.div>
                <p className="font-display text-xs text-blue-500 tracking-widest uppercase mt-2">Team P1 · {p1Pct}%</p>
              </div>
              <div className="text-center">
                <motion.div
                  animate={{ opacity: [0.7, 1, 0.7] }}
                  transition={{ duration: 2.3, repeat: Infinity }}
                >
                  <p className="font-display text-3xl font-bold text-red-400 text-glow-red">
                    ${pot2.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                  </p>
                </motion.div>
                <p className="font-display text-xs text-red-500 tracking-widest uppercase mt-2">Team P2 · {p2Pct}%</p>
              </div>
            </div>

            {/* Battle bar */}
            <div className="flex h-3 rounded-full overflow-hidden gap-px">
              <motion.div
                className="bg-gradient-to-r from-blue-700 to-blue-400 rounded-l-full"
                animate={{ width: `${p1Pct}%` }}
                transition={{ duration: 2, ease: 'easeInOut' }}
              />
              <div className="bg-gradient-to-r from-red-400 to-red-700 rounded-r-full flex-1" />
            </div>
          </div>

          {/* User position */}
          {wallet.connected && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="glass rounded-2xl p-4 border border-white/[0.06] mb-6 flex items-center justify-between"
            >
              <div>
                <p className="font-display text-[10px] text-slate-500 tracking-widest uppercase">Your Position</p>
                <p className="text-sm text-slate-300 mt-1">{myShares.length} shares · Est. ${(myShares.length * (totalPot * 0.9 / 10000)).toFixed(4)} payout</p>
              </div>
              <div className="flex gap-2">
                <span className="text-xs text-blue-400 bg-blue-500/10 border border-blue-500/20 px-2 py-1 rounded-lg font-display">
                  P1: {myShares.filter(s => s.team === 'P1').length}
                </span>
                <span className="text-xs text-red-400 bg-red-500/10 border border-red-500/20 px-2 py-1 rounded-lg font-display">
                  P2: {myShares.filter(s => s.team === 'P2').length}
                </span>
              </div>
            </motion.div>
          )}

          {/* Fire button */}
          <motion.button
            onClick={handleFireCrank}
            whileHover={{ scale: 1.04, boxShadow: '0 0 80px rgba(99,102,241,0.5)' }}
            whileTap={{ scale: 0.97 }}
            animate={{
              boxShadow: ['0 0 20px rgba(99,102,241,0.2)', '0 0 40px rgba(99,102,241,0.4)', '0 0 20px rgba(99,102,241,0.2)'],
            }}
            transition={{ boxShadow: { duration: 2, repeat: Infinity } }}
            className="inline-flex items-center gap-3 bg-indigo-600 text-white font-display text-base tracking-widest uppercase px-12 py-5 rounded-2xl"
          >
            <Zap size={20} />
            Fire The Crank
          </motion.button>

          <p className="text-xs text-slate-700 mt-4 font-display tracking-wider">
            DEMO MODE — NO REAL FUNDS
          </p>
        </motion.div>
      </div>
    </div>
  )
}
