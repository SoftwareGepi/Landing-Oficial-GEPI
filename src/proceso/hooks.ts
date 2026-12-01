import { useEffect, useRef, useState } from 'react'

/** True once the element has scrolled into view (then stays true). */
export function useEnVista<T extends Element>(threshold = 0.35) {
  const ref = useRef<T>(null)
  const [visto, setVisto] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setVisto(true)
          io.disconnect()
        }
      },
      { threshold },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [threshold])
  return [ref, visto] as const
}

/**
 * Reveals every [data-revelar] element as it enters the viewport.
 * Content is visible by default; hiding only starts once this runs (no JS = no invisible page).
 */
export function useRevelar() {
  useEffect(() => {
    document.documentElement.classList.add('revelar-listo')
    const io = new IntersectionObserver(
      (entradas) =>
        entradas.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('visible')
            io.unobserve(e.target)
          }
        }),
      { rootMargin: '0px 0px -8% 0px' },
    )
    document.querySelectorAll('[data-revelar]').forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])
}

/** Steps 0..n-1 on an interval while `activo`; used for small looping demos. */
export function useCiclo(n: number, ms: number, activo: boolean) {
  const [i, setI] = useState(0)
  useEffect(() => {
    if (!activo) return
    const t = setInterval(() => setI((x) => (x + 1) % n), ms)
    return () => clearInterval(t)
  }, [n, ms, activo])
  return i
}

