// PENDIENTE: los importes son ficticios; reemplazarlos antes de publicar. `desde: null` muestra "Cotización según alcance".
// Los dibujos son SVG propios, copiados de referencias/GEPI-Inversion-Editorial-V5.html.
export const SOLUCIONES: { nombre: string; desde: number | null; resumen: string; alcanceTitulo: string; alcance: string; dibujo: string }[] = [
  {
    "nombre": "Presencia digital",
    "desde": 300000,
    "resumen": "Páginas web, sitios institucionales y experiencias digitales.",
    "alcanceTitulo": "Alcance inicial de referencia",
    "alcance": "Página comercial responsive con contenido provisto y contacto directo.",
    "dibujo": "<path d=\"M11 15h121v65H11zM11 26h121M19 20h2m4 0h2m4 0h2M22 37h43v27H22zm54 0h43m-43 8h31m-31 8h35m-89 18h38\"/><path class=\"datum\" d=\"M11 8v78m121-78v78M8 86h159M145 17v63M132 39h13\"/><path class=\"signal\" d=\"M76 62h28v6H76z\"/><rect class=\"fondo\" x=\"143\" y=\"29\" width=\"32\" height=\"55\" rx=\"3\"/><path d=\"M144 36h30m-30 41h30m-24-34h18v10h-18zm0 15h18m-18 5h13\"/><path class=\"signal\" d=\"M150 68h12v4h-12z\"/>"
  },
  {
    "nombre": "Comercio electrónico",
    "desde": 600000,
    "resumen": "Catálogos digitales, tiendas online y soluciones de venta.",
    "alcanceTitulo": "Alcance inicial de referencia",
    "alcance": "Configuración de una tienda sobre una plataforma existente.",
    "dibujo": "<path d=\"M10 16h97v62H10zM10 27h97M20 21h21M22 36h18v20H22zm27 0h18v20H49zm27 0h18v20H76zM25 50l6-8 6 8m15 0 6-8 6 8m15 0 6-8 6 8M22 63h18m9 0h18m9 0h18\"/><path class=\"datum\" d=\"M15 10v75m85-75v75M114 83h60\"/><path d=\"M107 48h29m-5-5 5 5-5 5M144 27h31v42h-31zM150 36h18m-18 8h13m-13 7h17\"/><path class=\"signal\" d=\"M150 58h19v5h-19z\"/><circle class=\"signal\" cx=\"119\" cy=\"48\" r=\"2.6\"/>"
  },
  {
    "nombre": "Automatización e integraciones",
    "desde": 450000,
    "resumen": "Automatización de tareas, conexión de herramientas e inteligencia artificial aplicada.",
    "alcanceTitulo": "Alcance inicial de referencia",
    "alcance": "Automatización de un proceso acotado o integración puntual.",
    "dibujo": "<path d=\"M11 17h36v23H11zM11 57h36v23H11zM139 17h36v23h-36zM139 57h36v23h-36zM18 25h22m-22 7h16m-16 33h22m-22 7h16M146 25h22m-22 7h16m-16 33h22m-22 7h16\"/><path class=\"datum\" d=\"M29 10v75m128-75v75M12 48h162\"/><path d=\"M47 28h19v20h12m-31 20h19V48m42 0h12V28h19m-19 20v20h19M93 32l16 16-16 16-16-16z\"/><circle class=\"signal\" cx=\"93\" cy=\"48\" r=\"3.5\"/><circle class=\"signal\" cx=\"120\" cy=\"48\" r=\"2.2\"/>"
  },
  {
    "nombre": "Software a medida",
    "desde": null,
    "resumen": "Sistemas de gestión, aplicaciones de escritorio, CRM y soluciones empresariales.",
    "alcanceTitulo": "Definición del alcance",
    "alcance": "Requiere comprender los procesos y funcionalidades del negocio antes de determinar la inversión.",
    "dibujo": "<path d=\"m20 31 49-19 49 19-49 19-49-19Zm0 15 49 19 49-19m-98 15 49 19 49-19M20 31v30m98-30v30M69 50v30\"/><path class=\"datum\" d=\"M15 12v68m54-71v14m0 57v7m50-75v68\"/><path d=\"m42 30 27-10 27 10-27 10-27-10Zm76 1h12v-8h9m-21 23h21m-21 15h12v8h9M139 16h36v14h-36zm0 23h36v14h-36zm0 23h36v14h-36zM146 23h21m-21 23h21m-21 23h21\"/><path class=\"signal\" d=\"m62 30 7-3 7 3-7 3z\"/><circle class=\"signal\" cx=\"130\" cy=\"46\" r=\"2.6\"/>"
  }
]

export const MODALIDADES = [
  {
    "nombre": "Compra definitiva",
    "detalle": "Adquirís el desarrollo con los entregables y derechos acordados.",
    "base": "Inversión por desarrollo."
  },
  {
    "nombre": "Compra con mantenimiento",
    "detalle": "Adquirís la solución y contratás servicios de mantenimiento, infraestructura y soporte.",
    "base": "Desarrollo + abono de mantenimiento."
  },
  {
    "nombre": "Servicio administrado",
    "detalle": "Utilizás la solución mediante una inversión inicial y un servicio de operación periódico.",
    "base": "Inversión inicial + abono periódico."
  }
]
