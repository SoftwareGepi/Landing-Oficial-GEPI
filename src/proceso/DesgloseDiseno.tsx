import { useId, useState } from 'react'
import { GepiMark } from '../components/comoTrabajamos/GepiMark'
import { useFaseActiva } from '../components/comoTrabajamos/useFaseActiva'

const NIVELES = [
  {
    t: 'Mapa de flujo',
    d: 'Qué pasos sigue una persona para completar una tarea, incluidas las excepciones. Todavía no hay pantallas: solo el recorrido.',
    valida: 'Que el recorrido sea el real, con sus excepciones.',
  },
  {
    t: 'Estructura',
    d: 'Qué información va en cada pantalla y en qué orden. Cajas grises, sin colores ni estilos, para discutir contenido y no estética.',
    valida: 'Que no falte ningún dato que tu equipo necesita.',
  },
  {
    t: 'Prototipo navegable',
    d: 'Pantallas que se recorren con clics. Probás el flujo completo antes de que exista una sola línea del sistema.',
    valida: 'Que se entienda sin que nadie lo explique.',
  },
  {
    t: 'Interfaz final',
    d: 'Tipografía, estados, mensajes de error y versión para celular. Lo que va a ver tu equipo todos los días.',
    valida: 'Que se vea bien y sea cómodo en el uso diario.',
  },
]

/* Shared wireframe skeleton for levels 2 and 3 */
function Esqueleto({ tenue }: { tenue?: boolean }) {
  const f = tenue ? 0.1 : 0.18
  return (
    <g>
      <rect x="20" y="20" width="440" height="300" rx="10" stroke="currentColor" strokeOpacity=".35" />
      <path d="M20 48h440" stroke="currentColor" strokeOpacity=".35" />
      {[34, 44, 54].map((x) => (
        <circle key={x} cx={x} cy="34" r="2.5" fill="currentColor" fillOpacity=".35" />
      ))}
      <rect x="20.5" y="48.5" width="92" height="271" fill="currentColor" fillOpacity=".04" />
      {[0, 1, 2, 3, 4].map((i) => (
        <rect key={i} x="34" y={70 + i * 26} width={i === 0 ? 64 : 52} height="8" rx="4" fill="currentColor" fillOpacity={f} />
      ))}
      <rect x="132" y="66" width="120" height="14" rx="4" fill="currentColor" fillOpacity={f + 0.08} />
      <rect x="370" y="62" width="74" height="24" rx="6" stroke="currentColor" strokeOpacity=".4" />
      <rect x="132" y="100" width="180" height="22" rx="6" stroke="currentColor" strokeOpacity=".3" />
      <rect x="322" y="100" width="54" height="22" rx="6" stroke="currentColor" strokeOpacity=".3" />
      <path d="M132 142h312" stroke="currentColor" strokeOpacity=".25" />
      {[0, 1, 2, 3, 4].map((i) => (
        <g key={i}>
          <rect x="132" y={156 + i * 32} width="44" height="8" rx="4" fill="currentColor" fillOpacity={f} />
          <rect x="196" y={156 + i * 32} width={[110, 90, 120, 80, 100][i]} height="8" rx="4" fill="currentColor" fillOpacity={f} />
          <rect x="368" y={153 + i * 32} width="64" height="14" rx="7" fill="currentColor" fillOpacity={f * 0.8} />
          <path d={`M132 ${178 + i * 32}h312`} stroke="currentColor" strokeOpacity=".08" />
        </g>
      ))}
    </g>
  )
}

function Caja({ x, y, w, texto }: { x: number; y: number; w: number; texto: string }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height="48" rx="10" stroke="currentColor" strokeOpacity=".7" fill="currentColor" fillOpacity=".04" />
      <text x={x + w / 2} y={y + 28.5} textAnchor="middle" fontSize="12.5" fill="currentColor">
        {texto}
      </text>
    </g>
  )
}

