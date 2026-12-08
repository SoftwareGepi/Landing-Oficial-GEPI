import { Flecha } from '../comoTrabajamos/partes'
import { GepiMark } from '../comoTrabajamos/GepiMark'
import { Sello } from '../Logo'
import type { Proyecto } from './datos'

export function EncabezadoProyectos({ id, className = '' }: { id: string; className?: string }) {
  return (
    <header className={className}>
      <Sello texto="Proyectos" />
      <h2 id={id} className="text-[calc(clamp(2.5rem,5vw,4.25rem)*var(--escala-display,1))] leading-[0.98] font-medium tracking-[-0.035em] text-balance">
        Proyectos y prototipos
      </h2>
      <p className="mt-6 max-w-[52ch] text-lg leading-relaxed text-tinta-suave text-pretty">
        Sistemas que ya funcionan y prototipos de nuestro Laboratorio GEPI. Cada uno resuelve un problema operativo concreto, con tecnología auditable y código que es tuyo.
      </p>
    </header>
  )
}

export function CtaBiblioteca({ className = '' }: { className?: string }) {
  return (
    <a
      href="/proyectos"
      className={`group inline-flex items-center gap-3 rounded-full bg-tinta py-3.5 pl-6 pr-5 font-medium text-papel transition-[background-color,box-shadow] duration-300 hover:bg-tinta/85 hover:shadow-[0_10px_24px_-12px_rgb(0_0_0/0.55)] ${className}`}
    >
      Explorar la biblioteca completa de proyectos
      <Flecha className="size-4 shrink-0 transition-transform duration-300 ease-salida group-hover:translate-x-1" />
    </a>
  )
}

export function Etiquetas({ tags, className = '' }: { tags: string[]; className?: string }) {
  return (
    <ul className={`flex flex-wrap gap-1.5 ${className}`}>
      {tags.map((t) => (
        <li key={t} className="rounded-md border border-current/20 px-2 py-0.5 font-mono text-[11px] text-current/70">
          {t}
        </li>
      ))}
    </ul>
  )
}

/** Grayscale 16:9 stand-in for the video / interactive demo. Swap its contents for a <video> or iframe later. */
export function VistaDemo({ p, className = '' }: { p: Proyecto; className?: string }) {
  return (
    <div
      role="img"
      aria-label={`Vista previa de ${p.titulo} (imagen de muestra)`}
      className={`tablero-grilla relative aspect-video overflow-hidden text-white grayscale ${className}`}
    >
      {/* shortcut: capturas de muestra (public/proyectos/NN.svg); reemplazar por capturas o video reales con el mismo nombre */}
      <img src={`/proyectos/${p.numero}.svg`} alt="" loading="lazy" className="absolute inset-0 size-full object-cover" />
      <span className="absolute bottom-3 left-3 flex items-center gap-2 rounded-full bg-tablero/85 py-1 pl-2 pr-3 font-mono text-[11px] text-white/80 backdrop-blur-sm">
        <GepiMark className="size-4 text-white" />
        demo · {p.numero}
      </span>
      <span className="absolute inset-0 grid place-items-center">
        <span className="grid size-12 place-items-center rounded-full border border-white/30 bg-tablero/70 backdrop-blur-sm">
          <svg viewBox="0 0 12 12" className="ml-0.5 size-4" fill="currentColor" aria-hidden="true">
            <path d="M3 1.8v8.4L10 6z" />
          </svg>
        </span>
      </span>
      <span className="absolute bottom-3 right-3 hidden sm:block rounded-full bg-tablero/85 px-3 py-1 font-mono text-[11px] text-white/70 backdrop-blur-sm">video / demo interactiva</span>
    </div>
  )
}

/** Architecture in three beats with a signal travelling between nodes. Sits on a dark board. */
export function Flujo({ flujo, grande = false }: { flujo: Proyecto['flujo']; grande?: boolean }) {
  const nodo = `rounded-lg border border-white/15 bg-nodo text-center leading-tight text-white/90 ${grande ? 'px-4 py-3.5 text-sm' : 'px-2 py-2 text-[11px]'}`
  return (
    <div className="grid grid-cols-[auto_minmax(0.75rem,1fr)_auto_minmax(0.75rem,1fr)_auto] items-center gap-x-2" role="img" aria-label={`Arquitectura: ${flujo.join(' → ')}`}>
      {flujo.map((n, i) => (
        <span key={n} className="contents">
          <span className={nodo} aria-hidden="true">
            {n}
          </span>
          {i < 2 && <span className="flujo-h h-[2px]" aria-hidden="true" />}
        </span>
      ))}
    </div>
  )
}
