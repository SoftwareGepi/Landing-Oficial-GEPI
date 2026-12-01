import { useState } from 'react'
import { GepiMark } from '../components/comoTrabajamos/GepiMark'
import { useCiclo, useEnVista } from './hooks'

/* ───────────────────────── 01 · Preguntas de la entrevista ───────────────────────── */

const CERRADAS = [
  { q: '¿Cuántas personas cargan o consultan esta información por día?', r: ['1 a 3', '4 a 10', 'Más de 10'], porque: 'Dimensiona usuarios y permisos.' },
  { q: '¿Hoy trabajan con planillas de Excel o Google Sheets compartidas?', r: ['Sí', 'No'], porque: 'Nos dice qué datos hay que migrar.' },
  { q: '¿Por dónde llegan los pedidos o solicitudes?', r: ['WhatsApp', 'Correo', 'Teléfono', 'Sistema', 'Otro'], porque: 'Define qué canales hay que conectar.' },
  { q: '¿Cuántas operaciones procesan por semana?', r: ['Menos de 50', '50 a 200', 'Más de 200'], porque: 'Define el volumen que tiene que soportar.' },
  { q: '¿Hay tareas que dependen de una sola persona?', r: ['Sí', 'No'], porque: 'Detecta riesgos y cuellos de botella.' },
  { q: '¿Necesitan usarlo desde el celular o fuera de la oficina?', r: ['Sí', 'No', 'A veces'], porque: 'Decide si hace falta versión móvil.' },
]

const ABIERTAS = [
  { q: 'Contanos un día típico: desde que llega un pedido hasta que se cierra.', porque: 'Nos muestra el recorrido real, no el ideal.' },
  { q: '¿Qué tarea te gustaría no tener que hacer nunca más?', porque: 'Señala dónde automatizar primero.' },
  { q: '¿Dónde se pierden datos, tiempo o plata hoy?', porque: 'Ubica los puntos de fricción.' },
  { q: 'Si mañana tuvieras el doble de clientes, ¿qué se rompe primero?', porque: 'Revela lo que no escala.' },
  { q: '¿Qué probaron antes para resolverlo y por qué no funcionó?', porque: 'Evita repetir errores conocidos.' },
  { q: 'En seis meses, ¿cómo te darías cuenta de que el sistema funcionó?', porque: 'Define cómo medimos el éxito.' },
]

export function PreguntasEntrevista() {
  const [tipo, setTipo] = useState<'cerradas' | 'abiertas'>('cerradas')
  const lista = tipo === 'cerradas' ? CERRADAS : ABIERTAS

  return (
    <div className="mt-14 rounded-2xl border border-tinta/10 bg-tinta/[0.025] p-5 sm:p-8" data-revelar>
      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div className="max-w-[52ch]">
          <h3 className="text-2xl font-medium tracking-[-0.02em]">Preguntas de la entrevista</h3>
          <p className="mt-3 leading-relaxed text-tinta-suave text-pretty">
            Combinamos dos tipos de preguntas. Las <strong className="font-medium text-tinta">cerradas</strong> nos dan números para dimensionar el
            proyecto; las <strong className="font-medium text-tinta">abiertas</strong> nos muestran lo que ningún número dice.
          </p>
        </div>

        <div className="relative inline-grid grid-cols-2 rounded-full bg-tinta/[0.06] p-1 text-sm" aria-label="Tipo de pregunta">
          <span
            aria-hidden="true"
            className="absolute inset-y-1 left-1 w-[calc(50%-0.25rem)] rounded-full bg-tinta transition-transform duration-500 ease-resorte"
            style={{ transform: tipo === 'abiertas' ? 'translateX(100%)' : 'none' }}
          />
          {(['cerradas', 'abiertas'] as const).map((t) => (
            <button
              key={t}
              type="button"
              aria-pressed={tipo === t}
              onClick={() => setTipo(t)}
              className={`relative z-10 rounded-full px-5 py-2 font-medium capitalize transition-colors duration-300 ${tipo === t ? 'text-papel' : 'text-tinta-suave hover:text-tinta'}`}
            >
              {t} <span className="font-mono text-xs opacity-70">{t === 'cerradas' ? CERRADAS.length : ABIERTAS.length}</span>
            </button>
          ))}
        </div>
      </div>

      <ul key={tipo} className="mt-8 grid gap-3 md:grid-cols-2">
        {lista.map((p, i) => (
          <li
            key={p.q}
            className="fase-entra flex flex-col rounded-xl border border-tinta/10 bg-papel p-5"
            style={{ animationDelay: `${i * 60}ms` }}
          >
            <span className="font-mono text-[11px] tabular-nums text-tinta-suave">
              {tipo === 'cerradas' ? 'Cerrada' : 'Abierta'} · {String(i + 1).padStart(2, '0')}
            </span>
            <p className="mt-2 text-[17px] font-medium leading-snug text-balance">{p.q}</p>

            {'r' in p ? (
              <div className="mt-4 flex flex-wrap gap-1.5" aria-label="Opciones de respuesta">
                {(p.r as string[]).map((r) => (
                  <span key={r} className="rounded-full border border-tinta/15 px-3 py-1 text-sm text-tinta-suave">
                    {r}
                  </span>
                ))}
              </div>
            ) : (
              <div className="mt-4 space-y-2" aria-hidden="true">
                <span className="block h-px w-full bg-[repeating-linear-gradient(90deg,color-mix(in_srgb,var(--color-tinta)_25%,transparent)_0_4px,transparent_4px_8px)]" />
                <span className="block h-px w-4/5 bg-[repeating-linear-gradient(90deg,color-mix(in_srgb,var(--color-tinta)_25%,transparent)_0_4px,transparent_4px_8px)]" />
              </div>
            )}

            <p className="mt-auto flex items-center gap-2 pt-5 text-sm text-tinta-suave">
              <svg viewBox="0 0 16 16" className="size-3.5 shrink-0" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                <circle cx="8" cy="8" r="6.5" />
                <path d="M8 7.2V11M8 5v.3" strokeLinecap="round" />
              </svg>
              <span>
                <span className="sr-only">Por qué preguntamos: </span>
                {p.porque}
              </span>
            </p>
          </li>
        ))}
      </ul>
    </div>
  )
}

