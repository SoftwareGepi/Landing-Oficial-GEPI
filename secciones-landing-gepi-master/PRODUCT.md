# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

- **Visitantes B2B decisores (clientes potenciales):** Directores de operaciones, gerentes de tecnología, fundadores y líderes de negocio que evalúan a GEPI Software desde celular, tablet o escritorio para resolver cuellos de botella operativos y escalar sin multiplicar procesos manuales.
- **Visitantes con necesidades de accesibilidad o sensibilidad al movimiento:** Personas que navegan mediante teclado, lectores de pantalla, zoom al 200%, modo de alto contraste del sistema (Forced Colors) o `prefers-reduced-motion`.
- **Equipo interno de GEPI Software:** Equipo de 3 desarrolladores y stakeholders que construyen y validan las 9 secciones de la landing en paralelo, comparando propuestas (Opción A vs. Opción B) en igualdad de contenido.

## Product Purpose

Landing page corporativa B2B de **GEPI Software** en español, compuesta por 9 secciones modulares independientes. Existe para comunicar con claridad cómo GEPI Software resuelve dolores operativos mediante software a medida, integraciones y automatización, y convertir visitantes calificados en solicitudes de diagnóstico o reuniones comerciales.

## Positioning

Soluciones de software a medida, integración de sistemas (ERP, CRM, facturación y procesos internos), automatización operativa y tableros/experiencias B2B construidas de forma modular sobre los procesos reales de cada empresa para destrabar cuellos de botella y mejorar la visibilidad operativa. *(Diferenciador comercial específico y claims definitivos pendientes de confirmación con el equipo comercial.)*

## Operating Context

- Evaluación B2B en contextos móviles, tablets y escritorio (`320px` hasta monitores ultrawide).
- Desarrollo en paralelo por 3 desarrolladores bajo flujo estricto SDD (`Spec -> Plan -> Tasks`) gobernado por `docs/Constitucion.md` y `docs/AGENTS.md`.
- Validación iterativa de secciones aisladas con comparativa controlada entre variantes (`Opción A` vs. `Opción B`) sobre una misma fuente de datos B2B de solo lectura antes de integrar la landing completa.

## Capabilities and Constraints

- **Aislamiento modular por sección:** Cada bloque de la landing (secciones 1 a 9) vive en su propia carpeta autocontenida, consumiendo exclusivamente tokens globales compartidos, sin CSS global por sección ni estado acoplado entre módulos.
- **Stack acotado (`docs/Constitucion.md`):** React, TypeScript en modo estricto (`any` prohibido), Tailwind CSS y Vite; toda nueva librería requiere justificación previa en el plan antes de instalarse.
- **Contenido desacoplado de la UI:** Todo copy, servicios, CTAs y metadatos viven en archivos de datos tipados (`src/data/*.ts`), nunca hardcodeados en JSX.
- **Idioma:** Código, componentes, tipos y commits en inglés técnico; interfaz, copy de marketing, specs y documentación en español.
- **Rendimiento y animaciones responsables:** Prioridad en Core Web Vitals (`CLS < 0.1`, `INP`, `LCP`), animaciones exclusivamente sobre propiedades aceleradas por GPU (`transform`, `opacity`), dimensiones explícitas en medios y carga diferida debajo del fold.
- **Calidad verificable:** Ninguna tarea se cierra sin `tsc --noEmit`, `npm run build`, revisión responsive (móvil y escritorio) y respeto a `prefers-reduced-motion`.
- **Decisiones abiertas:** Copy comercial definitivo, mecanismo real de agendamiento/contacto (formulario, calendario o CRM) y especificaciones de las secciones 1, 2 y 5 a 9.

## Brand Commitments

- **Marca:** GEPI Software.
- **Idioma de producto:** Español.
- **Voz:** Directa, editorial y orientada a resultados operativos reales para decisores B2B.
- **Pendiente:** Logo oficial definitivo y activos finales de marca aún no entregados.

## Evidence on Hand

- **Copy B2B genérico de prueba:** `src/data/b2bContent.data.ts` (encabezados, 3 dolores operativos, 3 síntomas derivados y 3 pilares de servicio con puntos clave y CTAs simulados).
- **Activos visuales temporales de prueba:** `public/assets/option-a/*.webp`.
- **Documentación rectora y especificaciones:** `docs/Constitucion.md`, `docs/AGENTS.md`, `specs/001-opcion-a-problema-servicios/` y `specs/002-opcion-b-problema-servicios/`.
- **Ausencias explícitas (no fabricar):** Sin casos de éxito reales, sin logos de clientes, sin testimonios, sin métricas comerciales verificadas, sin precios publicados, sin copy comercial definitivo ni fotografías/logo final de marca.

## Product Principles

1. **Claridad operativa sobre promesas genéricas:** Comunicar problemas y soluciones concretas del negocio B2B sin relleno ni afirmaciones inventadas.
2. **Aislamiento modular para trabajo paralelo:** Mantener cada sección autocontenida sobre tokens compartidos para que 3 desarrolladores integren sin conflictos.
3. **Spec antes que código y datos desacoplados:** Toda decisión pasa por `Spec -> Plan -> Tasks` y el contenido vive separado de la presentación para iterar marketing sin reescribir UI.
4. **Rendimiento y accesibilidad como base:** Mobile-first real, Core Web Vitals saludables, animaciones GPU-only y respeto estricto a accesibilidad y movimiento reducido.

## Accessibility & Inclusion

- Diseño mobile-first sin desbordamiento horizontal desde `320px` hasta pantallas ultrawide.
- HTML semántico (`<section>`, `<article>`, `<footer>`) y jerarquía estricta de encabezados `<h1>`–`<h3>`.
- Contraste mínimo WCAG AA, estados `focus-visible` claros, operabilidad completa por teclado y soporte para lectores de pantalla.
- Compatibilidad con zoom de página y texto al `200%`, modo de alto contraste del sistema (Forced Colors) y adaptación automática y dinámica a `prefers-reduced-motion`.
