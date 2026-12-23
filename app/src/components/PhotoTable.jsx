import { useEffect, useRef, useState } from 'react'

const SPOTS = [[1, 3, -5], [34, 0, 3], [67, 4, -2], [16, 47, 4], [52, 49, -4]]

export default function PhotoTable({ photos }) {
  const [open, setOpen] = useState(null)
  const [moved, setMoved] = useState({})
  const [order, setOrder] = useState(photos.map((_, i) => i))
  const drag = useRef(null)
  const dialog = useRef(null)

  useEffect(() => {
    const d = dialog.current
    if (open !== null && !d.open) d.showModal()
    if (open === null && d.open) d.close()
  }, [open])

  const go = (n) => setOpen((o) => (o + n + photos.length) % photos.length)

  const down = (e, i) => {
    if (e.button || window.innerWidth < 760) return
    const [x, y] = moved[i] ?? [0, 0]
    drag.current = { i, sx: e.clientX - x, sy: e.clientY - y, x0: e.clientX, y0: e.clientY, far: false }
    e.currentTarget.setPointerCapture(e.pointerId)
    setOrder((o) => [...o.filter((k) => k !== i), i])
  }
  const move = (e) => {
    const d = drag.current
    if (!d || !e.buttons) return
    if (Math.hypot(e.clientX - d.x0, e.clientY - d.y0) > 5) d.far = true
    if (d.far) setMoved((m) => ({ ...m, [d.i]: [e.clientX - d.sx, e.clientY - d.sy] }))
  }
  const click = (i) => {
    const wasDrag = drag.current?.far
    drag.current = null
    if (!wasDrag) setOpen(i)
  }

  const photo = open === null ? null : photos[open]
  return (
    <>
      <div className="table">
        {photos.map((p, i) => {
          const [l, t, r] = SPOTS[i % SPOTS.length], [dx, dy] = moved[i] ?? [0, 0]
          return (
            <button
              key={p.name} className="print" aria-label={`Open photo: ${p.name}`}
              style={{ left: `${l}%`, top: `${t}%`, zIndex: order.indexOf(i) + 1, '--r': `${r}deg`, '--x': `${dx}px`, '--y': `${dy}px` }}
              onPointerDown={(e) => down(e, i)} onPointerMove={move} onClick={() => click(i)}
            >
              <img src={p.src} alt="" draggable="false" />
            </button>
          )
        })}
      </div>

      <dialog
        ref={dialog} className="viewer" aria-label="Photo viewer"
        onClose={() => setOpen(null)}
        onClick={(e) => e.target === dialog.current && setOpen(null)}
        onKeyDown={(e) => { if (e.key === 'ArrowRight') go(1); if (e.key === 'ArrowLeft') go(-1) }}
      >
        {photo && (
          <>
            <img src={photo.src} alt={photo.alt} />
            {photo.caption && <p>{photo.caption}</p>}
            <div className="viewer-bar">
              <button onClick={() => go(-1)}>Previous</button>
              <button onClick={() => setOpen(null)}>Close</button>
              <button onClick={() => go(1)}>Next</button>
            </div>
          </>
        )}
      </dialog>
    </>
  )
}
