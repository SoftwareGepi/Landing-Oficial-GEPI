---
version: "1.0.0"
name: "GEPI Software — Estudio Suizo"
description: "Sistema de diseño editorial B2B de precisión suiza: 90% monocromo cálido-carbón con acento Cianotipo dual calibrado WCAG AAA."
colors:
  paper: "#F7F7F5"
  paper-alt: "#EFEFEB"
  ink-primary: "#141413"
  ink-secondary: "#575651"
  hairline-light: "#DCDCD6"
  accent-light: "#123A63"
  on-accent: "#F7F7F5"
  carbon: "#141413"
  carbon-elevated: "#1C1C1A"
  ink-on-dark: "#F7F7F5"
  ink-on-dark-muted: "#A3A29B"
  hairline-dark: "#2E2E2B"
  accent-dark: "#A9C1DA"
typography:
  display:
    fontFamily: "'Archivo', system-ui, sans-serif"
    fontSize: "48px"
    fontWeight: 700
    lineHeight: 1.05
    letterSpacing: "-0.03em"
  heading:
    fontFamily: "'Archivo', system-ui, sans-serif"
    fontSize: "32px"
    fontWeight: 600
    lineHeight: 1.15
    letterSpacing: "-0.03em"
  body:
    fontFamily: "'IBM Plex Sans', system-ui, sans-serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.55
    letterSpacing: "0em"
  mono:
    fontFamily: "'IBM Plex Mono', ui-monospace, monospace"
    fontSize: "13px"
    fontWeight: 500
    lineHeight: 1.4
    letterSpacing: "0em"
    fontFeature: "'tnum' 1"
rounded:
  none: "0px"
  xs: "2px"
  sm: "6px"
  md: "10px"
spacing:
  xs: "4px"
  sm: "8px"
  md: "16px"
  lg: "24px"
  xl: "48px"
  2xl: "96px"
components:
  button-primary-light:
    backgroundColor: "{colors.accent-light}"
    textColor: "{colors.on-accent}"
    typography: "{typography.body}"
    rounded: "{rounded.sm}"
    padding: "12px 24px"
  button-primary-dark:
    backgroundColor: "{colors.accent-dark}"
    textColor: "{colors.carbon}"
    typography: "{typography.body}"
    rounded: "{rounded.sm}"
    padding: "12px 24px"
  badge-status:
    backgroundColor: "{colors.paper-alt}"
    textColor: "{colors.ink-primary}"
    typography: "{typography.mono}"
    rounded: "{rounded.xs}"
    padding: "4px 8px"
  card-light:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink-primary}"
    rounded: "{rounded.md}"
    padding: "24px"
  card-dark:
    backgroundColor: "{colors.carbon-elevated}"
    textColor: "{colors.ink-on-dark}"
    rounded: "{rounded.md}"
    padding: "24px"
---

# Design System: GEPI Software — Estudio Suizo

## Overview

**Creative North Star: "Estudio Suizo de Ingeniería"**

Sistema visual B2B austero, modular y de alta densidad informativa para la landing de GEPI Software. Prioriza legibilidad editorial, jerarquía tipográfica seca y rigor técnico mediante superficies monocromas divididas por filetes estructurales reales de `1px`, reservando el acento Cianotipo para acciones y señales clave.

- **Identidad:** Precisión suiza contemporánea, sobria y orientada a decisores operativos.
- **Contraste dual:** Alternancia deliberada entre lienzo claro de papel técnico (Sección 3) y carbón arquitectónico (Sección 4).

## Colors

Paleta 90% monocroma con acento Cianotipo dual calibrado para cumplimiento WCAG AAA en ambos modos de superficie.

### Primary
- **Cianotipo Profundo** (`accent-light`): Acento exclusivo para CTAs principales, foco de teclado y estados activos sobre superficie clara, siempre con texto `on-accent`.
- **Cianotipo Niebla** (`accent-dark`): Acento calibrado sobre fondos oscuros (`carbon` y `carbon-elevated`) para enlaces, indicadores técnicos y CTAs principales con texto `carbon`.

### Neutral
- **Superficie Clara (Sección 3):** `paper` como fondo base, `paper-alt` para bandas y micro-UI secundarias, `ink-primary` para titulares y cuerpo principal, `ink-secondary` para metadatos y descripciones de soporte, `hairline-light` para bordes estructurales de `1px`.
- **Superficie Oscura (Sección 4):** `carbon` como lienzo principal, `carbon-elevated` para contenedores y micro-interfaces, `ink-on-dark` para texto principal, `ink-on-dark-muted` para texto secundario, `hairline-dark` para divisiones de `1px`.

**La Regla del 90/10.** El acento Cianotipo nunca ocupa más del 10% del viewport; su escasez sostiene la jerarquía.