function Dibujo({ nivel }: { nivel: number }) {
  const punta = useId()
  return (
    <svg viewBox="0 0 480 340" fill="none" className="w-full text-white" aria-hidden="true">
      <defs>
        <marker id={punta} viewBox="0 0 8 8" refX="7" refY="4" markerWidth="8" markerHeight="8" orient="auto-start-reverse">
          <path d="M1 1l6 3-6 3" stroke="white" strokeOpacity=".7" strokeWidth="1.3" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        </marker>
      </defs>

      {/* 1 · Flow map with a decision */}
      <g className={`capa ${nivel === 0 ? 'capa-activa' : ''}`}>
        <Caja x={16} y={70} w={124} texto="Llega un pedido" />
        <path d="M240 50l44 44-44 44-44-44z" stroke="currentColor" strokeOpacity=".7" fill="currentColor" fillOpacity=".04" />
        <text x="240" y="98" textAnchor="middle" fontSize="12" fill="currentColor">¿Hay stock?</text>
        <Caja x={330} y={70} w={134} texto="Preparar envío" />
        <Caja x={176} y={230} w={128} texto="Pedir al proveedor" />
        <Caja x={330} y={230} w={134} texto="Avisar al cliente" />
        <g stroke="currentColor" strokeOpacity=".6" strokeWidth="1.3" markerEnd={`url(#${punta})`}>
          <path d="M140 94h52" className="trazo-dibujo" />
          <path d="M284 94h42" className="trazo-dibujo" style={{ animationDelay: '200ms' }} />
          <path d="M240 138v88" className="trazo-dibujo" style={{ animationDelay: '350ms' }} />
          <path d="M397 118v108" className="trazo-dibujo" style={{ animationDelay: '500ms' }} />
          <path d="M304 254h22" className="trazo-dibujo" style={{ animationDelay: '650ms' }} />
        </g>
        <text x="298" y="86" fontSize="11" fill="currentColor" fillOpacity=".6">Sí</text>
        <text x="248" y="188" fontSize="11" fill="currentColor" fillOpacity=".6">No</text>
      </g>

      {/* 2 · Structure (wireframe) with annotations */}
      <g className={`capa ${nivel === 1 ? 'capa-activa' : ''}`}>
        <Esqueleto />
        <g fontSize="9.5" fill="currentColor" fillOpacity=".7" className="font-mono">
          <text x="258" y="77">← título</text>
          <text x="382" y="138">filtros ↑</text>
          <text x="132" y="316">lista de pedidos, 5 por pantalla</text>
        </g>
      </g>

      {/* 3 · Clickable prototype: cursor clicks a row, detail panel slides in */}
      <g className={`capa ${nivel === 2 ? 'capa-activa' : ''}`}>
        <Esqueleto tenue />
        <rect x="126" y="181" width="324" height="30" rx="6" stroke="white" strokeOpacity=".8" strokeDasharray="4 4" />
        <g className={nivel === 2 ? 'proto-panel' : ''}>
          <rect x="300" y="48.5" width="159.5" height="271" style={{ fill: "var(--color-nodo)" }} stroke="currentColor" strokeOpacity=".5" />
          <rect x="316" y="66" width="80" height="12" rx="4" fill="currentColor" fillOpacity=".35" />
          {[0, 1, 2, 3].map((i) => (
            <rect key={i} x="316" y={96 + i * 22} width={[120, 96, 110, 70][i]} height="7" rx="3.5" fill="currentColor" fillOpacity=".18" />
          ))}
          <rect x="316" y="270" width="128" height="30" rx="6" fill="white" fillOpacity=".9" />
        </g>
        <g className={nivel === 2 ? 'proto-cursor' : ''}>
          <circle cx="0" cy="0" r="14" stroke="white" strokeOpacity=".8" className={nivel === 2 ? 'proto-click' : ''} />
          <path d="M0 0l0 17 4.5-4.2 3.2 7 3-1.4-3.2-6.8 6.2-.4z" fill="white" style={{ stroke: "var(--color-tablero)" }} strokeWidth="1" strokeLinejoin="round" />
        </g>
      </g>

      {/* 4 · Final interface */}
      <g className={`capa ${nivel === 3 ? 'capa-activa' : ''}`}>
        <rect x="20" y="20" width="440" height="300" rx="10" style={{ fill: "var(--color-nodo)" }} stroke="currentColor" strokeOpacity=".3" />
        <path d="M20 48h440" stroke="currentColor" strokeOpacity=".15" />
        {[34, 44, 54].map((x) => (
          <circle key={x} cx={x} cy="34" r="2.5" fill="currentColor" fillOpacity=".3" />
        ))}
        <rect x="32" y="62" width="18" height="18" rx="4" fill="white" />
        <text x="58" y="75" fontSize="11" fontWeight="600" fill="currentColor">Tu empresa</text>
        <rect x="28" y="96" width="76" height="24" rx="6" fill="white" fillOpacity=".09" />
        {['Pedidos', 'Clientes', 'Stock', 'Reportes'].map((n, i) => (
          <text key={n} x="38" y={112 + i * 30} fontSize="11" fill="currentColor" fillOpacity={i === 0 ? 1 : 0.55}>
            {n}
          </text>
        ))}
        <text x="132" y="80" fontSize="17" fontWeight="600" fill="currentColor">Pedidos</text>
        <text x="206" y="80" fontSize="10.5" fill="currentColor" fillOpacity=".5">128 activos</text>
        <rect x="350" y="62" width="94" height="26" rx="6" fill="white" />
        <text x="397" y="79" textAnchor="middle" fontSize="10.5" fontWeight="600" fill="#141413">+ Nuevo pedido</text>
        <rect x="132" y="100" width="190" height="24" rx="6" stroke="currentColor" strokeOpacity=".2" />
        <circle cx="146" cy="111.5" r="4" stroke="currentColor" strokeOpacity=".5" />
        <path d="M149 114.5l3 3" stroke="currentColor" strokeOpacity=".5" />
        <text x="158" y="115.5" fontSize="10" fill="currentColor" fillOpacity=".45">Buscar cliente o número</text>
        <g className="font-mono" fontSize="9" fill="currentColor" fillOpacity=".45">
          <text x="132" y="150">N.º</text>
          <text x="184" y="150">CLIENTE</text>
          <text x="352" y="150">ESTADO</text>
        </g>
        <path d="M132 158h312" stroke="currentColor" strokeOpacity=".15" />
        {[
          ['#1042', 'Distribuidora Sur', 'En preparación', 0.18],
          ['#1041', 'Ferretería Centro', 'Listo para enviar', 0.32],
          ['#1040', 'Almacén Rivas', 'Entregado', 0.08],
          ['#1039', 'Mayorista Norte', 'Falta stock', 0],
        ].map(([n, c, e, o], i) => (
          <g key={n as string}>
            <text x="132" y={180 + i * 34} fontSize="10.5" fill="currentColor" fillOpacity=".55" className="font-mono">{n}</text>
            <text x="184" y={180 + i * 34} fontSize="11.5" fill="currentColor">{c}</text>
            <rect x="348" y={168 + i * 34} width="92" height="18" rx="9" fill="white" fillOpacity={o as number} stroke="white" strokeOpacity={e === 'Falta stock' ? 0.7 : 0.25} strokeDasharray={e === 'Falta stock' ? '3 2' : undefined} />
            <text x="394" y={180.5 + i * 34} textAnchor="middle" fontSize="9.5" fill="currentColor">{e}</text>
            <path d={`M132 ${192 + i * 34}h312`} stroke="currentColor" strokeOpacity=".07" />
          </g>
        ))}
      </g>
    </svg>
  )
}

