# Plan Técnico — Secciones 3 (Problema) y 4 (Servicios): Dirección "Estudio Suizo"

**ID:** `003-estudio-suizo-problema-servicios`  
**Basado en:** `specs/003-estudio-suizo-problema-servicios/spec.md`  
**Sistema de diseño normativo:** `DESIGN.md` ("GEPI Software — Estudio Suizo", v1.0.0)  
**Gobernanza:** `docs/constitucion.md` y `docs/AGENTS.md`

---

## 1. Arquitectura General y Contrato de Integración

La solución organiza las Secciones 3 (`#problema`) y 4 (`#servicios`) como **dos módulos de UI completamente desacoplados** que comparten únicamente:
1. Tokens visuales globales (`src/styles/tokens.css` expuestos mediante `tailwind.config.ts`).
2. Una fuente de datos B2B tipada de solo lectura (`src/data/problemServices.ts`).

No existe estado compartido entre `#problema` y `#servicios`, ni hojas de estilo globales por sección, ni dependencias cruzadas entre carpetas. La transición visual entre secciones ocurre exclusivamente por inversión tonal (`#F7F7F5` → `#141413`). Cualquier otro integrante del equipo puede importar `<ProblemSection />` y `<ServicesSection />` por separado dentro de la landing completa de 9 secciones y mantener una única instancia global de `Lenis` en la raíz de la aplicación.

---

## 2. Estructura Exacta de Carpetas y Archivos

```text
LandingGEPI/
├── index.html                                         # Carga de Google Fonts (Archivo, IBM Plex Sans, IBM Plex Mono)
├── tailwind.config.ts                                 # Tema sincronizado con tokens de Estudio Suizo (DESIGN.md)
├── INTEGRACION.md                                     # Guía de integración para el equipo de las 9 secciones
└── src/
    ├── index.css                                      # Importa tokens.css + @tailwind + base accesible y bisel único 45°
    ├── App.tsx                                        # Envoltorio demo mínimo: instancia única de Lenis + montaje de secciones
    ├── styles/
    │   └── tokens.css                                 # Variables CSS globales Estudio Suizo (colores duales, tipografía, radios, easing)
    ├── data/
    │   └── problemServices.ts                         # Modelo de datos B2B tipado de solo lectura (Problema + Servicios + seeds micro-UI)
    └── sections/
        ├── problem/                                   # Módulo autocontenido — Sección 3 (#problema, superficie clara #F7F7F5)
        │   ├── index.ts                               # Export público (ProblemSection y tipos de props)
        │   ├── ProblemSection.tsx                     # <section id="problema">, titular H2, useGSAP + gsap.matchMedia
        │   └── components/
        │       ├── ComparisonToggle.tsx               # Conmutador mecánico accesible "Operación actual vs. Con GEPI"
        │       ├── OperationalArtifact.tsx            # Artefacto operativo HTML/Tailwind en vivo con métricas tabulares
        │       └── PainPointsGrid.tsx                 # Grilla tabular de 1px con 3 dolores, impacto ilustrativo y micro-estado HTML
        └── services/                                  # Módulo autocontenido — Sección 4 (#servicios, superficie oscura #141413)
            ├── index.ts                               # Export público (ServicesSection y tipos de props)
            ├── ServicesSection.tsx                    # <section id="servicios">, titular H2 (#A9C1DA), índice full-width y acordeón
            └── components/
                ├── ServiceBand.tsx                    # Banda horizontal 1px (#2E2E2B), botón H3 + aria-expanded/controls + grid-template-rows
                ├── RbacMatrixWidget.tsx               # Micro-UI 1: Matriz de permisos RBAC clicable/teclado
                ├── WebhookInspectorWidget.tsx         # Micro-UI 2: Inspector JSON con botón "Probar webhook" simulado en vivo
                └── ClientPortalWidget.tsx             # Micro-UI 3: Portal de clientes filtrable por estado con conteo tabular
```

### Contratos clave por módulo

