'use client'
import { useEffect, useState } from 'react'
import { useSession } from 'next-auth/react'
import { useRouter, useSearchParams } from 'next/navigation'
import { TOKEN_PACKS, tokensToEuros } from '@/lib/stripe'

interface WalletData {
  tokens: number
  earnings: number
  transactions: any[]
}

export default function WalletPage() {
  const { data: session, status } = useSession()
  const router = useRouter()
  const params = useSearchParams()
  const [wallet, setWallet] = useState<WalletData | null>(null)
  const [withdrawTokens, setWithdrawTokens] = useState(1000)
  const [loadingPack, setLoadingPack] = useState<string | null>(null)
  const [loadingWithdraw, setLoadingWithdraw] = useState(false)
  const [message, setMessage] = useState('')

  useEffect(() => {
    if (status === 'unauthenticated') router.push('/login')
  }, [status])

  useEffect(() => {
    if (params.get('success')) setMessage('✅ Jetons ajoutés à ton portefeuille !')
    if (params.get('canceled')) setMessage('❌ Paiement annulé.')
  }, [params])

  useEffect(() => {
    if (session) {
      fetch('/api/wallet').then((r) => r.json()).then(setWallet)
    }
  }, [session])

  async function buyPack(packId: string) {
    setLoadingPack(packId)
    const res = await fetch('/api/stripe/checkout', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ packId }),
    })
    const data = await res.json()
    if (data.url) window.location.href = data.url
    setLoadingPack(null)
  }

  async function handleWithdraw() {
    setLoadingWithdraw(true)
    const res = await fetch('/api/stripe/withdraw', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ tokensToWithdraw: withdrawTokens }),
    })
    const data = await res.json()
    setLoadingWithdraw(false)
    if (data.success) {
      setMessage(`✅ Retrait de ${data.euroAmount}€ effectué !`)
      fetch('/api/wallet').then((r) => r.json()).then(setWallet)
    } else {
      setMessage(`❌ ${data.error}`)
    }
  }

  async function setupStripeConnect() {
    const res = await fetch('/api/stripe/connect/onboard', { method: 'POST' })
    const data = await res.json()
    if (data.url) window.location.href = data.url
  }

  if (!wallet) return (
    <div className="pt-14 min-h-screen bg-brand-dark flex items-center justify-center">
      <div className="text-white/50">Chargement…</div>
    </div>
  )

  const withdrawEuros = tokensToEuros(withdrawTokens)

  return (
    <div className="pt-14 min-h-screen bg-brand-dark">
      <div className="max-w-2xl mx-auto px-4 py-8 space-y-8">
        <h1 className="text-2xl font-bold">💰 Mon portefeuille</h1>

        {message && (
          <div className="bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-sm">
            {message}
          </div>
        )}

        {/* Soldes */}
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-brand-gray rounded-xl p-5">
            <p className="text-white/50 text-sm mb-1">Jetons disponibles</p>
            <p className="text-3xl font-bold">🪙 {wallet.tokens.toLocaleString()}</p>
            <p className="text-white/40 text-xs mt-1">Pour envoyer des cadeaux</p>
          </div>
          <div className="bg-brand-gray rounded-xl p-5">
            <p className="text-white/50 text-sm mb-1">Gains créateur</p>
            <p className="text-3xl font-bold text-green-400">🎁 {wallet.earnings.toLocaleString()}</p>
            <p className="text-white/40 text-xs mt-1">≈ {tokensToEuros(wallet.earnings)}€ retirables</p>
          </div>
        </div>

        {/* Acheter des jetons */}
        <section>
          <h2 className="text-lg font-semibold mb-3">Acheter des jetons</h2>
          <div className="grid grid-cols-2 gap-3">
            {TOKEN_PACKS.map((pack) => (
              <button
                key={pack.id}
                onClick={() => buyPack(pack.id)}
                disabled={loadingPack === pack.id}
                className={`relative bg-brand-gray rounded-xl p-4 text-left hover:bg-white/10 transition border ${
                  pack.popular ? 'border-brand-pink' : 'border-white/10'
                }`}
              >
                {pack.popular && (
                  <span className="absolute top-2 right-2 text-xs bg-brand-pink text-white px-2 py-0.5 rounded-full">
                    Populaire
                  </span>
                )}
                <p className="text-xl font-bold">🪙 {pack.tokens.toLocaleString()}</p>
                <p className="text-white/60 text-sm mt-0.5">{pack.label}</p>
                <p className="text-brand-pink font-semibold mt-2">{pack.euros}€</p>
                {loadingPack === pack.id && (
                  <div className="absolute inset-0 bg-black/50 rounded-xl flex items-center justify-center">
                    <span className="text-sm">Chargement…</span>
                  </div>
                )}
              </button>
            ))}
          </div>
          <p className="text-white/30 text-xs mt-2">Paiement sécurisé via Stripe · CB, Apple Pay, Google Pay</p>
        </section>

        {/* Retrait créateur */}
        <section className="bg-brand-gray rounded-xl p-5">
          <h2 className="text-lg font-semibold mb-1">Retrait créateur</h2>
          <p className="text-white/50 text-sm mb-4">Convertis tes gains en euros (taux 50%)</p>

          {!session?.user.isCreator ? (
            <div>
              <p className="text-white/60 text-sm mb-3">
                Configure ton compte Stripe pour recevoir des paiements
              </p>
              <button
                onClick={setupStripeConnect}
                className="bg-brand-pink text-white px-4 py-2 rounded-lg font-semibold hover:bg-red-500 transition"
              >
                Configurer les retraits →
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              <div>
                <label className="text-sm text-white/70 mb-1 block">
                  Jetons à retirer (minimum 1 000)
                </label>
                <input
                  type="number"
                  min={1000}
                  max={wallet.earnings}
                  step={100}
                  value={withdrawTokens}
                  onChange={(e) => setWithdrawTokens(parseInt(e.target.value))}
                  className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-brand-pink transition"
                />
              </div>
              <div className="bg-white/5 rounded-lg px-4 py-3">
                <p className="text-sm text-white/60">Tu vas recevoir</p>
                <p className="text-2xl font-bold text-green-400">{withdrawEuros}€</p>
              </div>
              <button
                onClick={handleWithdraw}
                disabled={loadingWithdraw || withdrawTokens > wallet.earnings || withdrawTokens < 1000}
                className="w-full bg-green-500 text-white font-semibold py-3 rounded-lg hover:bg-green-400 transition disabled:opacity-40"
              >
                {loadingWithdraw ? 'Traitement…' : `Retirer ${withdrawEuros}€`}
              </button>
            </div>
          )}
        </section>

        {/* Historique */}
        {wallet.transactions.length > 0 && (
          <section>
            <h2 className="text-lg font-semibold mb-3">Historique</h2>
            <div className="space-y-2">
              {wallet.transactions.map((tx: any) => (
                <div key={tx.id} className="bg-brand-gray rounded-xl px-4 py-3 flex justify-between items-center">
                  <div>
                    <p className="text-sm font-medium">{tx.description || tx.type}</p>
                    <p className="text-white/40 text-xs">{new Date(tx.createdAt).toLocaleDateString('fr-FR')}</p>
                  </div>
                  <span className={`font-bold ${tx.amount > 0 ? 'text-green-400' : 'text-red-400'}`}>
                    {tx.amount > 0 ? '+' : ''}{tx.amount.toLocaleString()} 🪙
                  </span>
                </div>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  )
}
