import { useState } from 'react'
import ComoTrabajamosV1 from './components/ComoTrabajamosV1'
import ComoTrabajamosV2 from './components/ComoTrabajamosV2'
import ProyectosV3 from './components/ProyectosV3'
import ProyectosV4 from './components/ProyectosV4'
import EquipoV1 from './components/EquipoV1'
import EquipoV2 from './components/EquipoV2'
import EquipoV4 from './components/EquipoV4'
import ExploradorEstilo from './components/ExploradorEstilo'

const VISTAS = [
  { id: 'c1', etiqueta: 'Cómo trabajamos · V1', Vista: ComoTrabajamosV1 },
  { id: 'c2', etiqueta: 'Cómo trabajamos · V2', Vista: ComoTrabajamosV2 },
  { id: 'p3', etiqueta: 'Proyectos · V3', Vista: ProyectosV3 },
  { id: 'p4', etiqueta: 'Proyectos · V4', Vista: ProyectosV4 },
  { id: 'e1', etiqueta: 'Equipo · V1', Vista: EquipoV1 },
  { id: 'e2', etiqueta: 'Equipo · V2', Vista: EquipoV2 },
  { id: 'e4', etiqueta: 'Equipo · V4', Vista: EquipoV4 },
]

// Preview shell for comparing versions with the team. Not part of the landing itself.
export default function App() {
  const [id, setId] = useState(() => VISTAS.find((v) => `#${v.id}` === location.hash)?.id ?? 'p3')
  const elegir = (v: string) => {
    setId(v)
    history.replaceState(null, '', `#${v}`)
  }
  const { Vista } = VISTAS.find((v) => v.id === id)!

  return (
    <main>
      <nav aria-label="Versión" className="sticky top-4 z-20 mx-auto mt-4 flex w-fit max-w-[calc(100vw-2rem)] gap-1 overflow-x-auto rounded-full border border-tinta/10 bg-papel/90 p-1 text-sm backdrop-blur">
        {VISTAS.map((v) => (
          <button
            key={v.id}
            type="button"
            onClick={() => elegir(v.id)}
            aria-pressed={id === v.id}
            className={`whitespace-nowrap rounded-full px-4 py-1.5 transition-colors ${id === v.id ? 'bg-tinta text-papel' : 'text-tinta-suave hover:text-tinta'}`}
          >
            {v.etiqueta}
          </button>
        ))}
      </nav>
      <Vista key={id} />
      <ExploradorEstilo />
    </main>
  )
}
