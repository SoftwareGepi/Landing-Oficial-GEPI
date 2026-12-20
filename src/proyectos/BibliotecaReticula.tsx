import { Etiquetas, VistaDemo } from '../components/proyectos/partes'
import { MuestraProyectoMobile } from '../components/proyectos/MuestraProyectoMobile'
import type { Proyecto } from '../components/proyectos/datos'
import { agrupar, ANCLAS, type Origen } from './comun'

function Grupo({ origen, titulo, bajada, items, mobile }: { origen: Origen; titulo: string; bajada: string; items: Proyecto[]; mobile: boolean }) {
  return (
    <section id={ANCLAS[origen]} data-origen={origen} aria-label={titulo} className="biblioteca-grupo mt-[2.875rem] first:mt-0">
      <div className="max-w-[60ch]">
        <p className="biblioteca-grupo-conteo font-mono text-xs tabular-nums text-tinta-suave">{String(items.length).padStart(2, '0')} {items.length === 1 ? 'proyecto' : 'proyectos'}</p>
        <h2 tabIndex={mobile ? -1 : undefined} className="mt-2 text-[calc(clamp(1.75rem,3vw,2.5rem)*var(--escala-display,1))] leading-none font-semibold tracking-[-0.03em]">{titulo}</h2>
        <p className="mt-3 text-tinta-suave text-pretty">{bajada}</p>
      </div>
      <ul
        aria-label={`Proyectos: ${titulo}`}
        className="biblioteca-lista mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
      >
        {items.map((p) => (
          <li key={p.numero} className="min-w-0">
            <article className={`biblioteca-ficha flex h-full flex-col rounded-2xl border p-3 transition-colors duration-300 ${p.origen === 'lab' ? 'border-dashed border-tinta/35 hover:border-tinta/60' : 'border-tinta/15 hover:border-tinta/35'}`}>
              {mobile ? <MuestraProyectoMobile p={p} /> : <VistaDemo p={p} className="rounded-xl" sizes="(min-width: 1504px) 322px, (min-width: 1280px) calc((100vw - 112px) / 4 - 26px), (min-width: 1024px) calc((100vw - 96px) / 3 - 26px), calc((100vw - 80px) / 2 - 26px)" />}
              <div className="biblioteca-ficha-texto flex flex-1 flex-col px-2 pb-2 pt-5">
                {!mobile && <p className="font-mono text-xs tabular-nums text-tinta-suave">
                  <span className="text-tinta">{p.numero}</span> · {p.tipo} / {p.contexto}
                </p>}
                <h3 className="mt-3 text-[1.375rem] leading-tight font-semibold tracking-[-0.02em] text-balance">{p.titulo}</h3>
                <p className="mt-2 text-tinta-suave text-pretty">{p.resumen}</p>
                <dl className="mt-5 space-y-3 border-t border-tinta/12 pt-4">
                  <div>
                    <dt className="font-mono text-xs text-tinta-suave">Desafío</dt>
                    <dd className="mt-1 text-pretty">{p.desafio}</dd>
                  </div>
                  <div>
                    <dt className="font-mono text-xs text-senal-oscura">Resultado</dt>
                    <dd className="mt-1 font-semibold text-pretty">{p.resultado}</dd>
                  </div>
                </dl>
                <Etiquetas tags={p.tags} className="biblioteca-tecnologias mt-auto pt-5 text-tinta-suave [&>li]:whitespace-nowrap [&>li]:border-tinta/15 [&>li]:text-tinta-suave" />
              </div>
            </article>
          </li>
        ))}
      </ul>
    </section>
  )
}

export default function BibliotecaReticula({ visibles, mobile }: { visibles: Proyecto[]; mobile: boolean }) {
  return (
    <div>
      {agrupar(visibles).map((g) => (
        <Grupo key={g.origen} {...g} mobile={mobile} />
      ))}
    </div>
  )
}