/* ───────────────────────── 02 · Calendario del sprint de diagnóstico ───────────────────────── */

const TAREAS_DIAGNOSTICO = [
  { t: 'Auditoría de herramientas', desde: 1, hasta: 3, d: 'Revisamos planillas, sistemas y datos: qué se aprovecha, qué se migra y qué riesgos hay.' },
  { t: 'Alcance de la primera versión', desde: 3, hasta: 4, d: 'Priorizamos con vos qué entra primero y qué puede esperar.' },
  { t: 'Prototipo funcional', desde: 4, hasta: 8, d: 'Construimos la parte más crítica para que la pruebes con datos reales.' },
  { t: 'Prueba con tu equipo', desde: 9, hasta: 9, d: 'Lo usan, lo prueban y ajustamos lo que haga falta.' },
  { t: 'Presupuesto cerrado', desde: 10, hasta: 10, d: 'Precio total, cronograma por sprints y qué incluye cada uno.' },
]

export function CalendarioDiagnostico() {
  const [ref, visto] = useEnVista<HTMLDivElement>(0.3)
  return (
    <div ref={ref} className="mt-14 rounded-2xl border border-tinta/10 bg-tinta/[0.025] p-5 sm:p-8" data-revelar>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <h3 className="text-2xl font-medium tracking-[-0.02em]">Las dos semanas, día por día</h3>
        <p className="font-mono text-xs text-tinta-suave">10 días hábiles</p>
      </div>

      <div className="mt-8 overflow-x-auto">
        <div className="min-w-[640px]">
          {/* Day ruler */}
          <div className="grid grid-cols-[minmax(0,13rem)_repeat(10,minmax(0,1fr))] items-end gap-x-1 border-b border-tinta/10 pb-2 font-mono text-[11px] text-tinta-suave">
            <span />
            {Array.from({ length: 10 }, (_, d) => (
              <span key={d} className={`text-center tabular-nums ${d === 5 ? 'border-l border-tinta/15' : ''}`}>
                {d === 0 && <span className="mb-1 block text-left">Semana 1</span>}
                {d === 5 && <span className="mb-1 block pl-1 text-left">Semana 2</span>}
                {d + 1}
              </span>
            ))}
          </div>

          <ol>
            {TAREAS_DIAGNOSTICO.map((tarea, i) => (
              <li key={tarea.t} className="grid grid-cols-[minmax(0,13rem)_repeat(10,minmax(0,1fr))] items-center gap-x-1 border-b border-tinta/5 py-4">
                <div className="pr-4">
                  <p className="font-medium leading-snug">{tarea.t}</p>
                  <p className="mt-1 text-sm leading-snug text-tinta-suave">{tarea.d}</p>
                </div>
                <div className="relative h-9" style={{ gridColumn: `${tarea.desde + 1} / ${tarea.hasta + 2}` }}>
                  <span
                    className="absolute inset-0 origin-left rounded-md bg-tinta transition-transform duration-1000 ease-salida"
                    style={{ transform: visto ? 'scaleX(1)' : 'scaleX(0)', transitionDelay: `${200 + i * 220}ms` }}
                  />
                  <span
                    className="absolute inset-y-0 left-2.5 flex items-center font-mono text-[11px] text-papel transition-opacity duration-500"
                    style={{ opacity: visto ? 1 : 0, transitionDelay: `${700 + i * 220}ms` }}
                  >
                    {tarea.desde === tarea.hasta ? `Día ${tarea.desde}` : `${tarea.desde}–${tarea.hasta}`}
                  </span>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </div>
  )
}

/* ───────────────────────── 03 · Anatomía de un sprint ───────────────────────── */

const MOMENTOS = [
  { t: 'Planificación', dias: [1], d: 'Elegimos juntos qué se construye en estas dos semanas.' },
  { t: 'Construcción', dias: [2, 3, 4, 5, 6, 7, 8], d: 'Desarrollamos y probamos. Si surge una duda, te escribimos en el momento, no al final.' },
  { t: 'Demo con tu equipo', dias: [9], d: 'Te mostramos funcionando lo nuevo, con tus datos.' },
  { t: 'Ajustes y cierre', dias: [10], d: 'Corregimos lo que viste y preparamos el sprint siguiente.' },
]

export function AnatomiaSprint() {
  const [ref, visto] = useEnVista<HTMLDivElement>(0.4)
  const dia = useCiclo(10, 900, visto) + 1
  const actual = MOMENTOS.findIndex((m) => m.dias.includes(dia))

  return (
    <div ref={ref} className="tablero-grilla mt-14 rounded-2xl p-5 text-white sm:p-8" data-revelar>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <h3 className="text-2xl font-medium tracking-[-0.02em]">Anatomía de un sprint</h3>
        <p className="font-mono text-xs tabular-nums text-white/55" aria-hidden="true">
          {`Día ${String(dia).padStart(2, '0')} de 10`}
        </p>
      </div>

      {/* Day strip: a marker walks through the two weeks */}
      <div className="mt-8 grid grid-cols-10 gap-1.5" aria-hidden="true">
        {Array.from({ length: 10 }, (_, d) => {
          const m = MOMENTOS.findIndex((x) => x.dias.includes(d + 1))
          const hoy = d + 1 === dia
          return (
            <div
              key={d}
              className={`relative h-14 rounded-lg border transition-[background-color,border-color,transform] duration-500 ease-resorte ${
                hoy ? '-translate-y-1 border-white bg-white/20' : m === 1 ? 'border-white/10 bg-white/[0.06]' : 'border-white/20 bg-white/[0.12]'
              }`}
            >
              <span className="absolute left-2 top-1.5 font-mono text-[10px] tabular-nums text-white/55">{d + 1}</span>
              {hoy && <span className="latido absolute bottom-2 left-2 size-1.5 rounded-full bg-white" />}
            </div>
          )
        })}
      </div>

      <ol className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {MOMENTOS.map((m, i) => (
          <li
            key={m.t}
            className={`rounded-xl border p-4 transition-[border-color,opacity] duration-500 ${
              actual === -1 || actual === i ? 'border-white/40 opacity-100' : 'border-white/10 opacity-55'
            }`}
          >
            <p className="font-mono text-[11px] tabular-nums text-white/55">
              {m.dias.length > 1 ? `Días ${m.dias[0]}–${m.dias[m.dias.length - 1]}` : `Día ${m.dias[0]}`}
            </p>
            <p className="mt-1.5 font-medium">{m.t}</p>
            <p className="mt-2 text-sm leading-relaxed text-white/70">{m.d}</p>
          </li>
        ))}
      </ol>
    </div>
  )
}

/* ───────────────────────── 04 · Traspaso de propiedad ───────────────────────── */

const ACTIVOS = ['Código fuente', 'Servidores', 'Base de datos', 'Dominio y cuentas', 'Documentación técnica', 'Manual de uso']

function IconoActivo({ i }: { i: number }) {
  const d = [
    'M5 4L1.5 8 5 12M11 4l3.5 4L11 12', // code
    'M2 3h12v4H2zM2 9h12v4H2zM4.5 5h.01M4.5 11h.01', // servers
    'M8 2c3.3 0 6 1 6 2.3v7.4C14 13 11.3 14 8 14s-6-1-6-2.3V4.3C2 3 4.7 2 8 2zM2 4.3C2 5.6 4.7 6.6 8 6.6s6-1 6-2.3', // db
    'M8 1.5a6.5 6.5 0 100 13 6.5 6.5 0 000-13zM1.5 8h13M8 1.5c2 2 2 11 0 13M8 1.5c-2 2-2 11 0 13', // globe
    'M4 1.5h5.5L13 5v9.5H4zM9 1.5V5h4M6 8.5h5M6 11h4', // doc
    'M2 3.5c2-1 4-1 6 .5 2-1.5 4-1.5 6-.5v9c-2-1-4-1-6 .5-2-1.5-4-1.5-6-.5zM8 4v9', // book
  ][i]
  return (
    <svg viewBox="0 0 16 16" className="size-4 shrink-0" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={d} />
    </svg>
  )
}

export function TraspasoPropiedad() {
  const [ref, visto] = useEnVista<HTMLDivElement>(0.45)
  const [vuelta, setVuelta] = useState(0)
  const [repitiendo, setRepitiendo] = useState(false)
  const transferido = visto && !repitiendo
  const fin = 300 + ACTIVOS.length * 260

  const repetir = () => {
    setRepitiendo(true)
    setTimeout(() => {
      setRepitiendo(false)
      setVuelta((v) => v + 1)
    }, 650)
  }

  return (
    <div ref={ref} className="mt-14 rounded-2xl border border-tinta/10 bg-tinta/[0.025] p-5 sm:p-8" data-revelar>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="max-w-[52ch]">
          <h3 className="text-2xl font-medium tracking-[-0.02em]">El traspaso: todo pasa a tu nombre</h3>
          <p className="mt-3 leading-relaxed text-tinta-suave text-pretty">
            Al terminar, cada pieza del sistema queda en cuentas de tu empresa. Si mañana querés seguir con otro equipo, podés.
          </p>
        </div>
        <button type="button" onClick={repetir} className="rounded-full border border-tinta/15 px-4 py-2 text-sm text-tinta-suave transition-colors hover:border-tinta/40 hover:text-tinta">
          Ver de nuevo
        </button>
      </div>

      <div className="relative mt-8 grid grid-cols-2 gap-4">
        {/* GEPI side */}
        <div className="relative rounded-xl border border-dashed border-tinta/20 p-4">
          <p className="mb-4 flex items-center gap-2 font-mono text-xs text-tinta-suave">
            <GepiMark className="size-6 text-tinta" /> GEPI
          </p>
          <ul key={vuelta} className="relative z-10 space-y-2">
            {ACTIVOS.map((a, i) => (
              <li
                key={a}
                className="flex items-center gap-2.5 rounded-lg border border-tinta/10 bg-papel px-3 py-2.5 text-sm shadow-[0_6px_14px_-10px_rgb(0_0_0/0.35)] transition-transform duration-700 ease-resorte"
                style={{
                  // Slide into the same slot on the right box: own width + both paddings + gap
                  transform: transferido ? 'translateX(calc(100% + 3rem + 2px))' : 'none',
                  transitionDelay: transferido ? `${300 + i * 260}ms` : '0ms',
                }}
              >
                <IconoActivo i={i} />
                <span className="text-[13px] leading-tight sm:text-sm">{a}</span>
              </li>
            ))}
          </ul>
          <p
            className="pointer-events-none absolute inset-x-4 bottom-5 text-center text-sm text-tinta-suave transition-opacity duration-700"
            style={{ opacity: transferido ? 1 : 0, transitionDelay: transferido ? `${fin}ms` : '0ms' }}
          >
            Nada queda de nuestro lado.
          </p>
        </div>

        {/* Client side */}
        <div className="rounded-xl border border-tinta/80 bg-tinta/[0.03] p-4">
          <p className="mb-4 flex items-center justify-between gap-2 font-mono text-xs">
            <span>Tu empresa</span>
            <span className="tabular-nums text-tinta-suave transition-opacity duration-500" style={{ opacity: transferido ? 1 : 0, transitionDelay: transferido ? `${fin}ms` : '0ms' }}>
              100%
            </span>
          </p>
        </div>
      </div>
    </div>
  )
}