## Typography

**Display Font:** `'Archivo', system-ui, sans-serif` (Google Fonts)
**Body Font:** `'IBM Plex Sans', system-ui, sans-serif` (Google Fonts)
**Mono Font:** `'IBM Plex Mono', ui-monospace, monospace` (Google Fonts)

### Hierarchy
- **Display (`H1`–`H3`):** Pesos `600`–`700`, tracking ajustado (`-0.03em`) e interlineado compacto (`1.05` en `H1`, `1.15` en `H2`–`H3`).
- **Body:** Piso mínimo estricto de `16px`, interlineado `1.55` y medida controlada entre `45ch` y `75ch` para lectura sostenida.
- **Mono:** `12px`–`14px` con `font-variant-numeric: tabular-nums` exclusivamente para datos técnicos, marcas de estado, latencias o métricas en micro-interfaces reales.

## Layout

Retícula suiza mobile-first sin desbordamiento horizontal desde `320px` hasta escritorio ancho (`max-width: 1280px`). Usa divisiones asimétricas funcionales y ritmo espacial basado en múltiplos de `8px` (`spacing.sm` a `spacing.2xl`), dejando aire generoso entre bloques (`48px`–`96px`) en lugar de acumular tarjetas cerradas.

## Elevation & Depth

Sistema plano por defecto. La jerarquía espacial se resuelve mediante cambio tonal (`paper` vs `paper-alt`; `carbon` vs `carbon-elevated`) y bordes estructurales reales de `1px` (`hairline-light` / `hairline-dark`).

**La Regla de Cero Sombras Difusas.** Prohibidas las sombras ambientales decorativas (`box-shadow` blando) para separar bloques estáticos; la estructura se dibuja con filetes nítidos de `1px`.

## Shapes

Radios estrictamente diferenciados por escala funcional: `none` (`0px`) para filetes y divisores a sangre, `xs` (`2px`) para badges y estados, `sm` (`6px`) para botones y controles de micro-UI, y `md` (`10px`) para contenedores principales.

- **Firma geométrica GEPI:** Un único bisel diagonal a 45° (`clip-path: polygon(0 0, calc(100% - 14px) 0, 100% 14px, 100% 100%, 0 100%)`) aplicado solo al CTA principal o al marco protagonista de cada sección, evocando el isotipo de GEPI sin repetirse en elementos secundarios.
- **Física de movimiento:** Transiciones mecánicas secas con `cubic-bezier(0.16, 1, 0.3, 1)` solo sobre `transform` y `opacity`, con degradación instantánea bajo `prefers-reduced-motion`.

## Components

### Buttons
- **Primario claro (`button-primary-light`):** Fondo `accent-light`, texto `on-accent`, radio `sm` (`6px`) o bisel único 45° si es el CTA protagonista, foco visible de `2px` con desplazamiento.
- **Primario oscuro (`button-primary-dark`):** Fondo `accent-dark`, texto `carbon`, radio `sm` (`6px`), transición mecánica seca en hover.

### Badges & Micro-UI
- **Estados (`badge-status`):** Radio `xs` (`2px`), tipografía `mono` (`tabular-nums`), borde `1px` sólido.
- **Contenedores (`card-light` / `card-dark`):** Radio `md` (`10px`), borde estructural de `1px` (`hairline-light` o `hairline-dark`), sin sombra difusa; las ilustraciones técnicas se construyen como micro-interfaces HTML/Tailwind reales.

## Do's and Don'ts

### Do:
- **Do** usar bordes estructurales reales de `1px` (`hairline-light` / `hairline-dark`) y cambio tonal para organizar la información.
- **Do** reservar el bisel diagonal de 45° (`clip-path: polygon(...)`) a un único CTA o marco protagonista por vista.
- **Do** animar únicamente `transform` y `opacity` con `cubic-bezier(0.16, 1, 0.3, 1)` respetando `prefers-reduced-motion`.
- **Do** construir pruebas visuales técnicas como micro-interfaces HTML/Tailwind reales con `IBM Plex Mono` (`tabular-nums`).

### Don't:
- **Don't** usar `Space Grotesk` ni `Inter` en ninguna vista o componente.
- **Don't** dibujar fondos de grilla decorativa con `linear-gradient` ni usar sombras difusas para simular profundidad.
- **Don't** colocar *eyebrows/kickers* repetitivos encima de cada titular ni etiquetas numeradas diminutas (`01/03`).
- **Don't** usar bordes laterales coloreados (`side-tab`), rebotes elásticos ni `filter: blur()` animado.
- **Don't** incrustar diagramas SVG hechos a mano; reemplazar siempre por micro-interfaces HTML/Tailwind reales.
