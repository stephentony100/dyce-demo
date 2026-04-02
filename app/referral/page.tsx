'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { useGameStore } from '@/store/gameStore'
import CharacterGuide from '@/components/ui/CharacterGuide'
import AnimatedCounter from '@/components/ui/AnimatedCounter'
import StatCard from '@/components/ui/StatCard'
import { Copy, Check, Gift, Users, TrendingUp, ExternalLink, Share2 } from 'lucide-react'

function CopyButton({ text }: { text: string }) {
  const [copied, setCopied] = useState(false)
  const handleCopy = () => {
    navigator.clipboard?.writeText(text).catch(() => {})
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }
  return (
    <button
      onClick={handleCopy}
      className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-display tracking-wider uppercase transition-all
        ${copied ? 'bg-emerald-600/20 border border-emerald-500/30 text-emerald-400' : 'glass border border-white/10 text-slate-400 hover:border-white/20 hover:text-slate-200'}`}
    >
      {copied ? <Check size={12} /> : <Copy size={12} />}
      {copied ? 'Copied!' : 'Copy'}
    </button>
  )
}

export default function ReferralPage() {
  const { wallet, referralEarnings, referredUsers } = useGameStore()

  const totalVolume = referredUsers.reduce((a, u) => a + u.trades * 45, 0)
  const totalEarned = referredUsers.reduce((a, u) => a + u.earned, 0)
  const referralLink = wallet.connected
    ? `dyces.fun/ref/${wallet.address.toLowerCase()}`
    : 'dyces.fun/ref/connect-wallet'

  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      {/* Header */}
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
        <p className="font-display text-[10px] tracking-widest text-indigo-500 uppercase mb-1">Program</p>
        <h1 className="font-display text-2xl font-bold text-white">Referral Hub</h1>
      </motion.div>

      {/* Stats row */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6"
      >
        <StatCard label="Total Earned" value={totalEarned + referralEarnings} prefix="$" decimals={2} icon={Gift} accent="gold" />
        <StatCard label="Referred Users" value={referredUsers.length} icon={Users} accent="indigo" />
        <StatCard label="Volume Generated" value={totalVolume} prefix="$" decimals={0} icon={TrendingUp} accent="green" />
        <StatCard label="Commission Rate" value={2} suffix="%" decimals={0} icon={Share2} accent="blue" />
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left */}
        <div className="lg:col-span-2 space-y-5">

          {/* Referral link card */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
            className="glass rounded-2xl p-6 border border-amber-500/20 glow-gold relative overflow-hidden"
          >
            <div className="absolute inset-0 pointer-events-none"
              style={{ background: 'radial-gradient(ellipse at 30% 50%, rgba(245,158,11,0.05), transparent 60%)' }}
            />
            <div className="relative z-10">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl bg-amber-500/15 border border-amber-500/25 flex items-center justify-center">
                  <Share2 size={18} className="text-amber-400" />
                </div>
                <div>
                  <p className="font-display text-xs tracking-widest text-amber-400 uppercase">Your Referral Link</p>
                  <p className="text-xs text-slate-600 mt-0.5">Earn 2% of every trade your referrals make</p>
                </div>
              </div>

              <div className="flex items-center gap-3 bg-navy-800 rounded-xl p-3 border border-white/[0.06] mb-4" style={{ backgroundColor: '#0d1526' }}>
                <div className="flex-1 font-mono text-sm text-indigo-300 truncate">{referralLink}</div>
                <CopyButton text={referralLink} />
              </div>

              {/* How it works */}
              <div className="grid grid-cols-3 gap-3 text-center">
                {[
                  { step: '01', label: 'Share Link', desc: 'Send to friends' },
                  { step: '02', label: 'They Trade', desc: 'Any buy or swap' },
                  { step: '03', label: 'You Earn', desc: '2% commission' },
                ].map(item => (
                  <div key={item.step} className="bg-white/[0.02] rounded-xl p-3">
                    <p className="font-display text-[10px] text-amber-600 tracking-widest mb-1">{item.step}</p>
                    <p className="font-display text-xs text-white font-semibold mb-1">{item.label}</p>
                    <p className="text-[10px] text-slate-600">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Earnings breakdown */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="glass rounded-2xl border border-white/[0.06] overflow-hidden"
          >
            <div className="flex items-center justify-between px-5 py-4 border-b border-white/[0.05]">
              <p className="font-display text-[10px] tracking-widest text-slate-400 uppercase">Your Referrals</p>
              <span className="text-xs text-slate-600">{referredUsers.length} users</span>
            </div>

            <div className="divide-y divide-white/[0.04]">
              {referredUsers.map((u, i) => (
                <motion.div
                  key={u.addr}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.25 + i * 0.05 }}
                  className="flex items-center gap-4 px-5 py-4"
                >
                  {/* Avatar */}
                  <div className="w-8 h-8 rounded-xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center flex-shrink-0">
                    <span className="font-display text-xs text-indigo-400">{u.addr.slice(2, 4)}</span>
                  </div>

                  <div className="flex-1 min-w-0">
                    <p className="font-display text-xs text-slate-300 tracking-wider">{u.addr}</p>
                    <p className="text-[10px] text-slate-600 mt-0.5">{u.trades} trades executed</p>
                  </div>

                  {/* Progress bar */}
                  <div className="w-24 hidden sm:block">
                    <div className="flex justify-between text-[9px] text-slate-600 mb-1">
                      <span>Activity</span>
                      <span>{u.trades} trades</span>
                    </div>
                    <div className="h-1 rounded-full bg-white/[0.05]">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-indigo-600 to-indigo-400"
                        style={{ width: `${Math.min(100, (u.trades / 30) * 100)}%` }}
                      />
                    </div>
                  </div>

                  <div className="text-right flex-shrink-0">
                    <p className="font-display text-sm font-bold text-amber-400">
                      +${u.earned.toFixed(2)}
                    </p>
                    <div className="flex items-center justify-end gap-1 mt-0.5">
                      <div className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                      <span className="text-[10px] text-emerald-600">Active</span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Total row */}
            <div className="flex items-center justify-between px-5 py-4 bg-white/[0.02] border-t border-white/[0.06]">
              <p className="font-display text-xs text-slate-500 tracking-wider uppercase">Total Earned</p>
              <p className="font-display text-lg font-bold text-amber-400">
                <AnimatedCounter value={totalEarned + referralEarnings} prefix="$" decimals={2} />
              </p>
            </div>
          </motion.div>
        </div>

        {/* Right sidebar */}
        <div className="space-y-4">
          <CharacterGuide
            character="referrer"
            message="Referral payloads are signed by AWS KMS (HSM-backed). On-chain nonce bitmasks prevent replay attacks. Your 2% is verifiable on-chain — no one can deny you your cut."
          />

          {/* Commission explainer */}
          <motion.div
            initial={{ opacity: 0, x: 16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            className="glass rounded-2xl p-5 border border-white/[0.06]"
          >
            <p className="font-display text-[10px] tracking-widest text-slate-500 uppercase mb-4">Commission Flow</p>

            <div className="space-y-3">
              {[
                { label: 'Trade Value', value: '$100.00', color: 'text-white', pct: '100%', barW: 'w-full', barColor: 'bg-slate-600' },
                { label: 'Platform Slice', value: '$15.00', color: 'text-indigo-400', pct: '15%', barW: 'w-[15%]', barColor: 'bg-indigo-500' },
                { label: 'Your Cut', value: '$2.00', color: 'text-amber-400', pct: '2%', barW: 'w-[2%]', barColor: 'bg-amber-500' },
              ].map(row => (
                <div key={row.label}>
                  <div className="flex justify-between text-xs mb-1.5">
                    <span className="text-slate-500">{row.label}</span>
                    <span className={`font-display font-bold ${row.color}`}>{row.value}</span>
                  </div>
                  <div className="h-1.5 rounded-full bg-white/[0.04]">
                    <div className={`h-full rounded-full ${row.barColor} ${row.barW} min-w-[3px]`} />
                  </div>
                </div>
              ))}
            </div>

            <p className="text-[10px] text-slate-600 mt-4 leading-relaxed">
              Of every $100 traded by your referrals, you automatically receive $2.00 USDC — from within the 15% platform slice.
            </p>
          </motion.div>

          {/* Share on socials */}
          <motion.div
            initial={{ opacity: 0, x: 16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.35 }}
            className="glass rounded-2xl p-5 border border-white/[0.06]"
          >
            <p className="font-display text-[10px] tracking-widest text-slate-500 uppercase mb-3">Share</p>
            <div className="flex gap-2">
              {['Twitter / X', 'Telegram', 'Discord'].map(s => (
                <button key={s}
                  className="flex-1 glass border border-white/[0.06] rounded-xl py-2 text-[10px] text-slate-500 hover:text-slate-300 hover:border-white/10 transition-all flex items-center justify-center gap-1"
                >
                  <ExternalLink size={10} />
                  {s.split(' ')[0]}
                </button>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  )
}
