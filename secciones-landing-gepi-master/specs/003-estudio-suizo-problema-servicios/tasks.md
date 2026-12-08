# Plan de Tareas Atómicas — Secciones 3 (Problema) y 4 (Servicios): Dirección "Estudio Suizo"

**ID:** `003-estudio-suizo-problema-servicios`  
**Basado en:** `spec.md`, `plan.md` y `DESIGN.md`  
**Regla de ejecución (`docs/AGENTS.md` §6):** Ejecutar **una sola tarea a la vez**, validar su línea `"Hecho cuando:"`, marcar `[x]` y detenerse antes de continuar.

---

## Fase 1 — Dependencias, Tipografía y Tokens Globales

- [x] **T-01 — Instalar dependencias de movimiento y cargar Google Fonts de Estudio Suizo**
  - **Cubre:** `RNF-03`, `RNF-05`
  - **Archivos:** `package.json`, `package-lock.json`, `index.html`
  - **Alcance:** Instalar `gsap`, `@gsap/react` y `lenis` según lo justificado en `plan.md` §3.1. Cargar en `index.html` los enlaces `preconnect` y la hoja de Google Fonts para `Archivo` (600, 700), `IBM Plex Sans` (400, 500, 600) e `IBM Plex Mono` (400, 500) con `display=swap`, verificando ausencia total de `Space Grotesk` o `Inter`.
  - **Hecho cuando:** `package.json` registra `gsap`, `@gsap/react` y `lenis`, `index.html` carga exclusivamente `Archivo`, `IBM Plex Sans` e `IBM Plex Mono`, y `npx tsc --noEmit` + `npm run build` terminan con código `0`.

- [x] **T-02 — Definir tokens globales de Estudio Suizo y mapear tema Tailwind**
  - **Cubre:** `RF-04`, `RF-20`, `RNF-01`, `RNF-04`, `RNF-05`, `CL-03`
  - **Archivos:** `src/styles/tokens.css` (crear), `tailwind.config.ts` (modificar), `src/index.css` (modificar)
  - **Alcance:** Crear `src/styles/tokens.css` con las variables CSS de `DESIGN.md` en canales RGB exactos (superficie clara `#F7F7F5`–`#123A63` y oscura `#141413`–`#A9C1DA`), stacks tipográficos, radios (`0px`, `2px`, `6px`, `10px`), espaciados y curva mecánica `--ease-mechanical: cubic-bezier(0.16, 1, 0.3, 1)`. Mapear exclusivamente estos tokens en `tailwind.config.ts` (eliminando tokens obsoletos). Importar `./styles/tokens.css` en `src/index.css`, configurar tipografía base (`>= 16px`, `tabular-nums`), soporte `forced-colors`, utilidad acotada para el único bisel diagonal de 45° (`clip-path: polygon(...)`) y desactivación global de transiciones bajo `prefers-reduced-motion: reduce`.
  - **Hecho cuando:** `npx @google/design.md lint DESIGN.md` (o auditoría de correspondencia 1:1 con `DESIGN.md`) confirma paridad de tokens, `npx tsc --noEmit` y `npm run build` terminan con código `0`, y `npx impeccable detect src/` reporta `0` errores bloqueantes en estilos base.

---

## Fase 2 — Modelo de Datos B2B de Solo Lectura

- [x] **T-03 — Crear el modelo de datos tipado compartido y desacoplado de la UI**
  - **Cubre:** `RF-02`, `RF-09`, `RF-12`, `RF-17`, `RF-18`, `RF-19`, `RNF-06`, `RNF-07`
  - **Archivos:** `src/data/problemServices.ts` (crear)
  - **Alcance:** Definir interfaces `readonly` estrictas en inglés técnico (cero `any`) y exportar objetos inmutables con todo el contenido en español para ambas secciones: titular `H2` y estados comparativos ("Operación actual" vs. "Con GEPI") de Sección 3; 3 dolores operativos con síntoma concreto, impacto ilustrativo rotulado explícitamente como referencia y micro-estado operativo; titular `H2` y 3 bandas de Sección 4 junto a seeds de datos iniciales para la Matriz RBAC, el Inspector JSON/webhook (rotulado como simulación) y el Portal de clientes filtrable por estado.
  - **Hecho cuando:** `src/data/problemServices.ts` compila sin warnings bajo modo estricto, no contiene `any` ni afirmaciones comerciales no verificadas, y `npx tsc --noEmit` + `npm run build` terminan con código `0`.

