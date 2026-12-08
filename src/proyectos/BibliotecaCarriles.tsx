import { useRef } from 'react'
import { Flecha } from '../components/comoTrabajamos/partes'
import { Etiquetas, VistaDemo } from '../components/proyectos/partes'
import type { Proyecto } from '../components/proyectos/datos'
import { agrupar, useBordes } from './comun'

function Carril({ titulo, bajada, items }: { titulo: string; bajada: string; items: Proyecto[] }) {
  const tira = useRef<HTMLUListElement>(null)
  const fade = useBordes(tira, 'x')
  const mover = (dir: 1 | -1) => tira.current?.scrollBy({ left: dir * tira.current.clientWidth * 0.8, behavior: 'smooth' })

  return (
    <section aria-label={titulo} className="mt-14 first:mt-0">
      <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-end sm:justify-between sm:gap-6">
        <div className="max-w-[60ch]">
          <p className="font-mono text-xs tabular-nums text-tinta-suave">{String(items.length).padStart(2, '0')} {items.length === 1 ? 'proyecto' : 'proyectos'}</p>
          <h2 className="mt-2 text-[calc(clamp(1.75rem,3vw,2.5rem)*var(--escala-display,1))] leading-none font-medium tracking-[-0.03em]">{titulo}</h2>
          <p className="mt-3 text-tinta-suave text-pretty">{bajada}</p>
        </div>
        <div className="flex shrink-0 gap-2">
          <button type="button" onClick={() => mover(-1)} aria-label={`Anteriores en ${titulo}`} className="grid size-11 place-items-center rounded-full border border-tinta/20 text-tinta-suave transition-colors hover:border-tinta/60 hover:text-tinta">
            <Flecha izquierda className="size-4" />
          </button>
          <button type="button" onClick={() => mover(1)} aria-label={`Siguientes en ${titulo}`} className="grid size-11 place-items-center rounded-full border border-tinta/20 text-tinta-suave transition-colors hover:border-tinta/60 hover:text-tinta">
            <Flecha className="size-4" />
          </button>
        </div>
      </div>

      {/* Tira horizontal con encaje: crece a lo ancho, no a lo largo. La tarjeta siguiente asoma para invitar a deslizar. */}
      <ul
        ref={tira}
        style={fade}
        tabIndex={0}
        aria-label={`Proyectos: ${titulo}`}
        className="sin-barra -mx-5 mt-8 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-px-5 px-5 pb-5 sm:-mx-8 sm:scroll-px-8 sm:px-8"
      >
        {items.map((p) => (
          <li key={p.numero} className="w-[min(85vw,400px)] shrink-0 snap-start">
            <article className={`flex h-full flex-col rounded-2xl border p-3 transition-colors duration-300 ${p.origen === 'lab' ? 'border-dashed border-tinta/35 hover:border-tinta/60' : 'border-tinta/15 hover:border-tinta/35'}`}>
              <VistaDemo p={p} className="rounded-xl" />
              <div className="flex flex-1 flex-col px-2 pb-2 pt-5">
                <p className="font-mono text-xs tabular-nums text-tinta-suave">
                  <span className="text-tinta">{p.numero}</span> · {p.tipo} / {p.contexto}
                </p>
                <h3 className="mt-3 text-xl leading-tight font-medium tracking-[-0.02em] text-balance">{p.titulo}</h3>
                <p className="mt-2 text-tinta-suave text-pretty">{p.resumen}</p>
                <dl className="mt-5 space-y-3 border-t border-tinta/12 pt-4">
                  <div>
                    <dt className="font-mono text-xs text-tinta-suave">Desafío</dt>
                    <dd className="mt-1 text-pretty">{p.desafio}</dd>
                  </div>
                  <div>
                    <dt className="font-mono text-xs text-tinta-suave">Resultado</dt>
                    <dd className="mt-1 font-medium text-pretty">{p.resultado}</dd>
                  </div>
                </dl>
                <Etiquetas tags={p.tags} className="mt-auto pt-5 text-tinta-suave" />
              </div>
            </article>
          </li>
        ))}
      </ul>
    </section>
  )
}

/** Carriles horizontales: un carril por tipo, con flechas y encaje al deslizar. Más proyectos = carril más largo, página igual de corta. */
export default function BibliotecaCarriles({ visibles }: { visibles: Proyecto[] }) {
  return (
    <div>
      {agrupar(visibles).map((g) => (
        <Carril key={g.origen} titulo={g.titulo} bajada={g.bajada} items={g.items} />
      ))}
    </div>
  )
}
