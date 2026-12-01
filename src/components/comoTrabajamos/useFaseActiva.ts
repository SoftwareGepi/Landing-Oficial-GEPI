import { useEffect, useRef, useState } from 'react'

/**
 * Auto-advance with a "data packet" handoff along the wires:
 *   active phase dwells (`permanenciaMs`) → packet travels to the next one (`viajeMs`) → next becomes active.
 * Only runs while the section is on screen. A manual pick pauses it until `alternar()`.
 * The packet also plays under prefers-reduced-motion: it is a small dot on a line (no large movement)
 * and it is what explains the phase change. Decorative motion (scan line, pulses) is still reduced in CSS.
 */
export function useFaseActiva(total: number, { permanenciaMs = 3800, viajeMs = 1500 } = {}) {
  const ref = useRef<HTMLElement>(null)
  const [activa, setActiva] = useState(0)
  const [enviando, setEnviando] = useState(false)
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

  useEffect(() => {
    if (!corriendo) return
    if (!enviando) {
      const t = setTimeout(() => setEnviando(true), permanenciaMs)
      return () => clearTimeout(t)
    }
    const t = setTimeout(() => {
      setActiva((a) => (a + 1) % total)
      setEnviando(false)
    }, viajeMs)
    return () => clearTimeout(t)
  }, [corriendo, enviando, activa, total, permanenciaMs, viajeMs])

  return {
    ref,
    activa,
    /** Phase the packet is heading to */
    destino: (activa + 1) % total,
    /** True while a packet is on its way along the wire */
    enviando: enviando && corriendo,
    corriendo,
    pausado,
    permanenciaMs,
    viajeMs,
    elegir: (i: number) => {
      setActiva(i)
      setEnviando(false)
      setPausado(true)
    },
    alternar: () => {
      setEnviando(false)
      setPausado((p) => !p)
    },
  }
}
