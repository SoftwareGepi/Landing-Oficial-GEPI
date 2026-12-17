import { Logo } from './Logo'
import { hrefSeccion, SECCIONES } from './Navbar'
import './contacto-footer-mobile.css'

export default function PiePagina({ movil }: { movil: boolean }) {
  const enlaces = 'flex min-h-11 items-center py-1 text-papel/85 transition-colors hover:text-senal focus-visible:outline-senal'
  const secciones = [...SECCIONES, { id: 'contacto', nombre: 'Contacto' }]
  const exploracion = movil ? secciones.filter((s) => s.id !== 'como-trabajamos') : secciones
  const corte = movil ? 3 : 4
  return (
    <footer className="pie-landing bg-tinta pb-10 text-papel">
      <div className="pie-contenido contenedor-landing grid gap-8 md:grid-cols-[minmax(0,1.25fr)_minmax(0,1.3fr)_minmax(0,1fr)] lg:gap-12">
        <div>
          <div className="pie-encabezado">
            <Logo alto={72} />
            <a href="#inicio" className="pie-volver">
              <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><path d="M8 14V3m-5 5 5-5 5 5" strokeLinecap="round" strokeLinejoin="round" /></svg>
              Volver al inicio
            </a>
          </div>
          <p className="mt-4 max-w-[30ch] text-lg text-papel/80 text-pretty">Software a medida desde Villa Mercedes, San Luis.</p>
        </div>
        <nav aria-label="Secciones" className="pie-navegacion-anterior">
          <p className="font-mono text-xs text-papel/75">Secciones</p>
          <ul className="mt-3 grid grid-flow-col grid-cols-2 grid-rows-4 gap-x-5">
            {secciones.map((s) => (
              <li key={s.id}>
                <a href={hrefSeccion(s.id, movil)} className={enlaces}>{s.nombre}</a>
              </li>
            ))}
          </ul>
        </nav>
        <nav aria-label="Secciones" className="pie-navegacion-mobile">
          <div>
            <p>Explorá</p>
            <ul>
              {exploracion.slice(0, corte).map((s) => (
                <li key={s.id}><a href={hrefSeccion(s.id, movil)} className={enlaces}>{s.nombre}</a></li>
              ))}
            </ul>
          </div>
          <div>
            <p>GEPI</p>
            <ul>
              {exploracion.slice(corte).map((s) => (
                <li key={s.id}><a href={hrefSeccion(s.id, movil)} className={enlaces}>{s.id === 'precios' ? 'Inversión' : s.nombre}</a></li>
              ))}
            </ul>
          </div>
        </nav>
        <nav aria-label="Más detalle" className="pie-mas-detalle">
          <p className="font-mono text-xs text-papel/75">Más detalle</p>
          <ul className="mt-3">
            <li><a href="/proceso" className={enlaces}>Cómo trabajamos, fase por fase<svg className="pie-flecha" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><path d="M3 13 13 3M6 3h7v7" strokeLinecap="round" strokeLinejoin="round" /></svg></a></li>
            <li><a href="/proyectos" className={enlaces}>Biblioteca de proyectos<svg className="pie-flecha" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><path d="M3 13 13 3M6 3h7v7" strokeLinecap="round" strokeLinejoin="round" /></svg></a></li>
          </ul>
        </nav>
      </div>
      <div className="pie-legal contenedor-landing mt-9 flex flex-wrap justify-between gap-3 border-t border-papel/15 pt-5 text-sm text-papel/70">
        <span>© {new Date().getFullYear()} GEPI Software</span>
        <span>Villa Mercedes, San Luis, Argentina.</span>
      </div>
    </footer>
  )
}
