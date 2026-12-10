![GEPI Software](LogoGepi/redes/portadas/x-twitter-oscuro.png)

# Landing oficial de GEPI Software

Sitio web de **GEPI Software**, firma de ingeniería de sistemas formada por estudiantes avanzados de Ingeniería en Sistemas de Información de la UNViMe (Villa Mercedes). Transformamos operaciones manuales (Excel/WhatsApp) en sistemas propios, y el cliente se queda con el 100 % del código.

Este repositorio es la **landing oficial**. Tiene, en orden: una intro animada, el inicio con la G en 3D, servicios, cómo trabajamos, proyectos, precios, equipo y contacto, más una página con el detalle del proceso y otra con la biblioteca de proyectos.

## Stack

React 19 + TypeScript, Vite 7 (tres páginas, sin router) y Tailwind CSS 4.

## Cómo correrlo

Requiere Node.js 20.19+ de la rama 20, o 22.12+.

```bash
git clone https://github.com/MarcoBarzola22/Landing-Oficial-GEPI.git
cd Landing-Oficial-GEPI
npm ci
npm run dev       # servidor de desarrollo (http://localhost:5173)
npm run build     # revisa tipos (tsc) y genera /dist
npm run preview   # sirve el build generado
```

La intro completa se reproduce al entrar a la landing y al recargarla sin ancla. Los enlaces directos a una sección conservan su destino, también al volver desde Proceso o la Biblioteca. Durante la intro, Escape devuelve el control al visitante. Si el sistema operativo tiene desactivadas las animaciones (en Windows, *Configuración > Accesibilidad > Efectos visuales*), se omite la intro y las capas del inicio cambian sin transición.

### Probarlo en el celular

La PC y el celular tienen que estar en **la misma red wifi**.

1. En la carpeta del proyecto, correr **un solo comando** (reemplaza a `npm run dev`, no hacen falta los dos):

   ```bash
   npm run dev -- --host
   ```

2. La terminal muestra dos direcciones:

   ```
   ➜  Local:   http://localhost:5173/
   ➜  Network: http://192.168.1.25:5173/
   ```

3. En el navegador del celular, escribir la dirección **Network** completa, con el puerto. La de arriba es un ejemplo: usar la que muestre tu terminal.

Si no carga:

- Cuando Windows pregunte por el firewall, permitir Node.js en **redes privadas**. Si el aviso no aparece, buscar "Permitir una aplicación a través del Firewall".
- Revisar que el wifi de la PC esté marcado como red privada y que el celular no esté usando datos móviles.
- Algunas redes de invitados o de instituciones no dejan que los equipos se vean entre sí; probar con otra red.

El servidor se corta con `Ctrl + C`.

### El inicio

La G queda ajustada y se abre en capas: en computadora, pasando el mouse (la altura elige la capa); en celular y tablet, tocándola (cada toque pasa a la siguiente); con teclado, con Enter.

## Páginas

| Ruta | Qué es |
|---|---|
| `/` | La landing |
| `/proceso` | Detalle de cada fase de trabajo |
| `/proyectos` | Biblioteca de proyectos en retícula con filtros |

## Orden de la landing (`src/App.tsx`)

| Componente (`src/components/`) | Ancla |
|---|---|
| `inicio/SeccionInicio` (con la intro "llave inglesa") | `#inicio` |
| `SeccionServicios` (datos en `datosServicios.ts`) | `#servicios` |
| `SeccionComoTrabajamos` | `#como-trabajamos` |
| `SeccionProyectos` | `#proyectos` |
| `SeccionPrecios` (datos en `datosPrecios.ts`) | `#precios` |
| `SeccionEquipo` | `#equipo` |
| `SeccionContacto` | `#contacto` |
| `Navbar`, `PiePagina` | |

`LogoGepi/` es el kit oficial del logo.

## Estética

- Colores del tema en `src/index.css`: `papel`, `tinta`, `tinta-suave`, `tablero`, `senal` (ámbar) y `senal-oscura` (ámbar legible sobre claro).
- Fuentes: Schibsted Grotesk y Martian Mono.
- Retícula y espaciado exterior en `src/index.css` mediante `.contenedor-landing` y `.espaciado-seccion`, con contenido de hasta 1440 px. Los bloques pueden usar las variantes compacta y reducida.

## Pendientes antes de publicar

- **Canal de contacto**. Definir `VITE_GEPI_CONTACTO` en `.env.local` o en el entorno de compilación. Usar un enlace `https://wa.me/` con número internacional o una dirección con prefijo `mailto:`. Mientras falte un canal válido, el botón deshabilitado y el aviso solo aparecen en desarrollo.
- **Precios (decidir en equipo):** en `src/components/datosPrecios.ts` los importes, rangos, alcances y el "No incluye" de cada servicio son de ejemplo. El aviso de la página queda hasta definirlos.
- **Modalidades de contratación (decidir entre todo el equipo):**
  - ¿"Compra definitiva" incluye algún mantenimiento? Hoy la página dice que no.
  - En "Servicio administrado", ¿de quién es el código? Hoy dice "Se define en la propuesta", y el resto del sitio promete que es 100% del cliente.
- Fotos del equipo (`public/equipo/`) y enlaces de cada fundador (`ENLACES` en `src/components/equipo/partes.tsx`): son de prueba.
- Validar con quien diseñó el logo el refuerzo de trazo en SOFTWARE (`src/components/Logo.tsx`).