---

## Fase 3 — Módulo Autocontenido Sección 3 (`src/sections/problem/`, `#problema`)

> **Aislamiento estricto:** Las tareas `T-04` a `T-06` operan únicamente dentro de `src/sections/problem/` consumiendo `src/data/problemServices.ts` y tokens globales. No modifican `src/sections/services/` ni `src/App.tsx`.

- [x] **T-04 — Construir estructura mobile-first de Sección 3 y grilla tabular de `1px` (`PainPointsGrid`)**
  - **Cubre:** `RF-01`, `RF-03`, `RF-04`, `RF-05`, `RF-09`, `RF-10`, `RNF-01`, `RNF-02`, `RNF-05`, `RNF-06`, `CL-01`, `CL-03`, `CL-09`
  - **Archivos:** `src/sections/problem/index.ts` (crear), `src/sections/problem/ProblemSection.tsx` (crear), `src/sections/problem/components/PainPointsGrid.tsx` (crear)
  - **Alcance:** Crear `<section id="problema">` sobre superficie clara `paper` (`#F7F7F5`) con titular editorial `H2` en `Archivo` (sin *kicker* repetitivo encima) y props opcionales (`data`, `id`) para integración externa. Implementar `PainPointsGrid` como grilla estructural mobile-first delimitada únicamente por filetes reales de `1px` (`hairline-light`), 1 columna desde `320px` y 3 columnas en escritorio, con cada dolor en `H3`, síntoma, etiqueta explícita de impacto ilustrativo de referencia y micro-estado HTML/Tailwind en `IBM Plex Mono` (`tabular-nums`), sin numeraciones `01/03`, sin *side-tabs*, sin sombras difusas ni SVGs decorativos.
  - **Hecho cuando:** `npx tsc --noEmit`, `npm run build` y `npx impeccable detect src/sections/problem/` pasan sin errores ni hallazgos bloqueantes, y los 3 dolores se renderizan con filetes reales de `1px` sin desbordes desde `320px`.

- [x] **T-05 — Implementar conmutador accesible "Operación actual vs. Con GEPI" y artefacto operativo en vivo**
  - **Cubre:** `RF-06`, `RF-07`, `RF-08`, `RF-20`, `RNF-01`, `RNF-02`, `RNF-03`, `RNF-05`, `RNF-06`, `CL-01`, `CL-02`, `CL-03`, `CL-09`
  - **Archivos:** `src/sections/problem/components/ComparisonToggle.tsx` (crear), `src/sections/problem/components/OperationalArtifact.tsx` (crear), `src/sections/problem/ProblemSection.tsx` (modificar)
  - **Alcance:** Construir `ComparisonToggle` con patrón accesible (`role="tablist"` con navegación por flechas `ArrowLeft`/`ArrowRight`/`Home`/`End`, `Enter`/`Space`, foco visible y soporte Forced Colors, usando `useId()` para evitar colisiones). Construir `OperationalArtifact` en HTML/Tailwind puro (cero SVG artesanal) que transforme en vivo planillas paralelas/órdenes trabadas/reporte desfasado en operación unificada sincronizada con métricas `tabular-nums`, altura mínima estable para garantizar `CLS < 0.1`, anuncio `aria-live="polite"`, envoltura segura de cadenas largas y aplicación del único bisel diagonal de 45° en el marco/CTA protagonista de la vista. Integrar ambos componentes en `ProblemSection.tsx`.
  - **Hecho cuando:** El conmutador alterna ambos escenarios por clic, toque y teclado anunciando el cambio accesiblemente, sin saltos de layout ni desbordamiento al `200%` desde `320px`, y pasan `npx tsc --noEmit`, `npm run build` y `npx impeccable detect src/sections/problem/`.

