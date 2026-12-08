import { useEffect, useState, type ReactNode } from 'react'
import { FASES } from '../components/comoTrabajamos/fases'
import { Flecha } from '../components/comoTrabajamos/partes'
import { PreviewFase } from '../components/comoTrabajamos/PreviewFase'
import { useRevelar } from './hooks'
import { AnatomiaSprint, PreguntasEntrevista, TraspasoPropiedad } from './ModulosFases'
import { DesgloseDiseno } from './DesgloseDiseno'
import { GepiMark } from '../components/comoTrabajamos/GepiMark'
import { Logo, Sello } from '../components/Logo'

type Seccion = {
  id: string
  indice: number
  duracion: string
  intro: string
  pasos: { t: string; d: string }[]
  modulo?: ReactNode
}

const SECCIONES: Seccion[] = [
  {
    id: 'relevamiento',
    indice: 0,
    duracion: 'Sin cargo · 30 min',
    intro:
      'En una reunión de 30 minutos, sin cargo ni compromiso, escuchamos tu problema operativo, miramos cómo trabajás hoy y te mostramos demos reales funcionando.',
    pasos: [
      { t: 'Nos contás el problema', d: 'Qué se traba hoy en tu operación y qué tendría que cambiar para que valga la pena resolverlo.' },
      { t: 'Miramos cómo trabajás', d: 'Vemos las planillas, grupos de WhatsApp y sistemas que usa tu equipo en el día a día.' },
      { t: 'Demos en vivo', d: 'Te mostramos sistemas reales funcionando para que compruebes nuestra velocidad y calidad.' },
      { t: 'Diagnóstico inicial', d: 'Te decimos por dónde conviene empezar. Si querés avanzar, preparamos la propuesta.' },
    ],
    modulo: <PreguntasEntrevista />,
  },
  {
    id: 'propuesta',
    indice: 1,
    duracion: 'En 48 hs · Precio fijo',
    intro:
      'En 48 horas recibís una propuesta cerrada: exactamente qué vamos a construir, cuánto tiempo lleva y cuánto cuesta. Sin letras chicas, sin presupuestos abiertos ni costos ocultos.',
    pasos: [
      { t: 'Alcance definido', d: 'Qué entra en el proyecto y qué queda afuera, escrito en un lenguaje claro.' },
      { t: 'Hoja de ruta por hitos', d: 'Dividimos el trabajo en entregas funcionales, cada una con un objetivo concreto.' },
      { t: 'Precio fijo', d: 'Un presupuesto cerrado para el alcance acordado. Sabés cuánto vas a invertir antes de empezar.' },
      { t: 'Vos decidís', d: 'Revisás la propuesta con tu equipo, despejamos dudas y recién ahí arrancamos.' },
    ],
  },
  {
    id: 'desarrollo',
    indice: 2,
    duracion: 'Avances cada 2 semanas',
    intro:
      'Construimos tu sistema en ciclos cortos. Vas probando avances reales paso a paso y pagás contra entregas funcionales, sin esperar meses a oscuras.',
    pasos: [
      { t: 'Entorno de pruebas', d: 'Tenés un entorno activo donde probás cada avance con tu equipo.' },
      { t: 'Demo en vivo', d: 'Cada dos semanas te mostramos lo nuevo funcionando y lo prueban quienes lo van a usar.' },
      { t: 'Pago por hito', d: 'Pagás contra entregas que funcionan y podés verificar, no contra porcentajes de avance.' },
      { t: 'Cambios con orden', d: 'Si surge algo nuevo, lo conversamos y lo planificamos sin frenar lo que está en curso.' },
    ],
    modulo: <AnatomiaSprint />,
  },
  {
    id: 'entrega',
    indice: 3,
    duracion: '100% código tuyo',
    intro:
      'Ponemos el sistema en marcha, capacitamos a tu equipo para usarlo y te entregamos el 100% del código fuente e infraestructura a tu nombre, sin licencias cautivas.',
    pasos: [
      { t: 'Puesta en marcha', d: 'Migramos los datos, hacemos las pruebas finales y encendemos el sistema en tu operación.' },
      { t: 'Capacitación por rol', d: 'Cada persona aprende lo que necesita para su trabajo, con material para consultar después.' },
      { t: 'Traspaso completo', d: 'Código, servidores, base de datos y cuentas quedan a tu nombre. Sin dependencia de nosotros.' },
      { t: 'Soporte opcional (SLA)', d: 'Si querés que sigamos acompañando, acordamos un soporte con tiempos de respuesta definidos.' },
    ],
    modulo: <TraspasoPropiedad />,
  },
]

