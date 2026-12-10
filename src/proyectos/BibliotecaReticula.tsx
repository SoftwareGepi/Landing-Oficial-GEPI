import { Etiquetas, VistaDemo } from '../components/proyectos/partes'
import type { Proyecto } from '../components/proyectos/datos'
import { agrupar } from './comun'

function Grupo({ titulo, bajada, items }: { titulo: string; bajada: string; items: Proyecto[] }) {
  return (
    <section aria-label={titulo} className="mt-[2.875rem] first:mt-0">
      <div className="max-w-[60ch]">
        <p className="font-mono text-xs tabular-nums text-tinta-suave">{String(items.length).padStart(2, '0')} {items.length === 1 ? 'proyecto' : 'proyectos'}</p>
        <h2 className="mt-2 text-[calc(clamp(1.75rem,3vw,2.5rem)*var(--escala-display,1))] leading-none font-semibold tracking-[-0.03em]">{titulo}</h2>
        <p className="mt-3 text-tinta-suave text-pretty">{bajada}</p>
      </div>
      <ul
        aria-label={`Proyectos: ${titulo}`}
        className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
      >
        {items.map((p) => (
          <li key={p.numero} className="min-w-0">
            <article className={`biblioteca-ficha flex h-full flex-col rounded-2xl border p-3 transition-colors duration-300 ${p.origen === 'lab' ? 'border-dashed border-tinta/35 hover:border-tinta/60' : 'border-tinta/15 hover:border-tinta/35'}`}>
              <VistaDemo p={p} className="biblioteca-vista rounded-xl" />
              <div className="flex flex-1 flex-col px-2 pb-2 pt-5">
                <p className="font-mono text-xs tabular-nums text-tinta-suave">
                  <span className="text-tinta">{p.numero}</span> · {p.tipo} / {p.contexto}
                </p>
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
                <Etiquetas tags={p.tags} className="mt-auto pt-5 text-tinta-suave [&>li]:whitespace-nowrap [&>li]:border-tinta/15 [&>li]:text-tinta-suave" />
              </div>
            </article>
          </li>
        ))}
      </ul>
    </section>
  )
}

export default function BibliotecaReticula({ visibles }: { visibles: Proyecto[] }) {
  return (
    <div>
      {agrupar(visibles).map((g) => (
        <Grupo key={g.origen} titulo={g.titulo} bajada={g.bajada} items={g.items} />
      ))}
    </div>
  )
}
