import { useEffect, useState, type ReactNode } from 'react'
import { FASES } from '../components/comoTrabajamos/fases'
import { Flecha } from '../components/comoTrabajamos/partes'
import { PreviewFase } from '../components/comoTrabajamos/PreviewFase'
import { useRevelar } from './hooks'
import { AnatomiaSprint, CalendarioDiagnostico, PreguntasEntrevista, TraspasoPropiedad } from './ModulosFases'
import { DesgloseDiseno } from './DesgloseDiseno'
import ExploradorEstilo from '../components/ExploradorEstilo'
import { GepiMark } from '../components/comoTrabajamos/GepiMark'
import { Logo, Sello } from '../components/Logo'

type Seccion = {
  id: string
  indice: number
  duracion: string
  intro: string
  pasos: { t: string; d: string }[]
  modulo: ReactNode
}

const SECCIONES: Seccion[] = [
  {
    id: 'entrevista',
    indice: 0,
    duracion: '1 a 2 reuniones',
    intro:
      'Antes de proponer cualquier solución, nos sentamos con vos y con quienes operan el día a día. Queremos entender cómo fluye el trabajo hoy, qué herramientas usan y dónde se pierde tiempo o información.',
    pasos: [
      { t: 'Conversación con quien decide', d: 'Objetivos del negocio, prioridades y qué tendría que cambiar para que el proyecto valga la pena.' },
      { t: 'Conversación con quienes operan', d: 'Cómo es un día real de trabajo: qué planillas, grupos de WhatsApp y atajos usan.' },
      { t: 'Recorrido por las herramientas', d: 'Miramos juntos las planillas, sistemas y formularios que usan hoy.' },
      { t: 'Mapa del proceso', d: 'Dibujamos cómo funciona la operación y marcamos dónde se traba. Lo validás antes de seguir.' },
    ],
    modulo: <PreguntasEntrevista />,
  },
  {
    id: 'diagnostico',
    indice: 1,
    duracion: '2 semanas',
    intro:
      'En dos semanas pasamos de la conversación a algo que podés tocar. Revisamos lo que usan hoy, armamos un prototipo funcional de la parte más crítica y te damos un presupuesto cerrado para construir el resto.',
    pasos: [
      { t: 'Auditoría técnica', d: 'Qué datos tienen, dónde están y en qué estado. Qué se aprovecha y qué conviene reemplazar.' },
      { t: 'Prototipo funcional', d: 'Una versión real y acotada de la parte que más duele. No es una presentación: se usa.' },
      { t: 'Plan por sprints', d: 'Dividimos el proyecto en ciclos de dos semanas, cada uno con un objetivo concreto.' },
      { t: 'Presupuesto cerrado', d: 'Un precio total y fijo para el alcance acordado. Sabés cuánto vas a invertir antes de empezar.' },
    ],
    modulo: <CalendarioDiagnostico />,
  },
  {
    id: 'desarrollo',
    indice: 2,
    duracion: 'Ciclos de 2 semanas',
    intro:
      'Construimos el sistema por partes. Cada dos semanas te mostramos algo que funciona, lo probás con tu equipo y decidimos juntos qué sigue. Nunca pasan meses sin que veas avances.',
    pasos: [
      { t: 'Avances que se usan', d: 'Cada sprint entrega funciones terminadas, no porcentajes de avance.' },
      { t: 'Demo en vivo', d: 'Te mostramos lo nuevo con tus datos y lo prueban quienes lo van a usar.' },
      { t: 'Cambios con orden', d: 'Si algo cambia, entra en el sprint siguiente. No frenamos lo que está en curso, pero tampoco esperás al final.' },
      { t: 'Visibilidad total', d: 'Sabés en todo momento qué está hecho, qué está en curso y qué sigue.' },
    ],
    modulo: <AnatomiaSprint />,
  },
  {
    id: 'despliegue',
    indice: 3,
    duracion: 'Entrega',
    intro:
      'Ponemos el sistema a funcionar en tu operación real, acompañamos a tu equipo en los primeros días y te entregamos todo: el código, los servidores y las cuentas, a nombre de tu empresa.',
    pasos: [
      { t: 'Puesta en marcha', d: 'Migramos los datos, hacemos las pruebas finales y encendemos el sistema en tu operación.' },
      { t: 'Capacitación por rol', d: 'Cada persona aprende lo que necesita para su trabajo, con material para consultar después.' },
      { t: 'Acompañamiento inicial', d: 'Estamos cerca durante los primeros días de uso para resolver dudas y ajustar detalles.' },
      { t: 'Traspaso completo', d: 'Código, servidores, base de datos y cuentas quedan a tu nombre. Sin licencias ni dependencia de nosotros.' },
    ],
    modulo: <TraspasoPropiedad />,
  },
]

const INDICE = [
  { id: 'entrevista', t: 'Entrevista', n: '01' },
  { id: 'diagnostico', t: 'Diagnóstico', n: '02' },
  { id: 'diseno', t: 'Diseño', n: '—' },
  { id: 'desarrollo', t: 'Desarrollo', n: '03' },
  { id: 'despliegue', t: 'Despliegue', n: '04' },
]

