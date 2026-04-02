'use client'

import { useEffect, useState } from 'react'
import Image from 'next/image'

function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll('.reveal')
    const io = new IntersectionObserver(
      (entries) => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible') }),
      { threshold: 0.1 }
    )
    els.forEach(el => io.observe(el))
    return () => io.disconnect()
  }, [])
}

function Nav() {
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', fn)
    return () => window.removeEventListener('scroll', fn)
  }, [])
  return (
    <nav style={{
      position: 'fixed', top: 0, left: 0, right: 0, zIndex: 50,
      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      padding: '24px 48px',
      transition: 'all 0.5s ease',
      background: scrolled ? 'rgba(6,6,10,0.96)' : 'transparent',
      backdropFilter: scrolled ? 'blur(12px)' : 'none',
      borderBottom: scrolled ? '1px solid rgba(201,168,76,0.1)' : 'none',
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        <div style={{ width: 28, height: 28, border: '1.5px solid #c9a84c', borderRadius: 4, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
            <rect x="1" y="1" width="5" height="5" fill="#c9a84c" />
            <rect x="8" y="1" width="5" height="5" fill="#c9a84c" opacity="0.5" />
            <rect x="1" y="8" width="5" height="5" fill="#c9a84c" opacity="0.5" />
            <rect x="8" y="8" width="5" height="5" fill="#c9a84c" />
          </svg>
        </div>
        <span style={{ fontFamily: 'Syne, sans-serif', fontWeight: 800, fontSize: 13, letterSpacing: '0.2em', color: '#f0ead8' }}>
          DYCES<span style={{ color: '#c9a84c' }}>.FUN</span>
        </span>
      </div>

      <div style={{ display: 'flex', gap: 40 }}>
        {[['The Game','#game'],['Characters','#characters'],['The Crank','#crank'],['Referral','#referral']].map(([l, h]) => (
          <a key={l} href={h} style={{ fontFamily: 'Syne, sans-serif', fontSize: 10, letterSpacing: '0.22em', textTransform: 'uppercase', color: '#b8b09a', textDecoration: 'none', transition: 'color 0.2s' }}
            onMouseEnter={e => (e.currentTarget.style.color = '#e8c878')}
            onMouseLeave={e => (e.currentTarget.style.color = '#b8b09a')}>{l}</a>
        ))}
      </div>

      <a href="/dashboard" className="btn-gold"><span>Enter Game</span></a>
    </nav>
  )
}

function Marquee({ items, dir = 'left', h = 280 }: { items: { src: string; alt: string }[]; dir?: 'left'|'right'; h?: number }) {
  const all = [...items, ...items, ...items]
  return (
    <div style={{ overflow: 'hidden', width: '100%' }}>
      <div className={`marquee-track ${dir}`} style={{ gap: 12, alignItems: 'stretch' }}>
        {all.map((img, i) => (
          <div key={i} style={{ flexShrink: 0, width: h * 1.6, height: h, position: 'relative', overflow: 'hidden' }}>
            <Image src={img.src} alt={img.alt} fill style={{ objectFit: 'cover' }} sizes="500px" />
          </div>
        ))}
      </div>
    </div>
  )
}

function CharCarousel() {
  const items = [
    { src: '/images/vault.png', name: 'VAULT', role: 'The Guardian', quote: '"Your funds are locked. Touch nothing."' },
    { src: '/images/divy.png',  name: 'DIVY',  role: 'The Dividend', quote: '"The pot\'s growing. Cha-ching."' },
    { src: '/images/rex.png',   name: 'REX',   role: 'The Referrer', quote: '"Your network is your net worth."' },
    { src: '/images/vault.png', name: 'VAULT', role: 'The Guardian', quote: '"Your funds are locked. Touch nothing."' },
    { src: '/images/divy.png',  name: 'DIVY',  role: 'The Dividend', quote: '"The pot\'s growing. Cha-ching."' },
    { src: '/images/rex.png',   name: 'REX',   role: 'The Referrer', quote: '"Your network is your net worth."' },
  ]
  return (
    <div style={{ overflow: 'hidden' }}>
      <div className="marquee-track left" style={{ gap: 20 }}>
        {items.map((c, i) => (
          <div key={i} className="char-card" style={{ flexShrink: 0, width: 300, height: 420, background: '#111118', border: '1px solid rgba(201,168,76,0.12)' }}>
            <div style={{ position: 'relative', height: '72%', overflow: 'hidden' }}>
              <Image src={c.src} alt={c.name} fill style={{ objectFit: 'cover', objectPosition: 'top center' }} sizes="300px" />
            </div>
            <div className="char-overlay">
              <p style={{ fontFamily: 'Cormorant Garamond, serif', fontStyle: 'italic', fontSize: 12, color: '#b8b09a', letterSpacing: '0.1em', marginBottom: 4 }}>{c.role}</p>
              <p style={{ fontFamily: 'Syne, sans-serif', fontWeight: 700, fontSize: 20, color: '#e8c878', letterSpacing: '0.15em' }}>{c.name}</p>
              <p style={{ fontFamily: 'Cormorant Garamond, serif', fontStyle: 'italic', fontSize: 13, color: '#b8b09a', marginTop: 8 }}>{c.quote}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

const R = { fontFamily: 'Cormorant Garamond, serif' } as const
const S = { fontFamily: 'Syne, sans-serif' } as const

export default function Page() {
  useReveal()
  const [email, setEmail] = useState('')
  const [done, setDone] = useState(false)

  const aboutImgs = [
    { src: '/images/hero-arena.png', alt: 'Trading arena' },
    { src: '/images/trading-floor.png', alt: 'Trading floor' },
    { src: '/images/p1vsp2.png', alt: 'P1 vs P2' },
  ]

  const rule = <div style={{ width: 60, height: 1, background: 'linear-gradient(90deg,transparent,#c9a84c,transparent)' }} />
  const eyebrow = (txt: string) => (
    <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 36 }}>
      {rule}
      <span style={{ ...S, fontSize: 10, letterSpacing: '0.3em', textTransform: 'uppercase' as const, color: '#c9a84c' }}>{txt}</span>
    </div>
  )

  return (
    <>
      <Nav />

      {/* ── HERO ── */}
      <section id="game" style={{ position: 'relative', minHeight: '100vh', display: 'flex', alignItems: 'flex-end', overflow: 'hidden' }}>
        {/* Video background */}
        <div style={{ position: 'absolute', inset: 0 }}>
          <video
            autoPlay
            muted
            loop
            playsInline
            style={{
              position: 'absolute', inset: 0,
              width: '100%', height: '100%',
              objectFit: 'contain', objectPosition: 'center',
            }}
          >
            <source src="/video/dyce sample 1.mp4" type="video/mp4" />
          </video>
          {/* Dark vignette so text always reads clearly over the video */}
          <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to bottom, rgba(6,6,10,0.55) 0%, rgba(6,6,10,0.15) 40%, rgba(6,6,10,0.55) 70%, #06060a 100%)' }} />
          <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to right, rgba(6,6,10,0.60) 0%, rgba(6,6,10,0.10) 55%, rgba(6,6,10,0.30) 100%)' }} />
        </div>

        <div style={{ position: 'relative', zIndex: 10, maxWidth: 1200, width: '100%', margin: '0 auto', padding: '0 48px 96px' }}>
          {/* <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 28 }}>
            {rule}
            <span style={{ ...S, fontSize: 10, letterSpacing: '0.3em', textTransform: 'uppercase', color: '#c9a84c' }}>
              High-Integrity Gaming · Solana Network
            </span>
          </div> */}

          <h1 style={{ ...R, fontSize: 'clamp(56px, 10vw, 116px)', fontWeight: 300, lineHeight: 0.9, color: '#f0ead8', marginBottom: 36, textShadow: '0 2px 32px rgba(6,6,10,0.7)' }}>
            The game<br />
            <em style={{ color: '#e8c878', fontStyle: 'italic' }}>plays for real.</em>
          </h1>

          <p style={{ ...R, fontStyle: 'italic', fontSize: 'clamp(15px, 1.8vw, 21px)', color: '#b8b09a', maxWidth: 520, lineHeight: 1.7, marginBottom: 48, fontWeight: 300, textShadow: '0 1px 12px rgba(6,6,10,0.9)' }}>
            Watch the action unfold — live, on-chain, unstoppable.{' '}
            Buy shares, fuel the pots, and claim dividends when The Crank fires.{' '}
            <em style={{ color: '#f0ead8' }}>10,000 shares. Two teams. One settlement.</em>
          </p>

          <div style={{ display: 'flex', gap: 20, flexWrap: 'wrap', alignItems: 'center' }}>
            <a href="/dashboard" className="btn-gold"><span>Enter The Game</span></a>
            <a href="#about" style={{ ...S, fontSize: 10, letterSpacing: '0.2em', textTransform: 'uppercase', color: '#b8b09a', textDecoration: 'none', borderBottom: '1px solid rgba(184,176,154,0.3)', paddingBottom: 3 }}>
              Learn More ↓
            </a>
          </div>
        </div>
      </section>

      {/* ── ABOUT ── */}
      <section id="about" style={{ background: '#06060a', paddingTop: 120 }}>
        {/* <Marquee items={aboutImgs} dir="left" h={270} /> */}

        <div style={{ maxWidth: 800, margin: '100px auto', padding: '0 48px', textAlign: 'center' }}>
          <div className="reveal" style={{ display: 'flex', justifyContent: 'center', marginBottom: 36 }}>{rule}</div>
          <h2 className="reveal" style={{ ...R, fontSize: 'clamp(36px, 5vw, 62px)', fontWeight: 300, lineHeight: 1.05, color: '#f0ead8', marginBottom: 32 }}>
            Buy shares.<br /><em style={{ color: '#e8c878' }}>Fuel the pots.</em>
          </h2>
          <p className="reveal reveal-delay-1" style={{ ...R, fontStyle: 'italic', fontSize: 'clamp(15px,1.8vw,20px)', color: '#b8b09a', lineHeight: 1.85, fontWeight: 300 }}>
            10,000 shares are issued at genesis, split between two competing pots — P1 and P2.
            Every buy, sell, and swap feeds the pot. The Crank fires when the admin triggers it.
            The winning pot pays dividends to all shareholders.
            <em style={{ color: '#f0ead8' }}> The stakes are real. The math is on-chain.</em>
          </p>
        </div>

        {/* <Marquee items={[...aboutImgs].reverse()} dir="right" h={270} /> */}
      </section>

      {/* Divider */}
      <div style={{ padding: '80px 0' }}>
        <div style={{ height: 1, background: 'linear-gradient(90deg, transparent 0%, rgba(201,168,76,0.25) 30%, rgba(201,168,76,0.25) 70%, transparent 100%)' }} />
      </div>

      {/* ── MECHANICS ── */}
      <section style={{ background: '#06060a', padding: '0 0 140px' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 48px' }}>
          <div className="reveal">{eyebrow('How it works')}</div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 80, alignItems: 'center' }}>
            <div className="reveal" style={{ position: 'relative', aspectRatio: '1/1', overflow: 'hidden' }}>
              <Image src="/images/p1vsp2.png" alt="P1 vs P2" fill style={{ objectFit: 'cover' }} sizes="600px" />
              <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: 4, background: 'linear-gradient(90deg, #2a6fd4 50%, #c23030 50%)' }} />
            </div>

            <div>
              <h2 className="reveal" style={{ ...R, fontSize: 'clamp(34px,4vw,56px)', fontWeight: 300, lineHeight: 1.05, color: '#f0ead8', marginBottom: 24 }}>
                Some clues live<br /><em style={{ color: '#e8c878' }}>in the numbers.</em>
              </h2>
              <p className="reveal reveal-delay-1" style={{ ...R, fontStyle: 'italic', fontSize: 17, color: '#b8b09a', lineHeight: 1.8, marginBottom: 48, fontWeight: 300 }}>
                Every trade executes an atomic on-chain split — instantly, no exceptions.
                The pot grows with every transaction. The Crank fires when the time comes.
              </p>

              {[
                { pct: '50%', label: 'Seller',   desc: 'Half the trade value goes directly to the seller.',      color: '#10b981' },
                { pct: '35%', label: 'The Pot',  desc: 'Grows the shared prize pool. Locked until The Crank.',    color: '#2a6fd4' },
                { pct: '15%', label: 'Platform', desc: '13% platform + 2% to your referrer, automatically.',      color: '#c9a84c' },
              ].map((row, i) => (
                <div key={row.label} className={`reveal reveal-delay-${i+1}`}
                  style={{ display: 'flex', gap: 24, paddingBottom: 28, marginBottom: 28, borderBottom: '1px solid rgba(240,234,216,0.06)' }}>
                  <span style={{ ...R, fontSize: 42, fontWeight: 300, color: row.color, lineHeight: 1, flexShrink: 0 }}>{row.pct}</span>
                  <div>
                    <p style={{ ...S, fontSize: 10, letterSpacing: '0.22em', textTransform: 'uppercase', color: row.color, marginBottom: 6, fontWeight: 600 }}>{row.label}</p>
                    <p style={{ ...R, fontStyle: 'italic', fontSize: 15, color: '#b8b09a', lineHeight: 1.65, fontWeight: 300 }}>{row.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── CHARACTERS ── */}
      <section id="characters" style={{ background: '#0c0c10', padding: '120px 0 80px' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 48px', marginBottom: 60 }}>
          <div className="reveal">{eyebrow('The Characters')}</div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 40, alignItems: 'start' }}>
            <h2 className="reveal" style={{ ...R, fontSize: 'clamp(34px,4vw,56px)', fontWeight: 300, lineHeight: 1.05, color: '#f0ead8' }}>
              Meet the crew<br /><em style={{ color: '#e8c878' }}>behind the game.</em>
            </h2>
            <p className="reveal reveal-delay-1" style={{ ...R, fontStyle: 'italic', fontSize: 17, color: '#b8b09a', lineHeight: 1.8, fontWeight: 300, paddingTop: 8 }}>
              VAULT keeps your funds safe. DIVY celebrates every dividend. REX turns your
              referrals into income. Three mascots. One universe.
            </p>
          </div>
        </div>

        <CharCarousel />

        <div style={{ maxWidth: 1200, margin: '60px auto 0', padding: '0 48px' }}>
          <div className="reveal" style={{ position: 'relative', height: 460, overflow: 'hidden' }}>
            <Image src="/images/group-shot.png" alt="VAULT, DIVY, REX" fill style={{ objectFit: 'cover', objectPosition: 'center 18%' }} sizes="1200px" />
            <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(6,6,10,0.88) 0%, transparent 55%)' }} />
            <div style={{ position: 'absolute', bottom: 36, left: 48 }}>
              <p style={{ ...S, fontSize: 10, color: '#c9a84c', letterSpacing: '0.3em', textTransform: 'uppercase', marginBottom: 8 }}>The Full Roster</p>
              <p style={{ ...R, fontSize: 30, color: '#f0ead8', fontWeight: 300, letterSpacing: '0.06em' }}>VAULT · DIVY · REX</p>
            </div>
          </div>
        </div>
      </section>

      {/* Divider */}
      <div style={{ padding: '80px 0 0' }}>
        <div style={{ height: 1, background: 'linear-gradient(90deg, transparent 0%, rgba(201,168,76,0.25) 30%, rgba(201,168,76,0.25) 70%, transparent 100%)' }} />
      </div>

      {/* ── THE CRANK ── */}
      <section id="crank" style={{ background: '#06060a', padding: '120px 0 140px' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 48px' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 80, alignItems: 'center' }}>
            <div>
              <div className="reveal">{eyebrow('Settlement Event')}</div>
              <h2 className="reveal" style={{ ...R, fontSize: 'clamp(34px,4vw,60px)', fontWeight: 300, lineHeight: 1.0, color: '#f0ead8', marginBottom: 28 }}>
                Help shape<br /><em style={{ color: '#e8c878' }}>what comes next.</em>
              </h2>
              <p className="reveal reveal-delay-1" style={{ ...R, fontStyle: 'italic', fontSize: 17, color: '#b8b09a', lineHeight: 1.8, marginBottom: 44, fontWeight: 300 }}>
                The Crank is the final settlement event. The winning pot keeps its full
                balance. The losing pot takes a 20% penalty. The remainder is divided
                equally across all 10,000 shares.
                <em style={{ color: '#f0ead8' }}> Every shareholder. Instantly. On-chain.</em>
              </p>

              <div className="reveal reveal-delay-2" style={{ borderLeft: '2px solid #c9a84c', paddingLeft: 28, marginBottom: 44 }}>
                <p style={{ ...S, fontSize: 10, color: '#c9a84c', letterSpacing: '0.25em', textTransform: 'uppercase', marginBottom: 12 }}>Settlement Formula</p>
                <p style={{ ...R, color: '#f0ead8', fontSize: 16, lineHeight: 2.3 }}>
                  D<sub>total</sub> = Pot<sub>win</sub> + (Pot<sub>lose</sub> × 0.80)<br />
                  <em style={{ color: '#e8c878' }}>δ = D<sub>total</sub> ÷ 10,000</em>
                </p>
              </div>

              <div className="reveal reveal-delay-3">
                <a href="/crank" className="btn-gold"><span>Fire The Crank</span></a>
              </div>
            </div>

            <div className="reveal" style={{ position: 'relative', height: 580, overflow: 'hidden' }}>
              <Image src="/images/trading-floor.png" alt="Trading floor" fill style={{ objectFit: 'cover' }} sizes="600px" />
              <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(135deg, rgba(6,6,10,0.15), transparent)' }} />
            </div>
          </div>
        </div>
      </section>

      {/* ── REFERRAL ── */}
      <section id="referral" style={{ background: '#0c0c10', padding: '120px 0 140px' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 48px' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 60, alignItems: 'start', marginBottom: 80 }}>
            <div>
              <div className="reveal">{eyebrow('Referral Program')}</div>
              <h2 className="reveal" style={{ ...R, fontSize: 'clamp(40px,5vw,72px)', fontWeight: 300, lineHeight: 1.0, color: '#f0ead8' }}>
                pass it on
              </h2>
            </div>
            <p className="reveal reveal-delay-1" style={{ ...R, fontStyle: 'italic', fontSize: 17, color: '#b8b09a', lineHeight: 1.8, fontWeight: 300, paddingTop: 12 }}>
              Every trade your referred players make puts 2% of the transaction volume
              directly into your wallet — signed via AWS KMS, verified on-chain.
              <em style={{ color: '#f0ead8' }}> Dyces isn't built to be won alone. Pass it on.</em>
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 60, alignItems: 'center' }}>
            <div className="reveal" style={{ position: 'relative', height: 520, overflow: 'hidden', background: '#111118' }}>
              <Image src="/images/rex.png" alt="REX the Referrer" fill style={{ objectFit: 'cover', objectPosition: 'center top' }} sizes="600px" />
              <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(6,6,10,0.9) 0%, transparent 55%)' }} />
              <div style={{ position: 'absolute', bottom: 32, left: 32 }}>
                <p style={{ ...S, fontSize: 10, color: '#c9a84c', letterSpacing: '0.25em', textTransform: 'uppercase', marginBottom: 6 }}>Your guide</p>
                <p style={{ ...R, fontSize: 28, color: '#f0ead8', fontWeight: 300 }}>REX</p>
                <p style={{ ...R, fontStyle: 'italic', color: '#b8b09a', fontSize: 14 }}>The Referrer</p>
              </div>
            </div>

            <div>
              {[
                { num: '2%',   label: 'Commission Rate', desc: 'Earn 2% of every trade your referrals execute — automatically distributed at settlement.' },
                { num: '∞',    label: 'No Cap',          desc: 'Refer as many players as you want. There is no ceiling on referral earnings.' },
                { num: '100%', label: 'On-Chain Verified',desc: 'Every payload is signed via AWS KMS. No fraud, no disputes, no middleman.' },
              ].map((item, i) => (
                <div key={item.label} className={`reveal reveal-delay-${i+1}`}
                  style={{ display: 'flex', gap: 28, paddingBottom: 36, marginBottom: 36, borderBottom: '1px solid rgba(240,234,216,0.06)' }}>
                  <span style={{ ...R, fontSize: 46, fontWeight: 300, color: '#e8c878', lineHeight: 1, flexShrink: 0 }}>{item.num}</span>
                  <div>
                    <p style={{ ...S, fontSize: 10, letterSpacing: '0.22em', textTransform: 'uppercase', color: '#c9a84c', marginBottom: 8, fontWeight: 600 }}>{item.label}</p>
                    <p style={{ ...R, fontStyle: 'italic', fontSize: 15, color: '#b8b09a', lineHeight: 1.7, fontWeight: 300 }}>{item.desc}</p>
                  </div>
                </div>
              ))}
              <div className="reveal reveal-delay-3">
                <a href="/referral" className="btn-gold"><span>Start Referring</span></a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── SOCIAL IMPACT ── */}
      <section style={{ background: '#06060a', padding: '120px 0' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 48px' }}>
          <div className="reveal">{eyebrow('Community')}</div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 60, alignItems: 'start', marginBottom: 72 }}>
            <h2 className="reveal" style={{ ...S, fontSize: 'clamp(32px,4vw,52px)', fontWeight: 800, lineHeight: 1.0, color: '#f0ead8', textTransform: 'uppercase', letterSpacing: '0.03em' }}>
              SOCIAL<br />MEDIA<br />IMPACT
            </h2>
            <p className="reveal reveal-delay-1" style={{ ...R, fontStyle: 'italic', fontSize: 17, color: '#b8b09a', lineHeight: 1.8, fontWeight: 300 }}>
              From cryptic drops to viral referral chains, our community turns
              curiosity into movement. Every trade and every crank is a story worth telling.
              <em style={{ color: '#f0ead8' }}> Join the players building the Dyces universe.</em>
            </p>
          </div>

          <div className="reveal" style={{ position: 'relative', height: 400, overflow: 'hidden', marginBottom: 4 }}>
            <Image src="/images/hero-arena.png" alt="The game" fill style={{ objectFit: 'cover', objectPosition: 'center 40%' }} sizes="1200px" />
            <div style={{ position: 'absolute', inset: 0, background: 'rgba(6,6,10,0.35)' }} />
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 4 }}>
            {['/images/p1vsp2.png', '/images/trading-floor.png'].map((src, i) => (
              <div key={i} className={`reveal reveal-delay-${i+1}`} style={{ position: 'relative', height: 260, overflow: 'hidden' }}>
                <Image src={src} alt="Dyces" fill style={{ objectFit: 'cover' }} sizes="600px" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── SUBSCRIBE ── */}
      <section style={{ position: 'relative', overflow: 'hidden', padding: '160px 0' }}>
        <div style={{ position: 'absolute', inset: 0 }}>
          <Image src="/images/arena-bg.png" alt="Arena" fill style={{ objectFit: 'cover' }} sizes="100vw" />
          <div style={{ position: 'absolute', inset: 0, background: 'rgba(6,6,10,0.84)' }} />
        </div>
        <div style={{ position: 'relative', zIndex: 10, maxWidth: 600, margin: '0 auto', padding: '0 48px', textAlign: 'center' }}>
          <div className="reveal" style={{ display: 'flex', justifyContent: 'center', marginBottom: 36 }}>{rule}</div>
          <h2 className="reveal" style={{ ...S, fontSize: 'clamp(36px,5.5vw,68px)', fontWeight: 800, lineHeight: 0.95, color: '#f0ead8', marginBottom: 20, textTransform: 'uppercase', letterSpacing: '0.03em' }}>
            WATCH<br />THIS SPACE
          </h2>
          <p className="reveal reveal-delay-1" style={{ ...R, fontStyle: 'italic', fontSize: 17, color: '#b8b09a', lineHeight: 1.7, marginBottom: 52, fontWeight: 300 }}>
            Stay updated with platform releases, crank announcements, and community drops.
          </p>

          {!done ? (
            <div className="reveal reveal-delay-2" style={{ display: 'flex', borderBottom: '1px solid rgba(201,168,76,0.35)', paddingBottom: 0 }}>
              <input type="email" value={email} onChange={e => setEmail(e.target.value)}
                placeholder="your@email.com"
                className="email-input"
                style={{ borderBottom: 'none', flex: 1 }}
                onKeyDown={e => { if (e.key === 'Enter' && email) setDone(true) }}
              />
              <button onClick={() => email && setDone(true)}
                style={{ ...S, background: 'transparent', border: 'none', cursor: 'pointer', color: '#c9a84c', fontSize: 11, letterSpacing: '0.2em', textTransform: 'uppercase', padding: '12px 0 12px 20px', flexShrink: 0, fontWeight: 600 }}
                onMouseEnter={e => (e.currentTarget.style.color = '#e8c878')}
                onMouseLeave={e => (e.currentTarget.style.color = '#c9a84c')}
              >Keep Me Updated →</button>
            </div>
          ) : (
            <p style={{ ...R, fontStyle: 'italic', color: '#e8c878', fontSize: 20 }}>You're in. We'll be in touch.</p>
          )}
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer style={{ background: '#06060a', borderTop: '1px solid rgba(201,168,76,0.1)', padding: '80px 48px 40px' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto' }}>
          <div className="reveal" style={{ position: 'relative', height: 300, overflow: 'hidden', marginBottom: 56 }}>
            <Image src="/images/group-shot.png" alt="VAULT, DIVY, REX" fill style={{ objectFit: 'cover', objectPosition: 'center 15%' }} sizes="1200px" />
            <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, #06060a 0%, rgba(6,6,10,0.2) 60%, transparent 100%)' }} />
            <div style={{ position: 'absolute', bottom: 32, left: 0, right: 0, textAlign: 'center' }}>
              <p style={{ ...S, fontSize: 10, color: '#c9a84c', letterSpacing: '0.3em', textTransform: 'uppercase', marginBottom: 8 }}>Proudly brought to you by</p>
              <p style={{ ...R, fontSize: 26, color: '#f0ead8', fontWeight: 300, letterSpacing: '0.06em' }}>
                Dyces<span style={{ color: '#c9a84c' }}>.Fun</span>
              </p>
            </div>
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 24 }}>
            <div style={{ display: 'flex', gap: 36 }}>
              {['Twitter / X', 'Discord', 'Telegram', 'Docs'].map(l => (
                <a key={l} href="#" style={{ ...S, fontSize: 10, color: '#b8b09a', letterSpacing: '0.18em', textTransform: 'uppercase', textDecoration: 'none' }}
                  onMouseEnter={e => (e.currentTarget.style.color = '#e8c878')}
                  onMouseLeave={e => (e.currentTarget.style.color = '#b8b09a')}>{l}</a>
              ))}
            </div>
            <p style={{ ...S, fontSize: 10, color: '#7a6230', letterSpacing: '0.12em' }}>© 2025 Dyces Fun · Built on Solana</p>
          </div>

          <div style={{ display: 'flex', gap: 24, marginTop: 28, paddingTop: 24, borderTop: '1px solid rgba(255,255,255,0.04)' }}>
            {['Terms', 'Privacy Policy', 'Not Financial Advice'].map(l => (
              <a key={l} href="#" style={{ ...S, fontSize: 10, color: '#7a6230', letterSpacing: '0.15em', textTransform: 'uppercase', textDecoration: 'none' }}>{l}</a>
            ))}
          </div>
        </div>
      </footer>
    </>
  )
}
