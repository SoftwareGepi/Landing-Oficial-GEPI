import { useEffect, useRef } from 'react'
import { Sello } from './Logo'
import { SERVICIOS } from './datosServicios'
import { enlaceWhatsApp } from './whatsapp'
import './servicios.css'

const SEÑALES = [
  ['M47 28h19v20h12', 'M108 48h12V28h19', 'M108 48h12v20h19'],
  ['M48 21h24v25h18', 'M48 46h42', 'M48 71h24V46h18'],
  ['M12 18h82v52H12z', 'M112 12h62v40h-62z'],
  ['M20 31 69 12l49 19 12 0v-8h9', 'M20 46l49 19 49-19v8h21', 'M20 61l49 19 49-19h12v8h9'],
]

/** Problema y servicios en una sola sección: lo que te pasa → lo que armamos. */
export default function SeccionServicios() {
  const seccion = useRef<HTMLElement>(null)

  useEffect(() => {
    if (!seccion.current) return
    const diagramas = seccion.current.querySelectorAll<SVGSVGElement>('.servicios-diagrama')
    const movimiento = matchMedia('(max-width: 740px) and (prefers-reduced-motion: no-preference)')
    const visibles = new Map<SVGSVGElement, { inicio: number; fin: number }>()
    const avances = new Map<SVGSVGElement, number>()
    let observador: IntersectionObserver | undefined
    let cuadro = 0
    let ultimoScroll = NaN

    const enPantalla = (limites: { inicio: number; fin: number }, scroll: number, alto: number) =>
      limites.fin > scroll && limites.inicio < scroll + alto

    function actualizar() {
      cuadro = 0
      const scroll = window.scrollY
      const alto = window.innerHeight
      ultimoScroll = scroll
      const cambios: { diagrama: SVGSVGElement; avance: number }[] = []
      visibles.forEach((limites, diagrama) => {
        if (!enPantalla(limites, scroll, alto)) return
        const rect = diagrama.getBoundingClientRect()
        visibles.set(diagrama, { inicio: rect.top + scroll, fin: rect.bottom + scroll })
        if (rect.bottom <= 0 || rect.top >= alto) return
        const avance = Math.max(0, Math.min(1, (alto - rect.top) / (alto * .72 + rect.height)))
        cambios.push({ diagrama, avance })
      })
      cambios.forEach(({ diagrama, avance }) => {
        if (avances.get(diagrama) === avance) return
        diagrama.style.setProperty('--avance-diagrama', String(avance))
        avances.set(diagrama, avance)
      })
    }

    function programar() {
      const scroll = window.scrollY
      if (!movimiento.matches || cuadro || scroll === ultimoScroll) return
      // La notificación de intersección puede llegar después de un salto de scroll.
      const alto = window.innerHeight
      if (Array.from(visibles.values()).some((limites) => enPantalla(limites, scroll, alto))) {
        cuadro = requestAnimationFrame(actualizar)
      }
    }

    function detener() {
      window.removeEventListener('scroll', programar)
      window.removeEventListener('resize', configurar)
      observador?.disconnect()
      observador = undefined
      visibles.clear()
      cancelAnimationFrame(cuadro)
      cuadro = 0
      ultimoScroll = NaN
    }

    function configurar() {
      detener()
      if (!movimiento.matches) return
      observador = new IntersectionObserver((entradas, origen) => {
        if (observador !== origen) return
        const scroll = window.scrollY
        entradas.forEach(({ target, isIntersecting, boundingClientRect }) => {
          const diagrama = target as SVGSVGElement
          if (isIntersecting) {
            visibles.set(diagrama, { inicio: boundingClientRect.top + scroll, fin: boundingClientRect.bottom + scroll })
          }
          else visibles.delete(diagrama)
        })
        ultimoScroll = NaN
        if (visibles.size) programar()
        else {
          cancelAnimationFrame(cuadro)
          cuadro = 0
        }
      })
      diagramas.forEach((diagrama) => observador!.observe(diagrama))
      window.addEventListener('scroll', programar, { passive: true })
      window.addEventListener('resize', configurar)
    }

    configurar()
    movimiento.addEventListener('change', configurar)
    return () => {
      movimiento.removeEventListener('change', configurar)
      detener()
    }
  }, [])

  return (
    <section ref={seccion} id="servicios" aria-labelledby="servicios-titulo" className="espaciado-seccion tablero-grilla text-white">
      <div className="contenedor-landing">
        <header>
          <Sello texto="Servicios" className="text-white/75 [&_svg]:text-white" />
          <h2 id="servicios-titulo" className="max-w-[19ch] text-[calc(clamp(2.15rem,4.65vw,4.25rem)*var(--escala-display,1))] leading-none font-semibold tracking-[-0.045em] lg:max-w-none">
            Menos trabajo a mano,<br className="hidden lg:block" />{' '}
            más control de tu negocio.
          </h2>
          <p className="mt-4 max-w-[49ch] text-base leading-relaxed text-white/75 text-pretty sm:text-lg">
            Partimos de lo que hoy te frena y armamos la pieza que lo resuelve.
          </p>
        </header>

        <ol className="servicios-lista mt-10 divide-y divide-white/20 border-y border-white/20 lg:mt-12">
          {SERVICIOS.map((s, i) => (
            <li key={s.nombre} data-revelar className="servicios-fila grid gap-6 py-8 lg:py-12">
              <div className="servicios-problema">
                <p className="font-mono text-xs text-senal">0{i + 1} · Lo que te pasa</p>
                <p className="mt-2.5 max-w-[26ch] text-xl leading-tight font-medium tracking-[-0.02em] text-white/80 sm:text-[1.5rem] lg:text-[1.75rem]">“{s.dolor}”</p>
              </div>
              <div className="servicios-solucion">
                <p className="font-mono text-xs text-white/70">Lo que armamos</p>
                <h3 className="mt-2.5 text-[1.65rem] leading-[1.1] font-semibold tracking-[-0.035em] lg:text-[clamp(1.8rem,2.4vw,2.25rem)]">{s.nombre}</h3>
                <ul className="mt-3 space-y-1.5 text-white/75">
                  {s.armamos.map((a) => (
                    <li key={a} className="flex gap-3 text-pretty">
                      <span aria-hidden="true" className="mt-[0.6em] size-1.5 shrink-0 bg-senal" />
                      {a}
                    </li>
                  ))}
                </ul>
                <p className="mt-3 font-medium text-white/90">{s.cierre}</p>
              </div>
              <div className="servicios-referencia">
                <figure className="m-0 min-w-0">
                  <svg
                    viewBox="0 0 186 92"
                    aria-hidden="true"
                    className="servicios-diagrama w-full max-w-[12rem] fill-none stroke-white/80 stroke-[1] lg:max-w-[13.5rem] [&_.datum]:stroke-white/40 [&_.datum]:[stroke-dasharray:3_3] [&_.signal]:fill-senal [&_.signal]:stroke-senal"
                  >
                    <g dangerouslySetInnerHTML={{ __html: s.dibujo }} />
                    <g className={i === 2 ? 'servicios-trazas servicios-trazas-pantallas' : 'servicios-trazas'}>
                      {SEÑALES[i].map((trazo) => <path key={trazo} d={trazo} pathLength="1" />)}
                    </g>
                  </svg>
                  <figcaption className="mt-1.5 font-mono text-xs leading-relaxed text-white/75">
                    {s.tecnologia.split(' · ').map((grupo) => grupo.replaceAll(' ', '\u00a0')).join('\u00a0· ')}
                  </figcaption>
                </figure>
                <a href={enlaceWhatsApp(s.mensajeWhatsApp)} className="cta-inicio servicios-cta" aria-label={`Consultar por esto: ${s.nombre} (WhatsApp)`}>
                  <span>Consultar por esto</span>
                  <svg aria-hidden="true" viewBox="0 0 16 16" className="size-3.5 shrink-0 text-senal" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M3 8h9m-4-4 4 4-4 4" />
                  </svg>
                </a>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
