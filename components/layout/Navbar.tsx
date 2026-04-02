'use client'

import { useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import { useGameStore } from '@/store/gameStore'
import { Wallet, ChevronDown, LogOut, Zap } from 'lucide-react'

function WalletModal({ onConnect, onClose }: { onConnect: (name: string) => void; onClose: () => void }) {
  const [name, setName] = useState('')
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0, y: 16 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.9, opacity: 0 }}
        transition={{ type: 'spring' as const, stiffness: 300, damping: 25 }}
        className="glass rounded-3xl p-8 w-full max-w-sm border border-indigo-500/20"
        onClick={e => e.stopPropagation()}
      >
        <div className="text-center mb-6">
          <div className="w-14 h-14 rounded-2xl bg-indigo-600/20 border border-indigo-500/30 flex items-center justify-center mx-auto mb-4">
            <Wallet size={24} className="text-indigo-400" />
          </div>
          <h2 className="font-display text-sm tracking-widest text-white uppercase mb-1">Connect Wallet</h2>
          <p className="text-xs text-slate-500">Enter your handle to enter the game</p>
        </div>

        <input
          type="text"
          placeholder="Your player handle..."
          value={name}
          onChange={e => setName(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && name.trim() && onConnect(name.trim())}
          className="w-full bg-navy-800 border border-white/10 rounded-xl px-4 py-3 text-sm text-slate-200 placeholder-slate-600 focus:outline-none focus:border-indigo-500/50 mb-3"
          style={{ backgroundColor: '#0d1526' }}
          autoFocus
        />

        <button
          onClick={() => name.trim() && onConnect(name.trim())}
          disabled={!name.trim()}
          className="w-full py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 disabled:bg-white/5 disabled:text-slate-600 text-white font-display text-xs tracking-widest uppercase transition-colors"
        >
          Enter Game ⚡
        </button>
        <button
          onClick={onClose}
          className="w-full mt-2 py-2.5 rounded-xl text-slate-600 hover:text-slate-400 text-xs transition-colors"
        >
          Cancel
        </button>
      </motion.div>
    </motion.div>
  )
}

const navLinks = [
  { href: '/', label: 'Lobby' },
  { href: '/dashboard', label: 'Dashboard' },
  { href: '/market', label: 'Market' },
  { href: '/referral', label: 'Referral' },
  { href: '/crank', label: 'The Crank' },
]

export default function Navbar() {
  const pathname = usePathname()
  const { wallet, connectWallet, disconnectWallet } = useGameStore()
  const [showModal, setShowModal] = useState(false)
  const [showDropdown, setShowDropdown] = useState(false)

  return (
    <>
      <AnimatePresence>
        {showModal && (
          <WalletModal
            onConnect={name => { connectWallet(name); setShowModal(false) }}
            onClose={() => setShowModal(false)}
          />
        )}
      </AnimatePresence>

      <nav className="nav-blur border-b border-white/[0.06] sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 flex-shrink-0">
            <div className="w-7 h-7 rounded-lg bg-indigo-600 flex items-center justify-center">
              <Zap size={14} className="text-white" />
            </div>
            <span className="font-display text-sm font-bold tracking-widest text-white">
              DYCES<span className="text-indigo-400">.FUN</span>
            </span>
          </Link>

          {/* Nav links */}
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map(link => {
              const isActive = pathname === link.href
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`px-3 py-1.5 rounded-lg text-xs font-display tracking-wider uppercase transition-all relative
                    ${isActive ? 'text-white' : 'text-slate-500 hover:text-slate-300'}`}
                >
                  {link.label}
                  {isActive && (
                    <motion.div
                      layoutId="navIndicator"
                      className="absolute inset-0 bg-white/5 rounded-lg -z-10"
                    />
                  )}
                </Link>
              )
            })}
          </div>

          {/* Wallet */}
          {wallet.connected ? (
            <div className="relative">
              <button
                onClick={() => setShowDropdown(!showDropdown)}
                className="flex items-center gap-2 glass rounded-xl px-3 py-1.5 border border-emerald-500/20 hover:border-emerald-500/40 transition-all"
              >
                <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span className="font-display text-xs text-emerald-400 tracking-wider">{wallet.address}</span>
                <ChevronDown size={12} className="text-slate-500" />
              </button>
              <AnimatePresence>
                {showDropdown && (
                  <motion.div
                    initial={{ opacity: 0, y: 8, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 8, scale: 0.95 }}
                    className="absolute right-0 top-full mt-2 glass rounded-xl border border-white/10 overflow-hidden w-48"
                  >
                    <div className="p-3 border-b border-white/5">
                      <p className="text-xs text-slate-400 font-display">{wallet.name}</p>
                      <p className="text-[10px] text-slate-600 mt-0.5">{wallet.address}</p>
                    </div>
                    <button
                      onClick={() => { disconnectWallet(); setShowDropdown(false) }}
                      className="w-full flex items-center gap-2 px-3 py-2.5 text-xs text-red-400 hover:bg-red-500/10 transition-colors"
                    >
                      <LogOut size={12} />
                      Disconnect
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ) : (
            <button
              onClick={() => setShowModal(true)}
              className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-500 text-white font-display text-xs tracking-widest uppercase px-4 py-2 rounded-xl transition-colors"
            >
              <Wallet size={12} />
              Connect
            </button>
          )}
        </div>
      </nav>
    </>
  )
}
