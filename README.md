![GEPI Software](LogoGepi/redes/portadas/x-twitter-oscuro.png)

# Landing oficial de GEPI Software

Sitio de GEPI Software, equipo de Villa Mercedes, San Luis, que desarrolla software a medida para conectar sistemas, automatizar tareas y mejorar operaciones.

**[Sitio público](https://gepisoftware.com.ar/)** · [Deploy oficial de Cloudflare Workers](https://landing-oficial-gepi.softwaregepi.workers.dev/) · Rama oficial: `main`.

| Página | Ruta | Qué contiene |
| --- | --- | --- |
| Inicio | [`/`](https://gepisoftware.com.ar/) | Servicios, cómo trabajamos, proyectos destacados, inversión, equipo y contacto. |
| Cómo trabajamos | [`/proceso`](https://gepisoftware.com.ar/proceso) | Detalle de las cuatro fases y sus entregables. |
| Proyectos | [`/proyectos`](https://gepisoftware.com.ar/proyectos) | Biblioteca con filtros: 7 proyectos, 4 prototipos y 3 casos en producción. |

Es un sitio multipágina con **React 19, TypeScript, Vite 7 y Tailwind CSS 4**. Las tres entradas HTML se compilan por separado. No usa un router SPA ni un backend propio para el contacto.

## Desarrollo local

Se necesita Node.js **20.19 o superior dentro de la rama 20**, o **22.12 o superior**. Para clonar por primera vez:

```bash
git clone https://github.com/SoftwareGepi/Landing-Oficial-GEPI.git
cd Landing-Oficial-GEPI
npm ci
npm run dev
```

Abrí la URL que indique Vite (normalmente `http://localhost:5173/`). Para probar desde un celular, conectalo a la misma red que la PC, usá `npm run dev -- --host` **en lugar de** `npm run dev` y abrí la URL **Network** que aparece en la terminal. Cerrá el servidor con `Ctrl+C`.

Para revisar la compilación de producción:

```bash
npm run build
npm run preview
```

`build` verifica tipos y genera `dist/`. `preview` sirve ese directorio localmente; no replica las reglas de Cloudflare ni valida por sí solo el código HTTP del 404 en producción.

## Dónde cambiar cada cosa

| Si necesitás cambiar… | Archivo o carpeta |
| --- | --- |
| Orden de la landing y secciones | [`src/App.tsx`](src/App.tsx) · [`src/components/`](src/components) |
| Intro y presentación de Inicio | [`src/components/inicio/`](src/components/inicio) |
| Servicios y mensajes predeterminados | [`datosServicios.ts`](src/components/datosServicios.ts) |
| Número de WhatsApp y formato de enlaces | [`whatsapp.ts`](src/components/whatsapp.ts) · [`SeccionContacto.tsx`](src/components/SeccionContacto.tsx) |
| Fases y página de Proceso | [`src/components/comoTrabajamos/`](src/components/comoTrabajamos) · [`src/proceso/`](src/proceso) |
| Biblioteca, fichas y capturas | [`src/proyectos/`](src/proyectos) · [datos de proyectos](src/components/proyectos/datos.ts) · [capturas](public/proyectos) |
| Inversión y modalidades | [`datosPrecios.ts`](src/components/datosPrecios.ts) |
| Perfiles y fotos del equipo | [fichas de fundadores](src/components/equipo/partes.tsx) · [retratos](public/equipo) |
| Estilos, fuentes y marca | [`src/index.css`](src/index.css) · [fuentes](public/fonts) · [kit GEPI](LogoGepi) |

No hace falta crear un `.env` para correr la web. El contacto usa enlaces de WhatsApp que abren un borrador; no envía mensajes automáticamente. Si cambia el número, revisá también el número que se muestra en Contacto. Las capturas se sirven en WebP a distintos tamaños; el visor móvil mantiene el archivo original.

## Publicación y control

El Worker oficial `landing-oficial-gepi` publica el build asociado a `main`. Su configuración está en [`wrangler.jsonc`](wrangler.jsonc): sirve `dist/` y devuelve **HTTP 404** con [`public/404.html`](public/404.html) para rutas inexistentes. No reemplaces esa respuesta por una redirección o por el HTML de Inicio con `200`.

Antes de publicar:

- [ ] Ejecutar `npm run build` y revisar `git diff --check`.
- [ ] Abrir las tres páginas en móvil y escritorio. Probar menú, anclas, navegación por teclado y movimiento reducido.
- [ ] Probar los filtros y el visor de Proyectos; comprobar que los botones de WhatsApp abran el número y el borrador correctos, sin enviar mensajes desde una prueba.
- [ ] Si se tocaron animaciones o scroll, validar en un iPhone físico con Safari. La emulación y PageSpeed no reemplazan esa prueba.

Después de que Cloudflare publique el cambio:

- [ ] Confirmar que `/`, `/proceso` y `/proyectos` devuelvan `200`.
- [ ] Probar una ruta inventada: debe devolver `404` y ofrecer **Volver al inicio**.
- [ ] Si cambian las URLs públicas, mantener al día las canónicas de las entradas HTML, [`robots.txt`](public/robots.txt) y [`sitemap.xml`](public/sitemap.xml). No eliminar el HTML de verificación de Search Console sin coordinar el reemplazo.

## Pendientes de contenido

- Validar en equipo los importes, el alcance y las condiciones comerciales antes de presentarlos como definitivos.
- Completar los perfiles del equipo con nombres, fotos y enlaces aprobados.

Consultá el [contexto del proyecto](contexto-gepi/00-LEEME.md) para marca y contenido. El detalle de las iteraciones anteriores está en el historial de Git.
