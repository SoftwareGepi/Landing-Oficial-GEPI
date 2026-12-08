# Especificación Funcional — Secciones 3 (Problema) y 4 (Servicios): Dirección "Estudio Suizo"

**ID:** `003-estudio-suizo-problema-servicios`  
**Estado:** Aprobada para Planificación  
**Sistema de diseño normativo:** `DESIGN.md` ("GEPI Software — Estudio Suizo", v1.0.0)  
**Gobernanza:** `docs/constitucion.md` y `docs/AGENTS.md`

---

## 1. Contexto y Objetivo

La landing page corporativa B2B de **GEPI Software** se construye en español como un conjunto de 9 secciones modulares independientes desarrolladas en paralelo por un equipo de 3 desarrolladores.

Tras descartar las exploraciones previas, el proyecto adopta la dirección visual **"Estudio Suizo"** definida en `DESIGN.md`: diseño editorial de precisión, 90% monocromo con acento Cianotipo dual calibrado para accesibilidad WCAG AAA, retícula estructurada por filetes reales de `1px` y pruebas visuales construidas como micro-interfaces reales en lugar de ilustraciones decorativas.

El objetivo de esta especificación es definir el comportamiento observable, la estructura de contenido y las garantías de calidad de dos módulos independientes:
- **Sección 3 (`#problema`) — Diagnóstico Operativo:** expone los cuellos de botella operativos B2B sobre superficie clara de papel técnico (`#F7F7F5`) y permite contrastar en vivo el antes y el después operativo.
- **Sección 4 (`#servicios`) — Capacidades de Ingeniería:** presenta los tres pilares de servicio de GEPI Software sobre superficie oscura de carbón arquitectónico (`#141413`) mediante un índice editorial interactivo con micro-interfaces demostrables.

La continuidad narrativa y visual entre ambas secciones se logra únicamente mediante inversión tonal (`#F7F7F5` → `#141413`), sin estado compartido, sin acoplamiento de estilos ni dependencias directas entre módulos.

---

## 2. Usuarios

- **U1 — Decisor B2B (Dirección de Operaciones, Gerencia de Tecnología, Fundador/a):** evalúa en celular, tablet o escritorio si GEPI Software entiende sus cuellos de botella reales y si tiene rigor técnico para construir software operativo a medida, integraciones y portales B2B.
- **U2 — Visitante con requerimientos de accesibilidad o sensibilidad al movimiento:** recorre e interactúa con ambas secciones mediante teclado, lector de pantalla, zoom de texto al 200%, modo de alto contraste del sistema (Forced Colors) o preferencia `prefers-reduced-motion`.
- **U3 — Desarrollador integrador del equipo GEPI:** monta `#problema` y `#servicios` dentro de la landing completa en paralelo con las secciones 1, 2 y 5–9 sin conflictos de estilos, estado ni jerarquía documental.

---

## 3. Historias de Usuario

- **HU-01 (Contraste operativo inmediato):** Como decisor B2B, quiero alternar entre la operación fragmentada actual y la operación unificada con GEPI sobre un artefacto reconocible para comprender en segundos el impacto práctico antes de leer el detalle técnico.
- **HU-02 (Identificación de dolores concretos):** Como decisor B2B, quiero revisar los 3 dolores operativos clave con su síntoma, un impacto ilustrativo claramente rotulado como referencia y su estado operativo para validar si coinciden con la realidad de mi empresa.
- **HU-03 (Exploración de capacidades sin fricción):** Como decisor B2B, quiero ver la primera capacidad de GEPI ya desplegada al llegar a la sección de servicios y alternar entre las 3 bandas del índice editorial para inspeccionar cómo se materializa cada servicio sin saturar la pantalla.
- **HU-04 (Prueba interactiva de rigor técnico):** Como gerente de tecnología u operaciones, quiero interactuar con cada micro-interfaz de servicio (ajustar permisos en una matriz RBAC, probar una respuesta de webhook en un inspector JSON y filtrar pedidos/registros en un portal de clientes) para comprobar solvencia de producto real en lugar de promesas genéricas.
- **HU-05 (Accesibilidad y control del movimiento):** Como visitante que navega por teclado, usa lector de pantalla, amplía el texto al 200% o prefiere movimiento reducido, quiero operar el conmutador, el acordeón y todas las micro-interfaces sin trampas de foco, texto recortado ni animaciones molestas.
- **HU-06 (Integración modular limpia):** Como desarrollador integrador, quiero consumir `#problema` y `#servicios` como dos módulos completamente aislados alimentados por una fuente de datos B2B compartida de solo lectura para ensamblar la landing sin efectos colaterales sobre otras secciones.

