import { useEffect, useState } from 'react'
import { Logo } from './Logo'

export const SECCIONES = [
  { id: 'inicio', nombre: 'Inicio' },
  { id: 'servicios', nombre: 'Servicios' },
  { id: 'como-trabajamos', nombre: 'Proceso' },
  { id: 'proyectos', nombre: 'Proyectos' },
  { id: 'precios', nombre: 'Precios' },
  { id: 'equipo', nombre: 'Equipo' },
]

/** Barra flotante de la landing. Sus estilos viven en inicio/inicio.css, igual que en la referencia. */
export default function Navbar() {
  const [actual, setActual] = useState('inicio')
  useEffect(() => {
    // La sección que cruza el medio de la pantalla
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && setActual(e.target.id === 'problema' ? 'inicio' : e.target.id)), { rootMargin: '-45% 0px -50% 0px' })
    // "problema" y "contacto" no tienen enlace propio en el menú
    ;[...SECCIONES.map((s) => s.id), 'problema', 'contacto'].forEach((id) => {
      const el = document.getElementById(id)
      if (el) io.observe(el)
    })
    return () => io.disconnect()
  }, [])

  return (
    <header className="masthead shell">
      <a className="wordmark" href="#inicio" aria-label="GEPI Software, ir al inicio">
        <Logo alto={56} />
      </a>
      <nav className="site-nav" aria-label="Navegación principal">
        {SECCIONES.map((s) => (
          <a key={s.id} href={`#${s.id}`} aria-current={actual === s.id ? 'location' : undefined}>
            {s.nombre}
          </a>
        ))}
      </nav>
      <a className="nav-contact" href="#contacto">
        Contacto
      </a>
      <span aria-hidden="true" className="progreso-lectura absolute inset-x-0 bottom-0 h-0.5 origin-left bg-senal" />
    </header>
  )
}
