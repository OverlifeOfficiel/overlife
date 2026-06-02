'use client'
import { useState, useRef, useEffect } from 'react'
import { useSession } from 'next-auth/react'
import { useRouter } from 'next/navigation'
import AgoraRTC, { IAgoraRTCClient, ICameraVideoTrack, IMicrophoneAudioTrack } from 'agora-rtc-sdk-ng'

interface ChatMsg {
  id: string
  content: string
  type: string
  createdAt: string
  user: { username: string }
}

export default function CreateLivePage() {
  const { data: session, status } = useSession()
  const router = useRouter()

  const [title, setTitle] = useState('')
  const [step, setStep] = useState<'setup' | 'live'>('setup')
  const [liveId, setLiveId] = useState('')
  const [loading, setLoading] = useState(false)
  const [viewers, setViewers] = useState(0)
  const [totalGifts, setTotalGifts] = useState(0)
  const [messages, setMessages] = useState<ChatMsg[]>([])
  const [chatInput, setChatInput] = useState('')
  const [micMuted, setMicMuted] = useState(false)
  const [camOff, setCamOff] = useState(false)
  const [facingMode, setFacingMode] = useState<'user' | 'environment'>('user')

  const videoRef = useRef<HTMLDivElement>(null)
  const clientRef = useRef<IAgoraRTCClient | null>(null)
  const tracksRef = useRef<[IMicrophoneAudioTrack, ICameraVideoTrack] | null>(null)
  const chatEndRef = useRef<HTMLDivElement>(null)
  const lastMsgTime = useRef<string | null>(null)
  const currentLiveId = useRef<string>('')

  useEffect(() => {
    if (status === 'unauthenticated') router.push('/login')
  }, [status])

  // Auto-scroll chat
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  async function startLive() {
    if (!title.trim()) return
    setLoading(true)

    // 1. Créer le live
    const live = await fetch('/api/lives', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title }),
    }).then((r) => r.json())

    setLiveId(live.id)
    currentLiveId.current = live.id

    // 2. Token Agora
    const { token, channel, uid, appId } = await fetch('/api/agora/token', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ liveId: live.id, role: 'host' }),
    }).then((r) => r.json())

    // 3. Rejoindre Agora comme hôte
    const client = AgoraRTC.createClient({ mode: 'live', codec: 'vp8' })
    await client.setClientRole('host')
    clientRef.current = client
    await client.join(appId, channel, token, uid)

    const [micTrack, camTrack] = await AgoraRTC.createMicrophoneAndCameraTracks(
      {},
      { facingMode }
    )
    tracksRef.current = [micTrack, camTrack]
    if (videoRef.current) camTrack.play(videoRef.current)
    await client.publish([micTrack, camTrack])

    // 4. Démarrer en BDD
    await fetch(`/api/lives/${live.id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status: 'LIVE' }),
    })

    setStep('live')
    setLoading(false)

    // Polling stats
    const statsInterval = setInterval(async () => {
      const d = await fetch(`/api/lives/${live.id}`).then((r) => r.json())
      setViewers(d.viewerCount || 0)
      setTotalGifts(d.totalGifts || 0)
    }, 5000)

    // Polling chat
    const chatInterval = setInterval(async () => {
      const url = `/api/chat?liveId=${live.id}${lastMsgTime.current ? `&after=${lastMsgTime.current}` : ''}`
      const data = await fetch(url).then((r) => r.json())
      if (Array.isArray(data) && data.length > 0) {
        setMessages((prev) => [...prev, ...data].slice(-200))
        lastMsgTime.current = data[data.length - 1].createdAt
      }
    }, 2000)

    return () => {
      clearInterval(statsInterval)
      clearInterval(chatInterval)
    }
  }

  async function toggleMic() {
    if (!tracksRef.current) return
    const [mic] = tracksRef.current
    await mic.setMuted(!micMuted)
    setMicMuted(!micMuted)
  }

  async function toggleCam() {
    if (!tracksRef.current) return
    const [, cam] = tracksRef.current
    await cam.setMuted(!camOff)
    setCamOff(!camOff)
  }

  async function switchCamera() {
    if (!tracksRef.current || !clientRef.current) return
    const [, oldCam] = tracksRef.current
    const newFacing = facingMode === 'user' ? 'environment' : 'user'
    setFacingMode(newFacing)

    const newCam = await AgoraRTC.createCameraVideoTrack({ facingMode: newFacing })
    await clientRef.current.unpublish([oldCam])
    oldCam.stop()
    oldCam.close()

    if (videoRef.current) newCam.play(videoRef.current)
    await clientRef.current.publish([newCam])
    tracksRef.current[1] = newCam
  }

  async function sendChat(e: React.FormEvent) {
    e.preventDefault()
    if (!chatInput.trim()) return
    await fetch('/api/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ liveId: currentLiveId.current, content: chatInput }),
    })
    setChatInput('')
  }

  async function endLive() {
    if (tracksRef.current) {
      tracksRef.current.forEach((t) => { t.stop(); t.close() })
    }
    if (clientRef.current) await clientRef.current.leave()

    await fetch(`/api/lives/${currentLiveId.current}`, {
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
                placeholder="Ex: Soirée gaming, Q&A, Musique…"
                maxLength={80}
              />
            </div>
            <button
              onClick={startLive}
              disabled={loading || !title.trim()}
              className="w-full bg-brand-pink text-white font-semibold py-3 rounded-lg hover:bg-red-500 transition disabled:opacity-50"
            >
              {loading ? 'Connexion…' : '🔴 Démarrer le live'}
            </button>
          </div>
        </div>
      ) : (
        <div className="flex h-[calc(100vh-56px)] flex-col md:flex-row">
          {/* Vidéo hôte */}
          <div className="relative flex-1 bg-black min-h-0">
            <div ref={videoRef} className="w-full h-full" />

            {/* Stats overlay */}
            <div className="absolute top-4 left-4 right-4 flex items-center gap-2 flex-wrap">
              <span className="bg-brand-pink/90 text-white text-xs font-bold px-3 py-1 rounded-full live-pulse">● EN DIRECT</span>
              <span className="bg-black/60 text-white text-xs px-3 py-1 rounded-full">👁 {viewers}</span>
              <span className="bg-black/60 text-yellow-400 text-xs px-3 py-1 rounded-full">🎁 {totalGifts.toLocaleString()}</span>
            </div>

            {/* Titre */}
            <div className="absolute bottom-24 left-4">
              <p className="font-semibold text-sm drop-shadow">{title}</p>
            </div>

            {/* Contrôles hôte */}
            <div className="absolute bottom-4 left-0 right-0 flex items-center justify-center gap-3 px-4">
              {/* Mute micro */}
              <button
                onClick={toggleMic}
                className={`w-12 h-12 rounded-full flex items-center justify-center text-xl transition ${micMuted ? 'bg-red-600' : 'bg-black/60 hover:bg-white/20'}`}
                title={micMuted ? 'Activer le micro' : 'Couper le micro'}
              >
                {micMuted ? '🔇' : '🎤'}
              </button>

              {/* Terminer */}
              <button
                onClick={endLive}
                className="bg-red-600 text-white font-bold px-6 py-3 rounded-full hover:bg-red-500 transition"
              >
                ⏹ Terminer
              </button>

              {/* Caméra on/off */}
              <button
                onClick={toggleCam}
                className={`w-12 h-12 rounded-full flex items-center justify-center text-xl transition ${camOff ? 'bg-red-600' : 'bg-black/60 hover:bg-white/20'}`}
                title={camOff ? 'Activer la caméra' : 'Couper la caméra'}
              >
                {camOff ? '📵' : '📷'}
              </button>

              {/* Switch caméra (mobile) */}
              <button
                onClick={switchCamera}
                className="w-12 h-12 rounded-full bg-black/60 hover:bg-white/20 flex items-center justify-center text-xl transition md:hidden"
                title="Retourner la caméra"
              >
                🔄
              </button>
            </div>
          </div>

          {/* Chat hôte */}
          <div className="flex flex-col w-full md:w-72 bg-brand-gray border-l border-white/10 h-52 md:h-full">
            <div className="px-4 py-3 border-b border-white/10">
              <h2 className="font-semibold text-sm">💬 Chat en direct</h2>
            </div>

            <div className="flex-1 overflow-y-auto p-3 space-y-2">
              {messages.length === 0 && (
                <p className="text-white/30 text-xs text-center py-4">En attente des messages…</p>
              )}
              {messages.map((msg) => (
                <div key={msg.id} className="text-sm">
                  {msg.type === 'join' ? (
                    <p className="text-yellow-400/70 text-xs italic">{msg.content}</p>
                  ) : msg.type === 'gift_notif' ? (
                    <p className="text-pink-400 text-xs font-medium">{msg.content}</p>
                  ) : (
                    <p>
                      <span className="font-bold text-brand-pink">@{msg.user.username} </span>
                      <span className="text-white/90">{msg.content}</span>
                    </p>
                  )}
                </div>
              ))}
              <div ref={chatEndRef} />
            </div>

            <form onSubmit={sendChat} className="p-3 border-t border-white/10 flex gap-2">
              <input
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                placeholder="Répondre au chat…"
                maxLength={200}
                className="flex-1 bg-white/5 border border-white/10 rounded-full px-3 py-2 text-sm text-white placeholder-white/30 focus:outline-none focus:border-brand-pink transition"
              />
              <button
                type="submit"
                disabled={!chatInput.trim()}
                className="bg-brand-pink text-white w-9 h-9 rounded-full flex items-center justify-center flex-shrink-0 hover:bg-red-500 transition disabled:opacity-40"
              >
                ➤
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}