- **`src/styles/tokens.css` y `tailwind.config.ts`:**
  - Define los colores de `DESIGN.md` como canales RGB para preservar compatibilidad con utilidades de opacidad de Tailwind sin desviarse del hex exacto:
    - Clara: `--color-paper: 247 247 245` (`#F7F7F5`), `--color-paper-alt: 239 239 235` (`#EFEFEB`), `--color-ink-primary: 20 20 19` (`#141413`), `--color-ink-secondary: 87 86 81` (`#575651`), `--color-hairline-light: 220 220 214` (`#DCDCD6`), `--color-accent-light: 18 58 99` (`#123A63`), `--color-on-accent: 247 247 245` (`#F7F7F5`).
    - Oscura: `--color-carbon: 20 20 19` (`#141413`), `--color-carbon-elevated: 28 28 26` (`#1C1C1A`), `--color-ink-on-dark: 247 247 245` (`#F7F7F5`), `--color-ink-on-dark-muted: 163 162 155` (`#A3A29B`), `--color-hairline-dark: 46 46 43` (`#2E2E2B`), `--color-accent-dark: 169 193 218` (`#A9C1DA`).
  - Define familias (`--font-display`, `--font-sans`, `--font-mono`), radios (`0px`, `2px`, `6px`, `10px`), espaciados y curva mecánica seca (`--ease-mechanical: cubic-bezier(0.16, 1, 0.3, 1)`).
  - Expone una utilidad acotada para el único bisel diagonal de 45° (`clip-path: polygon(0 0, calc(100% - 14px) 0, 100% 14px, 100% 100%, 0 100%)`), aplicada exclusivamente al marco/CTA protagonista autorizado por `DESIGN.md`.
- **`src/data/problemServices.ts`:**
  - Exporta interfaces `readonly` y objetos inmutables (`problemSectionData`, `servicesSectionData`) con todo el copy en español, etiquetas accesibles, datos comparativos ("Operación actual" y "Con GEPI"), 3 dolores con nota explícita de referencia ilustrativa, 3 servicios y seeds de las 3 micro-UIs.
  - Los módulos reciben datos por defecto desde `problemServices.ts` y aceptan props opcionales de solo lectura (`data`, `id`) para pruebas o integración flexible por terceros sin acoplar estado.
- **`src/sections/problem/` (`#problema`):**
  - Usa `useId()` para generar identificadores ARIA únicos sin colisiones en integraciones de terceros (`CL-09`).
  - `ComparisonToggle` implementa patrón accesible (`role="tablist"` con navegación por flechas `ArrowLeft`/`ArrowRight`, `Home`/`End`, además de clic/toque y foco claro) enlazado mediante `aria-controls` / `aria-labelledby` al panel de `OperationalArtifact`, complementado con región `aria-live="polite"` para anunciar el cambio de escenario.
  - `OperationalArtifact` reserva una estructura de altura consistente entre ambos estados para evitar saltos bruscos (`CLS < 0.1`), mostrando artefactos reales en HTML/Tailwind (planillas/órdenes trabadas/reporte desfasado vs. flujo unificado sincronizado con `tabular-nums`).
  - `PainPointsGrid` renderiza 3 columnas en escritorio / 1 columna desde `320px` separadas exclusivamente por bordes estructurales de `1px` (`border-hairline-light`), sin numeraciones `01/03`, sin *side-tabs* y sin SVGs decorativos.
- **`src/sections/services/` (`#servicios`):**
  - `ServicesSection` controla el índice activo del acordeón (`activeServiceId`, inicializado en la primera banda `"custom-software"`, permitiendo `null` al colapsar la activa) y registra `useId()` para vincular cada cabecera `H3 > button` (`aria-expanded`, `aria-controls`) con su panel (`role="region"`, `aria-labelledby`).
  - `ServiceBand` gestiona el acordeón CSS nativo (`grid-template-rows: 0fr` ↔ `1fr`) y conserva el estado local de cada micro-UI de manera predecible al alternar bandas (`CL-05`).
  - `RbacMatrixWidget`: tabla/matriz interactiva de roles operativos vs. permisos con botones `aria-pressed` accesibles en móvil y escritorio, contención sin desborde desde `320px` y contador tabular de permisos habilitados.
  - `WebhookInspectorWidget`: muestra evento y payload JSON estructurado con envoltura segura de tokens/URLs largas (`break-words` / `overflow-x-auto` local con foco por teclado para `CL-01`/`CL-02`) y botón **"Probar webhook"** respaldado por un estado determinista (`idle` → `sending` → `success`) con cancelación de `setTimeout` activo ante clics repetidos o desmontaje (`CL-04`), rotulado explícitamente como simulación local.
  - `ClientPortalWidget`: lista/tabla operativa de registros B2B con filtros accesibles por estado (`Todos`, `Activo`, `En revisión`, `Observado`), conteo tabular actualizado en vivo y estado vacío con botón "Restablecer filtro" (`CL-07`).
