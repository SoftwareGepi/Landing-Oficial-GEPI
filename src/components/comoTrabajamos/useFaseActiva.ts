import { useCallback, useState } from 'react'
import { useAvanceRecorrido, useReproduccion } from './useReproduccion'

/** Muestra un nivel de diseño por vez y conserva la lectura al pausar. */
export function useFaseActiva(total: number, permanenciaMs: number) {
  const [paso, setPaso] = useState({ activa: 0, clave: 0 })
  const { ref, corriendo, pausado, pausar, alternar } = useReproduccion()
  const avanzar = useCallback(() => {
    setPaso((p) => ({ activa: (p.activa + 1) % total, clave: p.clave + 1 }))
  }, [total])
  useAvanceRecorrido(corriendo, paso.clave, permanenciaMs, avanzar)

  return {
    ref,
    ...paso,
    corriendo,
    pausado,
    elegir: (i: number) => {
      setPaso((p) => ({ activa: i, clave: p.clave + 1 }))
      pausar()
    },
    alternar,
  }
}
