import { useCallback, useMemo, useState } from 'react'
import { useAvanceRecorrido, useReproduccion } from './useReproduccion'

/**
 * The signal's loop, one route after another with no pauses:
 *   route 0      GEPI logo → phase 1
 *   route k      phase k → phase k+1   (while phase k is shown)
 *   route total  last phase → back to the GEPI logo, then route 0 again
 * Arriving at a phase makes it active, and the next route leaves from it immediately.
 * Runs only while the section is on screen; a manual pick pauses it until `alternar()`.
 */
export function useRecorrido(total: number, duracionDe: (ruta: number) => number) {
  const [paso, setPaso] = useState({ ruta: 0, activa: -1, n: 0 })
  const { ref, corriendo, pausado, pausar, alternar } = useReproduccion()
  // Lock each route's duration when it starts: re-measures (font load, resize) must not restart the signal mid-way.
  const listo = duracionDe(paso.ruta) > 0
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const duracion = useMemo(() => duracionDe(paso.ruta), [paso.n, listo])
  const avanzar = useCallback(() => {
    setPaso((p) => ({
      ruta: (p.ruta + 1) % (total + 1),
      // Al cerrar el bucle, el regreso al logo conserva la última fase.
      activa: p.ruta < total ? p.ruta : p.activa,
      n: p.n + 1,
    }))
  }, [total])
  useAvanceRecorrido(corriendo, paso.n, duracion, avanzar)

  return {
    ref,
    /** Active phase, -1 before the first signal reaches phase 1 */
    activa: paso.activa,
    /** Phase to show in text (phase 1 while the very first signal is on its way) */
    mostrada: Math.max(0, paso.activa),
    ruta: paso.ruta,
    /** Changes on every new route: use as React key to restart the CSS animation */
    clave: String(paso.n),
    duracion,
    corriendo,
    pausado,
    elegir: (i: number) => {
      setPaso((p) => ({ ruta: i + 1, activa: i, n: p.n + 1 }))
      pausar()
    },
    alternar,
  }
}