- **`INTEGRACION.md`:**
  - Documenta dependencias a instalar (`gsap`, `@gsap/react`, `lenis`), enlace de Google Fonts (`Archivo`, `IBM Plex Sans`, `IBM Plex Mono`), importación de `src/styles/tokens.css`, regla de **instancia única de Lenis en la raíz** (nunca dentro de secciones), anclas `#problema` y `#servicios`, props disponibles y notas de accesibilidad/integración.

---

## 3. Arquitectura de Animaciones, Dependencias y Rendimiento

### 3.1 Justificación de nuevas dependencias (Constitución §1)

| Librería | Propósito exacto | Alternativa descartada | Por qué se elige |
| :--- | :--- | :--- | :--- |
| `gsap` | Orquestación de revelados mecánicos secos y `ScrollTrigger` en escritorio con `gsap.matchMedia()`. | Animaciones CSS puras con `IntersectionObserver` manual o `framer-motion`. | `gsap.matchMedia()` gestiona limpieza total de timelines y condiciones de viewport + `prefers-reduced-motion` de forma determinista; menor overhead de runtime que `framer-motion` para scroll sincronizado. |
| `@gsap/react` | Hook `useGSAP(..., { scope })` para encapsular selectores y revertir automáticamente animaciones al desmontar cada sección. | `useEffect` + `gsap.context()` manual en cada componente. | Previene fugas de memoria y colisiones de selectores cuando 3 desarrolladores integran secciones en React 19 StrictMode. |
| `lenis` | Scroll suave con inercia controlada en la raíz de la landing, sincronizado al `gsap.ticker`. | `scroll-behavior: smooth` nativo global o scroll hijack personalizado. | `Lenis` sincroniza exactamente la posición de scroll con `ScrollTrigger` y permite apagado limpio y dinámico ante `prefers-reduced-motion: reduce`. |

### 3.2 Reglas de ciclo de vida de Lenis y GSAP

1. **Instancia única de `Lenis` en `src/App.tsx`:**
   - Se registra `gsap.registerPlugin(ScrollTrigger)` una sola vez al inicio.
   - Se observa `window.matchMedia('(prefers-reduced-motion: reduce)')` mediante `addEventListener('change', ...)`.
   - **Cuando `reducedMotion === false`:** se instancia `new Lenis({ smoothWheel: true })`, se conecta `lenis.on('scroll', ScrollTrigger.update)`, se agrega una función callback referenciada al `gsap.ticker.add(onTick)` invocando `lenis.raf(time * 1000)` y se ejecuta `gsap.ticker.lagSmoothing(0)`. En limpieza se remueve exactamente ese callback (`gsap.ticker.remove(onTick)`), se llama `lenis.destroy()` y se limpia el listener.
   - **Cuando `reducedMotion === true`:** NO se instancia `Lenis` (o se destruye de inmediato si el usuario activa la preferencia en vivo, cubriendo `CL-08`), desactivando cualquier scroll suavizado.
