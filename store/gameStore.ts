'use client'

import { create } from 'zustand'

export type Team = 'P1' | 'P2'

export interface Share {
  id: number
  price: number
  team: Team
  owner: string
  volume24h: number
  priceHistory: number[]
  change24h: number
}

export interface FeedEvent {
  id: string
  type: 'buy' | 'sell' | 'swap' | 'referral' | 'system'
  user: string
  shareId?: number
  amount?: number
  timestamp: Date
  detail: string
}

export interface WalletState {
  connected: boolean
  address: string
  name: string
}

interface GameState {
  wallet: WalletState
  shares: Share[]
  pot1: number
  pot2: number
  totalPlayers: number
  feedEvents: FeedEvent[]
  crankFired: boolean
  crankWinner: Team | null
  settlementData: { delta: number; userPayout: number; dTotal: number } | null
  referralEarnings: number
  referredUsers: { addr: string; trades: number; earned: number }[]

  // Actions
  connectWallet: (name: string) => void
  disconnectWallet: () => void
  buyShare: (shareId: number) => void
  sellShare: (shareId: number) => void
  swapShares: (fromId: number, toId: number) => void
  addFeedEvent: (event: Omit<FeedEvent, 'id' | 'timestamp'>) => void
  simulateTick: () => void
  fireCrank: () => void
  resetCrank: () => void
}

const MOCK_USERS = [
  '0xA1B2', '0xC3D4', '0xE5F6', '0x7890',
  '0xABCD', '0xEF12', '0x3456', '0x789A',
  'Whale.sol', 'DegenKing', 'CryptoFox', 'P1Maxi',
]

const USER_NAMES = [
  'Whale.sol', 'DegenKing', 'CryptoFox', 'P1Maxi',
  'P2Believer', 'TradeBot99', 'HodlerX', 'FlipKing',
  'ReturnChaser', 'AlphaSeeker',
]

function generateShares(): Share[] {
  return Array.from({ length: 500 }, (_, i) => {
    const basePrice = 10 + Math.random() * 90
    const history = Array.from({ length: 12 }, (_, j) =>
      basePrice * (0.85 + Math.random() * 0.3)
    )
    const change = ((history[11] - history[0]) / history[0]) * 100
    return {
      id: i + 1,
      price: +basePrice.toFixed(2),
      team: i % 2 === 0 ? 'P1' : 'P2',
      owner: MOCK_USERS[Math.floor(Math.random() * MOCK_USERS.length)],
      volume24h: +(Math.random() * 5000).toFixed(0),
      priceHistory: history.map(p => +p.toFixed(2)),
      change24h: +change.toFixed(2),
    }
  })
}

function generateId() {
  return Math.random().toString(36).slice(2, 10)
}

const initialShares = generateShares()

const INITIAL_REFERRED = [
  { addr: '0xF1A2', trades: 14, earned: 4.28 },
  { addr: 'DegenKing', trades: 22, earned: 6.60 },
  { addr: '0xB3C4', trades: 7, earned: 2.10 },
]

