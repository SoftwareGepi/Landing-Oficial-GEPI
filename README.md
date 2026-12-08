# Landing GEPI Software

Sitio web de **GEPI Software**, firma de ingeniería de sistemas formada por estudiantes avanzados de Ingeniería en Sistemas de Información de la UNViMe (Villa Mercedes). Transformamos operaciones manuales (Excel/WhatsApp) en sistemas propios, y el cliente se queda con el 100 % del código.

Este repositorio es la landing completa.

## Stack

React 19 + TypeScript, Vite 7 (tres páginas, sin router) y Tailwind CSS 4.

## Cómo correrlo

Requiere Node.js 20 o superior.

```bash
npm install
npm run dev       # servidor de desarrollo (http://localhost:5173)
npm run build     # revisa tipos (tsc) y genera /dist
npm run preview   # sirve el build generado
```

Si el sistema operativo tiene desactivadas las animaciones (en Windows: *Configuración > Accesibilidad > Efectos visuales*), la intro y el scroll animado del inicio se saltean a propósito.

## Páginas

| Ruta | Qué es |
|---|---|
| `/` | La landing |
| `/proceso` | Detalle de cada fase de trabajo |
| `/proyectos` | Biblioteca de proyectos en carriles |

## Orden de la landing (`src/App.tsx`)

| Componente (`src/components/`) | Ancla | Origen |
|---|---|---|
| `inicio/SeccionInicio` | `#inicio` | `referencias/GEPI-Demo-2-V2-…` + intro "llave inglesa" de `LogoGepi` |
| `SeccionProblema` | `#problema` | `secciones-landing-gepi-master` |
| `SeccionServicios` | `#servicios` | `secciones-landing-gepi-master` |
| `SeccionComoTrabajamos` | `#como-trabajamos` | propio |
| `SeccionProyectos` | `#proyectos` | propio |
| `SeccionPrecios` (datos en `datosPrecios.ts`) | `#precios` | `referencias/GEPI-Inversion-Editorial-V5.html` |
| `SeccionEquipo` | `#equipo` | propio |
| `SeccionContacto` | `#contacto` | referencia de precios |
| `Navbar`, `PiePagina` | | |

Las carpetas `referencias/` y `secciones-landing-gepi-master/` son respaldo: la landing no las usa.

## Estética

- Colores del tema en `src/index.css`: `papel`, `tinta`, `tinta-suave`, `tablero`, `senal` (ámbar) y `senal-oscura` (ámbar legible sobre claro).
- Fuentes: Schibsted Grotesk y Martian Mono.
- Margen de sección: `px-5 py-24 sm:px-8 lg:py-32`, contenido en `max-w-[1440px]`.

## Pendientes antes de publicar

- **Canal de contacto:** definir `CANAL` en `src/components/SeccionContacto.tsx` (hoy muestra un aviso visible).
- **Precios:** los importes de `src/components/datosPrecios.ts` son ficticios.
- **Modalidades de contratación:** falta validarlas (revisar que "Servicio administrado" no contradiga "el código es 100% tuyo").
- Fotos del equipo (`public/equipo/`) y enlaces de cada fundador (`ENLACES` en `src/components/equipo/partes.tsx`): son de prueba.
- Cifras de la sección Problema: son ilustrativas.
- Validar con quien diseñó el logo el refuerzo de trazo en SOFTWARE (`src/components/Logo.tsx`).