- [x] **T-06 — Incorporar animaciones mecánicas GPU-friendly (`GSAP` + `Flip`) y fallback `prefers-reduced-motion` en Sección 3**
  - **Cubre:** `RF-07`, `RNF-03`, `RNF-04`, `RNF-05`, `CL-08`
  - **Archivos:** `src/sections/problem/ProblemSection.tsx` (modificar), `src/sections/problem/components/OperationalArtifact.tsx` (modificar)
  - **Alcance:** Integrar `useGSAP(..., { scope: sectionRef })` con `gsap.matchMedia()` bajo la condición exacta `'(min-width: 1024px) and (prefers-reduced-motion: no-preference)'` para revelados mecánicos secos (`transform`/`opacity`, curva `cubic-bezier(0.16, 1, 0.3, 1)` / `power3.out`, sin `ScrollTrigger.matchMedia`). Aplicar transición mecánica GPU-friendly (`gsap/Flip` o `transform`/`opacity`) al conmutar el artefacto operativo sin animar `filter: blur()`, `width`, `height`, `top` ni `box-shadow`, y asegurar degradación instantánea dinámica al activar `prefers-reduced-motion: reduce`.
  - **Hecho cuando:** Las animaciones solo corren en `>= 1024px` sin movimiento reducido, se revierten limpiamente al desmontar o al activar `prefers-reduced-motion: reduce` en vivo, no animan propiedades prohibidas, y pasan `npx tsc --noEmit`, `npm run build` y `npx impeccable detect src/sections/problem/`.

---

## Fase 4 — Módulo Autocontenido Sección 4 (`src/sections/services/`, `#servicios`)

> **Aislamiento estricto:** Las tareas `T-07` a `T-10` operan únicamente dentro de `src/sections/services/` consumiendo `src/data/problemServices.ts` y tokens globales. No modifican `src/sections/problem/` ni `src/App.tsx`.

- [x] **T-07 — Construir estructura mobile-first de Sección 4 sobre `#141413` y acordeón CSS `grid-template-rows`**
  - **Cubre:** `RF-01`, `RF-03`, `RF-04`, `RF-11`, `RF-12`, `RF-13`, `RF-14`, `RF-15`, `RF-16`, `RF-20`, `RNF-01`, `RNF-02`, `RNF-03`, `RNF-04`, `RNF-05`, `CL-03`, `CL-06`, `CL-08`, `CL-09`
  - **Archivos:** `src/sections/services/index.ts` (crear), `src/sections/services/ServicesSection.tsx` (crear), `src/sections/services/components/ServiceBand.tsx` (crear)
  - **Alcance:** Crear `<section id="servicios">` sobre superficie oscura `carbon` (`#141413`) con titular `H2` sobrio y acento `accent-dark` (`#A9C1DA`) sin *kicker* repetitivo, e índice editorial full-width de 3 bandas delimitadas por líneas de `1px` (`#2E2E2B`). Implementar `ServiceBand` con botón accesible en `H3` (`aria-expanded`, `aria-controls` con `useId()`, operable con `Enter`/`Space`), primera banda abierta por defecto, colapso mutuo al abrir otra banda y colapso total al reactivar la abierta. Resolver la apertura con CSS nativo (`grid-template-rows: 0fr -> 1fr`, `cubic-bezier(0.16, 1, 0.3, 1)`), disparar `ScrollTrigger.refresh()` solo al completar `transitionend` de `grid-template-rows` (o en `requestAnimationFrame` cuando `prefers-reduced-motion: reduce` anula la transición) y envolver revelados de escritorio en `useGSAP` + `gsap.matchMedia()`.
  - **Hecho cuando:** Las 3 bandas abren/cierran por clic y teclado con `aria-expanded`/`aria-controls` sincronizados, la banda 1 inicia abierta, `ScrollTrigger.refresh()` se dispara únicamente al terminar el cambio de altura, y pasan `npx tsc --noEmit`, `npm run build` y `npx impeccable detect src/sections/services/`.

