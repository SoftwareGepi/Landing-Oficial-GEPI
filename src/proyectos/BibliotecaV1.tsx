import { useRef, useState } from 'react'
import { Etiquetas, Flujo, VistaDemo } from '../components/proyectos/partes'
import type { Proyecto } from '../components/proyectos/datos'
import { agrupar, Insignia, useBordes } from './comun'

function Detalle({ p }: { p: Proyecto }) {
  return (
    <div className="fase-entra">
      <VistaDemo p={p} className="rounded-xl" />
      <div className="tablero-grilla mt-3 rounded-xl p-3 text-white">
        <p className="mb-2.5 font-mono text-[11px] text-white/50">arquitectura</p>
        <Flujo flujo={p.flujo} />
      </div>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
        <p className="font-mono text-xs tabular-nums text-tinta-suave">
          <span className="text-tinta">{p.numero}</span> · {p.tipo} / {p.contexto}
        </p>
        <Insignia origen={p.origen} className="text-tinta-suave" />
      </div>
      <h3 className="mt-3 text-[calc(clamp(1.5rem,2.4vw,2rem)*var(--escala-display,1))] leading-tight font-medium tracking-[-0.025em] text-balance">{p.titulo}</h3>
      <p className="mt-3 max-w-[56ch] text-lg text-tinta-suave text-pretty">{p.resumen}</p>

      <dl className="mt-6 grid gap-6 border-t border-tinta/12 pt-6 sm:grid-cols-2">
        <div>
          <dt className="font-mono text-xs text-tinta-suave">Desafío</dt>
          <dd className="mt-1.5 text-pretty">{p.desafio}</dd>
        </div>
        <div>
          <dt className="font-mono text-xs text-tinta-suave">Resultado</dt>
          <dd className="mt-1.5 text-lg leading-snug font-medium text-pretty">{p.resultado}</dd>
        </div>
      </dl>
      <Etiquetas tags={p.tags} className="mt-6 text-tinta-suave" />
    </div>
  )
}

/**
 * Biblioteca V1 · Índice + ficha. Una lista compacta (una línea por proyecto, con su propio scroll) y una
 * ficha fija al lado. Crece a cientos de proyectos sin alargar la página; en móvil la ficha se abre bajo la fila.
 */
export default function BibliotecaV1({ visibles }: { visibles: Proyecto[] }) {
  const [sel, setSel] = useState<string | null>(null)
  const activo = visibles.find((p) => p.numero === sel) ?? visibles[0]
  const grupos = agrupar(visibles)
  const lista = useRef<HTMLDivElement>(null)
  const fade = useBordes(lista, 'y')

  return (
    <div className="grid gap-x-12 gap-y-8 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)]">
      <div ref={lista} style={fade} className="sin-barra lg:max-h-[min(78vh,760px)] lg:overflow-y-auto" tabIndex={-1}>
        {grupos.map((g) => (
          <section key={g.origen} aria-labelledby={`indice-${g.origen}`} className="mb-6 last:mb-0">
            <h2
              id={`indice-${g.origen}`}
              className="sticky top-0 z-10 flex items-baseline justify-between gap-3 bg-papel py-2.5 font-mono text-xs text-tinta-suave"
            >
              {g.titulo}
              <span className="tabular-nums">{String(g.items.length).padStart(2, '0')}</span>
            </h2>
            <ul className="space-y-1.5">
              {g.items.map((p) => {
                const esActivo = p.numero === activo.numero
                return (
                  <li key={p.numero}>
                    <button
                      type="button"
                      aria-pressed={esActivo}
                      onClick={() => setSel(p.numero)}
                      className={`flex w-full items-start gap-4 rounded-xl border px-4 py-3.5 text-left transition-colors duration-300 ${
                        esActivo ? 'border-tinta bg-tinta text-papel' : `${p.origen === 'lab' ? 'border-dashed' : ''} border-tinta/20 hover:border-tinta/50`
                      }`}
                    >
                      <span className="pt-0.5 font-mono text-sm tabular-nums opacity-70">{p.numero}</span>
                      <span className="min-w-0">
                        <span className="block font-medium leading-snug text-balance">{p.titulo}</span>
                        <span className={`mt-1 block font-mono text-xs ${esActivo ? 'opacity-70' : 'text-tinta-suave'}`}>
                          {p.tipo} / {p.contexto}
                        </span>
                      </span>
                    </button>
                    {/* Móvil: la ficha se abre justo debajo de la fila elegida */}
                    {esActivo && sel !== null && (
                      <div className="mt-3 mb-5 lg:hidden">
                        <Detalle p={p} />
                      </div>
                    )}
                  </li>
                )
              })}
            </ul>
          </section>
        ))}
      </div>

      <div className="hidden lg:block">
        <div className="sticky top-40" aria-live="polite">
          <Detalle key={activo.numero} p={activo} />
        </div>
      </div>
    </div>
  )
}
