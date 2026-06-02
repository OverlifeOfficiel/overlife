'use client'
import { useEffect, useState } from 'react'
import Link from 'next/link'

interface Live {
  id: string
  title: string
  thumbnail?: string
  viewerCount: number
  totalGifts: number
  host: { username: string; name: string; avatar?: string }
}

export default function HomePage() {
  const [lives, setLives] = useState<Live[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch('/api/lives')
      .then((r) => r.json())
      .then((data) => { setLives(data); setLoading(false) })
      .catch(() => setLoading(false))

    // Rafraîchir toutes les 15s
    const interval = setInterval(() => {
      fetch('/api/lives').then((r) => r.json()).then(setLives)
    }, 15000)
    return () => clearInterval(interval)
  }, [])

  return (
    <div className="pt-14 min-h-screen bg-brand-dark">
      <div className="max-w-6xl mx-auto px-4 py-8">
        {/* Hero */}
        <div className="text-center mb-10">
          <h1 className="text-4xl font-bold mb-2">🎬 Lives en cours</h1>
          <p className="text-white/50">Rejoignez un live et envoyez des cadeaux à vos créateurs favoris</p>
        </div>

        {loading ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {[...Array(8)].map((_, i) => (
              <div key={i} className="aspect-[9/16] bg-brand-gray rounded-xl animate-pulse" />
            ))}
          </div>
        ) : lives.length === 0 ? (
          <div className="text-center py-20 text-white/40">
            <p className="text-6xl mb-4">📺</p>
            <p className="text-xl">Aucun live en cours</p>
            <p className="text-sm mt-2">Sois le premier à démarrer un live !</p>
            <Link href="/live/create" className="inline-block mt-6 bg-brand-pink text-white px-6 py-3 rounded-full font-semibold hover:bg-red-500 transition">
              Démarrer un live
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {lives.map((live) => (
              <Link key={live.id} href={`/live/${live.id}`} className="group relative aspect-[9/16] bg-brand-gray rounded-xl overflow-hidden hover:ring-2 hover:ring-brand-pink transition">
                {/* Thumbnail */}
                {live.thumbnail ? (
                  <img src={live.thumbnail} alt={live.title} className="w-full h-full object-cover" />
                ) : (
                  <div className="w-full h-full bg-gradient-to-br from-brand-pink/30 to-purple-900/50 flex items-center justify-center">
                    <span className="text-5xl">🎬</span>
                  </div>
                )}

                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/20" />

                {/* LIVE badge */}
                <div className="absolute top-2 left-2 bg-brand-pink text-white text-xs font-bold px-2 py-0.5 rounded live-pulse">
                  ● LIVE
                </div>

                {/* Viewers */}
                <div className="absolute top-2 right-2 bg-black/60 text-white text-xs px-2 py-0.5 rounded-full">
                  👁 {live.viewerCount}
                </div>

                {/* Info bas */}
                <div className="absolute bottom-0 left-0 right-0 p-3">
                  <p className="font-semibold text-sm leading-tight truncate">{live.title}</p>
                  <p className="text-white/70 text-xs mt-0.5">@{live.host.username}</p>
                  {live.totalGifts > 0 && (
                    <p className="text-yellow-400 text-xs mt-1">🎁 {live.totalGifts.toLocaleString()} jetons reçus</p>
                  )}
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
