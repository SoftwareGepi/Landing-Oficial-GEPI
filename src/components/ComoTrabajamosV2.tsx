import { useMemo, useRef } from 'react'
import { FASES_ANTERIORES as FASES } from './comoTrabajamos/fases'
import { useRecorrido } from './comoTrabajamos/useRecorrido'
import { duraciones, largo, ortogonal, usePlano, type P } from './comoTrabajamos/rutas'
import { PreviewFase } from './comoTrabajamos/PreviewFase'
import { GepiMark } from './comoTrabajamos/GepiMark'
import { BarraTablero, DetalleFase, Encabezado } from './comoTrabajamos/partes'

const TRAMO_MS = 5200 // time a phase stays on screen = time the signal takes to reach the next one

type Estado = 'completada' | 'en-curso' | 'recibiendo' | 'pendiente'

const ETIQUETA: Record<Estado, string> = {
  completada: 'Completada',
  'en-curso': 'En curso',
  recibiendo: 'Recibiendo…',
  pendiente: 'Pendiente',
}

function Indicador({ estado }: { estado: Estado }) {
  if (estado === 'completada')
    return (
      <svg viewBox="0 0 14 14" className="size-3.5 shrink-0 text-white/70" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true">
        <circle cx="7" cy="7" r="6" />
        <path d="M4.3 7.2l1.8 1.8 3.6-3.8" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    )
  if (estado === 'en-curso') return <span className="latido mx-[3px] size-2 shrink-0 rounded-full bg-white" aria-hidden="true" />
  if (estado === 'recibiendo') return <span className="latido mx-[2px] size-2.5 shrink-0 rounded-full border border-white" aria-hidden="true" />
  return <span className="mx-[2px] size-2.5 shrink-0 rounded-full border border-white/35" aria-hidden="true" />
}

/** Port where the bus wire plugs into a card: bottom centre on desktop, right side on mobile. */
function Puerto({ id, encendido, emitiendo, recibe }: { id: string; encendido: boolean; emitiendo?: boolean; recibe?: string }) {
  return (
    <span
      data-port={id}
      aria-hidden="true"
      className={`absolute -right-[5px] top-1/2 z-10 size-[9px] -translate-y-1/2 rounded-full border-2 border-tablero transition-colors duration-500 md:-bottom-[5px] md:left-1/2 md:right-auto md:top-auto md:-translate-x-1/2 md:translate-y-0 ${
        emitiendo ? 'bg-senal' : encendido ? 'bg-white' : 'bg-white/35'
      }`}
    >
      {recibe !== undefined && <span key={recibe} className="ping absolute -inset-[2px] rounded-full border border-white" />}
    </span>
  )
}

/** The travelling signal: lit trail + glowing comet + bright head, at constant speed. */
function Senal({ d, ms, largoPx }: { d: string; ms: number; largoPx: number }) {
  const k = Math.min(0.3, 90 / Math.max(largoPx, 1))
  const t = { animationDuration: `${ms}ms` }
  const cometa = { ...t, strokeDasharray: `${k} ${1 + k}`, ['--k' as string]: k }
  return (
    <>
      <svg className="pointer-events-none absolute inset-0 size-full overflow-visible" aria-hidden="true">
        <path d={d} pathLength={1} strokeWidth="1.5" strokeOpacity=".55" className="trazo-senal trazo-viaje" style={t} />
        <path d={d} pathLength={1} strokeWidth="7" className="cometa cometa-halo" style={cometa} />
        <path d={d} pathLength={1} strokeWidth="2.5" className="cometa" style={cometa} />
      </svg>
      <span
        aria-hidden="true"
        className="paquete size-2.5"
        style={{ ...t, offsetPath: `path("${d}")`, boxShadow: '0 0 14px 3px color-mix(in srgb, var(--color-senal) 55%, transparent)' }}
      />
    </>
  )
}

