const ANCHOS_CAPTURA = [400, 640, 960] as const

/** Miniatures share a crop; the source file retains the original resolution. */
export function imagenProyecto(numero: string) {
  const base = `/proyectos/${numero}`
  const src = `${base}.webp`
  const srcSet = [...ANCHOS_CAPTURA.map(ancho => `${base}-${ancho}.webp ${ancho}w`), `${src} 1600w`].join(', ')
  return { src, srcSet }
}
