// Los 4 servicios reales de GEPI. `dolor` va en palabras del cliente; `dibujo` es el interior de un SVG 186×92.
export const SERVICIOS = [
  {
    nombre: 'Automatización e IA',
    mensajeWhatsApp: 'Hola, te hablo desde la página de GEPI. Quería consultar por automatización e IA para reducir tareas repetitivas en mi negocio.',
    dolor: 'Contestamos lo mismo por WhatsApp todo el día.',
    armamos: [
      'Bots de WhatsApp para turnos, seguimiento de pedidos y cobranzas.',
      'Tareas que corren solas en tu propio servidor, sin pagarle a otra plataforma por cada ejecución.',
      'Asistentes con IA que responden con tus catálogos, PDFs y datos.',
    ],
    cierre: 'Se implementa en 2 a 4 semanas.',
    tecnologia: 'n8n · WhatsApp · IA (RAG)',
    dibujo: '<path d="M11 17h36v23H11zM11 57h36v23H11zM139 17h36v23h-36zM139 57h36v23h-36zM18 25h22m-22 7h16m-16 33h22m-22 7h16M146 25h22m-22 7h16m-16 33h22m-22 7h16"/><path class="datum" d="M29 10v75m128-75v75M12 48h162"/><path d="M47 28h19v20h12m-31 20h19V48m42 0h12V28h19m-19 20v20h19M93 32l16 16-16 16-16-16z"/><circle class="signal" cx="93" cy="48" r="3.5"/>',
  },
  {
    nombre: 'Integraciones y datos',
    mensajeWhatsApp: 'Hola, te hablo desde la página de GEPI. Quería consultar por integraciones y datos para conectar los sistemas de mi empresa.',
    dolor: 'Cargamos la misma venta tres veces.',
    armamos: [
      'Conectamos Mercado Pago, bancos, facturación en ARCA, tu tienda online y tu sistema de gestión (Tango, Bejerman).',
      'Pasamos tus sistemas a la nube.',
      'Aceleramos bases de datos lentas.',
    ],
    cierre: 'Sin cambiar tu sistema contable.',
    tecnologia: 'Python · FastAPI · VPS / AWS',
    dibujo: '<path d="M14 12h34v18H14zM14 37h34v18H14zM14 62h34v18H14zM132 27h42v38h-42zM140 37h26m-26 9h26m-26 9h18"/><path class="datum" d="M8 46h172M90 8v76"/><path d="M48 21h24v25h18M48 46h42M48 71h24V46m18 0h42"/><circle class="signal" cx="90" cy="46" r="7"/>',
  },
  {
    nombre: 'Programas de escritorio',
    mensajeWhatsApp: 'Hola, te hablo desde la página de GEPI. Quería consultar por un programa de escritorio que funcione sin conexión.',
    dolor: 'Se cortó internet y no pudimos vender.',
    armamos: [
      'Punto de venta y control de stock para comercios, depósitos, gimnasios y plantas.',
      'Pantallas en Smart TV con indicadores en vivo, turnos o cartelería.',
    ],
    cierre: 'Funcionan sin internet y en las computadoras que ya tenés.',
    tecnologia: 'Rust · Tauri',
    dibujo: '<path d="M12 18h82v52H12zM40 80h26m-13-10v10M22 30h40m-40 9h30m-30 9h36m12-18h12v28H70zM112 12h62v40h-62zM143 52v8m-14 0h28"/><path class="datum" d="M6 86h174M103 8v78"/><path d="M120 43V32m12 11V23m12 20V28m12 15V19"/><path class="signal" d="M22 58h22v6H22z"/>',
  },
  {
    nombre: 'Sistemas a medida y web',
    mensajeWhatsApp: 'Hola, te hablo desde la página de GEPI. Quería consultar por un sistema a medida o una aplicación web para mi empresa.',
    dolor: 'Ningún sistema se adapta a cómo trabajamos.',
    armamos: [
      'Sistemas de gestión y de clientes hechos para tus procesos.',
      'Portales para tus clientes mayoristas y tiendas online conectadas con tu stock.',
      'Se usan desde el celular como una app, sin pasar por las tiendas de aplicaciones.',
    ],
    cierre: 'Una sola base para web y celular, que baja el costo.',
    tecnologia: 'React · Node.js · Prisma',
    dibujo: '<path d="m20 31 49-19 49 19-49 19-49-19Zm0 15 49 19 49-19m-98 15 49 19 49-19M20 31v30m98-30v30M69 50v30"/><path class="datum" d="M15 12v68m54-71v14m0 57v7m50-75v68"/><path d="M118 31h12v-8h9m-21 23h21m-21 15h12v8h9M139 16h36v14h-36zm0 23h36v14h-36zm0 23h36v14h-36z"/><path class="signal" d="m62 30 7-3 7 3-7 3z"/>',
  },
]
