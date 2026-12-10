import { Logo } from './Logo'
import { SECCIONES } from './Navbar'

export default function PiePagina() {
  const enlaces = 'flex min-h-11 items-center py-1 text-papel/85 transition-colors hover:text-senal focus-visible:outline-senal'
  return (
    <footer className="pie-landing bg-tinta pb-10 text-papel">
      <div className="contenedor-landing grid gap-8 md:grid-cols-[minmax(0,1.25fr)_minmax(0,1.3fr)_minmax(0,1fr)] lg:gap-12">
        <div>
          <Logo alto={72} />
          <p className="mt-4 max-w-[30ch] text-lg text-papel/80 text-pretty">Software a medida desde Villa Mercedes, San Luis.</p>
        </div>
        <nav aria-label="Secciones">
          <p className="font-mono text-xs text-papel/75">Secciones</p>
          <ul className="mt-3 grid grid-flow-col grid-cols-2 grid-rows-4 gap-x-5">
            {[...SECCIONES, { id: 'contacto', nombre: 'Contacto' }].map((s) => (
              <li key={s.id}>
                <a href={`#${s.id}`} className={enlaces}>{s.nombre}</a>
              </li>
            ))}
          </ul>
        </nav>
        <nav aria-label="Más detalle">
          <p className="font-mono text-xs text-papel/75">Más detalle</p>
          <ul className="mt-3">
            <li><a href="/proceso" className={enlaces}>Cómo trabajamos, fase por fase</a></li>
            <li><a href="/proyectos" className={enlaces}>Biblioteca de proyectos</a></li>
          </ul>
        </nav>
      </div>
      <div className="contenedor-landing mt-9 flex flex-wrap justify-between gap-3 border-t border-papel/15 pt-5 text-sm text-papel/70">
        <span>© {new Date().getFullYear()} GEPI Software</span>
        <span>Villa Mercedes, San Luis, Argentina.</span>
      </div>
    </footer>
  )
}