2. **Animaciones por sección encapsuladas con `useGSAP` + `gsap.matchMedia()`:**
   - Prohibido usar el obsoleto `ScrollTrigger.matchMedia`.
   - Toda animación de entrada/scroll en `ProblemSection` y `ServicesSection` se declara dentro de `useGSAP(() => { const mm = gsap.matchMedia(); mm.add('(min-width: 1024px) and (prefers-reduced-motion: no-preference)', () => { ... }); }, { scope: sectionRef })`.
   - En móvil (`< 1024px`) o cuando `prefers-reduced-motion: reduce` está activo, el contenido aparece en su posición final sin desplazamientos bloqueantes, priorizando LCP e INP.
   - Curva de movimiento alineada a `DESIGN.md`: `power3.out` / `cubic-bezier(0.16, 1, 0.3, 1)` seca, sin `back.out`, `elastic` ni `bounce`.
3. **Acordeón CSS nativo en Sección 4 + `ScrollTrigger.refresh()` controlado:**
   - Cada banda alterna entre `grid-template-rows: 0fr` y `grid-template-rows: 1fr` con `transition: grid-template-rows 320ms cubic-bezier(0.16, 1, 0.3, 1)` (y `transition: none` bajo `prefers-reduced-motion: reduce`).
   - El contenedor interno del panel usa `min-h-0 overflow-hidden` para plegarse sin animar `height` ni `max-height`.
   - **`ScrollTrigger.refresh()` diferido:** se llama exclusivamente una vez completado el cambio de altura — en el evento `onTransitionEnd` filtrado por `e.target === e.currentTarget && e.propertyName === 'grid-template-rows'`, y mediante un único `requestAnimationFrame` cuando `prefers-reduced-motion: reduce` desactiva la transición CSS. Nunca se llama `refresh()` en cada frame.
4. **Propiedades estrictamente permitidas y prohibidas:**
   - **Permitidas:** `transform` (`translate3d` / `y` corto ≤ `16px`) y `opacity` para entradas; `grid-template-rows` nativo exclusivamente para el acordeón de Sección 4; `color`/`background-color`/`border-color` instantáneos/cortos para feedback interactivo.
   - **Prohibidas:** `filter: blur()`, `width`, `height`, `top`, `left`, `box-shadow` animado, rebotes elásticos y diagramas SVG artesanales (toda evidencia visual es HTML semántico + Tailwind).

---

## 4. Decisiones Técnicas Justificadas y Alternativas Descartadas

| # | Decisión adoptada | Alternativa descartada | Justificación técnica |
| :--- | :--- | :--- | :--- |
| **DT-01** | Tokens en `src/styles/tokens.css` (canales RGB) + mapeo semántico en `tailwind.config.ts`. | Valores hex arbitrarios (`bg-[#F7F7F5]`) en JSX o CSS Modules aislados por sección. | Mantiene una única fuente de verdad reutilizable por las 9 secciones, permite modificadores de opacidad de Tailwind (`border-hairline-dark/80`) y cumple Constitución §3 y `AGENTS.md` §2. |
| **DT-02** | `useGSAP` (`@gsap/react`) con `{ scope }` + `gsap.matchMedia()`. | `ScrollTrigger.matchMedia` o `useEffect` manual. | `ScrollTrigger.matchMedia` está deprecado; `gsap.matchMedia()` reacciona en vivo a resize y a cambios dinámicos de `prefers-reduced-motion` (`CL-08`) y revierte todo al desmontar. |
| **DT-03** | Instancia única de `Lenis` en `src/App.tsx` (y documentada en `INTEGRACION.md`), nunca dentro de las secciones. | Instanciar `Lenis` dentro de `ProblemSection` o `ServicesSection`. | Evita múltiples listeners de rueda/RAF en conflicto cuando se ensamblen las 9 secciones en la landing final. |
| **DT-04** | Acordeón CSS nativo (`grid-template-rows: 0fr → 1fr`) + `ScrollTrigger.refresh()` al finalizar. | Medición imperativa de `scrollHeight` con JS o `max-height` fija. | Elimina reflows por frame en JS, adapta alturas variables al zoom `200%` sin cortar texto (`RNF-02`) y evita cálculos prematuros de triggers debajo de Sección 4. |
| **DT-05** | Micro-interfaces interactivas en HTML semántico + Tailwind (RBAC, Inspector JSON, Portal B2B). | Diagramas SVG hechos a mano o capturas estáticas `.webp`. | Cumple la prohibición anti-AI slop de `DESIGN.md`, responde a zoom `200%` y Forced Colors sin pixelación ni pérdida de contraste, y demuestra rigor técnico real. |
| **DT-06** | Fuente de datos inmutable `src/data/problemServices.ts` con props opcionales de sobreescritura. | Copy hardcodeado en JSX o store global compartido entre secciones. | Cumple Constitución §4, facilita iteraciones de marketing sin tocar UI y permite integración o testing aislado (`RF-01`, `RF-02`, `CL-09`). |
| **DT-07** | Identificadores ARIA generados con `React.useId()` y regiones `aria-live="polite"`. | IDs estáticos (`"panel-1"`) o solo cambios visuales sin anuncio accesible. | Evita colisiones de IDs al integrar múltiples secciones (`CL-09`) y garantiza operabilidad completa en lectores de pantalla (`RF-08`, `RF-16`). |