---

## 4. Requisitos Funcionales (Notación EARS)

### 4.1 Aislamiento Modular, Datos y Jerarquía Semántica

- **RF-01:** El sistema debe exponer la Sección 3 (`#problema`) y la Sección 4 (`#servicios`) como dos módulos autocontenidos e independientes, sin estado interno compartido ni dependencias mutuas entre ellos.
- **RF-02:** El sistema debe alimentar todo el copy, los dolores operativos, los estados del artefacto comparativo, las 3 bandas de servicios y los datos iniciales de las micro-interfaces desde una fuente de datos B2B tipada de solo lectura compartida, sin textos de negocio embebidos en las vistas.
- **RF-03:** El sistema debe emplear encabezados `H2` para el título principal de cada sección y `H3` para sus subunidades (dolores operativos y títulos de bandas de servicio), reservando el encabezado `H1` exclusivamente para la portada de la landing.
- **RF-04:** El sistema debe mantener la continuidad visual entre `#problema` y `#servicios` únicamente mediante la inversión tonal de superficie (`#F7F7F5` hacia `#141413`) definida en `DESIGN.md`, sin conectores gráficos compartidos ni solapamiento de capas entre secciones.

### 4.2 Sección 3 — Problema / Diagnóstico Operativo (`#problema`)

- **RF-05:** El sistema debe presentar la Sección 3 sobre superficie clara (`#F7F7F5`) con un encabezado editorial `H2` de gran presencia tipográfica y sin *kicker* o *eyebrow* repetitivo encima del titular.
- **RF-06:** El sistema debe mostrar el escenario interactivo **"Operación actual vs. Con GEPI"** compuesto por un conmutador mecánico de dos estados ("Operación actual" y "Con GEPI") acoplado a un artefacto operativo en vivo construido con controles e indicadores reales.
- **RF-07:** Cuando el usuario active el conmutador mediante clic, toque o teclado (`Enter`, `Space` o flechas en patrón `tablist`, o activación directa con `aria-pressed`), el sistema debe actualizar en vivo el artefacto operativo alternando entre:
  - **Estado "Operación actual":** visualización reconocible de operación fragmentada (planillas paralelas sin sincronizar, órdenes trabadas en espera manual y reporte gerencial desfasado con alertas de inconsistencia).
  - **Estado "Con GEPI":** visualización de operación unificada y sincronizada con estados claros, trazabilidad consistente y métricas tabulares alineadas.
- **RF-08:** Cuando el estado del artefacto operativo cambie mediante el conmutador, el sistema debe anunciar o exponer de forma accesible el estado activo para tecnologías de asistencia y conservar la estabilidad vertical del bloque para evitar saltos bruscos de lectura.
- **RF-09:** El sistema debe mostrar una grilla estructural tabular delimitada por líneas estructurales reales de `1px` (`#DCDCD6`) con exactamente **3 dolores operativos**, donde cada celda presente:
  - Título del dolor en `H3` sin etiquetas numeradas diminutas (prohibido `01/03`, `02/03`, etc.) ni bordes laterales coloreados.
  - Descripción del síntoma operativo concreto.
  - Impacto ilustrativo rotulado explícitamente como referencia ilustrativa (sin presentarse como métrica comercial auditada).
  - Micro-estado operativo en formato de interfaz real con tipografía monoespaciada tabular, sin diagramas ni íconos SVG decorativos.
