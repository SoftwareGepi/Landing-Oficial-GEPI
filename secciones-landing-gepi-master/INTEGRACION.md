# Guía de Integración — Secciones 3 (`#problema`) y 4 (`#servicios`)

**Dirección visual:** GEPI Software — Estudio Suizo ([DESIGN.md](./DESIGN.md))  
**Módulos entregados:** `src/sections/problem/` y `src/sections/services/`  
**Datos compartidos de solo lectura:** `src/data/problemServices.ts`

Esta guía describe cómo montar de forma aislada y sin conflictos las Secciones 3 y 4 dentro de la landing completa de 9 secciones. Ambos módulos son independientes, no comparten estado entre sí, no definen estilos globales invasivos y generan sus IDs ARIA con `useId()`.

---

## 1. Dependencias del proyecto

Asegúrate de contar con las siguientes dependencias en `package.json`:

```bash
npm install gsap @gsap/react lenis
```

Stack base requerido: React `^19`, TypeScript en modo `strict`, Tailwind CSS `^3.4` y Vite.

---

## 2. Carga de Google Fonts en `index.html`

Copia este bloque dentro de `<head>` en `index.html`:

```html
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link
  href="https://fonts.googleapis.com/css2?family=Archivo:wght@500;600;700&family=IBM+Plex+Mono:wght@400;500;600&family=IBM+Plex+Sans:wght@400;500;600&display=swap"
  rel="stylesheet"
/>
```

> **Regla de `DESIGN.md`:** no cargues ni uses `Space Grotesk` ni `Inter`.

---

## 3. Tokens globales y configuración de Tailwind

1. **Copia `src/styles/tokens.css`** e impórtalo al inicio de tu hoja principal (`src/index.css`), antes de las directivas `@tailwind`:
   ```css
   @import './styles/tokens.css';

   @tailwind base;
   @tailwind components;
   @tailwind utilities;
   ```
2. **Conserva las utilidades base de `src/index.css`:**
   - `.gepi-bevel-45` (firma diagonal única de 45°).
   - `.tabular-mono` (`IBM Plex Mono` con `tabular-nums`).
   - Los bloques `@media (prefers-reduced-motion: reduce)` y `@media (forced-colors: active)` (incluyendo el mapeo selectivo de `.text-ink-on-dark` / `.bg-carbon` para alto contraste).
3. **Sincroniza `tailwind.config.ts`:**
   - Incluye los colores semánticos (`paper`, `paper-alt`, `ink-primary`, `ink-secondary`, `hairline-light`, `accent-light`, `on-accent`, `carbon`, `carbon-elevated`, `ink-on-dark`, `ink-on-dark-muted`, `hairline-dark`, `accent-dark`), familias (`display`, `sans`, `mono`), radios (`none`, `xs`, `sm`, `md`), `maxWidth.swiss` (`1360px`), `transitionTimingFunction.mechanical`, `transitionDuration` (`fast`, `accordion`, `reveal`) y la variante `pointer-fine` definidos en `tailwind.config.ts`.

---

## 4. Regla obligatoria: instancia única de `Lenis` en la raíz

**Nunca instancies `Lenis` dentro de una sección individual.** La landing completa debe mantener **una única instancia** en el componente raíz (por ejemplo `src/App.tsx`), sincronizada con `gsap.ticker` (`lagSmoothing(0)`) y desactivada dinámicamente cuando el usuario active `prefers-reduced-motion: reduce`:

```tsx
import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger);

export function useRootLenis() {
  useEffect(() => {
    if (typeof window === 'undefined') return;

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    let lenis: Lenis | null = null;
    let onTick: ((time: number) => void) | null = null;

    const stopLenis = () => {
      if (onTick) {
        gsap.ticker.remove(onTick);
        onTick = null;
      }
      if (lenis) {
        lenis.destroy();
        lenis = null;
      }
    };

    const startLenis = () => {
      if (lenis) return;
      lenis = new Lenis({ autoRaf: false, smoothWheel: true });
      lenis.on('scroll', ScrollTrigger.update);
      onTick = (time: number) => {
        lenis?.raf(time * 1000);
      };
      gsap.ticker.add(onTick);
      gsap.ticker.lagSmoothing(0);
    };

    const sync = (reduced: boolean) => (reduced ? stopLenis() : startLenis());
    sync(motionQuery.matches);

    const onChange = (event: MediaQueryListEvent) => sync(event.matches);
    motionQuery.addEventListener('change', onChange);

    return () => {
      motionQuery.removeEventListener('change', onChange);
      stopLenis();
    };
  }, []);
}
```

- Las animaciones de escritorio en `#problema` y `#servicios` usan `useGSAP(..., { scope })` + `gsap.matchMedia()` para `'(min-width: 1024px) and (prefers-reduced-motion: no-preference)'`.
- El acordeón de `#servicios` usa CSS nativo (`grid-template-rows`) y dispara `ScrollTrigger.refresh()` solo al finalizar el cambio de altura, por lo que cualquier sección ubicada debajo (Secciones 5 a 9) mantendrá sus triggers sincronizados automáticamente.

---

## 5. Montaje, props opcionales, datos y anclas

### Importación en la landing completa

```tsx
import { ProblemSection } from './sections/problem';
import { ServicesSection } from './sections/services';

export function LandingPage() {
  useRootLenis();

  return (
    <main>
      {/* Secciones 1 y 2 (la Sección 1 aporta el único <h1> de la página) */}
      <ProblemSection />
      <ServicesSection />
      {/* Secciones 5 a 9 (el CTA de Servicios apunta por defecto a #contacto) */}
    </main>
  );
}
```

### Contrato de props (todas opcionales)

| Componente | Ancla por defecto | Polaridad | Props opcionales |
| :--- | :--- | :--- | :--- |
| `<ProblemSection />` | `#problema` | Clara (`#F7F7F5`) | `data?: ProblemSectionData`, `id?: string`, `className?: string` |
| `<ServicesSection />` | `#servicios` | Oscura (`#141413`) | `data?: ServicesSectionData`, `id?: string`, `className?: string` |

- **Jerarquía de encabezados:** ambos módulos emplean exclusivamente `<h2>` y `<h3>`; no duplican `<h1>`.
- **Continuidad visual:** el salto entre `#problema` (`#F7F7F5`) y `#servicios` (`#141413`) ocurre por inversión tonal limpia y borde superior de `1px`, sin conectores compartidos.
- **Edición de copy comercial:** actualiza únicamente `src/data/problemServices.ts` (por ejemplo `servicesSectionData.primaryCtaHref` si la sección de contacto usa otra ancla distinta de `#contacto`) sin modificar los componentes JSX.

---

## 6. Checklist de verificación post-integración

Antes de mergear la landing completa, verifica:

- [ ] `npx tsc --noEmit` finaliza con código `0`.
- [ ] `npm run build` finaliza con código `0`.
- [ ] `npx @google/design.md lint DESIGN.md` finaliza con código `0`.
- [ ] `npx impeccable detect src/` y `npx impeccable detect http://localhost:<PUERTO>` reportan `0` anti-patrones bloqueantes.
- [ ] Existe una única instancia de `Lenis` en la raíz y se desactiva al activar `prefers-reduced-motion: reduce`.
- [ ] Los enlaces de navegación a `#problema`, `#servicios` y `#contacto` desplazan correctamente sin recortar encabezados bajo un header sticky global (si la barra superior es `sticky`/`fixed`, agrega `scroll-mt-*` mediante la prop `className`).
- [ ] Sin desbordamiento horizontal desde `320px` hasta `1920px` (incluyendo zoom de texto al `200%`), navegación 100% por teclado y legibilidad verificada en `forced-colors: active`.
