'use client'
import { useEffect, useState } from 'react'
import { useSession, signOut } from 'next-auth/react'
import { useRouter, useSearchParams } from 'next/navigation'
import { tokensToEuros } from '@/lib/stripe'
import Link from 'next/link'

export default function DashboardPage() {
  const { data: session, status } = useSession()
  const router = useRouter()
  const params = useSearchParams()
  const [wallet, setWallet] = useState<any>(null)
  const [message, setMessage] = useState('')

  useEffect(() => {
    if (status === 'unauthenticated') router.push('/login')
  }, [status])

  useEffect(() => {
    if (params.get('connect') === 'success') {
      setMessage('✅ Compte Stripe Connect configuré ! Tu peux maintenant recevoir des retraits.')
      // Marquer comme onboardé
      fetch('/api/stripe/connect/complete', { method: 'POST' })
    }
  }, [params])

  useEffect(() => {
    if (session) {
      fetch('/api/wallet').then((r) => r.json()).then(setWallet)
    }
  }, [session])

  if (!session || !wallet) return (
    <div className="pt-14 min-h-screen bg-brand-dark flex items-center justify-center">
      <div className="text-white/50">Chargement…</div>
    </div>
  )

  return (
    <div className="pt-14 min-h-screen bg-brand-dark">
      <div className="max-w-2xl mx-auto px-4 py-8 space-y-6">
        {/* Profil */}
        <div className="bg-brand-gray rounded-2xl p-6 flex items-center gap-4">
          <div className="w-16 h-16 rounded-full bg-brand-pink flex items-center justify-center text-2xl font-bold">
            {session.user.name?.charAt(0).toUpperCase()}
          </div>
          <div>
            <h1 className="text-xl font-bold">{session.user.name}</h1>
            <p className="text-white/50">@{session.user.username}</p>
            <p className="text-white/30 text-xs mt-0.5">{session.user.email}</p>
          </div>
        </div>

        {message && (
          <div className="bg-green-500/20 border border-green-500/30 text-green-300 rounded-xl px-4 py-3 text-sm">
            {message}
          </div>
        )}

        {/* Stats rapides */}
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-brand-gray rounded-xl p-4">
            <p className="text-white/50 text-xs mb-1">Jetons</p>
            <p className="text-2xl font-bold">🪙 {wallet.tokens?.toLocaleString()}</p>
          </div>
          <div className="bg-brand-gray rounded-xl p-4">
            <p className="text-white/50 text-xs mb-1">Gains</p>
            <p className="text-2xl font-bold text-green-400">💶 {tokensToEuros(wallet.earnings || 0)}€</p>
          </div>
        </div>

        {/* Actions */}
        <div className="grid grid-cols-2 gap-4">
          <Link href="/live/create" className="bg-brand-pink rounded-xl p-4 text-center font-semibold hover:bg-red-500 transition">
            🔴 Démarrer un live
          </Link>
          <Link href="/wallet" className="bg-brand-gray rounded-xl p-4 text-center font-semibold hover:bg-white/10 transition">
            💰 Portefeuille
          </Link>
        </div>

        {/* Déconnexion */}
        <button
          onClick={() => signOut({ callbackUrl: '/' })}
          className="w-full text-white/40 hover:text-white/70 text-sm py-2 transition"
        >
          Se déconnecter
        </button>
      </div>
    </div>
  )
}
