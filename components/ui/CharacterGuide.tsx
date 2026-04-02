'use client'

import { motion } from 'framer-motion'

type CharacterType = 'operator' | 'referrer' | 'trader'

const characters = {
  operator: {
    emoji: '🤖',
    name: 'The Operator',
    color: 'indigo',
    bg: 'bg-indigo-500/10',
    border: 'border-indigo-500/20',
    text: 'text-indigo-300',
    nameColor: 'text-indigo-400',
  },
  referrer: {
    emoji: '🦊',
    name: 'Rex the Referrer',
    color: 'amber',
    bg: 'bg-amber-500/10',
    border: 'border-amber-500/20',
    text: 'text-amber-200',
    nameColor: 'text-amber-400',
  },
  trader: {
    emoji: '📈',
    name: 'The Trader',
    color: 'emerald',
    bg: 'bg-emerald-500/10',
    border: 'border-emerald-500/20',
    text: 'text-emerald-200',
    nameColor: 'text-emerald-400',
  },
}

interface CharacterGuideProps {
  character: CharacterType
  message: string
  className?: string
}

export default function CharacterGuide({ character, message, className = '' }: CharacterGuideProps) {
  const cfg = characters[character]

  return (
    <motion.div
      initial={{ opacity: 0, x: -12 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ type: 'spring' as const, stiffness: 300, damping: 25 }}
      className={`flex items-start gap-3 p-4 rounded-2xl ${cfg.bg} border ${cfg.border} ${className}`}
    >
      <div className={`w-9 h-9 rounded-xl ${cfg.bg} border ${cfg.border} flex items-center justify-center flex-shrink-0 text-lg`}>
        {cfg.emoji}
      </div>
      <div>
        <p className={`font-display text-[10px] tracking-widest uppercase ${cfg.nameColor} mb-1`}>
          {cfg.name}
        </p>
        <p className={`text-xs ${cfg.text} leading-relaxed`}>{message}</p>
      </div>
    </motion.div>
  )
}
