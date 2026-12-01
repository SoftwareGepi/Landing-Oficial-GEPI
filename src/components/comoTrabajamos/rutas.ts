import { useLayoutEffect, useState, type RefObject } from 'react'

export type P = { x: number; y: number }
export type Plano = { puntos: Record<string, P>; ancho: number; alto: number; horizontal: boolean }

/**
 * Measures every [data-port] inside the container (centre point, container coordinates).
 * Re-measures on any size change of the container or its [data-node] children.
 */
export function usePlano(ref: RefObject<HTMLElement | null>) {
  const [plano, setPlano] = useState<Plano | null>(null)
  useLayoutEffect(() => {
    const el = ref.current
    if (!el) return
    const medir = () => {
      const caja = el.getBoundingClientRect()
      const puntos: Record<string, P> = {}
      el.querySelectorAll<HTMLElement>('[data-port]').forEach((n) => {
        const r = n.getBoundingClientRect()
        if (r.width) puntos[n.dataset.port!] = { x: r.left + r.width / 2 - caja.left, y: r.top + r.height / 2 - caja.top }
      })
      setPlano({ puntos, ancho: caja.width, alto: caja.height, horizontal: window.matchMedia('(min-width: 48rem)').matches })
    }
    medir()
    const ro = new ResizeObserver(medir)
    ro.observe(el)
    el.querySelectorAll('[data-node]').forEach((n) => ro.observe(n))
    return () => ro.disconnect()
  }, [ref])
  return plano
}

/** Polyline with rounded corners (cable look). */
export function ortogonal(pts: P[], radio = 12) {
  const hacia = (b: P, a: P, r: number) => {
    const d = Math.hypot(a.x - b.x, a.y - b.y) || 1
    return { x: b.x + ((a.x - b.x) / d) * r, y: b.y + ((a.y - b.y) / d) * r }
  }
  let d = `M${pts[0].x} ${pts[0].y}`
  for (let i = 1; i < pts.length - 1; i++) {
    const [a, b, c] = [pts[i - 1], pts[i], pts[i + 1]]
    const r = Math.min(radio, Math.hypot(a.x - b.x, a.y - b.y) / 2, Math.hypot(c.x - b.x, c.y - b.y) / 2)
    const p1 = hacia(b, a, r)
    const p2 = hacia(b, c, r)
    d += ` L${p1.x} ${p1.y} Q${b.x} ${b.y} ${p2.x} ${p2.y}`
  }
  const z = pts[pts.length - 1]
  return `${d} L${z.x} ${z.y}`
}


export function largo(d: string) {
  const p = document.createElementNS('http://www.w3.org/2000/svg', 'path')
  p.setAttribute('d', d)
  return p.getTotalLength()
}

/**
 * Every phase lasts exactly `tramoMs`.
 * Routes 1..n-1 (phase → phase) take `tramoMs` each. The last phase's time is shared by the return
 * (last phase → logo) and route 0 (logo → phase 1) in proportion to their length, so the loop back
 * runs at one steady speed and never makes the last phase linger.
 */
export function duraciones(rutas: string[], tramoMs: number) {
  const n = rutas.length - 1 // index of the return route
  const lRetorno = largo(rutas[n])
  const lInicio = largo(rutas[0])
  const inicio = Math.max(350, (tramoMs * lInicio) / (lRetorno + lInicio))
  return rutas.map((_, i) => (i === 0 ? inicio : i === n ? tramoMs - inicio : tramoMs))
}
