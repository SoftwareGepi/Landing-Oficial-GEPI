import type { Proyecto } from '../components/proyectos/datos'

export type Origen = Proyecto['origen']
export type Filtro = 'todos' | Origen

export const ANCLAS: Record<Origen, string> = {
  lab: 'prototipos',
  produccion: 'sistemas-en-produccion',
}

export const GRUPOS: { origen: Origen; titulo: string; bajada: string }[] = [
  {
    origen: 'lab',
    titulo: 'Prototipos · Laboratorio GEPI',
    bajada: 'Exploraciones técnicas propias. Todavía no operan en un cliente: validan una idea antes de llevarla a producción.',
  },
  {
    origen: 'produccion',
    titulo: 'Sistemas en producción',
    bajada: 'Sistemas completos, desarrollados para resolver una necesidad concreta.',
  },
]

/** Groups with at least one visible project, in display order. */
export const agrupar = (visibles: Proyecto[]) =>
  GRUPOS.map((g) => ({ ...g, items: visibles.filter((p) => p.origen === g.origen) })).filter((g) => g.items.length > 0)
