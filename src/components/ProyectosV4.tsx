import { useEffect, useState } from 'react'
import { DESTACADOS } from './proyectos/datos'
import { CtaBiblioteca, EncabezadoProyectos, Etiquetas, VistaDemo } from './proyectos/partes'

const DURACION_MS = 6500 // time each slat stays open before the next one opens

/** True when the media query matches; false on the server and until mounted. */
function useMedia(consulta: string) {
  const [coincide, setCoincide] = useState(() => matchMedia(consulta).matches)
  useEffect(() => {
    const m = matchMedia(consulta)
    const alCambiar = () => setCoincide(m.matches)
    m.addEventListener('change', alCambiar)
    return () => m.removeEventListener('change', alCambiar)
  }, [consulta])
  return coincide
}

/**
 * V4 · Persianas: tres láminas verticales; la activa se expande y muestra demo + ficha.
 * Se desplaza sola en escritorio (se detiene con el foco de teclado o el botón de pausa; al pulsar una lámina el ciclo sigue desde ahí).
 * Las otras quedan como lomos con número y título. En móvil se apilan como acordeón, sin avance automático.
 */
export default function ProyectosV4() {
  const [activo, setActivo] = useState(0)
  const [pausado, setPausado] = useState(false)
  const [enfocado, setEnfocado] = useState(false)
  const escritorio = useMedia('(min-width: 1024px)')
  // Auto-advance is not gated on prefers-reduced-motion (Windows "animations off" silently disabled it); the pause button is the WCAG 2.2.2 control.
  const corriendo = escritorio && !pausado && !enfocado

  useEffect(() => {
    if (!corriendo) return
    const t = setTimeout(() => setActivo((a) => (a + 1) % DESTACADOS.length), DURACION_MS)
    return () => clearTimeout(t)
  }, [corriendo, activo])

  return (
    <section aria-labelledby="proyectos-v4" className="px-5 py-24 sm:px-8 lg:py-32">
      <div className="mx-auto max-w-[1440px]">
        <EncabezadoProyectos id="proyectos-v4" />

        <ul
          className="mt-16 flex flex-col gap-3 lg:mt-20 lg:h-[740px] lg:flex-row"
          // Pause only for keyboard focus: a mouse click leaves focus on the button and would freeze the tour for good
          onFocus={(e) => e.target.matches(':focus-visible') && setEnfocado(true)}
          onBlur={() => setEnfocado(false)}
        >
          {DESTACADOS.map((p, i) => {
            const abierto = i === activo
            return (
              <li
                key={p.numero}
                className={`relative overflow-hidden rounded-2xl border transition-[flex-grow,border-color] duration-700 ease-salida lg:flex-1 ${
                  abierto ? 'border-tinta/40 lg:grow-[5]' : 'border-tinta/15 hover:border-tinta/40 lg:grow-[1]'
                }`}
              >
                {/* Lomo: cabecera en móvil, etiqueta vertical en escritorio. Se oculta cuando la lámina está abierta en escritorio. */}
                <button
                  type="button"
                  aria-expanded={abierto}
                  aria-controls={`proyecto-${p.numero}`}
                  tabIndex={abierto ? -1 : 0}
                  onClick={() => setActivo(i)}
                  className={`flex w-full items-center gap-4 p-4 text-left transition-opacity duration-300 lg:absolute lg:inset-0 lg:flex-col lg:items-start lg:justify-between lg:p-5 ${
                    abierto ? 'lg:pointer-events-none lg:opacity-0' : ''
                  }`}
                >
                  <span className="font-mono text-sm tabular-nums">{p.numero}</span>
                  <span className="min-w-0 flex-1 font-medium leading-snug text-balance lg:flex-none lg:rotate-180 lg:text-lg lg:whitespace-nowrap lg:[writing-mode:vertical-rl]">
                    {p.titulo}
                  </span>
                  <span aria-hidden="true" className="font-mono text-lg leading-none text-tinta-suave">
                    {abierto ? '−' : '+'}
                  </span>
                </button>

                {/* Ancho fijo en escritorio: el texto no se reacomoda mientras la lámina crece */}
                <div
                  id={`proyecto-${p.numero}`}
                  aria-hidden={!abierto}
                  className={`${abierto ? 'block' : 'hidden'} p-4 pt-0 lg:block lg:w-[640px] lg:p-6 lg:transition-opacity lg:duration-500 ${
                    abierto ? 'lg:opacity-100 lg:delay-300' : 'lg:pointer-events-none lg:opacity-0'
                  }`}
                >
                  <p className="font-mono text-xs tabular-nums text-tinta-suave">
                    <span className="text-tinta">{p.numero}</span> · {p.tipo} / {p.contexto}
                  </p>
                  <VistaDemo p={p} className="mt-4 rounded-xl" />
                  <h3 className="mt-6 text-2xl leading-tight font-medium tracking-[-0.02em] text-balance">{p.titulo}</h3>
                  <p className="mt-2 text-tinta-suave text-pretty">{p.resumen}</p>

                  <dl className="mt-6 grid gap-5 border-t border-tinta/12 pt-5 sm:grid-cols-2">
                    <div>
                      <dt className="font-mono text-xs text-tinta-suave">Desafío</dt>
                      <dd className="mt-1 text-pretty">{p.desafio}</dd>
                    </div>
                    <div>
                      <dt className="font-mono text-xs text-tinta-suave">Resultado</dt>
                      <dd className="mt-1 font-medium text-pretty">{p.resultado}</dd>
                    </div>
                  </dl>

                  <Etiquetas tags={p.tags} className="mt-6 text-tinta-suave" />
                </div>

                {/* Cuenta regresiva hasta la siguiente lámina; se reinicia al cambiar de lámina o al reanudar */}
                {abierto && corriendo && (
                  <span aria-hidden="true" className="cuenta absolute inset-x-0 bottom-0 h-0.5 bg-tinta" style={{ animationDuration: `${DURACION_MS}ms` }} />
                )}
              </li>
            )
          })}
        </ul>

        <div className="mt-12 flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-4">
            <p className="max-w-[44ch] text-lg text-tinta-suave text-pretty">Hay más proyectos, con desgloses técnicos, en la biblioteca completa.</p>
            <button
              type="button"
              aria-pressed={pausado}
              onClick={() => setPausado((p) => !p)}
              className="hidden items-center gap-2 rounded-full border border-tinta/20 px-3 py-1.5 font-mono text-xs text-tinta-suave transition-colors hover:border-tinta/50 hover:text-tinta lg:inline-flex"
            >
              <svg viewBox="0 0 12 12" className="size-3" fill="currentColor" aria-hidden="true">
                {pausado ? <path d="M3 1.8v8.4L10 6z" /> : <path d="M2.5 2h2.4v8H2.5zM7.1 2h2.4v8H7.1z" />}
              </svg>
              {pausado ? 'Reanudar recorrido' : 'Pausar recorrido'}
            </button>
          </div>
          <CtaBiblioteca className="self-start" />
        </div>
      </div>
    </section>
  )
}
