import { useEffect, useRef, useState } from 'react'

/*
 * Presentation tool: previews font pairings and the approved logo palettes on the live UI.
 * It only overrides CSS variables on <html>; nothing in the components changes.
 * shortcut: lives in the shipped bundle; remove <ExploradorEstilo /> once brand type/colour are decided.
 */

type Fuente = { id: string; nombre: string; detalle: string; sans: string; display?: string; mono: string; peso?: string; escala?: number }
type Paleta = {
  id: string
  nombre: string
  oscura?: boolean
  colores: { papel: string; tinta: string; 'tinta-suave': string; tablero: string; senal: string }
}

export const FUENTES: Fuente[] = [
  { id: 'tecnica', nombre: 'Técnica', detalle: 'Schibsted Grotesk · Martian Mono', sans: '"Schibsted Grotesk"', mono: '"Martian Mono"' },
  { id: 'ingenieria', nombre: 'Ingeniería', detalle: 'IBM Plex Sans · IBM Plex Mono', sans: '"IBM Plex Sans"', mono: '"IBM Plex Mono"' },
  {
    id: 'editorial',
    nombre: 'Editorial',
    detalle: 'Newsreader · Hanken Grotesk · DM Mono',
    display: '"Newsreader"',
    sans: '"Hanken Grotesk"',
    mono: '"DM Mono"',
    escala: 1.05,
  },
  {
    id: 'geometrica',
    nombre: 'Geométrica',
    detalle: 'Unbounded · Hanken Grotesk · Martian Mono',
    display: '"Unbounded"',
    sans: '"Hanken Grotesk"',
    mono: '"Martian Mono"',
    escala: 0.78,
  },
  { id: 'caracter', nombre: 'Con carácter', detalle: 'Bricolage Grotesque · DM Mono', sans: '"Bricolage Grotesque"', mono: '"DM Mono"' },
]

// Light/ink/secondary come from LogoGepi/componente-logo-gepi/gepi-paletas.css; board and signal are derived per palette.
export const PALETAS: Paleta[] = [
  { id: 'neutral', nombre: 'Neutral', colores: { papel: '#f4f4f1', tinta: '#141413', 'tinta-suave': '#55554f', tablero: '#161615', senal: '#f5c84b' } },
  { id: 'pal-8', nombre: 'Marfil y azul marino', colores: { papel: '#F6F5F0', tinta: '#0F2537', 'tinta-suave': '#4A6072', tablero: '#0F2537', senal: '#E9C46A' } },
  { id: 'pal-9', nombre: 'Perla y verde bosque', colores: { papel: '#F2F4F3', tinta: '#0E2A22', 'tinta-suave': '#46635A', tablero: '#0E2A22', senal: '#C5E36B' } },
  { id: 'pal-10', nombre: 'Arena y espresso', colores: { papel: '#EFECE6', tinta: '#241B15', 'tinta-suave': '#6E5D53', tablero: '#241B15', senal: '#E8B04B' } },
  { id: 'pal-11', nombre: 'Papel y bermellón', colores: { papel: '#F7F6F2', tinta: '#2A1205', 'tinta-suave': '#7A2600', tablero: '#C83E00', senal: '#FFE08A' } },
  { id: 'pal-13', nombre: 'Gris e índigo', colores: { papel: '#F3F4F6', tinta: '#1E1B4B', 'tinta-suave': '#4B4F63', tablero: '#1E1B4B', senal: '#A5B4FC' } },
  { id: 'pal-14', nombre: 'Crema y terracota', colores: { papel: '#F5EFEA', tinta: '#141413', 'tinta-suave': '#6B5A50', tablero: '#9A3412', senal: '#FCD9A8' } },
  { id: 'pal-12', nombre: 'Azul profundo y cian', oscura: true, colores: { papel: '#0A192F', tinta: '#F8FAFC', 'tinta-suave': '#9FB3CF', tablero: '#06101F', senal: '#64B5F6' } },
  { id: 'pal-16', nombre: 'Cianotipo', oscura: true, colores: { papel: '#123A63', tinta: '#F4F7FA', 'tinta-suave': '#A9C1DA', tablero: '#0B2643', senal: '#FFD166' } },
]