- **RF-10:** Mientras el usuario visualice la Sección 3 en pantallas angostas (desde `320px`), el sistema debe apilar la grilla estructural de 3 dolores en una columna legible manteniendo las divisiones de `1px`, y escalar a disposición tabular multi-columna en escritorios sin desbordamiento horizontal.

### 4.3 Sección 4 — Servicios / Capacidades (`#servicios`)

- **RF-11:** El sistema debe presentar la Sección 4 sobre superficie oscura (`#141413`) con un encabezado `H2` sobrio que emplee el acento Cianotipo claro (`#A9C1DA`) de forma contenida y sin *kicker* repetitivo.
- **RF-12:** El sistema debe estructurar los servicios como un **Índice Editorial Full-Width** de 3 bandas horizontales delimitadas por líneas de `1px` (`#2E2E2B`):
  1. **Software Operativo a Medida**
  2. **Automatización e Integración de Sistemas**
  3. **Tableros y Portales B2B**
- **RF-13:** Al renderizarse inicialmente la Sección 4, el sistema debe presentar la primera banda ("Software Operativo a Medida") expandida por defecto y las dos bandas restantes colapsadas, garantizando visibilidad inmediata de la propuesta de valor.
- **RF-14:** Cuando el usuario active el disparador de una banda colapsada mediante clic, toque o teclado (`Enter` o `Space`), el sistema debe expandir dicha banda y colapsar simultáneamente la banda que se encontraba abierta.
- **RF-15:** Cuando el usuario active el disparador de la banda actualmente expandida mediante clic, toque o teclado (`Enter` o `Space`), el sistema debe colapsar dicha banda dejando visible el índice compacto de las 3 cabeceras.
- **RF-16:** El sistema debe asociar cada cabecera de banda de servicio a un control de botón accesible con `aria-expanded` sincronizado con su estado real y `aria-controls` vinculado al identificador único de su panel de contenido, manteniendo cada título en `H3`.
- **RF-17:** Mientras la banda **"Software Operativo a Medida"** esté expandida, el sistema debe mostrar su propuesta de valor junto a una micro-UI interactiva de **Matriz de permisos RBAC** (roles operativos frente a permisos/módulos concretos) donde el usuario pueda activar o desactivar permisos mediante clic, toque o teclado con retroalimentación visual y semántica inmediata del cambio de estado.
- **RF-18:** Mientras la banda **"Automatización e Integración de Sistemas"** esté expandida, el sistema debe mostrar su propuesta de valor junto a una micro-UI de **Inspector JSON** con un botón **"Probar webhook"** que, al activarse, simule una ejecución en vivo (transición breve de estado de envío a respuesta simulada con código de estado, latencia ilustrativa y payload JSON estructurado legible y claramente indicado como simulación).
- **RF-19:** Mientras la banda **"Tableros y Portales B2B"** esté expandida, el sistema debe mostrar su propuesta de valor junto a una micro-UI de **Portal de clientes filtrable por estado** que permita filtrar en vivo un conjunto de registros operativos ilustrativos mediante controles de filtro accesibles (incluyendo opción para ver todos los estados) y reflejar el conteo tabular actualizado de resultados visibles.
- **RF-20:** Si alguna sección incluye un CTA principal o marco protagonista, el sistema debe reservar la firma geométrica del bisel diagonal de 45° exclusivamente a un único elemento protagonista por vista según `DESIGN.md`, sin repetir el bisel en controles secundarios.

---

## 5. Requisitos No Funcionales

