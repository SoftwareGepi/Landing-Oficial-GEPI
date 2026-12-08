import { Logo } from './Logo'
import { SECCIONES } from './Navbar'

export default function PiePagina() {
  const enlaces = 'inline-flex min-h-9 items-center text-papel/70 transition-colors hover:text-senal'
  return (
    <footer className="bg-tinta px-5 pb-10 pt-20 text-papel sm:px-8">
      <div className="mx-auto grid max-w-[1440px] gap-12 md:grid-cols-[minmax(0,2fr)_minmax(0,1fr)_minmax(0,1fr)]">
        <div>
          <Logo alto={72} />
          <p className="mt-6 max-w-[40ch] text-lg text-papel/70 text-pretty">Software a medida desde Villa Mercedes. El código y los sistemas terminan siendo 100% tuyos.</p>
        </div>
        <nav aria-label="Secciones">
          <p className="font-mono text-xs text-papel/45">Secciones</p>
          <ul className="mt-4 space-y-2">
            {[...SECCIONES, { id: 'contacto', nombre: 'Contacto' }].map((s) => (
              <li key={s.id}>
                <a href={`#${s.id}`} className={enlaces}>{s.nombre}</a>
              </li>
            ))}
          </ul>
        </nav>
        <nav aria-label="Más">
          <p className="font-mono text-xs text-papel/45">Más detalle</p>
          <ul className="mt-4 space-y-2">
            <li><a href="/proceso" className={enlaces}>Cómo trabajamos, fase por fase</a></li>
            <li><a href="/proyectos" className={enlaces}>Biblioteca de proyectos</a></li>
          </ul>
        </nav>
      </div>
      <div className="mx-auto mt-16 flex max-w-[1440px] flex-wrap justify-between gap-3 border-t border-papel/10 pt-6 text-sm text-papel/50">
        <span>© {new Date().getFullYear()} GEPI Software</span>
        <span>Ingeniería en Sistemas de Información · UNViMe</span>
      </div>
    </footer>
  )
}