export default function ComoTrabajamosV2() {
  const fila = useRef<HTMLDivElement>(null)
  const plano = usePlano(fila)

  // A bus wire runs under the cards (right of them on mobile). Routes: 0 logo→phase 1, 1..3 phase→phase, 4 phase 4→logo.
  const { rutas, durs } = useMemo(() => {
    const p = plano?.puntos
    const ids = ['inicio', 'f0', 'f1', 'f2', 'f3']
    if (!plano || ids.some((id) => !p?.[id])) return { rutas: [] as string[], durs: [] as number[] }
    const pts = ids.map((id) => p![id])
    const yBus = Math.max(...pts.map((q) => q.y)) + 22
    const xBus = plano.ancho - 12
    const via = (a: P, b: P) =>
      plano.horizontal
        ? ortogonal([a, { x: a.x, y: yBus }, { x: b.x, y: yBus }, b])
        : ortogonal([a, { x: xBus, y: a.y }, { x: xBus, y: b.y }, b])
    const rutas = [via(pts[0], pts[1]), via(pts[1], pts[2]), via(pts[2], pts[3]), via(pts[3], pts[4]), via(pts[4], pts[0])]
    return { rutas, durs: duraciones(rutas, TRAMO_MS) }
  }, [plano])

  const { ref, activa, mostrada, ruta, clave, duracion, corriendo, pausado, elegir, alternar } = useRecorrido(FASES.length, (r) => durs[r] ?? 0)
  const largoRuta = useMemo(() => (rutas[ruta] ? largo(rutas[ruta]) : 1), [rutas, ruta])
  const destino = corriendo && ruta < FASES.length ? ruta : -1
  const fase = FASES[mostrada]
  const estadoDe = (i: number): Estado =>
    i === activa ? 'en-curso' : i === destino ? 'recibiendo' : i < activa ? 'completada' : 'pendiente'

  return (
    <section ref={ref} aria-labelledby="como-trabajamos-v2" className="px-5 py-24 sm:px-8 lg:py-32">
      <div className="mx-auto grid max-w-[1360px] gap-x-16 gap-y-12 lg:grid-cols-[minmax(0,38fr)_minmax(0,62fr)] lg:grid-rows-[auto_1fr]">
        <Encabezado id="como-trabajamos-v2" />
        <DetalleFase activa={mostrada} anunciar={pausado} fases={FASES} />

        <div className="tablero-grilla flex flex-col gap-6 rounded-2xl p-4 text-white shadow-[0_40px_80px_-40px_rgb(0_0_0/0.55)] sm:p-6 lg:col-start-2 lg:row-span-2 lg:row-start-1">
          <BarraTablero titulo="pipeline / cómo trabajamos" pausado={pausado} alternar={alternar} />

          {/* Pipeline: GEPI source + 4 steps, all plugged into the bus wire */}
          <div ref={fila} className="relative flex flex-col gap-4 pb-2 pr-8 md:flex-row md:items-stretch md:gap-3 md:pb-11 md:pr-0">
            <svg className="pointer-events-none absolute inset-0 size-full overflow-visible" aria-hidden="true">
              {rutas.map((d, i) => {
                const encendida = i < FASES.length && i <= activa
                return (
                  <g key={i}>
                    <path d={d} fill="none" stroke="white" strokeOpacity={encendida ? 0.35 : 0.1} strokeWidth="1.5" className="transition-[stroke-opacity] duration-700" />
                    <path d={d} fill="none" stroke="white" strokeOpacity={encendida ? 0.7 : 0.16} strokeWidth="1.5" className="flujo transition-[stroke-opacity] duration-700" />
                  </g>
                )
              })}
            </svg>

            {corriendo && rutas[ruta] && <Senal key={clave} d={rutas[ruta]} ms={duracion} largoPx={largoRuta} />}

            <div data-node className="relative flex items-center self-start md:self-center">
              <span className="relative grid size-16 place-items-center rounded-xl border border-white/15 bg-nodo">
                <GepiMark className="size-10 text-white" />
                <Puerto id="inicio" encendido emitiendo={corriendo && ruta === 0} />
              </span>
            </div>

            <ol className="contents">
              {FASES.map((f, i) => {
                const estado = estadoDe(i)
                const esActiva = i === activa
                return (
                  <li key={f.numero} className="md:min-w-0 md:flex-1">
                    <button
                      type="button"
                      data-node
                      onClick={() => elegir(i)}
                      aria-pressed={esActiva}
                      className={`relative flex h-full w-full flex-col rounded-xl border p-4 text-left transition-[transform,border-color,background-color] duration-500 ease-resorte ${
                        esActiva
                          ? 'border-white/60 bg-nodo-activo'
                          : estado === 'recibiendo'
                            ? 'border-white/30 bg-nodo'
                            : 'border-white/10 bg-nodo hover:border-white/25'
                      }`}
                    >
                      {esActiva && <span key={activa} className="recibe pointer-events-none absolute inset-0 rounded-xl" aria-hidden="true" />}
                      <span className={`flex items-center gap-2 font-mono text-[11px] ${estado === 'pendiente' ? 'text-white/55' : 'text-white/80'}`}>
                        <Indicador estado={estado} />
                        {ETIQUETA[estado]}
                      </span>
                      <span className="mt-5 font-mono text-xs tabular-nums text-white/55">Fase {f.numero}</span>
                      <span className="mt-1 text-[15px] font-medium leading-snug text-balance">{f.titulo}</span>
                      <span className="mt-auto pt-4 text-xs text-white/50">{f.meta}</span>
                      <Puerto id={`f${i}`} encendido={i <= activa} emitiendo={corriendo && esActiva} recibe={esActiva ? clave : undefined} />
                    </button>
                  </li>
                )
              })}
            </ol>
          </div>

          {/* Split preview of the active phase */}
          <div className="grid flex-1 overflow-hidden rounded-xl border border-white/10 bg-black/25 md:grid-cols-2">
            <div className="flex flex-col p-6">
              <p className="font-mono text-xs text-white/50">Qué recibís en esta fase</p>
              <ul key={mostrada} className="mt-5 space-y-3.5">
                {fase.entregables.map((e, j) => (
                  <li key={e} className="fase-entra flex items-start gap-3 text-[15px] leading-snug text-white/90" style={{ animationDelay: `${j * 90}ms` }}>
                    <svg viewBox="0 0 16 16" className="mt-[3px] size-4 shrink-0 text-white/55" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true">
                      <rect x="1.5" y="1.5" width="13" height="13" rx="3" />
                      <path d="M5 8.2l2 2 4-4.4" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    {e}
                  </li>
                ))}
              </ul>
              <p className="mt-auto pt-8 font-mono text-xs tabular-nums text-white/55">
                Fase {fase.numero} de 0{FASES.length} <span className="mx-1.5 opacity-50">·</span> {fase.meta}
              </p>
            </div>
            <div className={`relative flex min-h-48 items-center justify-center overflow-hidden border-t border-white/10 p-6 md:border-l md:border-t-0 ${corriendo ? 'escaneo' : ''}`}>
              <PreviewFase key={mostrada} indice={mostrada} activa className="fase-entra w-full max-w-[300px] text-white/85" />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