---

## 5. Mapeo de Trazabilidad: Archivos → RF / RNF / CL

| Archivo | Requisitos Funcionales (RF) | Requisitos No Funcionales (RNF) y Casos Límite (CL) |
| :--- | :--- | :--- |
| `index.html` | — | `RNF-03` (carga optimizada con `preconnect` y `display=swap`), `RNF-05` (fuentes `Archivo`, `IBM Plex Sans`, `IBM Plex Mono`; cero `Space Grotesk`/`Inter`). |
| `src/styles/tokens.css`, `tailwind.config.ts`, `src/index.css` | `RF-04`, `RF-20` | `RNF-01` (paleta dual AAA + soporte Forced Colors), `RNF-04` (media query `prefers-reduced-motion`), `RNF-05` (radios, bordes `1px`, bisel único 45°, curva mecánica seca), `CL-03`. |
| `src/data/problemServices.ts` | `RF-02`, `RF-09`, `RF-12`, `RF-17`, `RF-18`, `RF-19` | `RNF-06` (datos ilustrativos rotulados como referencia, sin claims falsos), `RNF-07` (copy en español, tipos en inglés técnico). |
| `src/App.tsx` | `RF-01`, `RF-04` | `RNF-03` (sincronización `Lenis` + `gsap.ticker` + `lagSmoothing(0)`), `RNF-04` / `CL-08` (apagado dinámico de `Lenis` en `prefers-reduced-motion`), `CL-09`. |
| `src/sections/problem/ProblemSection.tsx` & `index.ts` | `RF-01`, `RF-03`, `RF-04`, `RF-05`, `RF-20` | `RNF-01`, `RNF-02`, `RNF-03` (`useGSAP` + `gsap.matchMedia`), `RNF-04`, `RNF-05`, `CL-08`, `CL-09`. |
| `src/sections/problem/components/ComparisonToggle.tsx` | `RF-06`, `RF-07`, `RF-08` | `RNF-01` (teclado, foco visible, Forced Colors), `RNF-02` (320px + zoom 200%), `CL-01`, `CL-03`. |
| `src/sections/problem/components/OperationalArtifact.tsx` | `RF-06`, `RF-07`, `RF-08`, `RF-20` | `RNF-02`, `RNF-03` (estabilidad vertical / `CLS < 0.1`), `RNF-05` (`tabular-nums`, HTML real sin SVG artesanal), `RNF-06`, `CL-01`, `CL-02`. |
| `src/sections/problem/components/PainPointsGrid.tsx` | `RF-03`, `RF-09`, `RF-10` | `RNF-01`, `RNF-02`, `RNF-05` (filetes `1px`, sin `01/03` ni *side-tabs*), `RNF-06`, `CL-01`, `CL-03`. |
| `src/sections/services/ServicesSection.tsx` & `index.ts` | `RF-01`, `RF-03`, `RF-04`, `RF-11`, `RF-12`, `RF-13`, `RF-14`, `RF-15` | `RNF-01`, `RNF-02`, `RNF-03` (`useGSAP` + `gsap.matchMedia` + `ScrollTrigger.refresh()` al cierre de transición), `RNF-04`, `RNF-05`, `CL-05`, `CL-06`, `CL-08`, `CL-09`. |
| `src/sections/services/components/ServiceBand.tsx` | `RF-03`, `RF-12`, `RF-14`, `RF-15`, `RF-16`, `RF-20` | `RNF-01` (`aria-expanded`, `aria-controls`, `Enter`/`Space`, Forced Colors), `RNF-03` (`grid-template-rows`), `RNF-04`, `RNF-05` (`1px` `#2E2E2B`), `CL-03`, `CL-06`. |
| `src/sections/services/components/RbacMatrixWidget.tsx` | `RF-17` | `RNF-01`, `RNF-02`, `RNF-05`, `CL-01`, `CL-03`, `CL-05`. |
| `src/sections/services/components/WebhookInspectorWidget.tsx` | `RF-18` | `RNF-01`, `RNF-02` (envoltura de cadenas/URLs largas), `RNF-05`, `RNF-06`, `CL-01`, `CL-02`, `CL-04`, `CL-05`. |
| `src/sections/services/components/ClientPortalWidget.tsx` | `RF-19` | `RNF-01`, `RNF-02`, `RNF-05`, `RNF-06`, `CL-01`, `CL-03`, `CL-05`, `CL-07`. |
| `INTEGRACION.md` | `RF-01`, `RF-02`, `RF-04` | `CL-09` (paquete documentado y listo para integración por terceros sin colisiones). |