/** Which index entry is currently in the middle of the viewport. */
function useSeccionActual() {
  const [actual, setActual] = useState<string | null>(null)
  useEffect(() => {
    const io = new IntersectionObserver(
      (entradas) => entradas.forEach((e) => e.isIntersecting && setActual(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' },
    )
    INDICE.forEach(({ id }) => {
      const el = document.getElementById(id)
      if (el) io.observe(el)
    })
    return () => io.disconnect()
  }, [])
  return actual
}

function Encabezado() {
  const actual = useSeccionActual()
  return (
    <header className="sticky top-0 z-30 border-b border-tinta/[0.07] bg-papel/90 px-5 backdrop-blur-md sm:px-8">
      <div className="mx-auto flex h-20 max-w-[1200px] items-center justify-between">
        <a href="/" aria-label="GEPI Software, ir al inicio">
          <Logo alto={64} className="text-tinta" />
        </a>
        <a href="/" className="group inline-flex items-center gap-2 text-sm text-tinta-suave transition-colors hover:text-tinta">
          <Flecha izquierda className="size-4 transition-transform duration-300 ease-salida group-hover:-translate-x-1" />
          Volver al inicio
        </a>
      </div>
      <nav aria-label="Fases del proceso" className="mx-auto max-w-[1200px] overflow-x-auto">
        <ol className="flex gap-1 pb-3 text-sm">
          {INDICE.map((s) => {
            const esActual = actual === s.id
            return (
              <li key={s.id}>
                <a
                  href={`#${s.id}`}
                  aria-current={esActual ? 'location' : undefined}
                  className={`flex items-center gap-2 whitespace-nowrap rounded-full px-3.5 py-1.5 transition-colors duration-300 ${
                    esActual ? 'bg-tinta text-papel' : 'text-tinta-suave hover:bg-tinta/[0.06] hover:text-tinta'
                  }`}
                >
                  <span className="font-mono text-[11px] opacity-70">{s.n}</span>
                  {s.t}
                </a>
              </li>
            )
          })}
        </ol>
      </nav>
      {/* Reading progress (scroll-driven where supported) */}
      <span aria-hidden="true" className="progreso-lectura absolute inset-x-0 bottom-0 h-px origin-left bg-tinta" />
    </header>
  )
}

function Portada() {
  return (
    <section className="px-5 pb-20 pt-16 sm:px-8 lg:pb-28 lg:pt-24">
      <div className="mx-auto grid max-w-[1200px] items-end gap-14 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
        <div className="fase-entra">
          <Sello texto="Proceso" />
          <h1 className="text-[calc(clamp(2.75rem,6.2vw,5.25rem)*var(--escala-display,1))] leading-[0.95] font-medium tracking-[-0.04em] text-balance">
            Cómo trabajamos, fase por fase
          </h1>
          <p className="mt-7 max-w-[52ch] text-xl leading-relaxed text-tinta-suave text-pretty">
            Todo lo que pasa desde la primera conversación hasta que el sistema funciona en tu empresa y es 100% tuyo: qué hacemos, qué te preguntamos y
            qué recibís en cada etapa.
          </p>
        </div>

        {/* Mini map: a packet keeps travelling down the four phases */}
        <ol className="tablero-grilla relative rounded-2xl p-3 text-white fase-entra" style={{ animationDelay: '120ms' }}>
          <span aria-hidden="true" className="absolute bottom-10 left-[33px] top-10 w-px bg-white/15">
            <span
              className="absolute left-1/2 size-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white shadow-[0_0_10px_2px_rgb(255_255_255/0.5)]"
              style={{ animation: 'recorre-y 5s cubic-bezier(0.55,0,0.3,1) infinite' }}
            />
          </span>
          {SECCIONES.map((s) => {
            const f = FASES[s.indice]
            return (
              <li key={s.id}>
                <a href={`#${s.id}`} className="group relative flex items-center gap-4 rounded-xl px-4 py-3.5 transition-colors hover:bg-white/[0.06]">
                  <span className="relative z-10 grid size-[18px] shrink-0 place-items-center rounded-full border border-white/40 bg-tablero">
                    <span className="size-1.5 rounded-full bg-white/70" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block font-mono text-[11px] text-white/50">
                      Fase {f.numero} · {s.duracion}
                    </span>
                    <span className="mt-0.5 block font-medium">{f.titulo}</span>
                  </span>
                  <Flecha className="size-4 shrink-0 text-white/55 transition-[transform,color] duration-300 ease-salida group-hover:translate-x-1 group-hover:text-white" />
                </a>
              </li>
            )
          })}
        </ol>
      </div>
    </section>
  )
}

function SeccionFase({ s }: { s: Seccion }) {
  const f = FASES[s.indice]
  return (
    <section id={s.id} aria-labelledby={`${s.id}-titulo`} className="scroll-mt-32 border-t border-tinta/[0.08] px-5 py-20 sm:px-8 lg:py-28">
      <div className="mx-auto max-w-[1200px]">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
          <div data-revelar>
            <p className="flex items-center gap-2.5 font-mono text-sm tabular-nums text-tinta-suave">
              <GepiMark className="size-6 shrink-0 text-tinta" />
              <span>
                Fase {f.numero} <span className="opacity-60">/ 04</span> <span className="mx-1.5 opacity-40">·</span> {s.duracion}
              </span>
            </p>
            <h2 id={`${s.id}-titulo`} className="mt-3 text-[calc(clamp(2rem,4vw,3rem)*var(--escala-display,1))] leading-[1.02] font-medium tracking-[-0.03em] text-balance">
              {f.titulo}
            </h2>
            <p className="mt-5 max-w-[46ch] text-lg leading-relaxed text-pretty">{s.intro}</p>

            <div className="mt-10 flex items-center gap-5 rounded-2xl bg-tablero p-4 text-white">
              <PreviewFase indice={s.indice} activa className="w-28 shrink-0 text-white/85 sm:w-32" />
              <div>
                <p className="font-mono text-[11px] text-white/50">Te llevás</p>
                <ul className="mt-2 space-y-1 text-sm leading-snug">
                  {f.entregables.map((e) => (
                    <li key={e}>{e}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* What we do: a small node rail, echoing the canvas */}
          <div data-revelar style={{ ['--retraso' as string]: '120ms' }}>
            <h3 className="font-mono text-sm text-tinta-suave">Qué hacemos</h3>
            <ol className="relative mt-6">
              <span aria-hidden="true" className="absolute bottom-6 left-[8.5px] top-3 w-px bg-tinta/15" />
              {s.pasos.map((p, i) => (
                <li key={p.t} className="relative pb-8 pl-10 last:pb-0">
                  <span aria-hidden="true" className="absolute left-0 top-1 grid size-[18px] place-items-center rounded-full border border-tinta/25 bg-papel">
                    <span className="size-1.5 rounded-full bg-tinta" />
                  </span>
                  <p className="text-lg font-medium leading-snug">
                    <span className="mr-2 font-mono text-xs tabular-nums text-tinta-suave">{String(i + 1).padStart(2, '0')}</span>
                    {p.t}
                  </p>
                  <p className="mt-1.5 max-w-[56ch] leading-relaxed text-tinta-suave text-pretty">{p.d}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>

        {s.modulo}
      </div>
    </section>
  )
}

function Cierre() {
  return (
    <section className="bg-tinta px-5 py-24 text-papel sm:px-8 lg:py-32">
      <div className="mx-auto flex max-w-[1200px] flex-col gap-10 lg:flex-row lg:items-end lg:justify-between" data-revelar>
        <div>
          <h2 className="text-[calc(clamp(2.25rem,5vw,4rem)*var(--escala-display,1))] leading-[1] font-medium tracking-[-0.035em] text-balance">El primer paso es una conversación.</h2>
          <p className="mt-5 max-w-[48ch] text-lg leading-relaxed text-papel/70 text-pretty">
            Contanos cómo trabaja tu equipo hoy y vemos juntos por dónde conviene empezar.
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <a
            href="/#contacto"
            className="group inline-flex items-center gap-3 rounded-full bg-papel py-3.5 pl-6 pr-5 font-medium text-tinta transition-shadow duration-300 hover:shadow-[0_10px_30px_-10px_rgb(255_255_255/0.35)]"
          >
            Agendar la entrevista
            <Flecha className="size-4 transition-transform duration-300 ease-salida group-hover:translate-x-1" />
          </a>
          <a href="/" className="inline-flex items-center rounded-full border border-papel/25 px-6 py-3.5 font-medium transition-colors hover:border-papel/60">
            Volver al inicio
          </a>
        </div>
      </div>
    </section>
  )
}

export default function ProcesoPage() {
  useRevelar()
  // The browser tries the #hash before React renders; jump there once the sections exist.
  useEffect(() => {
    const id = decodeURIComponent(location.hash.slice(1))
    if (id) document.getElementById(id)?.scrollIntoView()
  }, [])
  return (
    <>
      <Encabezado />
      <main>
        <Portada />
        <SeccionFase s={SECCIONES[0]} />
        <SeccionFase s={SECCIONES[1]} />
        <DesgloseDiseno />
        <SeccionFase s={SECCIONES[2]} />
        <SeccionFase s={SECCIONES[3]} />
        <Cierre />
      </main>
      <footer className="bg-tinta px-5 pb-10 text-sm text-papel/50 sm:px-8">
        <div className="mx-auto flex max-w-[1200px] flex-wrap items-center justify-between gap-4 border-t border-papel/10 pt-6">
          <Logo alto={56} className="text-papel" />
          <span>© {new Date().getFullYear()} GEPI Software</span>
        </div>
      </footer>
      <ExploradorEstilo />
    </>
  )
}
