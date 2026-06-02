'use client'
import { useEffect, useRef, useState, useCallback } from 'react'
import { useSession } from 'next-auth/react'
import { useRouter } from 'next/navigation'
import AgoraRTC, { IAgoraRTCClient, IRemoteVideoTrack, IRemoteAudioTrack } from 'agora-rtc-sdk-ng'
import { GIFTS } from '@/lib/gifts'

interface LiveData {
  id: string
  title: string
  status: string
  totalGifts: number
  viewerCount: number
  host: { id: string; username: string; name: string; avatar?: string }
}

interface ChatMsg {
  id: string
  content: string
  type: string
  createdAt: string
  user: { username: string; avatar?: string }
}

interface GiftAnim {
  id: string
  emoji: string
  label: string
  sender: string
  quantity: number
}

export default function WatchLivePage({ params }: { params: { id: string } }) {
  const { data: session } = useSession()
  const router = useRouter()

  const [live, setLive] = useState<LiveData | null>(null)
  const [tokens, setTokens] = useState(0)
  const [messages, setMessages] = useState<ChatMsg[]>([])
  const [chatInput, setChatInput] = useState('')
  const [sendingChat, setSendingChat] = useState(false)
  const [giftAnims, setGiftAnims] = useState<GiftAnim[]>([])
  const [sendingGift, setSendingGift] = useState<string | null>(null)
  const [activeTab, setActiveTab] = useState<'chat' | 'gifts'>('chat')
  const [error, setError] = useState('')
  const [copied, setCopied] = useState(false)

  const videoRef = useRef<HTMLDivElement>(null)
  const clientRef = useRef<IAgoraRTCClient | null>(null)
  const chatEndRef = useRef<HTMLDivElement>(null)
  const lastMsgTime = useRef<string | null>(null)
  const liveId = params.id

  // Charger le live
  useEffect(() => {
    fetch(`/api/lives/${liveId}`)
      .then((r) => r.json())
      .then((data) => {
        setLive(data)
        if (data.status === 'ENDED') setError('Ce live est terminé')
      })
    if (session) {
      fetch('/api/wallet').then((r) => r.json()).then((d) => setTokens(d.tokens))
    }
  }, [liveId, session])

  // Compteur spectateurs — join au montage, leave au démontage
  useEffect(() => {
    fetch('/api/lives/viewers', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ liveId, action: 'join' }),
    }).then((r) => r.json()).then((d) => {
      setLive((prev) => prev ? { ...prev, viewerCount: d.viewerCount } : prev)
    })

    return () => {
      fetch('/api/lives/viewers', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ liveId, action: 'leave' }),
      })
    }
  }, [liveId])

  // Polling chat toutes les 2 secondes
  useEffect(() => {
    async function fetchMessages() {
      const url = `/api/chat?liveId=${liveId}${lastMsgTime.current ? `&after=${lastMsgTime.current}` : ''}`
      const data = await fetch(url).then((r) => r.json())
      if (Array.isArray(data) && data.length > 0) {
        setMessages((prev) => {
          const merged = lastMsgTime.current ? [...prev, ...data] : data
          // Garder max 200 messages
          return merged.slice(-200)
        })
        lastMsgTime.current = data[data.length - 1].createdAt
      }
    }

    fetchMessages()
    const interval = setInterval(fetchMessages, 2000)
    return () => clearInterval(interval)
  }, [liveId])

  // Auto-scroll chat
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  // Polling stats live (viewers, totalGifts)
  useEffect(() => {
    const interval = setInterval(async () => {
      const data = await fetch(`/api/lives/${liveId}`).then((r) => r.json())
      setLive((prev) => prev ? { ...prev, viewerCount: data.viewerCount, totalGifts: data.totalGifts, status: data.status } : prev)
    }, 5000)
    return () => clearInterval(interval)
  }, [liveId])

  // Connexion Agora
  useEffect(() => {
    if (!live || live.status !== 'LIVE') return
    let client: IAgoraRTCClient

    async function joinAgora() {
      const { token, channel, uid, appId } = await fetch('/api/agora/token', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ liveId, role: 'audience' }),
      }).then((r) => r.json())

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

    joinAgora().catch(console.error)
    return () => { clientRef.current?.leave() }
  }, [live?.status])

  async function sendChat(e: React.FormEvent) {
    e.preventDefault()
    if (!session) { router.push('/login'); return }
    if (!chatInput.trim() || sendingChat) return
    setSendingChat(true)
    await fetch('/api/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ liveId, content: chatInput }),
    })
    setChatInput('')
    setSendingChat(false)
  }

  async function sendGift(giftId: string, giftEmoji: string, giftLabel: string, giftCost: number) {
    if (!session) { router.push('/login'); return }
    if (tokens < giftCost) { alert('Jetons insuffisants'); return }
    setSendingGift(giftId)

    const res = await fetch('/api/gifts', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ liveId, giftId, quantity: 1 }),
    })
    const data = await res.json()
    setSendingGift(null)

    if (data.success) {
      setTokens((t) => t - data.cost)
      // Animation
      const animId = Math.random().toString(36).substr(2, 6)
      setGiftAnims((prev) => [...prev, { id: animId, emoji: giftEmoji, label: giftLabel, sender: session.user.username, quantity: 1 }])
      setTimeout(() => setGiftAnims((prev) => prev.filter((a) => a.id !== animId)), 2500)
      setLive((l) => l ? { ...l, totalGifts: l.totalGifts + data.cost } : l)
    } else {
      alert(data.error)
    }
  }

  function copyLink() {
    navigator.clipboard.writeText(window.location.href)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  function getMsgColor(type: string) {
    if (type === 'join') return 'text-yellow-400/80'
    if (type === 'gift_notif') return 'text-pink-400'
    return 'text-white'
  }

  if (!live) return (
    <div className="pt-14 min-h-screen bg-brand-dark flex items-center justify-center">
      <p className="text-white/40">Chargement…</p>
    </div>
  )

  return (
    <div className="pt-14 h-screen bg-black flex flex-col md:flex-row overflow-hidden">
      {/* ── Vidéo ── */}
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

        {/* Haut : infos hôte */}
        <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
          <div className="flex items-center gap-2 bg-black/50 rounded-full px-3 py-1.5">
            <div className="w-7 h-7 rounded-full bg-brand-pink flex items-center justify-center text-xs font-bold flex-shrink-0">
              {live.host.name.charAt(0).toUpperCase()}
            </div>
            <span className="font-semibold text-sm">{live.host.name}</span>
            {live.status === 'LIVE' && (
              <span className="bg-brand-pink text-white text-xs font-bold px-2 py-0.5 rounded live-pulse ml-1">● LIVE</span>
            )}
          </div>

          <div className="flex items-center gap-2">
            {/* Spectateurs */}
            <span className="bg-black/60 text-white text-xs px-3 py-1.5 rounded-full">
              👁 {live.viewerCount}
            </span>
            {/* Partager */}
            <button onClick={copyLink} className="bg-black/60 text-white text-xs px-3 py-1.5 rounded-full hover:bg-white/20 transition">
              {copied ? '✅ Copié !' : '🔗 Partager'}
            </button>
          </div>
        </div>

        {/* Titre + total cadeaux */}
        <div className="absolute bottom-4 left-4">
          <p className="font-semibold text-sm drop-shadow">{live.title}</p>
          {live.totalGifts > 0 && (
            <p className="text-yellow-400 text-xs mt-0.5">🎁 {live.totalGifts.toLocaleString()} jetons reçus</p>
          )}
        </div>

        {/* Animations cadeaux */}
        <div className="absolute bottom-16 right-4 space-y-2 pointer-events-none">
          {giftAnims.map((anim) => (
            <div key={anim.id} className="gift-float flex items-center gap-2 bg-black/70 backdrop-blur rounded-full px-3 py-2">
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
          onClick={() => setActiveTab(activeTab === 'gifts' ? 'chat' : 'gifts')}
          className="absolute bottom-4 right-4 bg-brand-pink text-white w-12 h-12 rounded-full flex items-center justify-center text-xl shadow-lg md:hidden"
        >
          🎁
        </button>
      </div>

      {/* ── Panneau droit (chat + cadeaux) ── */}
      <div className="flex flex-col w-full md:w-80 bg-brand-gray border-l border-white/10 h-64 md:h-full">
        {/* Onglets */}
        <div className="flex border-b border-white/10">
          <button
            onClick={() => setActiveTab('chat')}
            className={`flex-1 py-3 text-sm font-semibold transition ${activeTab === 'chat' ? 'text-white border-b-2 border-brand-pink' : 'text-white/40 hover:text-white/70'}`}
          >
            💬 Chat
          </button>
          <button
            onClick={() => setActiveTab('gifts')}
            className={`flex-1 py-3 text-sm font-semibold transition ${activeTab === 'gifts' ? 'text-white border-b-2 border-brand-pink' : 'text-white/40 hover:text-white/70'}`}
          >
            🎁 Cadeaux
          </button>
        </div>

        {activeTab === 'chat' ? (
          <>
            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-3 space-y-2">
              {messages.length === 0 && (
                <p className="text-white/30 text-xs text-center py-4">Aucun message pour l'instant…</p>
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

            {/* Input chat */}
            <form onSubmit={sendChat} className="p-3 border-t border-white/10 flex gap-2">
              {session ? (
                <>
                  <input
                    value={chatInput}
                    onChange={(e) => setChatInput(e.target.value)}
                    placeholder="Écrire un message…"
                    maxLength={200}
                    className="flex-1 bg-white/5 border border-white/10 rounded-full px-4 py-2 text-sm text-white placeholder-white/30 focus:outline-none focus:border-brand-pink transition"
                  />
                  <button
                    type="submit"
                    disabled={sendingChat || !chatInput.trim()}
                    className="bg-brand-pink text-white w-9 h-9 rounded-full flex items-center justify-center flex-shrink-0 hover:bg-red-500 transition disabled:opacity-40"
                  >
                    ➤
                  </button>
                </>
              ) : (
                <a href="/login" className="flex-1 text-center text-sm text-brand-pink hover:underline py-2">
                  Connecte-toi pour chatter
                </a>
              )}
            </form>
          </>
        ) : (
          <>
            {/* Solde */}
            <div className="px-4 py-2 border-b border-white/10 flex justify-between items-center">
              <span className="text-sm text-white/60">Ton solde</span>
              <span className="font-bold text-sm">🪙 {tokens.toLocaleString()}</span>
            </div>

            {/* Grille cadeaux */}
            <div className="flex-1 overflow-y-auto p-3 grid grid-cols-2 gap-2">
              {GIFTS.map((gift) => (
                <button
                  key={gift.id}
                  onClick={() => sendGift(gift.id, gift.emoji, gift.label, gift.cost)}
                  disabled={sendingGift === gift.id || !session || tokens < gift.cost}
                  className="bg-brand-dark rounded-xl p-3 text-center hover:bg-white/10 transition disabled:opacity-40 disabled:cursor-not-allowed relative"
                >
                  {sendingGift === gift.id && (
                    <div className="absolute inset-0 bg-black/50 rounded-xl flex items-center justify-center">
                      <span className="text-xs">…</span>
                    </div>
                  )}
                  <div className="text-3xl mb-1">{gift.emoji}</div>
                  <p className="text-xs font-medium truncate">{gift.label}</p>
                  <p className="text-brand-pink text-xs mt-0.5 font-bold">🪙 {gift.cost.toLocaleString()}</p>
                </button>
              ))}
            </div>

            <div className="p-3 border-t border-white/10">
              <a href="/wallet" className="block text-center text-xs text-brand-pink hover:underline">
                + Acheter des jetons
              </a>
            </div>
          </>
        )}
      </div>
    </div>
  )
}
