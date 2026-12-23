import { useCallback, useEffect, useRef, useState } from 'react'

const COLORS = ['#e02c7a', '#f0568f', '#ff7f3f', '#ffc22e', '#f7418a', '#ff9db9', '#fff3f6']
const HEART = '#e02c7a'
const BLOOM_MS = 520
const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

// One ruffled moss rose, drawn once per colour and then stamped.
function sprite(color) {
  const c = document.createElement('canvas')
  c.width = c.height = 64
  const g = c.getContext('2d')
  g.translate(32, 32)
  for (const [n, d, r, a] of [[7, 17, 12, 1], [6, 10, 9, 0.9]]) {
    for (let i = 0; i < n; i++) {
      const t = (i / n) * Math.PI * 2 + (n === 6 ? 0.4 : 0)
      g.globalAlpha = a
      g.beginPath()
      g.arc(Math.cos(t) * d, Math.sin(t) * d, r, 0, 7)
      g.fillStyle = color
      g.fill()
      g.lineWidth = 1.3
      g.strokeStyle = 'rgba(110,0,50,.22)'
      g.stroke()
    }
  }
  g.globalAlpha = 1
  g.beginPath(); g.arc(0, 0, 6, 0, 7)
  g.fillStyle = color === '#ffc22e' ? '#d9641e' : '#ffd23e'
  g.fill()
  return c
}

function heartPath(g, x, y, s) {
  g.beginPath()
  g.moveTo(x, y + s * 0.5)
  g.bezierCurveTo(x - s * 1.1, y - s * 0.15, x - s * 0.5, y - s * 0.85, x, y - s * 0.28)
  g.bezierCurveTo(x + s * 0.5, y - s * 0.85, x + s * 1.1, y - s * 0.15, x, y + s * 0.5)
}

// Paint the message off screen, then read back where the flowers go.
function layout(w, h) {
  const c = document.createElement('canvas')
  c.width = w; c.height = h
  const g = c.getContext('2d', { willReadFrequently: true })
  g.textBaseline = 'middle'
  const small = w < 640
  const font = (px) => `700 ${px}px "Atkinson Hyperlegible", sans-serif`
  g.fillStyle = '#f00'
  if (small) {
    let px = 200
    g.font = font(px)
    px = Math.min(h * 0.42, (px * w * 0.9) / g.measureText('Meredith').width)
    g.font = font(px)
    g.textAlign = 'center'
    g.fillText('Meredith', w / 2, h * 0.71)
    g.font = font(px * 1.35)
    g.fillText('I', w / 2 - px * 0.75, h * 0.3)
    g.fillStyle = '#00f'
    heartPath(g, w / 2 + px * 0.4, h * 0.31, px * 0.95); g.fill()
  } else {
    let px = 200
    g.font = font(px)
    const unit = g.measureText('I').width + g.measureText('Meredith').width + px * 1.75
    px = Math.min(h * 0.62, (px * w * 0.9) / unit)
    g.font = font(px)
    const wi = g.measureText('I').width, wm = g.measureText('Meredith').width
    let x = (w - wi - wm - px * 1.75) / 2
    g.fillText('I', x, h * 0.53)
    x += wi + px * 0.85
    g.fillStyle = '#00f'
    heartPath(g, x, h * 0.53, px * 0.85); g.fill()
    g.fillStyle = '#f00'
    g.fillText('Meredith', x + px * 0.9, h * 0.53)
  }
  const data = g.getImageData(0, 0, w, h).data
  const step = small ? Math.max(4.2, w / 84) : Math.max(7, w / 135)
  const pts = []
  let seed = 7
  const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647)
  let row = 0
  for (let y = step / 2; y < h; y += step * 0.88, row++) {
    for (let x = (row % 2) * (step / 2); x < w; x += step) {
      const k = (Math.floor(y) * w + Math.floor(x)) * 4
      if (data[k + 3] < 130) continue
      const heart = data[k + 2] > data[k]
      pts.push({
        x: x + (rnd() - 0.5) * step * 0.3, y: y + (rnd() - 0.5) * step * 0.3,
        r: step * (0.66 + rnd() * 0.24), a: rnd() * 6, t: 0,
        c: heart ? HEART : COLORS[Math.floor(rnd() * COLORS.length)],
      })
    }
  }
  return pts
}

