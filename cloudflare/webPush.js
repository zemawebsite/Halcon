// Zero-Dependency RFC 8291 (aes128gcm) + VAPID ES256 Web Push for Cloudflare Workers

function b64urlEncode(bytes) {
  let str = ''
  const arr = bytes instanceof Uint8Array ? bytes : new Uint8Array(bytes)
  for (let i = 0; i < arr.length; i++) str += String.fromCharCode(arr[i])
  return btoa(str).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '')
}

function b64urlDecode(str) {
  const pad = '='.repeat((4 - (str.length % 4)) % 4)
  const base64 = (str + pad).replace(/-/g, '+').replace(/_/g, '/')
  const raw = atob(base64)
  const out = new Uint8Array(raw.length)
  for (let i = 0; i < raw.length; i++) out[i] = raw.charCodeAt(i)
  return out
}

function concatBytes(...arrays) {
  const total = arrays.reduce((sum, a) => sum + a.length, 0)
  const out = new Uint8Array(total)
  let offset = 0
  for (const a of arrays) {
    out.set(a, offset)
    offset += a.length
  }
  return out
}

async function hmacSha256(keyBytes, dataBytes) {
  const key = await crypto.subtle.importKey('raw', keyBytes, { name: 'HMAC', hash: 'SHA-256' }, false, ['sign'])
  return new Uint8Array(await crypto.subtle.sign('HMAC', key, dataBytes))
}

async function hkdf(salt, ikm, info, length) {
  const prk = await hmacSha256(salt, ikm)
  const infoWithCounter = concatBytes(info, new Uint8Array([1]))
  const okm = await hmacSha256(prk, infoWithCounter)
  return okm.slice(0, length)
}

async function createVapidAuthHeader(endpoint, subject, publicKeyB64Url, privateJwk) {
  const url = new URL(endpoint)
  const audience = `${url.protocol}//${url.host}`
  const exp = Math.floor(Date.now() / 1000) + 12 * 3600

  const header = b64urlEncode(new TextEncoder().encode(JSON.stringify({ typ: 'JWT', alg: 'ES256' })))
  const claims = b64urlEncode(new TextEncoder().encode(JSON.stringify({ aud: audience, exp, sub: subject })))
  const unsigned = `${header}.${claims}`

  const signingKey = await crypto.subtle.importKey(
    'jwk',
    privateJwk,
    { name: 'ECDSA', namedCurve: 'P-256' },
    false,
    ['sign'],
  )
  const signature = new Uint8Array(
    await crypto.subtle.sign(
      { name: 'ECDSA', hash: 'SHA-256' },
      signingKey,
      new TextEncoder().encode(unsigned),
    ),
  )

  const jwt = `${unsigned}.${b64urlEncode(signature)}`
  return `vapid t=${jwt}, k=${publicKeyB64Url}`
}

async function encryptPayloadAes128Gcm(plaintext, subscriberP256dhB64Url, subscriberAuthB64Url) {
  const uaPublicBytes = b64urlDecode(subscriberP256dhB64Url)
  const authSecret = b64urlDecode(subscriberAuthB64Url)

  const uaPublicKey = await crypto.subtle.importKey(
    'raw',
    uaPublicBytes,
    { name: 'ECDH', namedCurve: 'P-256' },
    true,
    [],
  )

  const asKeyPair = await crypto.subtle.generateKey({ name: 'ECDH', namedCurve: 'P-256' }, true, ['deriveBits'])
  const asPublicBytes = new Uint8Array(await crypto.subtle.exportKey('raw', asKeyPair.publicKey))

  const sharedSecret = new Uint8Array(
    await crypto.subtle.deriveBits({ name: 'ECDH', public: uaPublicKey }, asKeyPair.privateKey, 256),
  )

  const keyInfo = concatBytes(new TextEncoder().encode('WebPush: info\0'), uaPublicBytes, asPublicBytes)
  const ikm = await hkdf(authSecret, sharedSecret, keyInfo, 32)

  const salt = crypto.getRandomValues(new Uint8Array(16))
  const cek = await hkdf(salt, ikm, new TextEncoder().encode('Content-Encoding: aes128gcm\0'), 16)
  const nonce = await hkdf(salt, ikm, new TextEncoder().encode('Content-Encoding: nonce\0'), 12)

  const aesKey = await crypto.subtle.importKey('raw', cek, { name: 'AES-GCM' }, false, ['encrypt'])
  const paddedPlaintext = concatBytes(new TextEncoder().encode(plaintext), new Uint8Array([2]))
  const ciphertext = new Uint8Array(await crypto.subtle.encrypt({ name: 'AES-GCM', iv: nonce }, aesKey, paddedPlaintext))

  // RFC 8291 header: salt (16) || rs (4, 4096) || idlen (1, 65) || keyid (65)
  const rs = new Uint8Array([0, 0, 16, 0])
  const idlen = new Uint8Array([asPublicBytes.length])
  return concatBytes(salt, rs, idlen, asPublicBytes, ciphertext)
}

export async function sendWebPush(subscription, payloadObj, env) {
  if (!env.VAPID_PUBLIC_KEY || !env.VAPID_PRIVATE_JWK) {
    return { ok: false, status: 0, error: 'VAPID keys not configured' }
  }
  const privateJwk =
    typeof env.VAPID_PRIVATE_JWK === 'string'
      ? JSON.parse(env.VAPID_PRIVATE_JWK)
      : env.VAPID_PRIVATE_JWK
  const subject = env.VAPID_SUBJECT || 'mailto:admin@halconengineering.com'
  const authorization = await createVapidAuthHeader(subscription.endpoint, subject, env.VAPID_PUBLIC_KEY, privateJwk)
  const encryptedBody = await encryptPayloadAes128Gcm(
    JSON.stringify(payloadObj),
    subscription.p256dh,
    subscription.auth,
  )

  const res = await fetch(subscription.endpoint, {
    method: 'POST',
    headers: {
      Authorization: authorization,
      'Content-Encoding': 'aes128gcm',
      'Content-Type': 'application/octet-stream',
      TTL: '86400',
      Urgency: 'high',
    },
    body: encryptedBody,
  })

  return { ok: res.ok, status: res.status }
}
