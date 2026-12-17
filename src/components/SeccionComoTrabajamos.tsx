import { useMemo, useRef, type CSSProperties } from 'react'
import { FASES } from './comoTrabajamos/fases'
import { useRecorrido } from './comoTrabajamos/useRecorrido'
import { duraciones, largo, ortogonal, usePlano, type P } from './comoTrabajamos/rutas'
import { PreviewFase } from './comoTrabajamos/PreviewFase'
import { GepiMark } from './comoTrabajamos/GepiMark'
import { BarraTablero, DetalleFase, Encabezado } from './comoTrabajamos/partes'
import { ProcesoMobile } from './comoTrabajamos/ProcesoMobile'
import './comoTrabajamos/proceso-mobile.css'

const TRAMO_MS = 5200 // time a phase stays on screen = time the signal takes to reach the next one

// Organic placement on the whiteboard (md+): zig-zag with generous gaps. Mobile stacks nodes on a staggered rail.
const POSICION = [
  'md:left-[10%] md:top-[13%]',
  'md:left-[31.5%] md:top-[57%]',
  'md:left-[53%] md:top-[15%]',
  'md:left-[76%] md:top-[58%]',
]

/** Horizontal bezier on the canvas (right port → left port); vertical on the mobile rail. */
function curva(a: P, b: P, horizontal: boolean) {
  if (!horizontal) {
    const c = Math.max(24, Math.abs(b.y - a.y) * 0.45)
    return `M${a.x} ${a.y} C${a.x} ${a.y + c}, ${b.x} ${b.y - c}, ${b.x} ${b.y}`
  }
  // Control distance scales with the gap: a fixed minimum made short wires (logo → phase 1) loop back on themselves
  const c = Math.max(Math.abs(b.x - a.x) * 0.5, Math.abs(b.y - a.y) * 0.3)
  return `M${a.x} ${a.y} C${a.x + c} ${a.y}, ${b.x - c} ${b.y}, ${b.x} ${b.y}`
}

function Puerto({ id, lado, encendido, recibe, emitiendo }: { id: string; lado: 'in' | 'out'; encendido: boolean; recibe?: string; emitiendo?: boolean }) {
  return (
    <span
      data-port={id}
      className={`absolute -left-[5px] size-[9px] rounded-full border-2 border-tablero transition-colors duration-500 md:top-[18px] ${
        lado === 'in' ? 'top-[18px]' : 'bottom-[18px] md:bottom-auto md:left-auto md:-right-[5px]'
      } ${emitiendo ? 'bg-senal' : encendido ? 'bg-white' : 'bg-white/35'}`}
    >
      {recibe !== undefined && <span key={recibe} className="ping absolute -inset-[2px] rounded-full border border-white" />}
    </span>
  )
}