export default function MossRoseBed() {
  const canvas = useRef(null)
  const state = useRef({ pts: [], raf: 0, last: null })
  const [done, setDone] = useState(false)
  const [started, setStarted] = useState(false)

  const draw = useCallback(() => {
    const el = canvas.current
    if (!el) return
    const s = state.current, g = el.getContext('2d'), dpr = s.dpr
    const now = performance.now()
    let moving = false
    g.setTransform(dpr, 0, 0, dpr, 0, 0)
    g.drawImage(s.soil, 0, 0, s.w, s.h)
    for (const p of s.pts) {
      const k = p.t ? Math.min(1, Math.max(0, (now - p.t) / BLOOM_MS)) : 0
      if (p.t && k < 1) moving = true
      if (k < 0.3) {
        g.fillStyle = '#7da850'
        g.beginPath(); g.arc(p.x, p.y, p.r * 0.2, 0, 7); g.fill()
      }
      if (k > 0) {
        const e = 1 + 2.2 * (k - 1) ** 3 + 1.2 * (k - 1) ** 2
        const r = p.r * 1.12 * Math.max(0, e)
        g.save(); g.translate(p.x, p.y); g.rotate(p.a)
        g.drawImage(s.sprites[p.c], -r, -r, r * 2, r * 2)
        g.restore()
      }
    }
    s.raf = moving ? requestAnimationFrame(draw) : 0
  }, [])

  const kick = useCallback(() => {
    if (!state.current.raf) state.current.raf = requestAnimationFrame(draw)
  }, [draw])

  useEffect(() => {
    const el = canvas.current, s = state.current
    s.sprites = Object.fromEntries(COLORS.map((c) => [c, sprite(c)]))
    let alive = true, width = 0
    const build = () => {
      const w = Math.round(el.clientWidth), h = Math.round(el.clientHeight)
      if (!alive || !w || w === width) return
      width = w
      const full = s.pts.length > 0 && s.pts.every((p) => p.t)
      s.w = w; s.h = h; s.dpr = Math.min(2, window.devicePixelRatio || 1)
      el.width = w * s.dpr; el.height = h * s.dpr
      const soil = document.createElement('canvas')
      soil.width = w; soil.height = h
      const g = soil.getContext('2d')
      g.fillStyle = '#4b2f24'; g.fillRect(0, 0, w, h)
      for (let i = 0; i < (w * h) / 90; i++) {
        g.fillStyle = ['#5a3a2c', '#3d251c', '#66432f'][i % 3]
        g.beginPath(); g.arc((i * 97.3) % w, (i * 41.9 + ((i * i) % 57)) % h, 0.8 + (i % 4) * 0.6, 0, 7); g.fill()
      }
      s.soil = soil
      s.pts = layout(w, h)
      if (full) s.pts.forEach((p) => { p.t = 1 })
      else { setDone(false); setStarted(false) }
      kick()
    }
    document.fonts.load('700 100px "Atkinson Hyperlegible"').then(build, build)
    const ro = new ResizeObserver(() => document.fonts.ready.then(build))
    ro.observe(el)
    return () => { alive = false; ro.disconnect(); cancelAnimationFrame(s.raf); s.raf = 0 }
  }, [kick])

  const plantAt = (e) => {
    const box = canvas.current.getBoundingClientRect(), s = state.current
    const x = e.clientX - box.left, y = e.clientY - box.top
    const from = s.last ?? { x, y }, R = Math.max(30, s.w / 26), now = performance.now()
    const dx = x - from.x, dy = y - from.y, len = dx * dx + dy * dy || 1
    let hit = false
    for (const p of s.pts) {
      if (p.t) continue
      const k = Math.min(1, Math.max(0, ((p.x - from.x) * dx + (p.y - from.y) * dy) / len))
      const d = Math.hypot(p.x - from.x - k * dx, p.y - from.y - k * dy)
      if (d < R) { p.t = reduced() ? 1 : now + d * 4; hit = true }
    }
    s.last = { x, y }
    if (hit) {
      setStarted(true)
      if (s.pts.every((p) => p.t)) setDone(true)
      kick()
    }
  }
  const lift = () => { state.current.last = null }

  const plantAll = () => {
    const s = state.current, now = performance.now()
    s.pts.forEach((p) => { if (!p.t) p.t = reduced() ? 1 : now + (p.x / s.w) * 1900 + p.y * 0.6 })
    setStarted(true); setDone(true); kick()
  }
  const dig = () => {
    state.current.pts.forEach((p) => { p.t = 0 })
    setStarted(false); setDone(false); kick()
  }

  return (
    <div className="bed">
      <div className="siding" aria-hidden="true" />
      <canvas
        ref={canvas}
        role="img"
        aria-label="A flower bed where moss roses spell I, a heart, Meredith"
        onPointerDown={(e) => { lift(); plantAt(e) }}
        onPointerMove={plantAt}
        onPointerLeave={lift}
        onPointerUp={(e) => { if (e.pointerType !== 'mouse') lift() }}
      />
      <div className="bed-bar">
        <p>{done ? 'In full bloom.' : started ? 'Keep going, there are more to plant.' : 'Run your mouse or finger over the soil to plant the moss roses.'}</p>
        {done
          ? <button onClick={dig}>Plant it again</button>
          : <button onClick={plantAll}>Plant them all</button>}
      </div>
    </div>
  )
}