- [x] **T-08 — Implementar Micro-UI 1: Matriz de permisos RBAC editable (`RbacMatrixWidget`)**
  - **Cubre:** `RF-17`, `RNF-01`, `RNF-02`, `RNF-05`, `CL-01`, `CL-03`, `CL-05`
  - **Archivos:** `src/sections/services/components/RbacMatrixWidget.tsx` (crear), `src/sections/services/ServicesSection.tsx` (modificar)
  - **Alcance:** Construir la matriz interactiva de roles operativos vs. permisos en HTML semántico + Tailwind sobre `carbon-elevated` (`#1C1C1A`) con bordes `1px` (`#2E2E2B`). Cada celda de permiso es un botón accesible con `aria-pressed`, `aria-label` descriptivo en español, foco visible de alto contraste y soporte Forced Colors, acompañado de un resumen tabular (`IBM Plex Mono`, `tabular-nums`) de permisos activos y contención horizontal local en `320px`/zoom `200%`. Conectar en la banda 1 ("Software Operativo a Medida").
  - **Hecho cuando:** Cada permiso se activa/desactiva por clic, toque y teclado actualizando el conteo tabular y conservando estado coherente al alternar bandas, sin desborde horizontal desde `320px`, y pasan `npx tsc --noEmit`, `npm run build` y `npx impeccable detect src/sections/services/`.

- [x] **T-09 — Implementar Micro-UI 2: Inspector JSON con simulación "Probar webhook" (`WebhookInspectorWidget`)**
  - **Cubre:** `RF-18`, `RNF-01`, `RNF-02`, `RNF-05`, `RNF-06`, `CL-01`, `CL-02`, `CL-04`, `CL-05`
  - **Archivos:** `src/sections/services/components/WebhookInspectorWidget.tsx` (crear), `src/sections/services/ServicesSection.tsx` (modificar)
  - **Alcance:** Construir el Inspector JSON en `IBM Plex Mono` con código de estado, latencia ilustrativa y payload estructurado (envoltura segura de URLs y claves largas sin romper bordes de `1px`), rotulado explícitamente como simulación local. Implementar el botón **"Probar webhook"** con transición determinista (`idle` → `sending` → `success`), cancelación segura de timers ante clics repetidos o desmontaje (`CL-04`) y anuncio accesible `aria-live="polite"` de la respuesta simulada. Conectar en la banda 2 ("Automatización e Integración de Sistemas").
  - **Hecho cuando:** Pulsar "Probar webhook" (incluso repetidamente) simula una respuesta limpia y determinista anunciada en `aria-live`, las cadenas/URLs largas no desbordan a `320px` + zoom `200%`, y pasan `npx tsc --noEmit`, `npm run build` y `npx impeccable detect src/sections/services/`.

- [x] **T-10 — Implementar Micro-UI 3: Portal de clientes filtrable por estado (`ClientPortalWidget`)**
  - **Cubre:** `RF-19`, `RNF-01`, `RNF-02`, `RNF-05`, `RNF-06`, `CL-01`, `CL-03`, `CL-05`, `CL-07`
  - **Archivos:** `src/sections/services/components/ClientPortalWidget.tsx` (crear), `src/sections/services/ServicesSection.tsx` (modificar)
  - **Alcance:** Construir el portal B2B de registros operativos ilustrativos con grupo de botones de filtro accesibles (`aria-pressed`) por estado (incluyendo "Todos"), conteo tabular en vivo (`IBM Plex Mono`, `tabular-nums`), envoltura limpia en móvil/zoom `200%` y estado vacío explícito con botón de restablecimiento a "Todos" (`CL-07`). Conectar en la banda 3 ("Tableros y Portales B2B").
  - **Hecho cuando:** Filtrar por cada estado actualiza la lista y el contador tabular de forma instantánea y accesible por teclado, existe manejo limpio de 0 resultados, y pasan `npx tsc --noEmit`, `npm run build` y `npx impeccable detect src/sections/services/`.

