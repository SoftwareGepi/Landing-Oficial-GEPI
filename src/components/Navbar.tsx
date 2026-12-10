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
    const secciones = [...SECCIONES.map((s) => s.id), 'contacto']
      .map((id) => document.getElementById(id))
      .filter((seccion) => seccion !== null)
    const pie = document.querySelector<HTMLElement>('.pie-landing')
    if (pie) secciones.push(pie)

    let frame: number | undefined
    const actualizar = () => {
      frame = undefined
      const centro = window.innerHeight / 2
      // Una sola sección contiene el centro, también al cruzar un límite hacia arriba.
      const visible = secciones.find((seccion) => {
        const { top, bottom } = seccion.getBoundingClientRect()
        return top <= centro && centro < bottom
      })
      if (visible) setActual(visible.id || 'contacto')
    }
    const solicitarActualizacion = () => {
      if (frame === undefined) frame = window.requestAnimationFrame(actualizar)
    }

    const tamanos = new ResizeObserver(solicitarActualizacion)
    secciones.forEach((seccion) => tamanos.observe(seccion))
    window.addEventListener('scroll', solicitarActualizacion, { passive: true })
    window.addEventListener('resize', solicitarActualizacion)
    solicitarActualizacion()
    return () => {
      tamanos.disconnect()
      window.removeEventListener('scroll', solicitarActualizacion)
      window.removeEventListener('resize', solicitarActualizacion)
      if (frame !== undefined) window.cancelAnimationFrame(frame)
    }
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
