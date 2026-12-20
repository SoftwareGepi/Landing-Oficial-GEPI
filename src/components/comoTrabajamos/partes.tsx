import { Sello } from '../Logo'
import { GepiMark } from './GepiMark'
import { FASES } from './fases'

export function Encabezado({ id }: { id: string }) {
  return (
    <header className="lg:col-start-1 lg:row-start-1">
      <Sello texto="Proceso" />
      <h2 id={id} className="text-[calc(clamp(2.5rem,5vw,4.25rem)*var(--escala-display,1))] leading-[0.98] font-semibold tracking-[-0.035em] text-balance">
        Cómo<br className="hidden lg:block" />{' '}trabajamos
      </h2>
      <p className="mt-6 max-w-[40ch] text-lg leading-relaxed text-tinta-suave text-pretty">
        Cuatro fases claras, para que sepas en todo momento qué estamos haciendo y qué vas a recibir.
      </p>
    </header>
  )
}

/**
 * Explanation of the active phase. All phases share one grid cell so the
 * block keeps the height of the longest text and the CTA never jumps.
 */
export function DetalleFase({ activa, anunciar }: { activa: number; anunciar: boolean }) {
  return (
    <div className="lg:col-start-1 lg:row-start-2 lg:self-end">
      {/* Announce only after a manual pick, not on every auto-advance */}
      <div className="grid" aria-live={anunciar ? 'polite' : 'off'}>
        {FASES.map((f, i) => (
          <div
            key={f.numero}
            aria-hidden={i !== activa}
            className={`col-start-1 row-start-1 ${i === activa ? 'fase-entra' : 'invisible'}`}
          >
            <p className="font-mono text-sm text-tinta-suave tabular-nums">
              Fase {f.numero} <span className="opacity-85">/ 0{FASES.length}</span>
              <span className="mx-2 opacity-40">·</span>
              {f.meta}
            </p>
            <h3 className="mt-3 text-2xl lg:text-[1.875rem] leading-tight font-semibold tracking-[-0.02em] text-balance">{f.titulo}</h3>
            <p className="mt-4 max-w-[44ch] text-lg leading-relaxed text-pretty">{f.explicacion}</p>
          </div>
        ))}
      </div>

      <EnlaceProceso />
    </div>
  )
}

export function EnlaceProceso() {
  return (
    <a
      href="/proceso"
      className="cta-inicio group mt-10 max-w-full gap-3 focus-visible:outline-tinta"
    >
      Ver detalle completo de cada fase
      <Flecha className="size-4 shrink-0 transition-transform duration-300 ease-salida group-hover:translate-x-1" />
    </a>
  )
}

export function Flecha({ className, izquierda }: { className?: string; izquierda?: boolean }) {
  return (
    <svg viewBox="0 0 16 16" className={className} fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
      <path d={izquierda ? 'M14 8H3M7 4L3 8l4 4' : 'M2 8h11M9 4l4 4-4 4'} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export function BarraTablero({ titulo, pausado, alternar }: { titulo: string; pausado: boolean; alternar: () => void }) {
  return (
    <div className="flex items-center justify-between gap-4 text-white">
      <p className="flex items-center gap-2.5 font-mono text-xs text-white/60">
        <GepiMark className="size-5 text-white" />
        {titulo}
      </p>
      <button
        type="button"
        onClick={alternar}
        className="inline-flex items-center gap-2 rounded-full border border-white/12 px-3 py-2.5 font-mono text-xs text-white/70 transition-colors hover:border-white/30 hover:text-white"
      >
        <svg viewBox="0 0 12 12" className="size-3" fill="currentColor" aria-hidden="true">
          {pausado ? <path d="M3 1.8v8.4L10 6z" /> : <path d="M2.5 2h2.4v8H2.5zM7.1 2h2.4v8H7.1z" />}
        </svg>
        {pausado ? 'Reproducir recorrido' : 'Pausar recorrido'}
      </button>
    </div>
  )
}
