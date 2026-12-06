// Tiny Web Audio sound bank.
// - Buffers are decoded up front on an OfflineAudioContext (no autoplay warnings).
// - The real AudioContext is created on the first user gesture, as browsers require.
// - Mute preference is persisted in localStorage.

const SOUNDS = {
  chime: '/sounds/chime.mp3',
  crtOn: '/sounds/crt-on.mp3',
  crtOff: '/sounds/crt-off.mp3',
  disk: '/sounds/disk.mp3',
  key: '/sounds/key.mp3',
  click: '/sounds/click.mp3',
  hover: '/sounds/hover.mp3',
} as const

export type SoundName = keyof typeof SOUNDS

type PlayOptions = {
  volume?: number
  /** Playback-rate jitter (±), so repeated clicks don't sound robotic. */
  detune?: number
  /** A new sound on the same channel fades out the previous one. */
  channel?: string
  delay?: number
}

import { safeGet, safeSet } from '../storage'

const STORAGE_KEY = 'portfolio:sound'

class SoundBank {
  private ctx: AudioContext | null = null
  private master: GainNode | null = null
  private buffers = new Map<SoundName, AudioBuffer>()
  private channels = new Map<string, { src: AudioBufferSourceNode; gain: GainNode }>()
  private listeners = new Set<(muted: boolean) => void>()
  muted = typeof window !== 'undefined' && safeGet(STORAGE_KEY) === 'off'
  private started = false

  /**
   * Loads the sounds and waits for the first user gesture. Called by the 3D
   * view only, so the text version never downloads audio.
   */
  init() {
    if (this.started || typeof window === 'undefined') return
    this.started = true
    this.preload()
    const unlock = () => {
      this.ensureContext()
      window.removeEventListener('pointerdown', unlock, true)
      window.removeEventListener('keydown', unlock, true)
    }
    // capture phase: runs before the click handlers that want to play sounds
    window.addEventListener('pointerdown', unlock, true)
    window.addEventListener('keydown', unlock, true)
  }

  private async preload() {
    const decoder = new OfflineAudioContext(1, 1, 44100)
    await Promise.all(
      (Object.keys(SOUNDS) as SoundName[]).map(async (name) => {
        try {
          const res = await fetch(SOUNDS[name])
          const data = await res.arrayBuffer()
          this.buffers.set(name, await decoder.decodeAudioData(data))
        } catch {
          // a missing sound should never break the page
        }
      }),
    )
  }

  private ensureContext() {
    if (!this.ctx) {
      this.ctx = new AudioContext()
      this.master = this.ctx.createGain()
      this.master.gain.value = this.muted ? 0 : 1
      this.master.connect(this.ctx.destination)
    }
    if (this.ctx.state === 'suspended') void this.ctx.resume()
  }

  play(name: SoundName, { volume = 1, detune = 0, channel, delay = 0 }: PlayOptions = {}) {
    const ctx = this.ctx
    const buffer = this.buffers.get(name)
    if (!ctx || !this.master || !buffer || this.muted) return

    const at = ctx.currentTime + delay
    if (channel) this.fadeOut(channel, at)

    const src = ctx.createBufferSource()
    src.buffer = buffer
    if (detune) src.playbackRate.value = 1 + (Math.random() * 2 - 1) * detune
    const gain = ctx.createGain()
    gain.gain.value = volume
    src.connect(gain).connect(this.master)
    src.start(at)

    if (channel) {
      this.channels.set(channel, { src, gain })
      src.onended = () => {
        if (this.channels.get(channel)?.src === src) this.channels.delete(channel)
      }
    }
  }

  /** Quickly fades out whatever is playing on a channel. */
  stop(channel: string) {
    if (this.ctx) this.fadeOut(channel, this.ctx.currentTime)
  }

  private fadeOut(channel: string, at: number) {
    const prev = this.channels.get(channel)
    if (!prev) return
    prev.gain.gain.setTargetAtTime(0, at, 0.04)
    prev.src.stop(at + 0.3)
    this.channels.delete(channel)
  }

  setMuted(muted: boolean) {
    this.muted = muted
    safeSet(STORAGE_KEY, muted ? 'off' : 'on')
    if (this.ctx && this.master) this.master.gain.setTargetAtTime(muted ? 0 : 1, this.ctx.currentTime, 0.02)
    this.listeners.forEach((l) => l(muted))
  }

  subscribe(listener: (muted: boolean) => void) {
    this.listeners.add(listener)
    return () => {
      this.listeners.delete(listener)
    }
  }
}

export const sound = new SoundBank()
