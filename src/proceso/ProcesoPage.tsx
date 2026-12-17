import { useEffect, useState, type ReactNode } from 'react'
import { FASES } from '../components/comoTrabajamos/fases'
import { Flecha } from '../components/comoTrabajamos/partes'
import { PreviewFase } from '../components/comoTrabajamos/PreviewFase'
import { useRevelar } from './hooks'
import { useVistaMovil } from '../useVistaMovil'
import { AnatomiaSprint, PreguntasEntrevista, TraspasoPropiedad } from './ModulosFases'
import { DesgloseDiseno } from './DesgloseDiseno'
import { GepiMark } from '../components/comoTrabajamos/GepiMark'
import { Logo, Sello } from '../components/Logo'
import { ControlMenuMobile, useMenuMobile } from '../components/MenuMobile'
import '../components/inicio/inicio.css'
import './proceso.css'
import './proceso-mobile.css'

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
    duracion: 'Pagás por hito cumplido',
    intro:
      'Construimos tu sistema en ciclos cortos. Vas probando avances reales paso a paso y pagás contra entregas funcionales, sin esperar meses a oscuras.',
    pasos: [
      { t: 'Entorno de pruebas', d: 'Tenés un entorno activo donde probás cada avance con tu equipo.' },
      { t: 'Demo en vivo', d: 'Al cerrar cada hito te mostramos lo nuevo funcionando y lo prueban quienes lo van a usar.' },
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
  { id: 'entrega', t: 'Entrega', n: '04' },
]

function useSeccionActual() {
  const [actual, setActual] = useState<string | null>(null)
  useEffect(() => {
    const secciones = INDICE.map(({ id }) => document.getElementById(id))
    let frame: number | undefined
    const medir = () => {
      frame = undefined
      const centro = window.innerHeight / 2
      const visible = secciones.find((el) => {
        if (!el) return false
        const { top, bottom } = el.getBoundingClientRect()
        return top <= centro && centro < bottom
      })
      setActual(visible?.id ?? null)
    }
    const actualizar = () => {
      if (frame === undefined) frame = window.requestAnimationFrame(medir)
    }
    const main = document.querySelector('.proceso-pagina main')
    const tamanos = new ResizeObserver(actualizar)
    if (main) tamanos.observe(main)
    window.addEventListener('scroll', actualizar, { passive: true })
    window.addEventListener('resize', actualizar)
    actualizar()
    return () => {
      tamanos.disconnect()
      window.removeEventListener('scroll', actualizar)
      window.removeEventListener('resize', actualizar)
      if (frame !== undefined) window.cancelAnimationFrame(frame)
    }
  }, [])
  return actual
}

function Encabezado({ enlaceInicio }: { enlaceInicio: string }) {
  const actual = useSeccionActual()
  const menu = useMenuMobile()
  useEffect(() => {
    if (!menu.abierto) return
    const lista = document.getElementById(menu.id)?.querySelector<HTMLElement>('.proceso-nav-lista')
    const enlace = lista?.querySelector<HTMLElement>('[aria-current]')
    if (lista && enlace) lista.scrollTop = Math.max(0, enlace.offsetTop + enlace.offsetHeight - lista.clientHeight)
  }, [menu.abierto, menu.id])
  const enlaces = INDICE.map((s) => (
          <a key={s.id} href={`#${s.id}`} aria-current={actual === s.id ? 'location' : undefined} onClick={menu.cerrar}>
            {s.n && <span aria-hidden="true" className="proceso-nav-numero font-mono text-[11px]">{s.n}</span>}
            {s.t}
          </a>
        ))
  return (
    <header ref={menu.barra} className="masthead shell proceso-navbar masthead--disclosure" data-menu-open={menu.abierto || undefined}>
      <a href={enlaceInicio} aria-label="GEPI Software, volver a la página principal" className="wordmark">
        <Logo alto={56} />
      </a>
      <nav aria-label="Fases del proceso" className="site-nav proceso-nav-escritorio">
        {enlaces}
      </nav>
      <nav id={menu.id} aria-label="Fases del proceso" className="proceso-nav-mobile" inert={!menu.abierto} aria-hidden={!menu.abierto}>
        <div className="proceso-nav-recorte">
          <div className="proceso-nav-lista">
            {enlaces}
          </div>
        </div>
      </nav>
      <a href={enlaceInicio} className="nav-contact flex items-center gap-2 whitespace-nowrap">
        <Flecha izquierda className="hidden size-4 shrink-0 sm:block" />
        Volver al inicio
      </a>
      <ControlMenuMobile menu={menu} etiqueta="Índice" />
      <span aria-hidden="true" className="progreso-lectura absolute inset-x-0 bottom-0 h-0.5 origin-left bg-senal" />
    </header>
  )
}