const CLAVE = 'gepi-estilo'

function aplicar(f: Fuente, p: Paleta) {
  const s = document.documentElement.style
  s.setProperty('--font-sans', `${f.sans}, ui-sans-serif, system-ui, sans-serif`)
  s.setProperty('--font-display', `${f.display ?? f.sans}, ui-sans-serif, system-ui, sans-serif`)
  s.setProperty('--font-mono', `${f.mono}, ui-monospace, monospace`)
  s.setProperty('--escala-display', String(f.escala ?? 1))
  for (const [k, v] of Object.entries(p.colores)) s.setProperty(`--color-${k}`, v)
  s.colorScheme = p.oscura ? 'dark' : 'light'
}

/** URL (?fuente=…&paleta=…, handy to share a combination) wins over the saved choice; unknown ids fall back to defaults. */
function leerGuardado(): { fuente: string; paleta: string } {
  let guardado: { fuente?: string; paleta?: string } = {}
  try {
    guardado = JSON.parse(localStorage.getItem(CLAVE) ?? '{}')
  } catch {
    /* corrupt or missing: ignore */
  }
  const url = new URLSearchParams(location.search)
  const fuente = url.get('fuente') ?? guardado.fuente
  const paleta = url.get('paleta') ?? guardado.paleta
  return {
    fuente: FUENTES.some((f) => f.id === fuente) ? fuente! : FUENTES[0].id,
    paleta: PALETAS.some((p) => p.id === paleta) ? paleta! : PALETAS[0].id,
  }
}

// Apply before React's first paint so a saved choice never flashes the default (also carries over to /proceso).
const inicial = leerGuardado()
aplicar(FUENTES.find((f) => f.id === inicial.fuente)!, PALETAS.find((p) => p.id === inicial.paleta)!)

