# Landing GEPI Software

Sitio web de **GEPI Software**, firma de ingeniería de sistemas formada por estudiantes avanzados de Ingeniería en Sistemas de Información de la UNViMe (Villa Mercedes). Transformamos operaciones manuales (Excel/WhatsApp) en sistemas propios, y el cliente se queda con el 100 % del código.

Este repositorio contiene las secciones **Cómo trabajamos**, **Proyectos** y **Equipo**, ya con el diseño elegido y listas para unirse con el resto de la landing.

## Stack

- React 19 + TypeScript
- Vite 7 (tres páginas, sin router)
- Tailwind CSS 4

## Cómo correrlo

Requiere Node.js 20 o superior.

```bash
npm install
npm run dev       # servidor de desarrollo (http://localhost:5173)
npm run build     # revisa tipos (tsc) y genera /dist
npm run preview   # sirve el build generado
```

## Páginas

| Ruta | Archivo | Qué es |
|---|---|---|
| `/` | `index.html` → `src/App.tsx` | Las tres secciones, una debajo de la otra. |
| `/proceso` | `proceso.html` → `src/proceso/` | Detalle completo de cada fase de trabajo. |
| `/proyectos` | `proyectos.html` → `src/proyectos/` | Biblioteca de proyectos en carriles, con filtro por prototipo o producción. |

El botón flotante **Estilo** (`ExploradorEstilo`) es una herramienta para comparar tipografías y paletas; no forma parte del sitio final.

## Cómo unificar con las otras secciones

Cada sección es un componente sin props, con su ancla para el menú:

| Componente (`src/components/`) | Ancla | Enlaza a |
|---|---|---|
| `SeccionComoTrabajamos` | `#como-trabajamos` | `/proceso` |
| `SeccionProyectos` | `#proyectos` | `/proyectos` |
| `SeccionEquipo` | `#equipo` | |

**Si las otras secciones se suman a este proyecto:** copiarlas en `src/components/` e importarlas en `src/App.tsx`, en el orden de la página.

**Si estas secciones se llevan a otro proyecto** (React + Tailwind 4), copiar:

1. `src/components/`, `src/proceso/` y `src/proyectos/`.
2. `src/index.css` y `src/fuentes.css`: definen los colores y fuentes (`papel`, `tinta`, `tablero`, `senal`) y las animaciones. Sin ellos el diseño cambia.
3. `public/fonts/`, `public/equipo/`, `public/proyectos/` y `public/favicon.svg`.
4. `proceso.html`, `proyectos.html` y las entradas de `vite.config.ts`.

Para que todo se vea igual:

- Usar los colores del tema (`bg-papel`, `text-tinta`, `text-tinta-suave`) en lugar de colores sueltos.
- Mismo margen de sección: `px-5 py-24 sm:px-8 lg:py-32`, con contenido en `mx-auto max-w-[1440px]`.
- Para el encabezado de una sección, usar `Sello` (`src/components/Logo.tsx`) y copiar el `h2` de `EncabezadoEquipo` (`src/components/equipo/partes.tsx`).
- No poner `overflow: hidden` en los contenedores de la página: rompe el panel fijo de Proyectos.
- Las páginas de detalle enlazan a `/#contacto`: la sección de contacto necesita ese `id`.

## Estructura

```
src/
  App.tsx                  une las secciones de la landing
  components/              secciones (SeccionComoTrabajamos, SeccionProyectos, SeccionEquipo)
    Logo.tsx               logo horizontal y sello de sección
    comoTrabajamos/        fases, nodos, recorrido animado, GepiMark (isotipo)
    equipo/                datos y piezas de los fundadores
    proyectos/             datos y piezas de los proyectos
  proceso/                 página /proceso
  proyectos/               página /proyectos
public/                    fuentes, fotos del equipo, favicon y SVG del logo
LogoGepi/                  kit de marca (ver abajo)
gepi-contexto.md           contexto de empresa y de diseño
```

## Identidad de marca

`LogoGepi/` contiene el kit completo del logo:

- `kit-gepi6/`: SVG, PNG, favicon, íconos web y `guia-de-uso.md` (zona de protección, tamaños mínimos, usos incorrectos).
- `componente-logo-gepi/`: Web Component `<gepi-logo>` con animaciones de entrada.

Reglas que sigue el sitio:

- Tinta `#141413`, sobre blanco o fondos de buen contraste.
- Logo horizontal completo a 56 px de alto o más. Por debajo, solo el isotipo (`GepiMark`).
- La paleta del sitio todavía **no está definida**: la UI es neutra a propósito.

## Pendientes antes de publicar

- Reemplazar las fotos de `public/equipo/` (son de prueba) por las reales, con el mismo nombre de archivo.
- Reemplazar los enlaces de ejemplo de cada fundador en `src/components/equipo/partes.tsx` (`ENLACES`).
- Validar con quien diseñó el logo el refuerzo de trazo en SOFTWARE (`src/components/Logo.tsx`), que no es parte del kit original.
- Regenerar los PNG e `.ico` del favicon si se cambia el SVG.
- Elegir paleta y tipografía, y quitar `ExploradorEstilo`.
