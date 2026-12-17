import { useEffect, useState } from 'react'
import { Logo } from './Logo'
import { ControlMenuMobile, useMenuMobile } from './MenuMobile'

export const SECCIONES = [
  { id: 'inicio', nombre: 'Inicio' },
  { id: 'servicios', nombre: 'Servicios' },
  { id: 'como-trabajamos', nombre: 'Proceso' },
  { id: 'proyectos', nombre: 'Proyectos' },
  { id: 'precios', nombre: 'Precios' },
  { id: 'equipo', nombre: 'Equipo' },
]

const SECCIONES_MOBILE = [...SECCIONES, { id: 'contacto', nombre: 'Contacto' }]

export function hrefSeccion(id: string, movil: boolean) {
  return movil && id === 'como-trabajamos' ? '/proceso' : `#${id}`
}

/** Barra flotante de la landing. Sus estilos viven en inicio/inicio.css, igual que en la referencia. */
export default function Navbar({ movil }: { movil: boolean }) {
  const [actual, setActual] = useState('inicio')
  const menu = useMenuMobile()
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
  }, [movil])

  useEffect(() => {
    if (!menu.abierto) return
    const lista = document.getElementById(menu.id)?.querySelector<HTMLElement>('.landing-nav-lista')
    const enlace = lista?.querySelector<HTMLElement>('[aria-current]')
    if (!lista || !enlace) return
    // Revelar el enlace activo dentro del panel, sin desplazar la página.
    lista.scrollTop = Math.max(0, enlace.offsetTop + enlace.offsetHeight - lista.clientHeight)
  }, [menu.abierto, menu.id])

  return (
    <header ref={menu.barra} className="masthead shell masthead--disclosure landing-navbar" data-menu-open={menu.abierto || undefined}>
      <a className="wordmark" href="#inicio" aria-label="GEPI Software, ir al inicio" onClick={menu.cerrar}>
        <Logo alto={56} />
      </a>
      <nav className="site-nav landing-nav-escritorio" aria-label="Navegación principal">
        {SECCIONES.map((s) => (
          <a key={s.id} href={hrefSeccion(s.id, movil)} aria-current={actual === s.id ? 'location' : undefined} onClick={menu.cerrar}>
            {s.nombre}
          </a>
        ))}
      </nav>
      <a className="nav-contact" href="#contacto" aria-current={actual === 'contacto' ? 'location' : undefined} onClick={menu.cerrar}>
        Contacto
      </a>
      <ControlMenuMobile menu={menu} etiqueta="Menú" />
      <nav className="landing-nav-mobile" id={menu.id} aria-label="Navegación principal" inert={!menu.abierto} aria-hidden={!menu.abierto}>
        <div className="landing-nav-recorte">
          <div className="landing-nav-lista">
            {SECCIONES_MOBILE.map((s, i) => (
              <a key={s.id} href={hrefSeccion(s.id, movil)} aria-current={actual === s.id ? 'location' : undefined} onClick={menu.cerrar}>
                <span className="landing-nav-numero" aria-hidden="true">0{i + 1}</span>
                {s.id === 'precios' ? 'Inversión' : s.nombre}
              </a>
            ))}
          </div>
        </div>
      </nav>
      <span aria-hidden="true" className="progreso-lectura absolute inset-x-0 bottom-0 h-0.5 origin-left bg-senal" />
    </header>
  )
}
