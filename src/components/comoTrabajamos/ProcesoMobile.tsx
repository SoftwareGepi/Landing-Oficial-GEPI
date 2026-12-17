import { useEffect, useRef } from 'react'
import { FASES } from './fases'
import { EnlaceProceso } from './partes'
import { DiagramaProcesoMobile } from './DiagramaProcesoMobile'

const ICONOS_CONDICION = [
  'M8 4.5V8l2 1.5M14 8a6 6 0 1 1-12 0 6 6 0 0 1 12 0Z',
  'M4 2h8v12H4zM6 5h4M6 8h4M6 11h2',
  'M2 13h12M3 10h2m1-3h2m1-3h3m-9 6v3m3-6v6m3-9v9',
  'M9 9a3 3 0 1 1 2.5-1.3L5 14H2v-3l4-4',
]

export function ProcesoMobile() {
  const lista = useRef<HTMLOListElement>(null)

  useEffect(() => {
    if (!lista.current || typeof IntersectionObserver === 'undefined') return
    if (!matchMedia('(max-width: 740px) and (orientation: portrait) and (prefers-reduced-motion: no-preference)').matches) return

    // Activa cada diagrama una sola vez, sin intervenir en el scroll de la página.
    const observador = new IntersectionObserver((entradas) => {
      for (const entrada of entradas) {
        if (!entrada.isIntersecting || entrada.intersectionRatio < .45) continue
        entrada.target.closest('.proceso-mobile-fase')?.setAttribute('data-senal-entrada', '')
        observador.unobserve(entrada.target)
      }
    }, { threshold: .45, rootMargin: '-65px 0px 0px' })
    lista.current.querySelectorAll('.proceso-mobile-diagrama').forEach((svg) => observador.observe(svg))
    return () => observador.disconnect()
  }, [])

  return (
    <div className="proceso-mobile">
    <ol ref={lista} className="proceso-mobile-linea" role="list">
      {FASES.map((fase, i) => (
        <li className="proceso-mobile-fase tablero-grilla" key={fase.numero}>
          <article className="proceso-mobile-tarjeta">
            <header className="proceso-mobile-titulo">
              <span>Fase {fase.numero} / 0{FASES.length}</span>
              <h3>{fase.titulo}</h3>
              <p className="proceso-mobile-condicion">
                <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d={ICONOS_CONDICION[i]} />
                </svg>
                {fase.meta}
              </p>
            </header>
            <DiagramaProcesoMobile indice={i} />
            <p className="proceso-mobile-cuerpo">{fase.explicacion}</p>
            <div className="proceso-mobile-progreso" aria-hidden="true">
              {FASES.map((marca, j) => <span key={marca.numero} data-alcanzada={j <= i ? '' : undefined} />)}
            </div>
          </article>
        </li>
      ))}
    </ol>
      <div className="proceso-mobile-accion">
        <EnlaceProceso />
      </div>
    </div>
  )
}
