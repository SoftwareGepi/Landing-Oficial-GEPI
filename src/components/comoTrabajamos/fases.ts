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
    titulo: 'Reunión de Relevamiento y Demo en Vivo',
    meta: 'Sin cargo · 30 min',
    explicacion:
      'Escuchamos tu problema operativo, miramos cómo trabajás hoy y te mostramos demos reales funcionando para que compruebes nuestra velocidad y calidad sin compromiso.',
    entregables: ['Diagnóstico inicial y muestra en vivo'],
  },
  {
    numero: '02',
    titulo: 'Propuesta Cerrada y Alcance Claro',
    meta: 'En 48 hs · Precio fijo',
    explicacion:
      'Definimos exactamente qué vamos a construir, cuánto tiempo lleva y cuánto cuesta. Sin letras chicas, sin presupuestos abiertos ni costos ocultos.',
    entregables: ['Hoja de ruta y presupuesto cerrado'],
  },
  {
    numero: '03',
    titulo: 'Desarrollo por Hitos Verificables',
    meta: 'Avances cada 2 semanas',
    explicacion:
      'Construimos tu sistema en ciclos cortos. Vas probando avances reales paso a paso y pagás contra entregas funcionales, sin esperar meses a oscuras.',
    entregables: ['Entorno de pruebas activo'],
  },
  {
    numero: '04',
    titulo: 'Entrega, Capacitación y Propiedad Total',
    meta: '100% código tuyo',
    explicacion:
      'Ponemos el sistema en marcha, capacitamos a tu equipo para usarlo y te entregamos el 100% del código fuente e infraestructura a tu nombre, sin licencias cautivas.',
    entregables: ['Código fuente + Soporte opcional (SLA)'],
  },
]

/** Previous commercial model (paid diagnosis sprint), kept only for V2 */
export const FASES_ANTERIORES: Fase[] = [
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
