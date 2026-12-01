# Landing GEPI Software

Sitio web de **GEPI Software**, firma de ingeniería de sistemas formada por estudiantes avanzados de Ingeniería en Sistemas de Información de la UNViMe (Villa Mercedes). Transformamos operaciones manuales (Excel/WhatsApp) en sistemas propios, y el cliente se queda con el 100 % del código.

Este repositorio contiene la landing, en fase de **comparación de versiones** para decidir el diseño final con el equipo.

## Stack

- React 19 + TypeScript
- Vite 7 (tres páginas, sin router)
- Tailwind CSS 4
- Framer Motion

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
| `/` | `index.html` → `src/App.tsx` | Vista previa para comparar versiones de cada sección. Cambia de versión con la botonera o con `/#c1`, `/#p3`, `/#e2`, etc. |
| `/proceso` | `proceso.html` → `src/proceso/` | Detalle de cada fase de trabajo (entrevista, diagnóstico, diseño, desarrollo, despliegue). |
| `/proyectos` | `proyectos.html` → `src/proyectos/` | Biblioteca completa de proyectos, con filtro por prototipo o producción. |

### Versiones en `/`

| Sección | Versiones |
|---|---|
| Cómo trabajamos | `c1`, `c2` |
| Proyectos | `p3`, `p4` |
| Equipo | `e1`, `e2`, `e4` |

La botonera superior y el botón flotante **Estilo** (`ExploradorEstilo`) son herramientas de presentación: sirven para comparar versiones, tipografías y paletas, y no forman parte del sitio final.

## Estructura

```
src/
  App.tsx                  vista previa de versiones
  components/              secciones de la landing (ComoTrabajamos, Equipo, Proyectos)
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
- Elegir una versión de cada sección, una paleta y una tipografía, y quitar `ExploradorEstilo` y la botonera de versiones.
