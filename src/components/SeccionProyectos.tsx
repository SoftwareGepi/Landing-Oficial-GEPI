import { useEffect, useRef, useState } from 'react'
import { GepiMark } from './comoTrabajamos/GepiMark'
import { DESTACADOS } from './proyectos/datos'
import { CtaBiblioteca, EncabezadoProyectos, Etiquetas, Flujo, VistaDemo } from './proyectos/partes'

/**
 * Expediente en scroll: un escenario fijo a la izquierda (demo + arquitectura) que cambia
 * a medida que se lee cada capítulo a la derecha. Cada capítulo es un antes → después editorial.
 * En móvil no hay escenario fijo: cada capítulo trae su propia demo.
 */
export default function SeccionProyectos() {
  const [activo, setActivo] = useState(0)
  const capitulos = useRef<(HTMLElement | null)[]>([])

  useEffect(() => {
    // Active chapter = the one crossing a thin band at the middle of the viewport
    const io = new IntersectionObserver(
      (entradas) => entradas.forEach((e) => e.isIntersecting && setActivo(Number((e.target as HTMLElement).dataset.i))),
      { rootMargin: '-45% 0px -45% 0px' },
    )
    capitulos.current.forEach((c) => c && io.observe(c))
    return () => io.disconnect()
  }, [])

  const p = DESTACADOS[activo]

  return (
    <section id="proyectos" aria-labelledby="proyectos-titulo" data-espacio-inicio="compacto" data-espacio-fin="compacto" className="espaciado-seccion">
      <div className="contenedor-landing">
        <EncabezadoProyectos id="proyectos-titulo" />

        <div className="mt-16 grid gap-x-16 lg:mt-24 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]">
          {/* Escenario fijo (lg+) */}
          <div className="hidden lg:block">
            <div className="sticky top-[calc(var(--pin)+10px)]">
              <div className="tablero-grilla overflow-hidden rounded-2xl p-4 text-white shadow-[0_16px_34px_-22px_rgb(0_0_0/0.34)]">
                <div className="mb-4 flex items-center justify-between font-mono text-xs text-white/55">
                  <span className="flex items-center gap-2.5">
                    <GepiMark className="size-6 text-white" />
                    expediente / {p.numero} de 0{DESTACADOS.length}
                  </span>
                </div>
                {/* All demos stacked in one cell: cross-fade instead of remounting */}
                <div className="grid">
                  {DESTACADOS.map((q, i) => (
                    <div key={q.numero} aria-hidden={i !== activo} className={`col-start-1 row-start-1 transition-[opacity,filter] duration-700 ease-salida ${i === activo ? '' : 'opacity-0 blur-sm'}`}>
                      <VistaDemo p={q} className="rounded-xl border border-white/10" />
                    </div>
                  ))}
                </div>
                <div className="mt-5">
                  <Flujo key={p.numero} flujo={p.flujo} />
                </div>
              </div>

              <nav aria-label="Proyectos" className="mt-5 flex gap-2">
                {DESTACADOS.map((q, i) => (
                  <a
                    key={q.numero}
                    href={`#proyecto-${q.numero}`}
                    aria-current={i === activo ? 'location' : undefined}
                    className={`inline-grid min-h-10 min-w-11 place-items-center rounded-[7px] border px-3 font-mono text-xs tabular-nums transition-colors ${
                      i === activo ? 'border-senal-oscura/60 bg-senal/65 font-semibold text-tinta' : 'border-tinta/20 text-tinta-suave hover:border-tinta/50 hover:text-tinta'
                    }`}
                  >
                    {q.numero}
                  </a>
                ))}
              </nav>
            </div>
          </div>

          {/* Capítulos */}
          <div className="space-y-16 lg:space-y-0">
            {DESTACADOS.map((q, i) => (
              <article
                key={q.numero}
                id={`proyecto-${q.numero}`}
                data-i={i}
                ref={(el) => {
                  capitulos.current[i] = el
                }}
                className="flex scroll-mt-[var(--pin)] flex-col justify-center lg:min-h-[70vh] lg:py-6"
              >
                <VistaDemo p={q} className="mb-8 rounded-xl lg:hidden" />

                <p aria-hidden="true" className={`font-mono text-[clamp(2.5rem,6vw,5rem)] leading-[0.85] font-medium tracking-[-0.06em] text-tinta/30 tabular-nums transition-opacity duration-500 ${i === activo ? '' : 'lg:opacity-75'}`}>
                  {q.numero}
                </p>
                <p className="mt-3 font-mono text-xs text-tinta-suave">
                  {q.tipo} / {q.contexto}
                </p>
                <h3 className="mt-3 text-[calc(clamp(1.75rem,3vw,2.5rem)*var(--escala-display,1))] leading-[1.05] font-semibold tracking-[-0.03em] text-balance">{q.titulo}</h3>
                <p className="mt-4 max-w-[48ch] text-lg text-tinta-suave text-pretty">{q.resumen}</p>

                <div className="mt-10 grid gap-5 border-l border-tinta/20 pl-6">
                  <div>
                    <p className="font-mono text-xs text-tinta-suave">Desafío</p>
                    <p className="mt-1 max-w-[46ch] text-tinta-suave text-pretty">{q.desafio}</p>
                  </div>
                  <div>
                    <p className="font-mono text-xs text-senal-oscura">Resultado</p>
                    <p className="mt-1 max-w-[30ch] text-2xl leading-snug font-semibold tracking-[-0.02em] text-pretty">{q.resultado}</p>
                  </div>
                </div>

                <Etiquetas tags={q.tags} className="mt-8 text-tinta-suave [&>li]:whitespace-nowrap [&>li]:border-tinta/15 [&>li]:text-tinta-suave" />
              </article>
            ))}
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-6 border-t border-tinta/15 pt-10 sm:flex-row sm:items-center sm:justify-between">
          <p className="max-w-[44ch] text-lg text-tinta-suave text-pretty">Hay más proyectos, con desgloses técnicos, en la biblioteca completa.</p>
          <CtaBiblioteca className="self-start" />
        </div>
      </div>
    </section>
  )
}
