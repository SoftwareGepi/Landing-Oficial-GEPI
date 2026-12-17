import { useEffect, useRef, useState } from 'react'

const MOVIMIENTO_REDUCIDO = '(prefers-reduced-motion: reduce)'

export function useReproduccion() {
  const ref = useRef<HTMLDivElement>(null)
  const [enVista, setEnVista] = useState(false)
  const [pestanaVisible, setPestanaVisible] = useState(() => !document.hidden)
  const [reducido, setReducido] = useState(() => matchMedia(MOVIMIENTO_REDUCIDO).matches)
  const [preferencia, setPreferencia] = useState<boolean | null>(null)
  const pausado = !(preferencia ?? !reducido)

  useEffect(() => {
    const movimiento = matchMedia(MOVIMIENTO_REDUCIDO)
    const visibilidad = () => setPestanaVisible(!document.hidden)
    const actualizarMovimiento = () => {
      setReducido(movimiento.matches)
      if (movimiento.matches) setPreferencia((actual) => actual === true ? null : actual)
    }
    const io = new IntersectionObserver(([entrada]) => setEnVista(entrada.isIntersecting), {
      rootMargin: '-12% 0px -12% 0px',
    })
    if (ref.current) io.observe(ref.current)
    document.addEventListener('visibilitychange', visibilidad)
    movimiento.addEventListener('change', actualizarMovimiento)
    return () => {
      io.disconnect()
      document.removeEventListener('visibilitychange', visibilidad)
      movimiento.removeEventListener('change', actualizarMovimiento)
    }
  }, [])

  return {
    ref,
    corriendo: enVista && pestanaVisible && !pausado,
    pausado,
    pausar: () => setPreferencia(false),
    alternar: () => setPreferencia(pausado),
  }
}

/** Conserva el tiempo restante al suspender un tramo. Elegir otro tramo cambia su clave. */
export function useAvanceRecorrido(corriendo: boolean, clave: number, duracion: number, avanzar: () => void) {
  const reloj = useRef({ clave, transcurrido: 0 })

  useEffect(() => {
    if (reloj.current.clave !== clave) reloj.current = { clave, transcurrido: 0 }
    if (!corriendo || !duracion) return

    const tramo = reloj.current
    const inicio = performance.now()
    const timer = window.setTimeout(avanzar, Math.max(0, duracion - tramo.transcurrido))
    return () => {
      window.clearTimeout(timer)
      tramo.transcurrido += performance.now() - inicio
    }
  }, [corriendo, clave, duracion, avanzar])
}