export const useGameStore = create<GameState>((set, get) => ({
  wallet: { connected: false, address: '', name: '' },
  shares: initialShares,
  pot1: 18420.5,
  pot2: 14830.25,
  totalPlayers: 847,
  feedEvents: [
    {
      id: '1', type: 'buy', user: 'Whale.sol', shareId: 42, amount: 82.5,
      timestamp: new Date(Date.now() - 12000),
      detail: 'Whale.sol bought Share #0042 for $82.50',
    },
    {
      id: '2', type: 'swap', user: 'CryptoFox', shareId: 128,
      timestamp: new Date(Date.now() - 28000),
      detail: 'CryptoFox swapped Share #0128 ↔ #0214',
    },
    {
      id: '3', type: 'buy', user: 'P1Maxi', shareId: 7, amount: 45.0,
      timestamp: new Date(Date.now() - 45000),
      detail: 'P1Maxi bought Share #0007 for $45.00',
    },
    {
      id: '4', type: 'referral', user: 'FlipKing',
      timestamp: new Date(Date.now() - 60000),
      detail: 'FlipKing earned $1.24 referral commission',
    },
    {
      id: '5', type: 'buy', user: 'HodlerX', shareId: 303, amount: 67.8,
      timestamp: new Date(Date.now() - 90000),
      detail: 'HodlerX bought Share #0303 for $67.80',
    },
  ],
  crankFired: false,
  crankWinner: null,
  settlementData: null,
  referralEarnings: 12.86,
  referredUsers: INITIAL_REFERRED,

  connectWallet: (name: string) => {
    const addr = '0x' + name.slice(0, 2).toUpperCase().padEnd(2, '0') +
      Math.random().toString(16).slice(2, 6).toUpperCase()
    set(state => ({
      wallet: { connected: true, address: addr, name },
      shares: state.shares.map((s, i) =>
        i < 4 ? { ...s, owner: addr } : s
      ),
    }))
    get().addFeedEvent({
      type: 'system',
      user: name,
      detail: `${name} joined the game`,
    })
  },

  disconnectWallet: () => {
    set({ wallet: { connected: false, address: '', name: '' } })
  },

  buyShare: (shareId: number) => {
    const state = get()
    if (!state.wallet.connected) return
    const share = state.shares.find(s => s.id === shareId)
    if (!share || share.owner === state.wallet.address) return

    const price = share.price
    const potContrib = price * 0.35

    set(s => ({
      shares: s.shares.map(sh =>
        sh.id === shareId ? { ...sh, owner: s.wallet.address } : sh
      ),
      pot1: share.team === 'P1' ? s.pot1 + potContrib * 0.6 : s.pot1 + potContrib * 0.4,
      pot2: share.team === 'P2' ? s.pot2 + potContrib * 0.6 : s.pot2 + potContrib * 0.4,
    }))

    get().addFeedEvent({
      type: 'buy',
      user: state.wallet.name || state.wallet.address,
      shareId,
      amount: price,
      detail: `${state.wallet.name || state.wallet.address} bought Share #${String(shareId).padStart(4,'0')} for $${price.toFixed(2)}`,
    })
  },

  sellShare: (shareId: number) => {
    const state = get()
    if (!state.wallet.connected) return
    const share = state.shares.find(s => s.id === shareId)
    if (!share || share.owner !== state.wallet.address) return

    const price = share.price
    const potContrib = price * 0.35

    set(s => ({
      shares: s.shares.map(sh =>
        sh.id === shareId
          ? { ...sh, owner: MOCK_USERS[Math.floor(Math.random() * MOCK_USERS.length)] }
          : sh
      ),
      pot1: s.pot1 + potContrib * 0.5,
      pot2: s.pot2 + potContrib * 0.5,
    }))

    get().addFeedEvent({
      type: 'sell',
      user: state.wallet.name || state.wallet.address,
      shareId,
      amount: price,
      detail: `${state.wallet.name || state.wallet.address} sold Share #${String(shareId).padStart(4,'0')} for $${price.toFixed(2)}`,
    })
  },

  swapShares: (fromId: number, toId: number) => {
    const state = get()
    if (!state.wallet.connected) return

    const fromShare = state.shares.find(s => s.id === fromId)
    if (!fromShare) return
    const fee = fromShare.price * 0.15

    set(s => ({
      shares: s.shares.map(sh => {
        if (sh.id === fromId) return { ...sh, owner: MOCK_USERS[0] }
        if (sh.id === toId) return { ...sh, owner: s.wallet.address }
        return sh
      }),
      pot1: s.pot1 + fee * 0.5,
      pot2: s.pot2 + fee * 0.5,
    }))

    get().addFeedEvent({
      type: 'swap',
      user: state.wallet.name || state.wallet.address,
      shareId: fromId,
      detail: `${state.wallet.name || state.wallet.address} swapped #${String(fromId).padStart(4,'0')} ↔ #${String(toId).padStart(4,'0')}`,
    })
  },

  addFeedEvent: (event) => {
    const full: FeedEvent = { ...event, id: generateId(), timestamp: new Date() }
    set(s => ({
      feedEvents: [full, ...s.feedEvents].slice(0, 40),
    }))
  },

  simulateTick: () => {
    const state = get()
    const randomShare = state.shares[Math.floor(Math.random() * state.shares.length)]
    const user = USER_NAMES[Math.floor(Math.random() * USER_NAMES.length)]
    const types = ['buy', 'swap', 'buy', 'buy', 'referral'] as const
    const type = types[Math.floor(Math.random() * types.length)]
    const price = randomShare.price
    const potAdd = price * 0.35

    // Price drift
    const newShares = state.shares.map(s => {
      if (Math.random() > 0.97) {
        const drift = (Math.random() - 0.48) * 4
        const newPrice = Math.max(5, +(s.price + drift).toFixed(2))
        const newHistory = [...s.priceHistory.slice(1), newPrice]
        const change = +((newHistory[11] - newHistory[0]) / newHistory[0] * 100).toFixed(2)
        return { ...s, price: newPrice, priceHistory: newHistory, change24h: change }
      }
      return s
    })

    const detail = type === 'buy'
      ? `${user} bought Share #${String(randomShare.id).padStart(4,'0')} for $${price.toFixed(2)}`
      : type === 'swap'
        ? `${user} swapped #${String(randomShare.id).padStart(4,'0')} ↔ #${String(Math.floor(Math.random()*500+1)).padStart(4,'0')}`
        : `${user} earned $${(price * 0.02).toFixed(2)} referral commission`

    set(s => ({
      shares: newShares,
      pot1: +(s.pot1 + (randomShare.team === 'P1' ? potAdd * 0.7 : potAdd * 0.3)).toFixed(2),
      pot2: +(s.pot2 + (randomShare.team === 'P2' ? potAdd * 0.7 : potAdd * 0.3)).toFixed(2),
      feedEvents: [
        { id: generateId(), type, user, shareId: randomShare.id, amount: price, timestamp: new Date(), detail },
        ...s.feedEvents,
      ].slice(0, 40),
      totalPlayers: s.totalPlayers + (Math.random() > 0.7 ? 1 : 0),
    }))
  },

  fireCrank: () => {
    const { pot1, pot2, wallet, shares } = get()
    const winner: Team = pot1 >= pot2 ? 'P1' : 'P2'
    const winning = Math.max(pot1, pot2)
    const losing = Math.min(pot1, pot2)
    const dTotal = winning + losing * 0.8
    const delta = dTotal / 10000
    const myShares = wallet.connected
      ? shares.filter(s => s.owner === wallet.address).length
      : 0
    const userPayout = myShares * delta

    set({
      crankFired: true,
      crankWinner: winner,
      settlementData: {
        delta: +delta.toFixed(4),
        userPayout: +userPayout.toFixed(4),
        dTotal: +dTotal.toFixed(2),
      },
    })
  },

  resetCrank: () => {
    set({
      crankFired: false,
      crankWinner: null,
      settlementData: null,
      pot1: 18420.5,
      pot2: 14830.25,
      shares: generateShares(),
    })
  },
}))
