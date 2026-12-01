import { useEffect, useState, type CSSProperties, type RefObject } from 'react'
import type { Proyecto } from '../components/proyectos/datos'

export type Origen = Proyecto['origen']
export type Filtro = 'todos' | Origen

export const GRUPOS: { origen: Origen; titulo: string; bajada: string }[] = [
  {
    origen: 'lab',
    titulo: 'Prototipos · Laboratorio GEPI',
    bajada: 'Exploraciones técnicas propias. Todavía no operan en un cliente: validan una idea antes de llevarla a producción.',
  },
  {
    origen: 'produccion',
    titulo: 'Sistemas en producción',
    bajada: 'Software que hoy sostiene la operación diaria de un negocio real.',
  },
]

/** Groups with at least one visible project, in display order. */
export const agrupar = (visibles: Proyecto[]) =>
  GRUPOS.map((g) => ({ ...g, items: visibles.filter((p) => p.origen === g.origen) })).filter((g) => g.items.length > 0)

export function Insignia({ origen, className = '' }: { origen: Origen; className?: string }) {
  return (
    <span className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border border-current/25 px-2.5 py-0.5 font-mono text-[11px] ${className}`}>
      <span aria-hidden="true" className={`size-1.5 rounded-full ${origen === 'lab' ? 'bg-senal outline outline-1 outline-current/30' : 'bg-current'}`} />
      {origen === 'lab' ? 'Prototipo · Laboratorio GEPI' : 'En producción'}
    </span>
  )
}

/** Edge fade for a scroller that hides its bar: fades only on the sides that still have content beyond them. */
export function useBordes(ref: RefObject<HTMLElement | null>, eje: 'x' | 'y'): CSSProperties {
  const [b, setB] = useState({ ini: false, fin: false })
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const act = () => {
      const [pos, total, visible] = eje === 'y' ? [el.scrollTop, el.scrollHeight, el.clientHeight] : [el.scrollLeft, el.scrollWidth, el.clientWidth]
      const sig = { ini: pos > 4, fin: pos + visible < total - 4 }
      setB((p) => (p.ini === sig.ini && p.fin === sig.fin ? p : sig))
    }
    act()
    el.addEventListener('scroll', act, { passive: true })
    const ro = new ResizeObserver(act)
    ro.observe(el)
    return () => {
      el.removeEventListener('scroll', act)
      ro.disconnect()
    }
  }, [ref, eje])
  const m = `linear-gradient(to ${eje === 'y' ? 'bottom' : 'right'}, ${b.ini ? 'transparent' : 'black'} 0, black ${b.ini ? '3rem' : '0px'}, black calc(100% - ${b.fin ? '3rem' : '0px'}), ${b.fin ? 'transparent' : 'black'} 100%)`
  return { maskImage: m, WebkitMaskImage: m }
}