/** The travelling signal: a lit trail filling behind a glowing comet, plus its bright head. Constant speed. */
function Senal({ d, ms, largoPx, corriendo, pausado }: { d: string; ms: number; largoPx: number; corriendo: boolean; pausado: boolean }) {
  const k = Math.min(0.3, 90 / Math.max(largoPx, 1)) // comet ≈ 90px long on any route
  const t: CSSProperties = {
    animationDuration: `${ms}ms`,
    animationPlayState: corriendo ? 'running' : 'paused',
    visibility: pausado ? 'hidden' : undefined,
  }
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

export default function SeccionComoTrabajamos() {
  const lienzo = useRef<HTMLDivElement>(null)
  const plano = usePlano(lienzo)

  // Routes: 0 logo→phase 1, 1..3 phase→phase, 4 last phase→back to the logo
  const { rutas, durs } = useMemo(() => {
    const p = plano?.puntos
    if (!plano || !p?.['inicio'] || !p['f3-out'] || !p['retorno']) return { rutas: [] as string[], durs: [] as number[] }
    const h = plano.horizontal
    const tramos = [curva(p['inicio'], p['f0-in'], h), ...[1, 2, 3].map((i) => curva(p[`f${i - 1}-out`], p[`f${i}-in`], h))]
    const a = p['f3-out']
    const b = p['retorno']
    const retorno = h
      ? ortogonal([a, { x: Math.min(plano.ancho - 14, a.x + 24), y: a.y }, { x: Math.min(plano.ancho - 14, a.x + 24), y: plano.alto - 22 }, { x: b.x, y: plano.alto - 22 }, b])
      : ortogonal([a, { x: a.x, y: a.y + 18 }, { x: plano.ancho - 10, y: a.y + 18 }, { x: plano.ancho - 10, y: b.y }, b])
    const rutas = [...tramos, retorno]
    return { rutas, durs: duraciones(rutas, TRAMO_MS) }
  }, [plano])

  const { ref, activa, mostrada, ruta, clave, duracion, corriendo, pausado, elegir, alternar } = useRecorrido(FASES.length, (r) => durs[r] ?? 0)
  const largoRuta = useMemo(() => (rutas[ruta] ? largo(rutas[ruta]) : 1), [rutas, ruta])

  return (
    <section id="como-trabajamos" aria-labelledby="como-trabajamos-titulo" data-espacio-fin="compacto" className="espaciado-seccion">
      <div className="contenedor-landing grid gap-x-16 gap-y-12 lg:grid-cols-[minmax(0,34fr)_minmax(0,66fr)] lg:grid-rows-[auto_1fr]">
        <Encabezado id="como-trabajamos-titulo" />
        <ProcesoMobile />
        <div className="proceso-escritorio">
          <DetalleFase activa={mostrada} anunciar={pausado} />

        <div ref={ref} className="tablero-grilla relative overflow-hidden rounded-2xl text-white shadow-[0_16px_34px_-22px_rgb(0_0_0/0.34)] lg:col-start-2 lg:row-span-2 lg:row-start-1">
          <div className="absolute inset-x-0 top-0 z-10 px-5 py-4">
            <BarraTablero titulo="proceso / cómo trabajamos" pausado={pausado} alternar={alternar} />
          </div>

          <div ref={lienzo} className="relative flex flex-col gap-8 pb-12 pl-6 pr-8 pt-18 md:block md:aspect-[1000/700] md:p-0">
            {/* Wires: phase routes light up once reached; the return wire closes the loop back to the logo */}
            <svg className="pointer-events-none absolute inset-0 size-full overflow-visible" aria-hidden="true">
              {rutas.map((d, i) => {
                const encendida = i < 4 && i <= activa
                return (
                  <g key={i}>
                    <path d={d} fill="none" stroke={i === activa ? 'var(--color-senal)' : 'white'} strokeOpacity={encendida ? 0.35 : 0.17} strokeWidth="1.5" className="transition-[stroke-opacity] duration-700" />
                    <path d={d} fill="none" stroke={i === activa ? 'var(--color-senal)' : 'white'} strokeOpacity={encendida ? 0.75 : i === 4 ? 0.25 : 0.34} strokeWidth="1.5" className="flujo transition-[stroke-opacity] duration-700" />
                  </g>
                )
              })}
            </svg>

            {rutas[ruta] && <Senal key={clave} d={rutas[ruta]} ms={duracion} largoPx={largoRuta} corriendo={corriendo} pausado={pausado} />}

            {/* Trigger node: the signal starts here and returns here after the last phase */}
            <div data-node className="relative flex self-start md:absolute md:left-[2.6%] md:top-[20.5%]">
              <span className="relative grid size-12 place-items-center rounded-xl border border-white/15 bg-nodo">
                <GepiMark className="size-8 text-white" />
                <span
                  data-port="inicio"
                  className={`absolute -bottom-[5px] left-1/2 size-[9px] -translate-x-1/2 rounded-full border-2 border-tablero transition-colors duration-300 md:bottom-auto md:left-auto md:-right-[5px] md:top-1/2 md:translate-x-0 md:-translate-y-1/2 ${
                    corriendo && ruta === 0 ? 'bg-senal' : 'bg-white'
                  }`}
                />
                <span
                  data-port="retorno"
                  className="absolute -right-[5px] top-1/2 size-[9px] -translate-y-1/2 rounded-full border-2 border-tablero bg-white/50 md:-bottom-[5px] md:left-1/2 md:right-auto md:top-auto md:-translate-x-1/2 md:translate-y-0"
                />
              </span>
            </div>

            {FASES.map((f, i) => {
              const esActiva = i === activa
              return (
                <button
                  key={f.numero}
                  type="button"
                  data-node
                  onClick={() => elegir(i)}
                  aria-pressed={esActiva}
                  className={`group relative block w-[calc(100%-1.75rem)] text-left transition-opacity duration-500 md:absolute md:w-[19%] ${POSICION[i]} ${
                    i % 2 ? 'ml-7 md:ml-0' : ''
                  } ${esActiva ? 'opacity-100' : 'opacity-90 hover:opacity-100'}`}
                >
                  <span className="block text-[13px] font-medium leading-tight text-balance text-white/90">{f.titulo}</span>
                  <span className="mt-1 block text-[11px] text-white/70">{f.meta}</span>

                  <span className="relative mt-2.5 block">
                    <Puerto id={`f${i}-in`} lado="in" encendido={i <= activa} recibe={esActiva ? clave : undefined} />
                    <Puerto id={`f${i}-out`} lado="out" encendido={i < activa} emitiendo={corriendo && esActiva} />
                    <span
                      className={`relative block rounded-xl border bg-nodo p-2.5 transition-[transform,border-color,box-shadow] duration-500 ease-resorte ${
                        esActiva
                          ? 'scale-[1.05] border-senal/75 shadow-[0_24px_40px_-18px_rgb(0_0_0/0.9)]'
                          : 'border-white/25 group-hover:border-white/40'
                      }`}
                    >
                      {esActiva && <span key={activa} className="recibe pointer-events-none absolute inset-0 rounded-xl" aria-hidden="true" />}
                      <span className="flex items-center justify-between gap-2">
                        <span
                          className={`whitespace-nowrap rounded-md px-2 py-0.5 font-mono text-[10.5px] tabular-nums transition-colors duration-500 ${
                            esActiva ? 'bg-senal/12 text-senal' : 'bg-white/10 text-white/85'
                          }`}
                        >
                          Fase {f.numero}
                        </span>
                        <span
                          aria-hidden="true"
                          className={`size-1.5 rounded-full transition-colors duration-500 ${esActiva ? 'latido bg-senal' : i < activa ? 'bg-white/50' : 'bg-white/30'}`}
                        />
                      </span>
                      {/* On mobile only the active node shows its diagram, keeping the rail short */}
                      <span className={`relative mt-2.5 overflow-hidden rounded-lg bg-black/30 p-2 md:block ${esActiva ? 'block' : 'hidden'} ${esActiva && corriendo ? 'escaneo' : ''}`}>
                        <PreviewFase indice={i} activa={esActiva} className={`block w-full transition-colors duration-500 ${esActiva ? 'text-white/90' : 'text-white/73'}`} />
                      </span>
                    </span>
                  </span>
                </button>
              )
            })}
          </div>
        </div>
        </div>
      </div>
    </section>
  )
}