function DisenoManualMobile() {
  const [activo, elegir] = useState(0)
  const nivel = NIVELES[activo]
  return (
    <div className="proceso-diseno-mobile">
      <div className="proceso-diseno-controles" role="group" aria-label="Niveles de diseño">
        {NIVELES.map((opcion, i) => (
          <button type="button" key={opcion.t} aria-pressed={i === activo} aria-controls="diseno-panel-mobile" onClick={() => elegir(i)}>
            <span aria-hidden="true">0{i + 1}</span> {opcion.t}
          </button>
        ))}
      </div>
      <div id="diseno-panel-mobile" className="proceso-diseno-panel">
        <p className="proceso-diseno-nivel">Nivel {activo + 1} de {NIVELES.length}</p>
        <h3>{nivel.t}</h3>
        <p>{nivel.d}</p>
        <p><strong>Qué validás vos:</strong> {nivel.valida}</p>
        <Dibujo nivel={activo} />
      </div>
    </div>
  )
}

export function DesgloseDiseno() {
  const permanenciaMs = 4600
  const { ref, activa, clave, corriendo, pausado, elegir, alternar } = useFaseActiva(NIVELES.length, permanenciaMs)

  return (
    <section id="diseno" aria-labelledby="diseno-titulo" className="proceso-diseno espaciado-seccion tablero-grilla text-white">
      <div className="proceso-diseno-reticula contenedor-landing grid gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
        <div ref={ref} className="proceso-diseno-observador" aria-hidden="true" />
        <div data-revelar>
          <p className="flex items-center gap-2.5 font-mono text-sm text-white/55">
            <GepiMark className="size-6 text-white" />
            Dentro de la fase 03
          </p>
          <h2 id="diseno-titulo" className="mt-3 text-[calc(clamp(2rem,4vw,3rem)*var(--escala-display,1))] leading-[1.02] font-semibold tracking-[-0.03em] text-balance">
            Cómo desglosamos el diseño
          </h2>
          <p className="mt-5 max-w-[46ch] text-lg leading-relaxed text-white/70 text-pretty">
            No saltamos directo a pantallas lindas. Vamos de lo general a lo particular en cuatro niveles, y en cada uno validás algo distinto. Así los
            cambios se hacen cuando todavía son baratos.
          </p>

          <ol className="proceso-diseno-anterior mt-10 space-y-2">
            {NIVELES.map((n, i) => {
              const esActivo = i === activa
              return (
                <li key={n.t}>
                  <button
                    type="button"
                    aria-pressed={esActivo}
                    onClick={() => elegir(i)}
                    className={`relative w-full overflow-hidden rounded-xl border px-5 py-4 text-left transition-[border-color,background-color] duration-500 ${
                      esActivo ? 'border-senal/65 bg-white/[0.06]' : 'border-white/25 hover:border-white/45'
                    }`}
                  >
                    <span className="flex items-baseline gap-3">
                      <span className={`font-mono text-xs tabular-nums ${esActivo ? 'text-senal' : 'text-white/75'}`}>Nivel {i + 1}</span>
                      <span className="text-lg font-medium">{n.t}</span>
                    </span>
                    <span className={`grid transition-[grid-template-rows] duration-500 ease-salida ${esActivo ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}>
                      <span className="overflow-hidden">
                        <span className="block pt-3 leading-relaxed text-white/75">{n.d}</span>
                        <span className="mt-3 block text-sm text-white/55">
                          <span className="text-white/85">Qué validás vos:</span> {n.valida}
                        </span>
                      </span>
                    </span>
                    {esActivo && (
                      <span className={`absolute inset-x-0 bottom-0 h-0.5 bg-white/10 ${pausado ? 'invisible' : ''}`} aria-hidden="true">
                        <span key={clave} className="cuenta block h-full bg-senal" style={{ animationDuration: `${permanenciaMs}ms`, animationPlayState: corriendo ? 'running' : 'paused' }} />
                      </span>
                    )}
                  </button>
                </li>
              )
            })}
          </ol>
          <button type="button" onClick={alternar} className="proceso-diseno-pausa mt-4 inline-flex min-h-11 items-center gap-2 rounded-[7px] border border-white/25 px-3 font-mono text-xs text-white/80 transition-colors hover:border-senal/65 hover:text-white">
            <svg viewBox="0 0 12 12" className="size-3" fill="currentColor" aria-hidden="true">
              {pausado ? <path d="M3 1.8v8.4L10 6z" /> : <path d="M2.5 2h2.4v8H2.5zM7.1 2h2.4v8H7.1z" />}
            </svg>
            {pausado ? 'Reproducir automáticamente' : 'Pausar'}
          </button>
          <DisenoManualMobile />
        </div>

        <div className="proceso-diseno-anterior lg:sticky lg:top-[var(--pin)] lg:self-start" data-revelar>
          <div className="rounded-2xl border border-white/10 bg-black/30 p-4 sm:p-6">
            <div className="mb-4 flex items-center justify-between font-mono text-xs text-white/55">
              <span>pantalla de ejemplo / pedidos</span>
              <span className="tabular-nums">Nivel {activa + 1} de 4</span>
            </div>
            <Dibujo nivel={activa} />
          </div>
        </div>
      </div>
    </section>
  )
}
