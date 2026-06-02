'use client'
import Link from 'next/link'
import { useSession, signOut } from 'next-auth/react'
import { useEffect, useState } from 'react'

export default function Navbar() {
  const { data: session } = useSession()
  const [tokens, setTokens] = useState<number | null>(null)

  useEffect(() => {
    if (session) {
      fetch('/api/wallet')
        .then((r) => r.json())
        .then((d) => setTokens(d.tokens))
    }
  }, [session])

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-brand-dark/95 backdrop-blur border-b border-white/10 px-4 h-14 flex items-center justify-between">
      <Link href="/" className="text-xl font-bold text-brand-pink">
        🎬 LiveGift
      </Link>

      <div className="flex items-center gap-3">
        {session ? (
          <>
            {/* Solde jetons */}
            <Link href="/wallet" className="flex items-center gap-1 bg-brand-gray px-3 py-1.5 rounded-full text-sm font-semibold hover:bg-white/10 transition">
              🪙 {tokens !== null ? tokens.toLocaleString() : '…'}
            </Link>

            {/* Créer un live */}
            <Link href="/live/create" className="bg-brand-pink text-white px-3 py-1.5 rounded-full text-sm font-semibold hover:bg-red-500 transition">
              + Live
            </Link>

            {/* Avatar / Dashboard */}
            <Link href="/dashboard" className="w-8 h-8 rounded-full bg-brand-gray flex items-center justify-center text-sm font-bold hover:ring-2 hover:ring-brand-pink transition">
              {session.user.name?.charAt(0).toUpperCase() || '?'}
            </Link>
          </>
        ) : (
          <>
            <Link href="/login" className="text-sm text-white/70 hover:text-white transition">
              Connexion
            </Link>
            <Link href="/register" className="bg-brand-pink text-white px-4 py-1.5 rounded-full text-sm font-semibold hover:bg-red-500 transition">
              S'inscrire
            </Link>
          </>
        )}
      </div>
    </nav>
  )
}