const INDICE = [
  { id: 'relevamiento', t: 'Relevamiento', n: '01' },
  { id: 'propuesta', t: 'Propuesta', n: '02' },
  { id: 'desarrollo', t: 'Desarrollo', n: '03' },
  { id: 'diseno', t: 'Diseño', n: '—' },
  { id: 'entrega', t: 'Entrega', n: '04' },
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
      {/* Una sola fila desde lg; en pantallas angostas las fases bajan a una segunda */}
      <div className="mx-auto grid max-w-[1200px] grid-cols-[1fr_auto] items-center lg:h-20 lg:grid-cols-[1fr_auto_1fr]">
        <a href="/#como-trabajamos" aria-label="GEPI Software, volver a la página principal" className="flex h-20 items-center justify-self-start">
          <Logo alto={56} className="text-tinta" />
        </a>
        <a href="/#como-trabajamos" className="group inline-flex min-h-10 items-center justify-self-end lg:col-start-3 gap-2 text-sm text-tinta-suave transition-colors hover:text-tinta">
          <Flecha izquierda className="size-4 transition-transform duration-300 ease-salida group-hover:-translate-x-1" />
          Volver al inicio
        </a>
        <nav aria-label="Fases del proceso" className="col-span-2 min-w-0 overflow-x-auto lg:col-span-1 lg:col-start-2 lg:row-start-1">
          <ol className="mx-auto flex w-max gap-1 pb-3 text-sm lg:pb-0">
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
      </div>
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
            Todo lo que pasa desde la primera reunión hasta que el sistema funciona en tu empresa y es 100% tuyo: qué hacemos, qué te preguntamos y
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
    <section id={s.id} aria-labelledby={`${s.id}-titulo`} className="scroll-mt-32 lg:scroll-mt-20 border-t border-tinta/[0.08] px-5 py-20 sm:px-8 lg:py-28">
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
          <h2 className="text-[calc(clamp(2.25rem,5vw,4rem)*var(--escala-display,1))] leading-[1] font-medium tracking-[-0.035em] text-balance">El primer paso es una reunión sin cargo.</h2>
          <p className="mt-5 max-w-[48ch] text-lg leading-relaxed text-papel/70 text-pretty">
            En 30 minutos nos contás cómo trabaja tu equipo hoy y te mostramos demos funcionando.
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <a
            href="/#contacto"
            className="group inline-flex items-center gap-3 rounded-full bg-papel py-3.5 pl-6 pr-5 font-medium text-tinta transition-shadow duration-300 hover:shadow-[0_10px_30px_-10px_rgb(255_255_255/0.35)]"
          >
            Agendar la reunión
            <Flecha className="size-4 transition-transform duration-300 ease-salida group-hover:translate-x-1" />
          </a>
          <a href="/#como-trabajamos" className="inline-flex items-center rounded-full border border-papel/25 px-6 py-3.5 font-medium transition-colors hover:border-papel/60">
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
        <SeccionFase s={SECCIONES[2]} />
        <DesgloseDiseno />
        <SeccionFase s={SECCIONES[3]} />
        <Cierre />
      </main>
      <footer className="bg-tinta px-5 pb-10 text-sm text-papel/50 sm:px-8">
        <div className="mx-auto flex max-w-[1200px] flex-wrap items-center justify-between gap-4 border-t border-papel/10 pt-6">
          <Logo alto={56} className="text-papel" />
          <span>© {new Date().getFullYear()} GEPI Software</span>
        </div>
      </footer>
    </>
  )
}
