import { useEffect, useRef, type MouseEvent, type RefObject } from 'react'
import type { Proyecto } from './datos'
import { imagenProyecto } from './imagenProyecto'

const MOBILE = '(max-width: 740px)'
const MOVIMIENTO = '(max-width: 740px) and (prefers-reduced-motion: no-preference)'

export function MuestraProyectoMobile({ p }: { p: Proyecto }) {
  const { src: imagen, srcSet } = imagenProyecto(p.numero)
  const miniatura = useRef<HTMLImageElement>(null)
  const ampliada = useRef<HTMLImageElement>(null)
  const visor = useRef<HTMLDialogElement>(null)
  const disparador = useRef<HTMLAnchorElement>(null)

  useEffect(() => {
    const mobile = matchMedia(MOBILE)
    const cerrarFueraDeMobile = () => { if (!mobile.matches) visor.current?.close() }
    mobile.addEventListener('change', cerrarFueraDeMobile)
    return () => mobile.removeEventListener('change', cerrarFueraDeMobile)
  }, [])

  function abrir(evento: MouseEvent<HTMLAnchorElement>) {
    const dialogo = visor.current
    if (!dialogo?.showModal || evento.metaKey || evento.ctrlKey || evento.shiftKey || evento.altKey) return
    evento.preventDefault()
    const origen = miniatura.current?.getBoundingClientRect()
    dialogo.showModal()
    const imagenGrande = ampliada.current
    if (!origen?.width || !imagenGrande || !matchMedia(MOVIMIENTO).matches) return
    const destino = imagenGrande.getBoundingClientRect()
    if (!destino.width) return
    imagenGrande.animate([
      { transform: `translate(${origen.left - destino.left}px, ${origen.top - destino.top}px) scale(${origen.width / destino.width})` },
      { transform: 'none' },
    ], { duration: 290, easing: 'cubic-bezier(.2,.7,.25,1)' })
  }

  return (
    <>
      <figure className="proyecto-muestra tablero-grilla">
        <div className="proyecto-ficha">
          <span className="proyecto-ficha-numero">{p.numero}</span>
          <span>{p.tipo} / {p.contexto}</span>
          <span className="proyecto-ficha-acento" aria-hidden="true" />
        </div>
        <div className="proyecto-pantalla">
          <img ref={miniatura} src={imagen} srcSet={srcSet} sizes="auto, (min-width: 640px) calc(100vw - 86px), calc(100vw - 62px)" alt={p.captura} width="1600" height="900" loading="lazy" decoding="async" />
        </div>
        <figcaption className="proyecto-muestra-pie">
          <span>Captura estática</span>
          <a ref={disparador} href={imagen} onClick={abrir} aria-haspopup="dialog" aria-label={`Explorar captura de ${p.titulo}`}>
            <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><path d="M3 6V3h3m4 0h3v3m0 4v3h-3m-4 0H3v-3" strokeLinecap="round" /></svg>
            Explorar captura
          </a>
        </figcaption>
      </figure>
      <dialog ref={visor} className="proyecto-visor" aria-label={`Captura ampliada de ${p.titulo}`} onClose={() => disparador.current?.focus({ preventScroll: true })}>
        <form method="dialog"><button type="submit">Cerrar</button></form>
        <img ref={ampliada} src={imagen} alt={p.captura} width="1600" height="900" loading="lazy" />
        <a href={imagen}>Abrir imagen original</a>
      </dialog>
    </>
  )
}

export function usarEnfoqueProyectos(ref: RefObject<HTMLElement | null>, revision?: string, intensidad = 1) {
  useEffect(() => {
    const pantallas = Array.from(ref.current?.querySelectorAll<HTMLElement>('.proyecto-pantalla') ?? [])
    const imagenes = pantallas.map((pantalla) => pantalla.querySelector('img')!)
    const acentos = pantallas.map((pantalla) => pantalla.parentElement?.querySelector<HTMLElement>('.proyecto-ficha-acento'))
    const movimiento = matchMedia(MOVIMIENTO)
    const ultimas = imagenes.map(() => '')
    const visibles = new Set<HTMLElement>()
    let cuadro = 0

    function actualizar() {
      cuadro = 0
      const alto = window.innerHeight
      const poses = pantallas.map((pantalla) => {
        if (!visibles.has(pantalla)) return { transformacion: '', foco: '' }
        const rect = pantalla.getBoundingClientRect()
        const distancia = (rect.top + rect.height / 2) / alto - .5
        const lejos = Math.min(1, Math.max(0, (Math.abs(distancia) - .08) / .35))
        const foco = 1 - lejos * lejos * (3 - 2 * lejos)
        const escala = 1 - .16 * intensidad * lejos * lejos * (3 - 2 * lejos)
        // El parallax usa el margen de la propia captura para evitar recortes.
        const desplazamiento = Math.sign(distancia) * Math.min(16 * intensidad, rect.height * (1 - escala) / 2)
        return {
          transformacion: lejos ? `translateY(${desplazamiento.toFixed(2)}px) scale(${escala.toFixed(4)})` : '',
          foco: foco.toFixed(3),
        }
      })
      imagenes.forEach((imagen, i) => {
        const { transformacion, foco } = poses[i]
        const estado = transformacion + '/' + foco
        if (ultimas[i] === estado) return
        imagen.style.transform = transformacion
        if (acentos[i]) acentos[i].style.opacity = foco
        ultimas[i] = estado
      })
    }

    function programar() {
      if (movimiento.matches && visibles.size && !cuadro) cuadro = requestAnimationFrame(actualizar)
    }

    const observador = new IntersectionObserver((entradas) => {
      entradas.forEach(({ target, isIntersecting }) => {
        const pantalla = target as HTMLElement
        if (isIntersecting) visibles.add(pantalla)
        else visibles.delete(pantalla)
      })
      programar()
    })

    function desconectar() {
      observador.disconnect()
      visibles.clear()
      cancelAnimationFrame(cuadro)
      cuadro = 0
      window.removeEventListener('scroll', programar)
      window.removeEventListener('resize', programar)
    }

    function configurar() {
      desconectar()
      if (movimiento.matches) {
        pantallas.forEach((pantalla) => observador.observe(pantalla))
        window.addEventListener('scroll', programar, { passive: true })
        window.addEventListener('resize', programar)
      } else {
        imagenes.forEach((imagen, i) => {
          if (!ultimas[i]) return
          imagen.style.removeProperty('transform')
          acentos[i]?.style.removeProperty('opacity')
          ultimas[i] = ''
        })
      }
    }

    configurar()
    movimiento.addEventListener('change', configurar)
    return () => {
      movimiento.removeEventListener('change', configurar)
      desconectar()
    }
  }, [ref, revision, intensidad])
}
