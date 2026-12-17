import { useEffect, useId, useRef, useState } from 'react'
import './menu-mobile.css'

const MENU_MOBILE = '(max-width: 895px), (max-width: 1100px) and (max-height: 500px) and (pointer: coarse)'

export function useMenuMobile() {
  const [abierto, setAbierto] = useState(false)
  const barra = useRef<HTMLElement>(null)
  const boton = useRef<HTMLButtonElement>(null)
  const id = useId()

  const cerrar = () => {
    if (!abierto) return
    setAbierto(false)
    boton.current?.focus({ preventScroll: true })
  }

  useEffect(() => {
    if (!abierto) return
    const menu = document.getElementById(id)
    const destino = menu?.querySelector<HTMLElement>('[aria-current]') ?? menu?.querySelector('a')
    destino?.focus({ preventScroll: true })
    const media = matchMedia(MENU_MOBILE)
    const escape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        setAbierto(false)
        boton.current?.focus({ preventScroll: true })
      }
    }
    const afuera = (event: PointerEvent) => {
      if (!(event.target instanceof Node) || barra.current?.contains(event.target)) return
      setAbierto(false)
      if (menu?.contains(document.activeElement)) boton.current?.focus({ preventScroll: true })
    }
    const alCambiar = () => { if (!media.matches) setAbierto(false) }
    document.addEventListener('keydown', escape)
    document.addEventListener('pointerdown', afuera)
    media.addEventListener('change', alCambiar)
    return () => {
      document.removeEventListener('keydown', escape)
      document.removeEventListener('pointerdown', afuera)
      media.removeEventListener('change', alCambiar)
    }
  }, [abierto, id])

  return { barra, boton, abierto, id, cerrar, alternar: () => abierto ? cerrar() : setAbierto(true) }
}

export function ControlMenuMobile({ menu, etiqueta, activa }: {
  menu: ReturnType<typeof useMenuMobile>
  etiqueta: string
  activa?: string
}) {
  return (
    <button
      type="button"
      ref={menu.boton}
      className="control-menu-mobile"
      aria-label={activa ? `${etiqueta} · ${activa}` : etiqueta}
      aria-controls={menu.id}
      aria-expanded={menu.abierto}
      onClick={menu.alternar}
    >
      <span>{activa ?? etiqueta}</span>
      <svg viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
        <path d={menu.abierto ? 'M4 4l8 8m0-8-8 8' : 'M2 5h12M2 11h12'} />
      </svg>
    </button>
  )
}