---

## 6. Estrategia de Verificación

### 6.1 Compilación, tipado y empaquetado (obligatorio al cierre de cada tarea)
1. `npx tsc --noEmit` — validación estricta de TypeScript sin errores ni uso de `any`.
2. `npm run build` — generación limpia del bundle de producción con Vite sin advertencias bloqueantes.

### 6.2 Validación de diseño y compuerta Impeccable
1. **Validación del sistema de diseño:** `npx @google/design.md lint DESIGN.md`.
2. **Compuerta sobre código fuente:** ejecutar `npx impeccable detect` sobre el repositorio para detectar violaciones de tokens, tipografía, contraste o patrones anti-AI slop.
3. **Compuerta sobre servidor local en ejecución:** levantar `npm run dev` (o `npm run preview`) y ejecutar `npx impeccable detect` contra la URL local para auditar el DOM renderizado, estilos computados, contraste real y jerarquía visual en ambas polaridades (`#F7F7F5` y `#141413`).

### 6.3 Matriz de pruebas funcionales, accesibilidad y responsive
- **Viewports y zoom:** comprobar sin scroll horizontal de página completa en `320px`, `768px`, `1024px`, `1440px` y `>= 1920px` (ultrawide), tanto al `100%` como con zoom de texto/página al `200%`, verificando corte/envoltura segura de URLs y claves JSON largas (`CL-01`, `CL-02`).
- **Teclado y foco:** recorrido completo con `Tab` / `Shift+Tab`, activación del conmutador de Sección 3 (flechas / `Enter` / `Space`), apertura y cierre de las 3 bandas del acordeón de Sección 4 (`Enter` / `Space`, incluyendo colapso total `CL-06`), edición de celdas RBAC, disparo repetido de "Probar webhook" (`CL-04`) y filtros + estado vacío del portal B2B (`CL-07`), verificando foco visible constante y atributos `aria-expanded`, `aria-controls`, `aria-pressed` y `aria-live`.
- **Contraste y Forced Colors:** validar cumplimiento WCAG 2.1 AA/AAA en superficies clara y oscura y verificar en emulación `forced-colors: active` que los filetes de `1px`, controles activos y focos sigan siendo distinguibles (`CL-03`).
- **Rendimiento y movimiento reducido:** comprobar `CLS < 0.1` al cargar y al alternar conmutador/acordeón, ausencia de propiedades prohibidas en animaciones, y probar activación/desactivación en caliente de `prefers-reduced-motion: reduce` para confirmar apagado inmediato de `Lenis` y transiciones de recorrido (`CL-08`).
- **Prueba de aislamiento para integrador:** verificar que `ProblemSection` y `ServicesSection` pueden montarse individualmente o invertidas sin errores de consola, sin colisiones de IDs ARIA y sin depender de estilos ajenos (`CL-09`).