export default function ExploradorEstilo() {
  const [abierto, setAbierto] = useState(false)
  const [eleccion, setEleccion] = useState(inicial)
  const boton = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    aplicar(FUENTES.find((f) => f.id === eleccion.fuente)!, PALETAS.find((p) => p.id === eleccion.paleta)!)
    localStorage.setItem(CLAVE, JSON.stringify(eleccion))
  }, [eleccion])

  useEffect(() => {
    if (!abierto) return
    const alTeclear = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setAbierto(false)
        boton.current?.focus()
      }
    }
    window.addEventListener('keydown', alTeclear)
    return () => window.removeEventListener('keydown', alTeclear)
  }, [abierto])

  const fuente = FUENTES.find((f) => f.id === eleccion.fuente)!
  const paleta = PALETAS.find((p) => p.id === eleccion.paleta)!

  return (
    // Fixed dark chrome on purpose: the panel must stay legible whatever palette is being previewed.
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end gap-3 font-[Schibsted_Grotesk,ui-sans-serif,sans-serif] text-white">
      {abierto && (
        <div
          id="explorador-estilo"
          role="region"
          aria-label="Explorar tipografía y color"
          className="fase-entra max-h-[min(78vh,680px)] w-[min(92vw,360px)] overflow-y-auto rounded-2xl border border-white/10 bg-[#161615] p-5 shadow-[0_30px_60px_-20px_rgb(0_0_0/0.6)]"
        >
          <div className="flex items-baseline justify-between gap-4">
            <p className="text-base font-semibold">Explorar estilo</p>
            <button
              type="button"
              onClick={() => setEleccion({ fuente: FUENTES[0].id, paleta: PALETAS[0].id })}
              className="text-xs text-white/55 underline-offset-4 hover:text-white hover:underline"
            >
              Restablecer
            </button>
          </div>
          <p className="mt-1 text-xs leading-relaxed text-white/50">Vista previa para decidir con el equipo. Se mantiene al navegar a /proceso.</p>

          <fieldset className="mt-5">
            <legend className="text-xs text-white/50">Tipografía</legend>
            <div className="mt-2 space-y-1.5">
              {FUENTES.map((f) => {
                const activa = f.id === eleccion.fuente
                return (
                  <button
                    key={f.id}
                    type="button"
                    aria-pressed={activa}
                    onClick={() => setEleccion((e) => ({ ...e, fuente: f.id }))}
                    className={`flex w-full items-center gap-3.5 rounded-xl border px-3 py-2.5 text-left transition-colors ${
                      activa ? 'border-white/60 bg-white/[0.07]' : 'border-white/10 hover:border-white/30'
                    }`}
                  >
                    <span className="w-11 shrink-0 text-center text-[26px] leading-none" style={{ fontFamily: f.display ?? f.sans, fontWeight: f.peso ?? 500 }}>
                      Aa
                    </span>
                    <span className="min-w-0">
                      <span className="block text-sm font-medium" style={{ fontFamily: f.sans }}>
                        {f.nombre}
                      </span>
                      <span className="block truncate text-[11px] text-white/50">{f.detalle}</span>
                    </span>
                  </button>
                )
              })}
            </div>
          </fieldset>

          <fieldset className="mt-5">
            <legend className="text-xs text-white/50">Color · paletas aprobadas del logo</legend>
            <div className="mt-2 grid grid-cols-3 gap-2">
              {PALETAS.map((p) => {
                const activa = p.id === eleccion.paleta
                return (
                  <button
                    key={p.id}
                    type="button"
                    aria-pressed={activa}
                    title={p.nombre}
                    onClick={() => setEleccion((e) => ({ ...e, paleta: p.id }))}
                    className={`rounded-xl border p-1.5 text-left transition-colors ${activa ? 'border-white/70' : 'border-white/10 hover:border-white/30'}`}
                  >
                    {/* Mini preview: page, ink line, board and signal */}
                    <span className="relative block h-12 overflow-hidden rounded-lg" style={{ background: p.colores.papel }}>
                      <span className="absolute left-2 top-2 h-1.5 w-7 rounded-full" style={{ background: p.colores.tinta }} />
                      <span className="absolute left-2 top-5 h-1 w-5 rounded-full" style={{ background: p.colores['tinta-suave'] }} />
                      <span className="absolute -bottom-1 right-0 h-8 w-[55%] rounded-tl-md" style={{ background: p.colores.tablero }}>
                        <span className="absolute left-2 top-2 size-1.5 rounded-full" style={{ background: p.colores.senal }} />
                      </span>
                    </span>
                    <span className="mt-1.5 block truncate text-[10.5px] leading-tight text-white/70">{p.nombre}</span>
                  </button>
                )
              })}
            </div>
          </fieldset>
        </div>
      )}

      <button
        ref={boton}
        type="button"
        aria-expanded={abierto}
        aria-controls="explorador-estilo"
        onClick={() => setAbierto((a) => !a)}
        className="inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-[#161615] py-2.5 pl-3 pr-4 text-sm font-medium shadow-[0_14px_30px_-12px_rgb(0_0_0/0.6)] transition-transform duration-300 ease-resorte hover:-translate-y-0.5"
      >
        <span className="relative size-5 overflow-hidden rounded-full border border-white/30" aria-hidden="true">
          <span className="absolute inset-y-0 left-0 w-1/2" style={{ background: paleta.colores.papel }} />
          <span className="absolute inset-y-0 right-0 w-1/2" style={{ background: paleta.colores.tablero }} />
          <span className="absolute left-1/2 top-1/2 size-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full" style={{ background: paleta.colores.senal }} />
        </span>
        {abierto ? 'Cerrar' : 'Estilo'}
        <span className="hidden text-xs text-white/50 sm:inline">· {fuente.nombre}</span>
      </button>
    </div>
  )
}
