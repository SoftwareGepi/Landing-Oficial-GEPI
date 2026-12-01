import { useEffect, useMemo, useRef, useState } from 'react'

/**
 * The signal's loop, one route after another with no pauses:
 *   route 0      GEPI logo → phase 1
 *   route k      phase k → phase k+1   (while phase k is shown)
 *   route total  last phase → back to the GEPI logo, then route 0 again
 * Arriving at a phase makes it active, and the next route leaves from it immediately.
 * Runs only while the section is on screen; a manual pick pauses it until `alternar()`.
 */
export function useRecorrido(total: number, duracionDe: (ruta: number) => number) {
  const ref = useRef<HTMLElement>(null)
  const [paso, setPaso] = useState({ ruta: 0, activa: -1, n: 0 })
  const [pausado, setPausado] = useState(false)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.3 })
    io.observe(el)
    return () => io.disconnect()
  }, [])

  const corriendo = visible && !pausado
  // Lock each route's duration when it starts: re-measures (font load, resize) must not restart the signal mid-way.
  const listo = duracionDe(paso.ruta) > 0
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const duracion = useMemo(() => duracionDe(paso.ruta), [paso.n, listo, corriendo])

  useEffect(() => {
    if (!corriendo || !duracion) return
    const t = setTimeout(
      () =>
        setPaso((p) => ({
          ruta: (p.ruta + 1) % (total + 1),
          // route r (< total) lands on phase r; the return route lands on the logo and keeps the last phase shown
          activa: p.ruta < total ? p.ruta : p.activa,
          n: p.n + 1,
        })),
      duracion,
    )
    return () => clearTimeout(t)
  }, [corriendo, paso.n, duracion, total])

  return {
    ref,
    /** Active phase, -1 before the first signal reaches phase 1 */
    activa: paso.activa,
    /** Phase to show in text (phase 1 while the very first signal is on its way) */
    mostrada: Math.max(0, paso.activa),
    ruta: paso.ruta,
    /** Changes on every new route: use as React key to restart the CSS animation */
    clave: String(paso.n),
    duracion,
    corriendo,
    pausado,
    elegir: (i: number) => {
      setPaso((p) => ({ ruta: i + 1, activa: i, n: p.n + 1 }))
      setPausado(true)
    },
    alternar: () => setPausado((v) => !v),
  }
}
