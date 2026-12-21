import { SERVICIOS } from './datosServicios'

// PENDIENTE: importes, rangos, alcances y exclusiones son de EJEMPLO; los define el equipo antes de publicar.
// `desde: null` muestra "Cotización según alcance"; con `hasta` se muestra un rango.
// Mismo orden que SERVICIOS: nombre y dibujo salen de ahí para que las dos secciones coincidan.
const PRECIOS: { desde: number | null; hasta?: number; resumen: string; alcanceTitulo: string; alcance: string; noIncluye: string; plazo?: string }[] = [
  {
    desde: 450000,
    resumen: 'Bots de WhatsApp, tareas automáticas y asistentes con IA.',
    alcanceTitulo: 'Alcance inicial de referencia',
    alcance: 'Automatización de un proceso acotado.',
    noIncluye: 'Costos de terceros por el uso de WhatsApp o de IA, ni el servidor.',
    plazo: '2 a 4 semanas',
  },
  {
    desde: 450000,
    hasta: 900000,
    resumen: 'Conexión entre tus sistemas, migración a la nube y bases de datos.',
    alcanceTitulo: 'Alcance inicial de referencia',
    alcance: 'Una integración puntual entre dos sistemas.',
    noIncluye: 'Licencias de los sistemas que se conectan, ni el servidor en la nube.',
  },
  {
    desde: 1500000,
    hasta: 2500000,
    resumen: 'Punto de venta, control de stock y pantallas operativas.',
    alcanceTitulo: 'Alcance inicial de referencia',
    alcance: 'Punto de venta o control de stock para un local.',
    noIncluye: 'Computadoras, impresoras, lectores ni televisores.',
  },
  {
    desde: 350000,
    resumen: 'Sistemas de gestión, portales para clientes y tiendas online.',
    alcanceTitulo: 'Definición del alcance',
    alcance: 'Requiere comprender los procesos y funcionalidades del negocio antes de determinar la inversión.',
    noIncluye: 'Dominio, hosting ni comisiones de los medios de pago.',
  },
]

export const SOLUCIONES = PRECIOS.map((p, i) => ({ ...p, nombre: SERVICIOS[i].nombre, dibujo: SERVICIOS[i].dibujo }))

export const MODALIDADES = [
  {
    nombre: 'Compra definitiva',
    detalle: 'Adquirís el desarrollo con los entregables y derechos acordados.',
    pagas: 'El desarrollo.',
    mantiene: 'No incluye mantenimiento.',
    codigo: 'Tuyo, según lo acordado.',
  },
  {
    nombre: 'Compra con mantenimiento',
    detalle: 'Adquirís la solución y contratás mantenimiento, infraestructura y soporte.',
    pagas: 'Desarrollo + abono de mantenimiento.',
    mantiene: 'GEPI.',
    codigo: 'Tuyo, según lo acordado.',
  },
  {
    nombre: 'Evolución continua',
    detalle: 'Además de mantenerla, contratás horas mensuales para sumar mejoras y funciones nuevas.',
    pagas: 'Desarrollo + abono mensual con horas de evolución.',
    mantiene: 'GEPI.',
    codigo: 'Tuyo, según lo acordado.',
  },
]
