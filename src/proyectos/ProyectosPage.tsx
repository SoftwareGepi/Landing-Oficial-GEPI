import { useEffect, useLayoutEffect, useMemo, useRef, useState, useSyncExternalStore, type MouseEvent } from 'react'
import { flushSync } from 'react-dom'
import { Flecha } from '../components/comoTrabajamos/partes'
import { Logo, Sello } from '../components/Logo'
import { ControlMenuMobile, useMenuMobile } from '../components/MenuMobile'
import SeccionContacto from '../components/SeccionContacto'
import { PROYECTOS } from '../components/proyectos/datos'
import { usarEnfoqueProyectos } from '../components/proyectos/MuestraProyectoMobile'
import BibliotecaReticula from './BibliotecaReticula'
import { ANCLAS, type Filtro, type Origen } from './comun'
import '../components/inicio/inicio.css'
import '../components/proyectos/proyectos-mobile.css'
import './biblioteca.css'

const cuenta = (o: Origen) => PROYECTOS.filter((p) => p.origen === o).length

const FILTROS: { id: Filtro; nombre: string; n: number }[] = [
  { id: 'todos', nombre: 'Todos', n: PROYECTOS.length },
  { id: 'lab', nombre: 'Prototipos', n: cuenta('lab') },
  { id: 'produccion', nombre: 'En producción', n: cuenta('produccion') },
]

const INDICE: { origen: Origen; numero: string; titulo: string }[] = [
  { origen: 'lab', numero: '01', titulo: 'Prototipos' },
  { origen: 'produccion', numero: '02', titulo: 'Sistemas en producción' },
]

const MOBILE = '(max-width: 740px)'
const esMobile = () => matchMedia(MOBILE).matches
function observarMobile(actualizar: () => void) {
  const media = matchMedia(MOBILE)
  media.addEventListener('change', actualizar)
  return () => media.removeEventListener('change', actualizar)
}

