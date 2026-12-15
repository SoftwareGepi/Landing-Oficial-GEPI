export type Fase = {
  numero: string
  titulo: string
  /** Short label for the node meta line */
  meta: string
  /** Plain-language explanation shown in the left column */
  explicacion: string
  /** What the client gets at the end of the phase */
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
    meta: 'Pagás por hito cumplido',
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
