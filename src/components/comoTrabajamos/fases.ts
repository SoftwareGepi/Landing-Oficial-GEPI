export type Fase = {
  numero: string
  titulo: string
  /** Short label for the node meta line */
  meta: string
  /** Plain-language explanation shown in the left column */
  explicacion: string
  /** What the client gets at the end of the phase (V2 preview) */
  entregables: string[]
}

export const FASES: Fase[] = [
  {
    numero: '01',
    titulo: 'Entrevista y comprensión',
    meta: 'Punto de partida',
    explicacion:
      'Entendemos cómo opera tu negocio y dónde se traba hoy antes de escribir una sola línea de código.',
    entregables: ['Mapa de cómo funciona tu operación hoy', 'Puntos donde se traba el trabajo', 'Prioridades acordadas con vos'],
  },
  {
    numero: '02',
    titulo: 'Sprint de diagnóstico',
    meta: '2 semanas',
    explicacion:
      'Auditamos tus herramientas actuales, armamos un prototipo funcional rápido y definimos un presupuesto cerrado.',
    entregables: ['Revisión de tus herramientas actuales', 'Prototipo funcional para probar', 'Presupuesto cerrado, sin sorpresas'],
  },
  {
    numero: '03',
    titulo: 'Sprints de desarrollo',
    meta: 'Cada 2 semanas',
    explicacion:
      'Construimos el sistema en ciclos cortos de 2 semanas con avances reales que podés probar y validar paso a paso.',
    entregables: ['Avances funcionando cada 2 semanas', 'Revisión y validación con tu equipo', 'Ajustes sobre lo que ya probaste'],
  },
  {
    numero: '04',
    titulo: 'Despliegue y propiedad total',
    meta: 'Entrega',
    explicacion:
      'Ponemos el sistema en marcha, capacitamos a tu equipo y te entregamos el 100% del código e infraestructura a tu nombre.',
    entregables: ['Sistema funcionando en tu operación', 'Capacitación para tu equipo', 'Código e infraestructura a tu nombre'],
  },
]