export default function ProyectosPage() {
  const mobile = useSyncExternalStore(observarMobile, esMobile)
  const menu = useMenuMobile()
  const [filtro, setFiltro] = useState<Filtro>('todos')
  const [categoriaVisible, setCategoriaVisible] = useState<Origen>('lab')
  const resultados = useRef<HTMLElement>(null)
  const filtros = useRef<HTMLElement>(null)
  const visibles = useMemo(() => PROYECTOS.filter((p) => filtro === 'todos' || p.origen === filtro), [filtro])
  usarEnfoqueProyectos(resultados, mobile ? filtro : undefined, .4)

  useEffect(() => {
    if (!mobile) {
      menu.cerrar()
      return
    }
    const grupos = [...(resultados.current?.querySelectorAll<HTMLElement>('[data-origen]') ?? [])].reverse()
    const visiblesEnFranja = new Set<Element>()
    const observador = new IntersectionObserver((entradas) => {
      for (const { target, isIntersecting } of entradas) {
        if (isIntersecting) visiblesEnFranja.add(target)
        else visiblesEnFranja.delete(target)
      }
      const grupo = grupos.find((seccion) => visiblesEnFranja.has(seccion))
      if (grupo) setCategoriaVisible(grupo.dataset.origen as Origen)
    }, { rootMargin: '-118px 0px -50% 0px' })
    grupos.forEach((grupo) => observador.observe(grupo))
    return () => observador.disconnect()
  }, [filtro, mobile])

  useLayoutEffect(() => {
    const categoria = INDICE.find(({ origen }) => location.hash === `#${ANCLAS[origen]}`)
    if (categoria) document.getElementById(ANCLAS[categoria.origen])?.scrollIntoView({ behavior: 'instant' })
  }, [])

  useEffect(() => {
    function restaurarCategoria() {
      const categoria = INDICE.find(({ origen }) => location.hash === `#${ANCLAS[origen]}`)
      if (!categoria) return
      const id = ANCLAS[categoria.origen]
      if (!document.getElementById(id)) flushSync(() => setFiltro(categoria.origen))
      document.getElementById(id)?.scrollIntoView({ behavior: 'instant' })
    }
    window.addEventListener('hashchange', restaurarCategoria)
    return () => window.removeEventListener('hashchange', restaurarCategoria)
  }, [])

  function elegirFiltro(nuevo: Filtro) {
    if (nuevo === filtro) return
    if (mobile) {
      const barra = filtros.current
      const introduccion = barra?.previousElementSibling
      if (barra && introduccion) {
        const diferencia = introduccion.getBoundingClientRect().bottom - barra.getBoundingClientRect().top
        if (diferencia < 0) window.scrollBy({ top: diferencia, behavior: 'instant' })
      }
      if (nuevo !== 'todos' && INDICE.some(({ origen }) => origen !== nuevo && location.hash === `#${ANCLAS[origen]}`)) {
        history.replaceState(history.state, '', location.pathname + location.search)
      }
    }
    setFiltro(nuevo)
  }

  function navegarCategoria(evento: MouseEvent<HTMLAnchorElement>, origen: Origen) {
    if (evento.metaKey || evento.ctrlKey || evento.shiftKey || evento.altKey) return
    evento.preventDefault()
    if (filtro !== 'todos' && filtro !== origen) flushSync(() => setFiltro(origen))
    const hash = `#${ANCLAS[origen]}`
    if (location.hash !== hash) history.pushState(null, '', hash)
    menu.cerrar()
    const grupo = document.getElementById(ANCLAS[origen])
    grupo?.scrollIntoView({ behavior: 'instant' })
    grupo?.querySelector('h2')?.focus({ preventScroll: true })
  }

  return (
    <div className="biblioteca-pagina" id="inicio-biblioteca">
      <header ref={menu.barra} className={`masthead shell biblioteca-navbar${mobile ? ' masthead--disclosure' : ''}`} data-menu-open={mobile && menu.abierto || undefined}>
        <a href="/#proyectos" aria-label="GEPI Software, volver a la página principal" className="wordmark">
          <Logo alto={56} />
        </a>
        <a href="/#proyectos" className="nav-contact flex items-center gap-2 whitespace-nowrap">
          <Flecha izquierda className="hidden size-4 shrink-0 sm:block" />
          Volver al inicio
        </a>
        {mobile && (
          <>
            <ControlMenuMobile menu={menu} etiqueta="Índice" />
            <nav id={menu.id} aria-label="Categorías de proyectos" className="landing-nav-mobile" inert={!menu.abierto} aria-hidden={!menu.abierto}>
              <div className="landing-nav-recorte">
                <div className="landing-nav-lista">
                  {INDICE.map(({ origen, numero, titulo }) => (
                    <a key={origen} href={`#${ANCLAS[origen]}`} aria-current={(filtro === 'todos' ? categoriaVisible : filtro) === origen ? 'location' : undefined} onClick={(evento) => navegarCategoria(evento, origen)}>
                      <span aria-hidden="true" className="landing-nav-numero">{numero}</span>
                      {titulo}
                    </a>
                  ))}
                </div>
              </div>
            </nav>
          </>
        )}
      </header>

      <main>
        <section className="biblioteca-intro espaciado-seccion [--espacio-fin:calc(var(--espacio-seccion)*0.54)]">
          <div className="contenedor-landing fase-entra">
            <Sello texto="Proyectos" />
            <h1 className="text-[calc(clamp(2.75rem,6.2vw,5.25rem)*var(--escala-display,1))] leading-[0.95] font-semibold tracking-[-0.04em] text-balance">Biblioteca de proyectos</h1>
            <p className="mt-7 max-w-[56ch] text-xl leading-relaxed text-tinta-suave text-pretty">
              Todo lo que construimos, separado con claridad: lo que ya funciona en producción y lo que todavía exploramos en el Laboratorio GEPI.
            </p>
          </div>
        </section>

        <section ref={filtros} aria-label="Filtro" className="biblioteca-filtros sticky top-[var(--pin)] z-[9] bg-papel">
          <div className="biblioteca-filtros-lista contenedor-landing flex flex-wrap gap-1.5 border-y border-tinta/15 py-2 sm:gap-2 sm:py-3">
            {FILTROS.map((f) => (
              <button
                key={f.id}
                type="button"
                aria-pressed={filtro === f.id}
                aria-controls={mobile ? 'biblioteca-resultados' : undefined}
                onClick={() => elegirFiltro(f.id)}
                className={`flex min-h-11 items-center gap-1 whitespace-nowrap rounded-[7px] border px-2 text-xs font-medium transition-colors sm:gap-2 sm:px-4 sm:text-sm ${
                  filtro === f.id ? 'border-senal-oscura/60 bg-senal/60 text-tinta' : 'border-tinta/25 text-tinta-suave hover:border-tinta/55 hover:text-tinta'
                }`}
              >
                {f.nombre}
                <span className="font-mono text-[11px] tabular-nums opacity-70">{f.n}</span>
              </button>
            ))}
          </div>
        </section>

        {mobile && <p role="status" className="sr-only">{visibles.length} proyectos visibles</p>}
        <section id="biblioteca-resultados" ref={resultados} className="espaciado-seccion [--espacio-inicio:calc(var(--espacio-seccion)*0.54)] [--espacio-fin:calc(var(--espacio-seccion-compacto,var(--espacio-seccion))*0.82)]">
          <div className="contenedor-landing">
            <BibliotecaReticula visibles={visibles} mobile={mobile} />
          </div>
        </section>
        {mobile && <SeccionContacto />}
      </main>

      <footer className="biblioteca-pie espaciado-seccion bg-tinta text-papel [--espacio-inicio:calc(var(--espacio-seccion)*0.55)] [--espacio-fin:calc(var(--espacio-seccion)*0.35)]">
        <div className="biblioteca-pie-contenido contenedor-landing flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="biblioteca-pie-marca flex flex-col gap-4">
            <Logo alto={64} />
            {mobile && <a href="#inicio-biblioteca" className="biblioteca-subir"><Flecha className="size-4 -rotate-90" />Subir al inicio</a>}
            <p className="max-w-[48ch] text-lg text-papel/80 text-pretty">Software a medida desde Villa Mercedes, San Luis.</p>
          </div>
          <a href="/#proyectos" className="cta-inicio biblioteca-volver gap-2 self-start whitespace-nowrap">
            <Flecha izquierda className="size-4 shrink-0" />
            Volver al inicio
          </a>
        </div>
        <div className="biblioteca-pie-legal contenedor-landing mt-6 flex flex-wrap justify-between gap-x-6 gap-y-2 border-t border-papel/15 pt-4 text-sm text-papel/70">
          <span>© {new Date().getFullYear()} GEPI Software</span>
          <span>Villa Mercedes, San Luis, Argentina.</span>
        </div>
      </footer>
    </div>
  )
}