- **RNF-01 (Contraste y Accesibilidad WCAG 2.1 AA/AAA):** Todos los pares de texto y controles interactivos deben cumplir al menos WCAG 2.1 AA y respetar la calibración AAA definida en `DESIGN.md` en ambas polaridades (clara `#F7F7F5` y oscura `#141413`), manteniendo foco visible nítido en navegación por teclado y plena legibilidad en modo **Forced Colors** (alto contraste del sistema operativo).
- **RNF-02 (Responsive Mobile-First y Zoom al 200%):** Ambas secciones deben operar sin desbordamiento horizontal ni pérdida de contenido desde `320px` hasta pantallas ultrawide (`>= 1920px`), incluso con zoom de texto y navegador al `200%`, ajustando correctamente cadenas técnicas largas sin espacios (por ejemplo claves, URLs o valores dentro del Inspector JSON y tablas).
- **RNF-03 (Rendimiento y Core Web Vitals):** Ambas secciones deben preservar `CLS < 0.1` en carga inicial y durante las interacciones (conmutador, acordeón y micro-UIs), y limitar todas las animaciones a propiedades amigables con GPU (`transform` y `opacity`), evitando transiciones costosas de layout o `filter: blur()` animado.
- **RNF-04 (Movimiento Reducido Dinámico):** El sistema debe escuchar y respetar dinámicamente `prefers-reduced-motion: reduce`; mientras esté activo, debe desactivar las transiciones de recorrido/desplazamiento y cualquier scroll suavizado, conservando cambios de estado claros e instantáneos.
- **RNF-05 (Conformidad Estricta con `DESIGN.md` y Anti-AI Slop):** Ambas secciones deben consumir exclusivamente los tokens de color, tipografía (`Archivo`, `IBM Plex Sans` con piso mínimo de `16px` y medida `45ch`–`75ch`, `IBM Plex Mono` con `tabular-nums`), radios (`0px`, `2px`, `6px`, `10px`) y física mecánica seca (`cubic-bezier(0.16, 1, 0.3, 1)`) de `DESIGN.md`. Quedan prohibidos `Space Grotesk`, `Inter`, fondos de grilla con `linear-gradient`, sombras difusas decorativas, *kickers* repetitivos, bordes laterales coloreados (`side-tab`), numeraciones diminutas (`01/03`), rebotes elásticos y diagramas SVG hechos a mano.
- **RNF-06 (Honestidad de Datos B2B):** Toda cifra de impacto, latencia de webhook o registro del portal de clientes debe presentarse como ejemplo operativo ilustrativo de referencia, evitando afirmaciones comerciales no verificadas, logos de clientes ficticios o testimonios inventados.
- **RNF-07 (Idioma y Convenciones del Repositorio):** Toda la interfaz visible, etiquetas accesibles y documentación deben estar en español claro para audiencia B2B; todo identificador técnico de código, tipos y commits debe permanecer en inglés técnico según `docs/constitucion.md`.

---

## 6. Casos Límite

- **CL-01 — Viewport mínimo (`320px`) con zoom al `200%`:** El conmutador de Sección 3, la grilla de 3 dolores, la matriz RBAC, el inspector JSON y la tabla/lista del portal B2B no deben generar scroll horizontal de página completa; los contenedores de datos tabulares o código deben hacer envoltura limpia de palabras largas o contención local accesible por teclado.
- **CL-02 — Palabras o tokens técnicos largos sin espacios:** URLs de webhook, identificadores de evento o cadenas JSON largas deben cortarse o envolverse sin romper la alineación de la banda ni invadir bordes de `1px`.
- **CL-03 — Modo Forced Colors (Windows High Contrast):** Los bordes de `1px`, el estado seleccionado del conmutador, los permisos activos/inactivos de la matriz RBAC, el filtro activo del portal y el estado de foco de teclado deben seguir distinguiéndose claramente aun cuando el sistema sobrescriba los colores de fondo y texto.
- **CL-04 — Activación rápida y repetida del botón "Probar webhook":** Si el usuario pulsa reiteradamente "Probar webhook" mientras una simulación está en curso, el sistema debe evitar estados inconsistentes, duplicados de respuesta o condiciones de carrera, dejando siempre un estado final limpio y determinista.
- **CL-05 — Cambio de banda del acordeón durante una simulación o edición:** Si el usuario edita la matriz RBAC, prueba el webhook o aplica un filtro en el portal y luego cambia a otra banda y regresa, el comportamiento de estado local debe ser predecible y sin errores de renderizado ni pérdida de foco accesible.
- **CL-06 — Colapso total del acordeón:** Si el usuario colapsa la única banda abierta en Sección 4, las 3 cabeceras deben mantenerse estables, alineadas y accesibles sin dejar regiones vacías rotas ni saltos de layout anómalos.
- **CL-07 — Filtro del portal de clientes sin coincidencias o con cambio rápido de estado:** Si los datos filtrados produjeran 0 resultados (ante futura edición de datos), el portal debe mostrar un estado vacío claro con opción para restablecer a "Todos" sin romper la estructura de la micro-UI.
- **CL-08 — Cambio dinámico de `prefers-reduced-motion` en sesión abierta:** Si el usuario activa o desactiva la preferencia de movimiento reducido del sistema operativo mientras visualiza la página, las secciones deben adaptarse en caliente sin requerir recarga.
- **CL-09 — Montaje aislado o en orden distinto por terceros:** Cada sección debe funcionar correctamente tanto en una vista previa conjunta como montada de forma individual dentro de la landing completa junto a las secciones 1, 2 y 5–9 sin colisiones de IDs ARIA ni herencia de estilos externos.

