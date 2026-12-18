# Proyectos

El portafolio tiene siete proyectos. Se separan en **prototipos** (demos de laboratorio, sin uso real) y **casos en producción** (usados por un negocio real). Los marcados como destacados aparecen en la landing; la biblioteca en /proyectos muestra todos.

## Resumen

| N.º | Proyecto | Tipo | Origen | Tecnologías |
|---|---|---|---|---|
| 01 | Caja y stock para comercios, sin internet | App de escritorio | Prototipo · destacado | Rust, Tauri, SQLite |
| 02 | Tienda online con pedidos por WhatsApp | Tienda online | En producción · destacado | JavaScript, HTML, CSS |
| 03 | Asistente inteligente de ventas (RAG) | App web | Prototipo · destacado | Gemini, ChromaDB, FastAPI |
| 04 | Tablero de producción industrial para TV | App para TV | Prototipo | React, TypeScript, Chart.js |
| 05 | Comparador de rotaciones de cultivos | App web agrícola | En producción | React, FastAPI, NASA POWER |
| 06 | Demo de sitio web para constructoras | Sitio web | Prototipo | React, TypeScript, Tailwind CSS |
| 07 | Catálogo online de repuestos diésel | Tienda online | En producción | React, Node.js, PostgreSQL |

## Detalle

### 01 · Caja y stock para comercios, sin internet
- **Qué es:** punto de venta para comercios chicos: cobra, descuenta stock y cierra la caja desde una PC.
- **Desafío:** seguir vendiendo y poder cuadrar la caja aunque se corte internet.
- **Resultado:** permite vender, cobrar y cerrar la caja sin conexión.
- **Flujo:** venta en mostrador → Rust + Tauri → SQLite local.

### 02 · Tienda online con pedidos por WhatsApp
- **Qué es:** catálogo de yerbas y hierbas para vender por menor y por mayor, con pedidos por WhatsApp.
- **Desafío:** tomar pedidos minoristas y mayoristas, con precios y mínimos distintos.
- **Resultado:** arma el pedido, calcula el total y lo pasa a WhatsApp.
- **Flujo:** catálogo con precios → cálculo del pedido → pedido por WhatsApp.

### 03 · Asistente inteligente de ventas (RAG)
- **Qué es:** busca productos en catálogos PDF y le da al vendedor precio con IVA, stock y página de origen.
- **Desafío:** buscar a mano en catálogos largos y cruzar cada modelo con precio y stock.
- **Resultado:** cotiza con IVA y stock, y cita la página del catálogo. Si la consulta no está en los catálogos, avisa que no la encontró.
- **Flujo:** pregunta del vendedor → catálogos y precios → cotización con fuente.

### 04 · Tablero de producción industrial para TV
- **Qué es:** muestra en un televisor producción, metas y equipos, para encargados y personal de planta.
- **Desafío:** saber de un vistazo si la línea llega a la meta o si hay un equipo parado.
- **Resultado:** permite seguir la línea en 4 pantallas, fijas o en rotación.
- **Flujo:** datos simulados → cálculo de métricas → pantalla de TV.

### 05 · Comparador de rotaciones de cultivos
- **Qué es:** compara rotaciones de cultivos de secano con clima histórico, para ingenieros agrónomos.
- **Desafío:** elegir una rotación sin ver cómo le habría ido en años anteriores.
- **Resultado:** compara agua, rendimiento y margen bruto por rotación.
- **Flujo:** cultivos y costos → clima + modelos FAO → comparación e informe.

### 06 · Demo de sitio web para constructoras
- **Qué es:** web de una constructora ficticia que muestra servicios y obras y recibe consultas por WhatsApp.
- **Desafío:** explicar qué hace la constructora y facilitar el pedido de presupuesto.
- **Resultado:** permite calcular un presupuesto orientativo y simular el margen.
- **Flujo:** visita a la web → obras y calculadora → consulta por WhatsApp.

### 07 · Catálogo online de repuestos diésel
- **Qué es:** catálogo de inyectores diésel para que los clientes de un taller busquen y coticen por WhatsApp. Incluye un panel donde el taller carga productos, cambia precios y elige cuáles se muestran o destacan.
- **Desafío:** publicar los repuestos en internet y recibir consultas ya ordenadas.
- **Resultado:** el cliente arma su pedido y lo envía por WhatsApp.
- **Flujo:** catálogo online → carrito de consultas → pedido por WhatsApp.