function Portada({ movil }: { movil: boolean }) {
  return (
    <section className="proceso-portada espaciado-seccion">
      <div className="contenedor-landing grid items-end gap-14 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
        <div className="fase-entra">
          <Sello texto="Proceso" />
          <h1 className="text-[calc(clamp(2.75rem,6.2vw,5.25rem)*var(--escala-display,1))] leading-[0.95] font-semibold tracking-[-0.04em] text-balance">
            Cómo trabajamos, fase por fase
          </h1>
          <p className="mt-7 max-w-[52ch] text-xl leading-relaxed text-tinta-suave text-pretty">
            Todo lo que pasa desde la primera reunión hasta que el sistema funciona en tu empresa y es 100% tuyo: qué hacemos, qué te preguntamos y
            qué recibís en cada etapa.
          </p>
        </div>

        {/* Mini map: a packet keeps travelling down the four phases */}
        {!movil && <ol className="proceso-mapa tablero-grilla relative rounded-2xl p-3 text-white fase-entra" style={{ animationDelay: '120ms' }}>
          <span aria-hidden="true" className="proceso-mapa-recorrido absolute bottom-10 left-[33px] top-10 w-px bg-white/15">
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
                  <span className="proceso-mapa-nodo relative z-10 grid size-[18px] shrink-0 place-items-center rounded-full border border-white/40 bg-tablero">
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
        </ol>}
      </div>
    </section>
  )
}

function SeccionFase({ s }: { s: Seccion }) {
  const f = FASES[s.indice]
  return (
    <section id={s.id} aria-labelledby={`${s.id}-titulo`} className="proceso-fase espaciado-seccion">
      <div className="contenedor-landing relative">
        <div className="proceso-fase-reticula grid gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
          <div data-revelar>
            <p className="flex items-center gap-2.5 font-mono text-sm tabular-nums text-tinta-suave">
              <GepiMark className="size-6 shrink-0 text-tinta" />
              <span>
                Fase {f.numero} <span className="opacity-60">/ 04</span> <span className="mx-1.5 opacity-40">·</span> {s.duracion}
              </span>
            </p>
            <h2 id={`${s.id}-titulo`} className="mt-3 text-[calc(clamp(2rem,4vw,3rem)*var(--escala-display,1))] leading-[1.02] font-semibold tracking-[-0.03em] text-balance">
              {f.titulo}
            </h2>
            <p className="mt-5 max-w-[46ch] text-lg leading-relaxed text-pretty">{s.intro}</p>

            <div className="proceso-entregable mt-8 flex items-center gap-4 rounded-xl bg-tablero p-4 text-white">
              <PreviewFase indice={s.indice} activa className="w-16 shrink-0 text-white/90 sm:w-32" />
              <div>
                <p className="font-mono text-xs font-medium text-white/85">Te llevás</p>
                <ul className="mt-2 space-y-1.5 text-sm leading-snug text-white/90">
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
            <ol className="proceso-pasos relative mt-6">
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

function Cierre({ enlaceInicio }: { enlaceInicio: string }) {
  return (
    <section data-espacio-fin="compacto" className="proceso-cierre espaciado-seccion bg-tinta text-papel">
      <div className="proceso-cierre-contenido contenedor-landing flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between" data-revelar>
        <div>
          <h2 className="text-[calc(clamp(2.25rem,5vw,4rem)*var(--escala-display,1))] leading-[1] font-semibold tracking-[-0.035em] text-balance">El primer paso es una reunión sin cargo.</h2>
          <p className="mt-5 max-w-[48ch] text-lg leading-relaxed text-papel/70 text-pretty">
            En 30 minutos nos contás cómo trabaja tu equipo hoy y te mostramos demos funcionando.
          </p>
        </div>
        <div className="proceso-cierre-acciones flex flex-wrap gap-3">
          <a
            href="/#contacto"
            className="cta-inicio proceso-cta-claro gap-3"
          >
            Agendar la reunión
            <Flecha className="size-4 shrink-0" />
          </a>
          <a href={enlaceInicio} className="cta-inicio proceso-cta-secundario">
            Volver al inicio
          </a>
        </div>
      </div>
    </section>
  )
}

export default function ProcesoPage() {
  const movil = useVistaMovil()
  const enlaceInicio = movil ? '/#inicio' : '/#como-trabajamos'
  useRevelar()
  // The browser tries the #hash before React renders; jump there once the sections exist.
  useEffect(() => {
    const id = decodeURIComponent(location.hash.slice(1))
    if (id) document.getElementById(id)?.scrollIntoView()
  }, [])
  return (
    <div className="proceso-pagina" data-vista-movil={movil || undefined}>
      <Encabezado enlaceInicio={enlaceInicio} />
      <main>
        <Portada movil={movil} />
        <SeccionFase s={SECCIONES[0]} />
        <SeccionFase s={SECCIONES[1]} />
        <SeccionFase s={SECCIONES[2]} />
        <DesgloseDiseno />
        <SeccionFase s={SECCIONES[3]} />
        <Cierre enlaceInicio={enlaceInicio} />
      </main>
      <footer className="proceso-pie bg-tinta pb-7 text-sm text-papel/75">
        <div className="contenedor-landing flex flex-wrap items-center justify-between gap-4 border-t border-papel/15 pt-5">
          <Logo alto={56} className="text-papel" />
          <span>© {new Date().getFullYear()} GEPI Software</span>
        </div>
      </footer>
    </div>
  )
}
