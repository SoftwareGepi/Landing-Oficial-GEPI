import { useSyncExternalStore } from 'react'

// Same mobile layout as Inicio; keep its controller independent.
const MOVIL = '(max-width: 740px), (max-width: 1100px) and (max-height: 500px) and (orientation: landscape) and (pointer: coarse)'
const esMovil = () => matchMedia(MOVIL).matches

function observarMovil(actualizar: () => void) {
  const media = matchMedia(MOVIL)
  media.addEventListener('change', actualizar)
  return () => media.removeEventListener('change', actualizar)
}

export function useVistaMovil() {
  return useSyncExternalStore(observarMovil, esMovil)
}