---

## Fase 5 — Integración Raíz, Auditoría Impeccable y Documentación para Integrador

- [x] **T-11 — Implementar envoltorio demo en `src/App.tsx` con instancia única de `Lenis` + `gsap.ticker`**
  - **Cubre:** `RF-01`, `RF-04`, `RNF-03`, `RNF-04`, `CL-08`, `CL-09`
  - **Archivos:** `src/App.tsx` (modificar)
  - **Alcance:** Configurar en `src/App.tsx` el registro único de `ScrollTrigger` y la instancia única de `Lenis` sincronizada con `lenis.on('scroll', ScrollTrigger.update)`, `gsap.ticker.add(onTick)` y `gsap.ticker.lagSmoothing(0)`. Suscribirse a `window.matchMedia('(prefers-reduced-motion: reduce)')` para omitir o destruir `Lenis` dinámicamente cuando el usuario active movimiento reducido (`CL-08`). Montar `<ProblemSection />` y `<ServicesSection />` dentro de `<main>` sin estado compartido ni estilos puente entre ambos módulos.
  - **Hecho cuando:** `Lenis` existe en una única instancia controlada en `src/App.tsx`, se desactiva en caliente ante `prefers-reduced-motion: reduce`, ambas secciones se renderizan con continuidad únicamente por inversión tonal (`#F7F7F5` → `#141413`), y pasan `npx tsc --noEmit`, `npm run build` y `npx impeccable detect src/`.

- [x] **T-12 — Auditoría integral con Impeccable (`detect`, `polish`, `harden`) y verificación responsive/a11y**
  - **Cubre:** `RF-01`–`RF-20`, `RNF-01`–`RNF-07`, `CL-01`–`CL-09`
  - **Archivos:** Ajustes acotados en `src/styles/tokens.css`, `src/sections/problem/*`, `src/sections/services/*` o `src/App.tsx` (solo si la auditoría detecta hallazgos)
  - **Alcance:** Ejecutar la compuerta `npx impeccable detect` sobre `src/` y sobre el servidor local en ejecución (`npm run dev` / `npm run preview`). Aplicar pases de `polish` (alineación óptica, ritmo tipográfico, fidelidad a `DESIGN.md`) y `harden` (resiliencia en `320px` a ultrawide, zoom `200%`, cadenas largas sin espacios, Forced Colors, navegación 100% teclado, `CLS < 0.1`, `prefers-reduced-motion` dinámico y montaje aislado de cada sección por separado).
  - **Hecho cuando:** `npx impeccable detect` (código y servidor local) reporta `0` hallazgos bloqueantes de diseño/contraste/anti-AI slop, todos los casos `CL-01` a `CL-09` quedan verificados y `npx tsc --noEmit` + `npm run build` terminan con código `0`.

- [x] **T-13 — Redactar guía de integración `INTEGRACION.md` y cierre de entregable**
  - **Cubre:** `RF-01`, `RF-02`, `RF-04`, `CL-09`
  - **Archivos:** `INTEGRACION.md` (crear)
  - **Alcance:** Redactar `INTEGRACION.md` en la raíz con instrucciones concisas y copiables para el desarrollador integrador de la landing de 9 secciones: dependencias (`gsap`, `@gsap/react`, `lenis`), enlace exacto de Google Fonts (`Archivo`, `IBM Plex Sans`, `IBM Plex Mono`), importación de `src/styles/tokens.css` y extensión de `tailwind.config.ts`, regla obligatoria de instancia única de `Lenis` en la raíz (con snippet de apagado ante `prefers-reduced-motion`), importación y props opcionales de `<ProblemSection />` y `<ServicesSection />`, anclas `#problema` / `#servicios` y checklist de verificación post-integración.
  - **Hecho cuando:** `INTEGRACION.md` cubre los 6 puntos de integración sin ambigüedades, y la verificación final (`npx tsc --noEmit`, `npm run build` y `npx impeccable detect src/`) finaliza en verde con el paquete listo para integración por terceros.
