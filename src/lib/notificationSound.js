// Unique HALCON Executive Bell "Ding" Notification Sound (Web Audio API)
// Crisp two-tone metallic bell chime (C6 + G6 shimmer) — zero external audio file dependencies

let audioCtx = null

function getAudioContext() {
  if (typeof window === 'undefined') return null
  const Ctx = window.AudioContext || window.webkitAudioContext
  if (!Ctx) return null
  if (!audioCtx) audioCtx = new Ctx()
  if (audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {})
  }
  return audioCtx
}

export function primeHalconAudio() {
  getAudioContext()
}

export function playHalconDing() {
  const ctx = getAudioContext()
  if (!ctx) return

  const now = ctx.currentTime

  // Primary crisp bell strike (C6 = 1046.5Hz) + metallic overtone (2093Hz)
  const notes = [
    { freq: 1046.5, start: 0, dur: 0.75, gain: 0.28, type: 'sine' },
    { freq: 2093.0, start: 0, dur: 0.45, gain: 0.11, type: 'triangle' },
    // Second harmonious shimmer ding (G6 = 1567.98Hz) 110ms later
    { freq: 1567.98, start: 0.11, dur: 0.85, gain: 0.24, type: 'sine' },
    { freq: 3135.96, start: 0.11, dur: 0.4, gain: 0.07, type: 'sine' },
  ]

  notes.forEach(({ freq, start, dur, gain, type }) => {
    const osc = ctx.createOscillator()
    const env = ctx.createGain()
    osc.type = type
    osc.frequency.setValueAtTime(freq, now + start)

    env.gain.setValueAtTime(0.0001, now + start)
    env.gain.exponentialRampToValueAtTime(gain, now + start + 0.012)
    env.gain.exponentialRampToValueAtTime(0.0001, now + start + dur)

    osc.connect(env)
    env.connect(ctx.destination)
    osc.start(now + start)
    osc.stop(now + start + dur + 0.03)
  })
}
