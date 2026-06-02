'use client'
import { useEffect, useRef, useState } from 'react'
import { useSession } from 'next-auth/react'
import { useRouter } from 'next/navigation'
import AgoraRTC, { IAgoraRTCClient, IRemoteVideoTrack, IRemoteAudioTrack } from 'agora-rtc-sdk-ng'
import { GIFTS } from '@/lib/gifts'

interface LiveData {
  id: string
  title: string
  status: string
  totalGifts: number
  host: { id: string; username: string; name: string; avatar?: string }
}

interface GiftAnimation {
  id: string
  emoji: string
  label: string
  sender: string
}

export default function WatchLivePage({ params }: { params: { id: string } }) {
  const { data: session } = useSession()
  const router = useRouter()
  const [live, setLive] = useState<LiveData | null>(null)
  const [tokens, setTokens] = useState(0)
  const [giftAnims, setGiftAnims] = useState<GiftAnimation[]>([])
  const [sendingGift, setSendingGift] = useState<string | null>(null)
  const [showGifts, setShowGifts] = useState(false)
  const [error, setError] = useState('')

  const videoRef = useRef<HTMLDivElement>(null)
  const clientRef = useRef<IAgoraRTCClient | null>(null)

  useEffect(() => {
    // Charger le live
    fetch(`/api/lives/${params.id}`)
      .then((r) => r.json())
      .then((data) => {
        setLive(data)
        if (data.status === 'ENDED') setError('Ce live est terminé')
      })

    // Charger le solde
    if (session) {
      fetch('/api/wallet').then((r) => r.json()).then((d) => setTokens(d.tokens))
    }
  }, [params.id, session])

  useEffect(() => {
    if (!live || live.status !== 'LIVE') return

    let client: IAgoraRTCClient

    async function joinLive() {
      const tokenRes = await fetch('/api/agora/token', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ liveId: live!.id, role: 'audience' }),
      })
      const { token, channel, uid, appId } = await tokenRes.json()

      client = AgoraRTC.createClient({ mode: 'live', codec: 'vp8' })
      await client.setClientRole('audience')
      clientRef.current = client

      client.on('user-published', async (user, mediaType) => {
        await client.subscribe(user, mediaType)
        if (mediaType === 'video' && videoRef.current) {
          (user.videoTrack as IRemoteVideoTrack).play(videoRef.current)
        }
        if (mediaType === 'audio') {
          (user.audioTrack as IRemoteAudioTrack).play()
        }
      })

      await client.join(appId, channel, token, uid)
    }

    joinLive().catch(console.error)

    return () => {
      clientRef.current?.leave()
    }
  }, [live])

  async function sendGift(giftId: string, giftEmoji: string, giftLabel: string) {
    if (!session) { router.push('/login'); return }
    setSendingGift(giftId)

    const res = await fetch('/api/gifts', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ liveId: params.id, giftId, quantity: 1 }),
    })
    const data = await res.json()
    setSendingGift(null)

    if (data.success) {
      setTokens((t) => t - data.cost)
      // Animation cadeau
      const animId = Math.random().toString(36).substr(2, 6)
      setGiftAnims((prev) => [...prev, { id: animId, emoji: giftEmoji, label: giftLabel, sender: session.user.username }])
      setTimeout(() => setGiftAnims((prev) => prev.filter((a) => a.id !== animId)), 2500)
      // Mettre à jour le total
      setLive((l) => l ? { ...l, totalGifts: l.totalGifts + data.cost } : l)
    } else {
      alert(data.error)
    }
  }

  if (!live) return (
    <div className="pt-14 min-h-screen bg-brand-dark flex items-center justify-center">
      <div className="text-white/50">Chargement…</div>
    </div>
  )

  return (
    <div className="pt-14 h-screen bg-black flex flex-col md:flex-row overflow-hidden">
      {/* Vidéo */}
      <div className="relative flex-1 bg-black min-h-0">
        {live.status === 'LIVE' ? (
          <div ref={videoRef} className="w-full h-full" />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-brand-gray">
            <div className="text-center">
              <p className="text-5xl mb-3">📺</p>
              <p className="text-white/60">{error || 'En attente du live…'}</p>
            </div>
          </div>
        )}

        {/* Infos overlay */}
        <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-brand-gray flex items-center justify-center text-sm font-bold">
              {live.host.name.charAt(0)}
            </div>
            <div>
              <p className="font-semibold text-sm leading-tight">{live.host.name}</p>
              <p className="text-white/60 text-xs">@{live.host.username}</p>
            </div>
          </div>
          {live.status === 'LIVE' && (
            <span className="bg-brand-pink text-white text-xs font-bold px-2 py-0.5 rounded live-pulse">● LIVE</span>
          )}
        </div>

        {/* Total cadeaux */}
        <div className="absolute bottom-20 left-4">
          <span className="bg-black/60 text-yellow-400 text-xs px-3 py-1 rounded-full">
            🎁 {live.totalGifts.toLocaleString()} jetons reçus
          </span>
        </div>

        {/* Animations cadeaux */}
        <div className="absolute bottom-24 right-4 space-y-2 pointer-events-none">
          {giftAnims.map((anim) => (
            <div key={anim.id} className="gift-float flex items-center gap-2 bg-black/60 rounded-full px-3 py-1.5">
              <span className="text-2xl">{anim.emoji}</span>
              <div>
                <p className="text-xs text-white/70">@{anim.sender}</p>
                <p className="text-xs font-semibold">{anim.label}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Bouton cadeaux mobile */}
        <button
          onClick={() => setShowGifts(!showGifts)}
          className="absolute bottom-4 right-4 bg-brand-pink text-white w-12 h-12 rounded-full flex items-center justify-center text-xl shadow-lg md:hidden"
        >
          🎁
        </button>
      </div>

      {/* Panel cadeaux */}
      <div className={`${showGifts ? 'flex' : 'hidden'} md:flex flex-col w-full md:w-80 bg-brand-gray border-l border-white/10`}>
        <div className="p-4 border-b border-white/10">
          <h2 className="font-semibold">Envoyer un cadeau</h2>
          {session ? (
            <p className="text-white/50 text-sm mt-0.5">🪙 {tokens.toLocaleString()} jetons</p>
          ) : (
            <p className="text-white/50 text-sm mt-0.5">
              <a href="/login" className="text-brand-pink hover:underline">Connecte-toi</a> pour envoyer des cadeaux
            </p>
          )}
        </div>

        <div className="flex-1 overflow-y-auto p-4 grid grid-cols-2 gap-3">
          {GIFTS.map((gift) => (
            <button
              key={gift.id}
              onClick={() => sendGift(gift.id, gift.emoji, gift.label)}
              disabled={sendingGift === gift.id || !session || tokens < gift.cost}
              className="bg-brand-dark rounded-xl p-3 text-center hover:bg-white/10 transition disabled:opacity-40 disabled:cursor-not-allowed"
            >
              <div className="text-3xl mb-1">{gift.emoji}</div>
              <p className="text-xs font-medium">{gift.label}</p>
              <p className="text-brand-pink text-xs mt-0.5 font-bold">
                {sendingGift === gift.id ? '…' : `🪙 ${gift.cost}`}
              </p>
            </button>
          ))}
        </div>

        {session && (
          <div className="p-4 border-t border-white/10">
            <a href="/wallet" className="block text-center text-sm text-brand-pink hover:underline">
              + Acheter des jetons
            </a>
          </div>
        )}
      </div>
    </div>
  )
}
