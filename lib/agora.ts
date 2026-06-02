import { RtcTokenBuilder, RtcRole } from 'agora-access-token'

export function generateAgoraToken(
  channelName: string,
  uid: number,
  role: 'host' | 'audience' = 'audience'
): string {
  const appId = process.env.AGORA_APP_ID!
  const appCertificate = process.env.AGORA_APP_CERTIFICATE!
  const expirationTimeInSeconds = 3600 // 1h
  const currentTimestamp = Math.floor(Date.now() / 1000)
  const privilegeExpiredTs = currentTimestamp + expirationTimeInSeconds

  const agoraRole = role === 'host' ? RtcRole.PUBLISHER : RtcRole.SUBSCRIBER

  return RtcTokenBuilder.buildTokenWithUid(
    appId,
    appCertificate,
    channelName,
    uid,
    agoraRole,
    privilegeExpiredTs
  )
}

// Génère un channel name unique pour un live
export function generateChannelName(liveId: string): string {
  return `live_${liveId}`
}
