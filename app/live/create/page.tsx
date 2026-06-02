'use client'
import { useState, useRef, useEffect } from 'react'
import { useSession } from 'next-auth/react'
import { useRouter } from 'next/navigation'
import AgoraRTC, { IAgoraRTCClient, ICameraVideoTrack, IMicrophoneAudioTrack } from 'agora-rtc-sdk-ng'

export default function CreateLivePage() {
  const { data: session, status } = useSession()
  const router = useRouter()
  const [title, setTitle] = useState('')
  const [step, setStep] = useState<'setup' | 'live'>('setup')
  const [liveId, setLiveId] = useState('')
  const [loading, setLoading] = useState(false)
  const [viewers, setViewers] = useState(0)
  const [totalGifts, setTotalGifts] = useState(0)

  const videoRef = useRef<HTMLDivElement>(null)
  const clientRef = useRef<IAgoraRTCClient | null>(null)
  const tracksRef = useRef<[IMicrophoneAudioTrack, ICameraVideoTrack] | null>(null)

  useEffect(() => {
    if (status === 'unauthenticated') router.push('/login')
  }, [status])

  async function startLive() {
    if (!title.trim()) return
    setLoading(true)

    // 1. Créer le live en BDD
    const liveRes = await fetch('/api/lives', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title }),
    })
    const live = await liveRes.json()
    setLiveId(live.id)

    // 2. Obtenir le token Agora
    const tokenRes = await fetch('/api/agora/token', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ liveId: live.id, role: 'host' }),
    })
    const { token, channel, uid, appId } = await tokenRes.json()

    // 3. Rejoindre Agora comme hôte
    const client = AgoraRTC.createClient({ mode: 'live', codec: 'vp8' })
    await client.setClientRole('host')
    clientRef.current = client

    await client.join(appId, channel, token, uid)

    const [micTrack, camTrack] = await AgoraRTC.createMicrophoneAndCameraTracks()
    tracksRef.current = [micTrack, camTrack]

    // Afficher la vidéo locale
    if (videoRef.current) {
      camTrack.play(videoRef.current)
    }

    await client.publish([micTrack, camTrack])

    // 4. Démarrer le live en BDD
    await fetch(`/api/lives/${live.id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status: 'LIVE' }),
    })

    setStep('live')
    setLoading(false)

    // Rafraîchir les stats
    const interval = setInterval(async () => {
      const r = await fetch(`/api/lives/${live.id}`)
      const d = await r.json()
      setViewers(d.viewerCount || 0)
      setTotalGifts(d.totalGifts || 0)
    }, 5000)

    return () => clearInterval(interval)
  }

  async function endLive() {
    // Terminer Agora
    if (tracksRef.current) {
      tracksRef.current.forEach((t) => { t.stop(); t.close() })
    }
    if (clientRef.current) {
      await clientRef.current.leave()
    }

    // Terminer en BDD
    await fetch(`/api/lives/${liveId}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status: 'ENDED' }),
    })

    router.push('/dashboard')
  }

  return (
    <div className="pt-14 min-h-screen bg-brand-dark">
      {step === 'setup' ? (
        <div className="max-w-md mx-auto px-4 py-12">
          <h1 className="text-2xl font-bold mb-6">🎬 Démarrer un live</h1>
          <div className="bg-brand-gray rounded-2xl p-6 space-y-4">
            <div>
              <label className="block text-sm text-white/70 mb-1">Titre du live</label>
              <input
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2.5 text-white placeholder-white/30 focus:outline-none focus:border-brand-pink transition"
                placeholder="Ex: Soirée gaming, Musique live..."
                maxLength={80}
              />
            </div>
            <button
              onClick={startLive}
              disabled={loading || !title.trim()}
              className="w-full bg-brand-pink text-white font-semibold py-3 rounded-lg hover:bg-red-500 transition disabled:opacity-50"
            >
              {loading ? 'Connexion à Agora…' : '🔴 Démarrer le live'}
            </button>
          </div>
        </div>
      ) : (
        <div className="flex h-[calc(100vh-56px)]">
          {/* Vidéo hôte */}
          <div className="relative flex-1 bg-black">
            <div ref={videoRef} className="w-full h-full" />

            {/* Overlay stats */}
            <div className="absolute top-4 left-4 flex gap-3">
              <span className="bg-brand-pink/90 text-white text-xs font-bold px-3 py-1 rounded-full live-pulse">
                ● EN DIRECT
              </span>
              <span className="bg-black/60 text-white text-xs px-3 py-1 rounded-full">
                👁 {viewers} spectateurs
              </span>
              <span className="bg-black/60 text-yellow-400 text-xs px-3 py-1 rounded-full">
                🎁 {totalGifts.toLocaleString()} jetons
              </span>
            </div>

            {/* Titre */}
            <div className="absolute bottom-20 left-4 right-4">
              <p className="font-semibold text-shadow">{title}</p>
            </div>

            {/* Bouton terminer */}
            <button
              onClick={endLive}
              className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-red-600 text-white font-bold px-8 py-3 rounded-full hover:bg-red-500 transition"
            >
              ⏹ Terminer le live
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
