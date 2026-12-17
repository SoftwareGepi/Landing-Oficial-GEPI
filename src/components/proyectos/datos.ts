export type Proyecto = {
  numero: string
  titulo: string
  tipo: string // Prototipo | Caso
  contexto: string
  /** Only the /proyectos library tells these apart; the landing sections do not. */
  origen: 'lab' | 'produccion'
  /** Featured on the landing sections; the library shows everything. */
  destacado?: boolean
  /** What the screenshot shows (alt text) */
  captura: string
  resumen: string
  desafio: string
  resultado: string
  tags: string[]
  /** Architecture in three beats: input → processing → output */
  flujo: [string, string, string]
}

// Each project's screenshot is public/proyectos/<numero>.webp, 16:9.
export const PROYECTOS: Proyecto[] = [
  {
    numero: '01',
    titulo: 'Caja y stock para comercios, sin internet',
    tipo: 'Prototipo',
    contexto: 'App de escritorio',
    origen: 'lab',
    destacado: true,
    captura: 'Una venta en curso con cinco productos de almacén, el total a cobrar y el botón Cobrar.',
    resumen: 'Punto de venta para comercios chicos: cobra, descuenta stock y cierra la caja desde una PC.',
    desafio: 'Seguir vendiendo y poder cuadrar la caja aunque se corte internet.',
    resultado: 'Permite vender, cobrar y cerrar la caja sin conexión.',
    tags: ['Rust', 'Tauri', 'SQLite'],
    flujo: ['Venta en mostrador', 'Rust + Tauri', 'SQLite local'],
  },
  {
    numero: '02',
    titulo: 'Tienda online con pedidos por WhatsApp',
    tipo: 'Caso',
    contexto: 'Tienda online',
    origen: 'produccion',
    destacado: true,
    captura: 'Catálogo de blends con foto, presentación, precio y botón para agregar cada producto a la bolsa.',
    resumen: 'Catálogo de yerbas y hierbas para vender por menor y por mayor, con pedidos por WhatsApp.',
    desafio: 'Tomar pedidos minoristas y mayoristas, con precios y mínimos distintos.',
    resultado: 'Arma el pedido, calcula el total y lo pasa a WhatsApp.',
    tags: ['JavaScript', 'HTML', 'CSS'],
    flujo: ['Catálogo con precios', 'Cálculo del pedido', 'Pedido por WhatsApp'],
  },
  {
    numero: '03',
    titulo: 'Asistente inteligente de ventas (RAG)',
    tipo: 'Prototipo',
    contexto: 'App web',
    origen: 'lab',
    destacado: true,
    captura: 'Consulta por una amoladora, con la respuesta del asistente, el precio con IVA, el stock y la página del catálogo de donde sale el dato.',
    resumen: 'Busca productos en catálogos PDF y le da al vendedor precio con IVA, stock y página de origen.',
    desafio: 'Buscar a mano en catálogos largos y cruzar cada modelo con precio y stock.',
    resultado: 'Cotiza con IVA y stock, y cita la página del catálogo.',
    tags: ['Gemini', 'ChromaDB', 'FastAPI'],
    flujo: ['Pregunta del vendedor', 'Catálogos y precios', 'Cotización con fuente'],
  },
  {
    numero: '04',
    titulo: 'Tablero de producción industrial para TV',
    tipo: 'Prototipo',
    contexto: 'App para TV',
    origen: 'lab',
    captura: 'Plano de la línea en modo TV, con las seis máquinas, el recorrido del producto y el estado de cada equipo.',
    resumen: 'Muestra en un televisor producción, metas y equipos, para encargados y personal de planta.',
    desafio: 'Saber de un vistazo si la línea llega a la meta o si hay un equipo parado.',
    resultado: 'Permite seguir la línea en 4 pantallas, fijas o en rotación.',
    tags: ['React', 'TypeScript', 'Chart.js'],
    flujo: ['Datos simulados', 'Cálculo de métricas', 'Pantalla de TV'],
  },
  {
    numero: '05',
    titulo: 'Comparador de rotaciones de cultivos',
    tipo: 'Caso',
    contexto: 'App web agrícola',
    origen: 'produccion',
    captura: 'Evolución mes a mes del agua disponible en el suelo para tres rotaciones de cultivos a lo largo de dos años.',
    resumen: 'Compara rotaciones de cultivos de secano con clima histórico, para ingenieros agrónomos.',
    desafio: 'Elegir una rotación sin ver cómo le habría ido en años anteriores.',
    resultado: 'Compara agua, rendimiento y margen bruto por rotación.',
    tags: ['React', 'FastAPI', 'NASA POWER'],
    flujo: ['Cultivos y costos', 'Clima + modelos FAO', 'Comparación e informe'],
  },
  {
    numero: '06',
    titulo: 'Demo de sitio web para constructoras',
    tipo: 'Prototipo',
    contexto: 'Sitio web',
    origen: 'lab',
    captura: 'Primera pantalla del sitio, con la propuesta de la constructora y los accesos a presupuesto y obras.',
    resumen: 'Web de una constructora ficticia que muestra servicios y obras y recibe consultas por WhatsApp.',
    desafio: 'Explicar qué hace la constructora y facilitar el pedido de presupuesto.',
    resultado: 'Permite calcular un presupuesto orientativo y simular el margen.',
    tags: ['React', 'TypeScript', 'Tailwind CSS'],
    flujo: ['Visita a la web', 'Obras y calculadora', 'Consulta por WhatsApp'],
  },
  {
    numero: '07',
    titulo: 'Catálogo online de repuestos diésel',
    tipo: 'Caso',
    contexto: 'Tienda online',
    origen: 'produccion',
    captura: 'Panel de administración donde el taller carga productos, cambia precios y decide cuáles se muestran o se destacan.',
    resumen: 'Catálogo de inyectores diésel para que los clientes de un taller busquen y coticen por WhatsApp.',
    desafio: 'Publicar los repuestos en internet y recibir consultas ya ordenadas.',
    resultado: 'El cliente arma su pedido y lo envía por WhatsApp.',
    tags: ['React', 'Node.js', 'PostgreSQL'],
    flujo: ['Catálogo online', 'Carrito de consultas', 'Pedido por WhatsApp'],
  },
]

export const DESTACADOS = PROYECTOS.filter((p) => p.destacado)
