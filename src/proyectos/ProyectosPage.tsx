import { useMemo, useState } from 'react'
import { Flecha } from '../components/comoTrabajamos/partes'
import { Logo, Sello } from '../components/Logo'
import { PROYECTOS } from '../components/proyectos/datos'
import BibliotecaReticula from './BibliotecaReticula'
import type { Filtro, Origen } from './comun'
import '../components/inicio/inicio.css'
import './biblioteca.css'

const cuenta = (o: Origen) => PROYECTOS.filter((p) => p.origen === o).length

const FILTROS: { id: Filtro; nombre: string; n: number }[] = [
  { id: 'todos', nombre: 'Todos', n: PROYECTOS.length },
  { id: 'lab', nombre: 'Prototipos', n: cuenta('lab') },
  { id: 'produccion', nombre: 'En producción', n: cuenta('produccion') },
]

export default function ProyectosPage() {
  const [filtro, setFiltro] = useState<Filtro>('todos')
  const visibles = useMemo(() => PROYECTOS.filter((p) => filtro === 'todos' || p.origen === filtro), [filtro])

  return (
    <div className="biblioteca-pagina">
      <header className="masthead shell biblioteca-navbar">
        <a href="/#proyectos" aria-label="GEPI Software, volver a la página principal" className="wordmark">
          <Logo alto={56} />
        </a>
        <a href="/#proyectos" className="nav-contact flex items-center gap-2 whitespace-nowrap">
          <Flecha izquierda className="hidden size-4 shrink-0 sm:block" />
          Volver al inicio
        </a>
      </header>

      <main>
        <section className="espaciado-seccion [--espacio-fin:calc(var(--espacio-seccion)*0.54)]">
          <div className="contenedor-landing fase-entra">
            <Sello texto="Proyectos" />
            <h1 className="text-[calc(clamp(2.75rem,6.2vw,5.25rem)*var(--escala-display,1))] leading-[0.95] font-semibold tracking-[-0.04em] text-balance">Biblioteca de proyectos</h1>
            <p className="mt-7 max-w-[56ch] text-xl leading-relaxed text-tinta-suave text-pretty">
              Todo lo que construimos, separado con claridad: lo que ya funciona en producción y lo que todavía exploramos en el Laboratorio GEPI.
            </p>
          </div>
        </section>

        <section aria-label="Filtro" className="sticky top-[var(--pin)] z-[9] bg-papel">
          <div className="contenedor-landing flex flex-wrap gap-1.5 border-y border-tinta/15 py-2 sm:gap-2 sm:py-3">
            {FILTROS.map((f) => (
              <button
                key={f.id}
                type="button"
                aria-pressed={filtro === f.id}
                onClick={() => setFiltro(f.id)}
                className={`flex min-h-11 items-center gap-1 whitespace-nowrap rounded-[7px] border px-2 text-xs font-medium transition-colors sm:gap-2 sm:px-4 sm:text-sm ${
                  filtro === f.id ? 'border-senal-oscura/60 bg-senal/60 text-tinta' : 'border-tinta/25 text-tinta-suave hover:border-tinta/55 hover:text-tinta'
                }`}
              >
                {f.nombre}
                <span className="font-mono text-[11px] tabular-nums opacity-70">{f.n}</span>
              </button>
            ))}
          </div>
        </section>

        <section className="espaciado-seccion [--espacio-inicio:calc(var(--espacio-seccion)*0.54)] [--espacio-fin:calc(var(--espacio-seccion-compacto,var(--espacio-seccion))*0.82)]">
          <div className="contenedor-landing">
            <BibliotecaReticula visibles={visibles} />
          </div>
        </section>
      </main>

      <footer className="espaciado-seccion bg-tinta text-papel [--espacio-inicio:calc(var(--espacio-seccion)*0.55)] [--espacio-fin:calc(var(--espacio-seccion)*0.35)]">
        <div className="contenedor-landing flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-col gap-4">
            <Logo alto={64} />
            <p className="max-w-[48ch] text-lg text-papel/80 text-pretty">Software a medida desde Villa Mercedes, San Luis.</p>
          </div>
          <a href="/#proyectos" className="cta-inicio biblioteca-volver gap-2 self-start whitespace-nowrap">
            <Flecha izquierda className="size-4 shrink-0" />
            Volver al inicio
          </a>
        </div>
        <div className="contenedor-landing mt-6 flex flex-wrap justify-between gap-x-6 gap-y-2 border-t border-papel/15 pt-4 text-sm text-papel/70">
          <span>© {new Date().getFullYear()} GEPI Software</span>
          <span>Villa Mercedes, San Luis, Argentina.</span>
        </div>
      </footer>
    </div>
  )
}
