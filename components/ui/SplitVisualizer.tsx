'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { useState } from 'react'

interface SplitVisualizerProps {
  amount: number
  onClose: () => void
}

export default function SplitVisualizer({ amount, onClose }: SplitVisualizerProps) {
  const seller = amount * 0.5
  const pot = amount * 0.35
  const platform = amount * 0.15
  const referrer = amount * 0.02
  const platformNet = amount * 0.13

  const buckets = [
    { label: 'Seller', pct: 50, value: seller, color: '#10b981', bg: 'bg-emerald-500', delay: 0.2 },
    { label: 'Pot', pct: 35, value: pot, color: '#3b82f6', bg: 'bg-blue-500', delay: 0.4 },
    { label: 'Platform', pct: 13, value: platformNet, color: '#6366f1', bg: 'bg-indigo-500', delay: 0.6 },
    { label: 'Referrer', pct: 2, value: referrer, color: '#f59e0b', bg: 'bg-amber-500', delay: 0.8 },
  ]

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.85, opacity: 0, y: 20 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.85, opacity: 0 }}
        transition={{ type: 'spring' as const, stiffness: 300, damping: 25 }}
        className="glass rounded-3xl p-8 w-full max-w-md border border-indigo-500/20"
        onClick={e => e.stopPropagation()}
      >
        {/* Header */}
        <div className="text-center mb-6">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.1, type: 'spring' as const, stiffness: 400 }}
            className="w-12 h-12 rounded-full bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center mx-auto mb-3"
          >
            <span className="text-2xl">⚡</span>
          </motion.div>
          <h3 className="font-display text-sm tracking-widest text-slate-300 uppercase">Trade Executed</h3>
          <p className="font-display text-3xl font-bold text-white mt-1">
            ${amount.toFixed(2)} <span className="text-slate-500 text-lg font-normal">USDC</span>
          </p>
        </div>

        {/* Visual bar */}
        <div className="flex h-3 rounded-full overflow-hidden mb-2 gap-px">
          {[
            { w: '50%', color: 'bg-emerald-500' },
            { w: '35%', color: 'bg-blue-500' },
            { w: '13%', color: 'bg-indigo-500' },
            { w: '2%', color: 'bg-amber-500' },
          ].map((seg, i) => (
            <motion.div
              key={i}
              className={`${seg.color} h-full`}
              style={{ width: seg.w }}
              initial={{ scaleX: 0, originX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ delay: 0.15 + i * 0.08, duration: 0.4 }}
            />
          ))}
        </div>

        {/* Buckets */}
        <div className="space-y-3 mt-5">
          {buckets.map((b, i) => (
            <motion.div
              key={b.label}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: b.delay }}
              className="flex items-center gap-3"
            >
              <div className={`w-2 h-2 rounded-full ${b.bg}`} style={{ boxShadow: `0 0 6px ${b.color}` }} />
              <div className="flex-1 flex items-center justify-between">
                <span className="text-sm text-slate-400">{b.label}</span>
                <div className="flex items-center gap-3">
                  <span className="text-xs text-slate-600">{b.pct}%</span>
                  <span className="font-display text-sm font-semibold" style={{ color: b.color }}>
                    +${b.value.toFixed(2)}
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.button
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          onClick={onClose}
          className="w-full mt-6 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-display text-xs tracking-widest uppercase transition-colors"
        >
          Continue
        </motion.button>
      </motion.div>
    </motion.div>
  )
}
