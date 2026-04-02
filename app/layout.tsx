import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Dyces Fun — The Game Plays For Real',
  description: 'Buy shares. Fuel the pots. Win the crank. 10,000 shares. Two teams. One settlement. On Solana.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="grain">
        {children}
      </body>
    </html>
  )
}
