export type Proyecto = {
  numero: string
  titulo: string
  tipo: string // Prototipo | Caso
  contexto: string
  /** Only the /proyectos library tells these apart; the landing sections do not. */
  origen: 'lab' | 'produccion'
  /** Featured on the landing sections; the library shows everything. */
  destacado?: boolean
  resumen: string
  desafio: string
  resultado: string
  tags: string[]
  /** Architecture in three beats: input → processing → output */
  flujo: [string, string, string]
}

// 01–03 come from the brief. 04–08 are PLACEHOLDER entries so the library can be reviewed with volume: replace with real projects.
export const PROYECTOS: Proyecto[] = [
  {
    numero: '01',
    titulo: 'Procesamiento de Datos Agronómicos',
    tipo: 'Prototipo',
    contexto: 'NASA Space Apps',
    origen: 'lab',
    destacado: true,
    resumen: 'Procesamiento masivo de telemetría y datos satelitales en tiempo real.',
    desafio: 'Unificar fuentes de datos pesadas sin cuellos de botella.',
    resultado: 'Arquitectura asíncrona de alta velocidad.',
    tags: ['Python', 'FastAPI', 'Telemetría'],
    flujo: ['Telemetría y satélite', 'FastAPI asíncrono', 'Datos unificados'],
  },
  {
    numero: '02',
    titulo: 'Sistema de Gestión y Mostrador Ultraliviano',
    tipo: 'Caso',
    contexto: 'App de escritorio',
    origen: 'produccion',
    destacado: true,
    resumen: 'Software operativo para puntos de venta y depósito con consumo mínimo de memoria en PCs estándar.',
    desafio: 'Sistemas anteriores lentos que congelaban la caja en horas pico.',
    resultado: 'Ejecución nativa instantánea sin caídas.',
    tags: ['Rust', 'Tauri', 'SQLite'],
    flujo: ['Caja y depósito', 'Rust + Tauri', 'SQLite local'],
  },
  {
    numero: '03',
    titulo: 'Conciliación y Automatización Operativa B2B',
    tipo: 'Caso',
    contexto: 'Producción',
    origen: 'produccion',
    destacado: true,
    resumen: 'Sincronización automática entre pedidos, facturación y stock sin carga manual.',
    desafio: 'Horas perdidas copiando datos entre planillas y sistemas aislados.',
    resultado: 'Flujo continuo 24/7 sin licencias por tarea.',
    tags: ['n8n', 'Node.js', 'Webhooks'],
    flujo: ['Pedidos', 'n8n + Webhooks', 'Facturación y stock'],
  },
  {
    numero: '04',
    titulo: 'Portal de Pedidos para Clientes B2B',
    tipo: 'Caso',
    contexto: 'Portal web',
    origen: 'produccion',
    resumen: 'Portal donde cada cliente carga y sigue sus pedidos con historial propio.',
    desafio: 'Pedidos por WhatsApp sin trazabilidad ni historial.',
    resultado: 'Cada pedido queda registrado y consultable por cliente.',
    tags: ['React', 'Node.js', 'Prisma'],
    flujo: ['Clientes', 'API Node.js + Prisma', 'Historial de pedidos'],
  },
  {
    numero: '05',
    titulo: 'Panel de Monitoreo de Sensores',
    tipo: 'Prototipo',
    contexto: 'Laboratorio GEPI',
    origen: 'lab',
    resumen: 'Tablero en vivo para lecturas de sensores distribuidos en distintas ubicaciones.',
    desafio: 'Lecturas dispersas en distintos equipos, sin vista unificada.',
    resultado: 'Una sola vista actualizada en tiempo real.',
    tags: ['Python', 'MQTT', 'WebSockets'],
    flujo: ['Sensores', 'Broker MQTT', 'Tablero en vivo'],
  },
  {
    numero: '06',
    titulo: 'Migración de Planillas a Sistema Propio',
    tipo: 'Caso',
    contexto: 'Sistema web',
    origen: 'produccion',
    resumen: 'Reemplazo de planillas de Excel críticas por un sistema con base de datos y roles.',
    desafio: 'Datos duplicados y versiones distintas de la misma planilla.',
    resultado: 'Una única fuente de verdad con permisos por rol.',
    tags: ['React', 'PostgreSQL', 'Prisma'],
    flujo: ['Planillas Excel', 'Migración + Prisma', 'PostgreSQL'],
  },
  {
    numero: '07',
    titulo: 'Extracción de Datos de Documentos',
    tipo: 'Prototipo',
    contexto: 'Laboratorio GEPI',
    origen: 'lab',
    resumen: 'Lectura automática de facturas y remitos para precargar los datos a revisar.',
    desafio: 'Documentos cargados a mano, con errores de tipeo.',
    resultado: 'Datos precargados que una persona solo confirma.',
    tags: ['Python', 'OCR', 'FastAPI'],
    flujo: ['Documentos', 'OCR + FastAPI', 'Datos a confirmar'],
  },
  {
    numero: '08',
    titulo: 'Sincronización de Stock sin Conexión',
    tipo: 'Prototipo',
    contexto: 'Laboratorio GEPI',
    origen: 'lab',
    resumen: 'Sucursales que siguen operando sin internet y sincronizan al reconectarse.',
    desafio: 'Conexión inestable que frenaba la venta en sucursales.',
    resultado: 'Operación continua con datos que se reconcilian solos.',
    tags: ['Rust', 'SQLite', 'Sincronización'],
    flujo: ['Sucursal sin red', 'Rust + SQLite', 'Sincronización central'],
  },
]

export const DESTACADOS = PROYECTOS.filter((p) => p.destacado)