---

## 7. Fuera de Alcance

- Diseño o implementación de la portada (`H1`, Sección 1), Sección 2 y Secciones 5 a 9 (casos, proceso, contacto, footer, navegación global).
- Integración con APIs reales, envío real de webhooks a servidores externos, autenticación o persistencia en base de datos de cambios realizados en la matriz RBAC o el portal B2B.
- Redacción de copy comercial definitivo, publicación de precios, incorporación de testimonios reales o inserción del logo definitivo de GEPI Software (pendientes de entrega de negocio).
- Formularios de contacto reales, agendas embebidas o integración con CRM comercial.
- Instalación de librerías externas de UI, animaciones o íconos no justificadas y aprobadas previamente en la fase de Plan.

---

## 8. Criterios de Finalización Verificables

El trabajo derivado de esta especificación solo podrá darse por completado cuando se verifiquen objetivamente todos los criterios siguientes:

1. **Compilación y tipos limpios:** `npx tsc --noEmit` finaliza con código de salida `0` en modo estricto y sin uso de `any`.
2. **Build de producción limpia:** `npm run build` finaliza con código de salida `0` sin errores ni advertencias bloqueantes de empaquetado.
3. **Verificación funcional completa:**
   - En `#problema`, el conmutador alterna en vivo el artefacto operativo ("Operación actual" ↔ "Con GEPI") por clic, toque y teclado, y se renderizan los 3 dolores en grilla tabular de `1px` con impacto ilustrativo rotulado y micro-estado HTML real.
   - En `#servicios`, la primera banda inicia abierta, el acordeón abre/cierra correctamente por clic y teclado (`Enter`/`Space`) con `aria-expanded` y `aria-controls` válidos, y las 3 micro-UIs (Matriz RBAC interactiva, Inspector JSON con "Probar webhook" simulado y Portal B2B filtrable por estado) responden sin errores.
4. **Auditoría de diseño y contraste sin bloqueantes:** Cero incumplimientos contra `DESIGN.md` (tipografías exactas, paleta dual WCAG AA/AAA, bordes reales de `1px`, ausencia total de elementos prohibidos en `Do's and Don'ts`, único bisel 45° si aplica).
5. **Validación responsive, accesibilidad y movimiento:** Comprobación explícita en `320px`, tablet y escritorio (incluyendo zoom al `200%`), navegación completa por teclado, modo Forced Colors y `prefers-reduced-motion: reduce` dinámico, manteniendo `CLS < 0.1`.
6. **Paquete listo para integración por terceros:** `#problema` y `#servicios` pueden importarse y montarse de forma independiente consumiendo únicamente la fuente de datos B2B compartida de solo lectura y los tokens globales, sin estilos globales invasivos ni acoplamiento entre sí.
