import { useMemo, useState } from 'react'
import { Flecha } from '../components/comoTrabajamos/partes'
import ExploradorEstilo from '../components/ExploradorEstilo'
import { Logo, Sello } from '../components/Logo'
import { PROYECTOS } from '../components/proyectos/datos'
import BibliotecaV1 from './BibliotecaV1'
import BibliotecaV2 from './BibliotecaV2'
import type { Filtro, Origen } from './comun'

const VERSIONES = [
  { id: 'v1', nombre: 'Índice + ficha', Vista: BibliotecaV1 },
  { id: 'v2', nombre: 'Carriles', Vista: BibliotecaV2 },
]

const cuenta = (o: Origen) => PROYECTOS.filter((p) => p.origen === o).length

const FILTROS: { id: Filtro; nombre: string; n: number }[] = [
  { id: 'todos', nombre: 'Todos', n: PROYECTOS.length },
  { id: 'lab', nombre: 'Prototipos', n: cuenta('lab') },
  { id: 'produccion', nombre: 'En producción', n: cuenta('produccion') },
]

export default function ProyectosPage() {
  const [filtro, setFiltro] = useState<Filtro>('todos')
  const [version, setVersion] = useState(() => VERSIONES.find((v) => `#${v.id}` === location.hash)?.id ?? 'v1')
  const { Vista } = VERSIONES.find((v) => v.id === version)!
  const visibles = useMemo(() => PROYECTOS.filter((p) => filtro === 'todos' || p.origen === filtro), [filtro])

  return (
    <>
      <header className="sticky top-0 z-30 border-b border-tinta/[0.07] bg-papel/90 px-5 backdrop-blur-md sm:px-8">
        <div className="mx-auto flex h-20 max-w-[1200px] items-center justify-between gap-4">
          <a href="/" aria-label="GEPI Software, ir al inicio">
            <Logo alto={64} className="text-tinta" />
          </a>
          {/* Selector solo para la presentación al equipo; no forma parte de la página final */}
          <nav aria-label="Versión de la biblioteca" className="sin-barra flex min-w-0 gap-1 overflow-x-auto rounded-full border border-tinta/10 p-1 text-sm">
            {VERSIONES.map((v) => (
              <button
                key={v.id}
                type="button"
                aria-pressed={version === v.id}
                onClick={() => {
                  setVersion(v.id)
                  history.replaceState(null, '', `#${v.id}`)
                }}
                className={`whitespace-nowrap rounded-full px-3.5 py-1 transition-colors ${version === v.id ? 'bg-tinta text-papel' : 'text-tinta-suave hover:text-tinta'}`}
              >
                {v.nombre}
              </button>
            ))}
          </nav>
          <a href="/" className="group hidden items-center gap-2 text-sm text-tinta-suave transition-colors hover:text-tinta sm:inline-flex">
            <Flecha izquierda className="size-4 transition-transform duration-300 ease-salida group-hover:-translate-x-1" />
            Volver al inicio
          </a>
        </div>
      </header>

      <main>
        <section className="px-5 pb-12 pt-16 sm:px-8 lg:pb-16 lg:pt-24">
          <div className="fase-entra mx-auto max-w-[1200px]">
            <Sello texto="Proyectos" />
            <h1 className="text-[calc(clamp(2.75rem,6.2vw,5.25rem)*var(--escala-display,1))] leading-[0.95] font-medium tracking-[-0.04em] text-balance">Biblioteca de proyectos</h1>
            <p className="mt-7 max-w-[56ch] text-xl leading-relaxed text-tinta-suave text-pretty">
              Todo lo que construimos, separado con claridad: lo que ya funciona en producción y lo que todavía exploramos en el Laboratorio GEPI.
            </p>
          </div>
        </section>

        <section aria-label="Filtro" className="sticky top-20 z-20 border-y border-tinta/[0.08] bg-papel/90 px-5 py-3.5 backdrop-blur-md sm:px-8">
          <div className="sin-barra mx-auto flex max-w-[1200px] gap-2 overflow-x-auto">
            {FILTROS.map((f) => (
              <button
                key={f.id}
                type="button"
                aria-pressed={filtro === f.id}
                onClick={() => setFiltro(f.id)}
                className={`flex items-center gap-2 whitespace-nowrap rounded-full border px-4 py-1.5 text-sm transition-colors ${
                  filtro === f.id ? 'border-tinta bg-tinta text-papel' : 'border-tinta/20 text-tinta-suave hover:border-tinta/50 hover:text-tinta'
                }`}
              >
                {f.nombre}
                <span className="font-mono text-[11px] tabular-nums opacity-70">{f.n}</span>
              </button>
            ))}
          </div>
        </section>

        <section className="px-5 py-12 sm:px-8 lg:py-16">
          <div className="mx-auto max-w-[1200px]">
            <Vista key={`${version}-${filtro}`} visibles={visibles} />
          </div>
        </section>
      </main>

      <footer className="border-t border-tinta/[0.08] px-5 py-14 sm:px-8">
        <div className="mx-auto flex max-w-[1200px] flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-col gap-5">
            <Logo alto={64} className="text-tinta" />
            <p className="max-w-[48ch] text-lg text-tinta-suave text-pretty">En todos los casos, el código y los sistemas terminan siendo 100% tuyos.</p>
          </div>
          <a href="/" className="group inline-flex items-center gap-2 self-start text-tinta-suave transition-colors hover:text-tinta">
            <Flecha izquierda className="size-4 transition-transform duration-300 ease-salida group-hover:-translate-x-1" />
            Volver al inicio
          </a>
        </div>
      </footer>
      <ExploradorEstilo />
    </>
  )
}
