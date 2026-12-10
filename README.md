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

## Registro de cambios de la entrega desktop

Esta entrega reúne los refinamientos de la landing, la página independiente de Proceso y la Biblioteca de Proyectos respecto de `main` en `33dd65a`. Los identificadores de revisión permiten seguir cada grupo en el historial.

### Landing

- **Home y navbar · H01–H05.** La guía «Explorá las capas del software» queda centrada respecto de la base proyectada del mecanismo. Indica mover el mouse de arriba hacia abajo o tocar la G, según el dispositivo. Al abrir cualquiera de las cuatro capas, se atenúan localmente las líneas del plano para despejar la explicación. La cota del ancho de base se desplaza a un área legible y conserva su ocultamiento en pantallas pequeñas. La sombra del navbar es más suave. [Componentes y motor del Home](src/components/inicio).
- **Introducción de marca · UX02 y UX02.1.** La formación del logotipo, su ajuste, el despegue de la llave y el encastre en el Home conservan su coreografía original. UX02 introdujo un botón de omisión y un límite de una reproducción por sesión. UX02.1 retiró ambos y recuperó la reproducción completa en cada entrada normal y recarga sin ancla. Escape cierra la intro, habilita el scroll y devuelve el foco al titular. Un acceso con hash conserva su destino, incluso al recargar o volver desde Proceso o Biblioteca. Con movimiento reducido se omite la intro. [Coordinación de escena e intro](src/components/inicio/escena.js).
- **Servicios · S01–S10.** El encabezado conserva el título en dos líneas en desktop y deja aire en el lado derecho al retirar el texto lateral y su línea amarilla. Las cuatro filas distinguen mejor el problema, la solución y las referencias técnicas. Los grupos relacionados como «VPS / AWS» permanecen juntos. Las ilustraciones tienen más presencia en escritorio y el botón secundario de grafito, con borde discreto y flecha amarilla, dirige a Contacto. [Sección de Servicios](src/components/SeccionServicios.tsx) · [Estilos](src/components/servicios.css).
- **Proceso de la landing · P01–P06 y UX07.** Se reforzó el encabezado y la fase activa. Mejoraron el contraste de las fases inactivas y la legibilidad de sus conexiones e ilustraciones. El acento amarillo marca la fase seleccionada y la sombra del tablero tiene menos presencia. El botón de detalle usa el estilo del Home y mantiene el enlace a `/proceso`. La selección manual detiene el avance hasta que se pulsa reproducir. [Tablero de Proceso](src/components/SeccionComoTrabajamos.tsx) · [Encabezado y detalle](src/components/comoTrabajamos/partes.tsx).
- **Proyectos de la landing · PR01–PR07 y UX04.** Los tres capítulos desktop pasaron de un mínimo de 85 a 70 vh. El escenario sigue fijo bajo el navbar, con una sombra más contenida y selectores 01–03 que señalan el expediente activo. El navbar determina la sección activa con el centro del viewport, incluso durante todo el recorrido de Proyectos. La atenuación de un capítulo inactivo afecta al número decorativo, por lo que el texto secundario conserva un contraste de 6,81:1 y «Resultado» de 4,94:1. En mobile cada capítulo incluye su propia vista previa. [Sección de Proyectos](src/components/SeccionProyectos.tsx) · [Navbar](src/components/Navbar.tsx).
- **Inversión · I01–I07 y ajustes de fondo.** Se quitaron las cotas amarillas asociadas al importe. Se conserva el fondo liso y el realce blanco de la fila abierta. Cada desplegable organiza resumen, consulta, alcance, exclusiones e ilustración. Las modalidades se presentan en una tabla comparativa con encabezados accesibles y lectura por filas en mobile. Los importes y rangos de referencia siguen en el archivo de datos. [Inversión](src/components/SeccionPrecios.tsx) · [Estilos](src/components/precios.css) · [Datos](src/components/datosPrecios.ts).
- **Equipo · E01, E02, E04, E06 y E07.** El encabezado se alinea con las otras secciones. Cada perfil prioriza el nombre y después la especialidad. El encuadre se configura por retrato para reducir recortes, con color en la ficha activa y blanco y negro en las demás. Un borde amarillo señala la ficha seleccionada y las tecnologías quedan legibles sin cortes dentro de cada etiqueta. [Sección de Equipo](src/components/SeccionEquipo.tsx) · [Datos y encuadres](src/components/equipo/partes.tsx).
- **Contacto · C01–C03.** El cierre usa la jerarquía y el botón del Home. `VITE_GEPI_CONTACTO` admite un enlace válido de WhatsApp o correo. En desarrollo, si falta el canal, se muestra un botón deshabilitado y una nota de configuración. En el build de producción se omiten ambos en ese caso. [Sección de Contacto](src/components/SeccionContacto.tsx).
- **Footer · F01–F05.** Se compactó la distribución, se mejoró el contraste y el foco de los enlaces, y se agruparon las anclas de la landing en dos columnas. El pie incluye accesos a Proceso y Biblioteca y el cierre institucional con la ubicación de GEPI. [Footer](src/components/PiePagina.tsx).

### Página independiente de Proceso

- **PD01–PD09.** El navbar grafito, la retícula y las jerarquías se alinean con la landing. Se refinó la presentación de los entregables, los ejemplos de relevamiento, el cronograma de diez días hábiles, los cuatro niveles de diseño y el módulo de transferencia de recursos. Se mantienen las cuatro fases, sus textos y sus destinos. [Página de Proceso](src/proceso/ProcesoPage.tsx) · [Módulos](src/proceso/ModulosFases.tsx) · [Estilos](src/proceso/proceso.css).
- **UX01, UX03 y UX06.** El módulo de transferencia tiene un contexto de apilamiento propio. «Código fuente» y las otras tarjetas pasan por debajo del navbar al reproducir el traspaso. El índice conserva los destinos **01 Relevamiento**, **02 Propuesta**, **03 Desarrollo**, **Diseño** y **04 Entrega**. Diseño pertenece a la fase 03. Las respuestas cerradas se presentan como ejemplos de lectura y el selector de tipo de pregunta sigue operativo. [Índice de fases](src/proceso/ProcesoPage.tsx) · [Relevamiento y traspaso](src/proceso/ModulosFases.tsx).
- **UX07 en ambas páginas.** Los recorridos de fases y niveles empiezan cuando son visibles y el dispositivo permite movimiento. Salir del área visible u ocultar la pestaña suspende el avance y preserva el tiempo restante. Seleccionar una etapa o pulsar pausa requiere una reanudación explícita. Con movimiento reducido, el recorrido arranca en modo manual. [Control compartido](src/components/comoTrabajamos/useReproduccion.ts) · [Niveles de Diseño](src/proceso/DesgloseDiseno.tsx).

### Biblioteca de Proyectos

- **B01–B06.** La retícula de cuatro, tres, dos o una columna reemplaza los carriles horizontales. Las fichas de cada fila tienen alturas alineadas, jerarquías comunes y etiquetas al pie. La barra de filtros se mantiene debajo del navbar y conserva **Todos (8), Prototipos (4) y En producción (4)** con los casos y el orden vigentes. El encabezado y el pie remiten a `/#proyectos`. [Biblioteca](src/proyectos/ProyectosPage.tsx) · [Retícula](src/proyectos/BibliotecaReticula.tsx) · [Estilos](src/proyectos/biblioteca.css).

### Sistema compartido · G01–G03

Las secciones comparten contenedor, márgenes laterales y espaciado vertical. El ancho de contenido tiene un máximo de **1440 px**. El padding exterior por extremo es de **56 px**, **64 px desde 741 px** y **80 px desde 1024 px**, con variantes de **64** y **60 px** en escritorio. Las anclas usan la altura del navbar como referencia para ubicar el contenido. [Retícula, espaciado y tokens](src/index.css).

### Historial de implementación

| Revisión | Commit |
| --- | --- |
| G01–G03 · Retícula y espaciado | `f1ba373` |
| H01–H05 y UX02 · Home e intro | `089724c` |
| S01–S10 · Servicios | `180e2af` |
| PR01–PR07 y UX04 · Proyectos y navegación | `21c9112` |
| I01–I07 · Inversión y modalidades | `d8946fe` |
| E01, E02, E04, E06, E07 · Equipo | `ddf0401` |
| C01–C03 y F01–F05 · Contacto y pie | `dee7356` |
| P01–P06, PD01–PD09 y UX01, UX03, UX06, UX07 · Proceso | `d3f0491` |
| B01–B06 · Biblioteca | `d75ee38` |
| Instrucciones iniciales de entrega | `20169d9` |
| UX02.1 · Reproducción completa de la intro | `fe2722b` |

## Cómo revisar la entrega

Desde un clon del repositorio, correr la rama de trabajo en el puerto 5174.

```bash
git fetch origin
git switch mejoraVistaCompu
npm ci
npm run dev -- --port 5174 --strictPort
```

Para comparar en paralelo con el commit base de esta entrega, abrir otra terminal en el clon y crear un worktree de referencia en una carpeta nueva.

```bash
git worktree add --detach ../GEPI-main 33dd65a
cd ../GEPI-main
npm ci
npm run dev -- --port 5173 --strictPort
```

Abrir las rutas `/`, `/proceso` y `/proyectos` en ambos puertos con el mismo ancho, zoom y preferencia de movimiento.

- [ ] **Home y navbar.** Recargar `/` dos veces, probar Escape y recorrer las cuatro capas con puntero, teclado o toque. Abrir y recargar `/#servicios` y `/#proyectos`. Verificar la cota inferior y el estado activo del navbar.
- [ ] **Servicios y retícula.** Leer las cuatro filas, comprobar tecnologías, foco y enlaces de consulta. Comparar las alineaciones y transiciones entre secciones en desktop y tablet.
- [ ] **Proceso en landing y en detalle.** Elegir una fase o nivel, esperar a que se mantenga, reanudar y volver desde fuera del módulo. Probar Cerradas/Abiertas y «Ver de nuevo» durante el traspaso con el navbar visible.
- [ ] **Proyectos y Biblioteca.** Recorrer los tres capítulos en ambos sentidos, usar los selectores 01–03 y verificar las vistas previas. Probar los tres filtros y volver a `/#proyectos`.
- [ ] **Inversión, Equipo y cierre.** Abrir los cuatro desplegables con mouse y teclado, revisar las tres modalidades, expandir los tres perfiles y recorrer los enlaces del footer. Probar el CTA de Contacto cuando haya un canal definitivo configurado.

### Validación de la entrega

- Pasaron `npm run build` y `git diff --check`.
- Playwright comprobó las tres páginas con Chrome en **1366×768, 1440×900, 1920×1080, 768×1024, 390×844 y 320×740**. Las pruebas cubrieron anclas, navegación con teclado, recorrido sticky, desplegables, filtros y ausencia de desbordamientos horizontales y errores JavaScript.
- UX02.1 se comparó con `main` a **1440×900 y 390×844**. El logotipo completo coincidió píxel a píxel en ambos tamaños. Se verificaron formación, transferencia, encastre, recargas consecutivas, acceso directo con anclas, regreso desde ambas páginas, Escape y movimiento reducido.
- El toque se emuló en Playwright. La suspensión fuera de vista se probó con scroll y la de pestaña oculta con un evento simulado. Queda pendiente la revisión en dispositivos físicos.

## Pendientes antes de publicar

- **Canal de contacto**. Definir `VITE_GEPI_CONTACTO` en `.env.local` o en el entorno de compilación. Usar un enlace `https://wa.me/` con número internacional o una dirección con prefijo `mailto:`. Mientras falte un canal válido, el botón deshabilitado y el aviso solo aparecen en desarrollo.
- **Precios (decidir en equipo):** en `src/components/datosPrecios.ts` los importes, rangos, alcances y el "No incluye" de cada servicio son de ejemplo. El aviso de la página queda hasta definirlos.
- **Modalidades de contratación (decidir entre todo el equipo):**
  - ¿"Compra definitiva" incluye algún mantenimiento? Hoy la página dice que no.
  - En "Servicio administrado", ¿de quién es el código? Hoy dice "Se define en la propuesta", y el resto del sitio promete que es 100% del cliente.
- Completar los nombres y reemplazar los retratos y enlaces de prueba del equipo. Los datos y encuadres se editan en [las fichas de fundadores](src/components/equipo/partes.tsx) y las imágenes están en [public/equipo](public/equipo).
- Validar la clasificación comercial de los casos. El tratamiento de los indicadores provisionales de reproducción (B07) y la recuperación de foco al abrir un perfil (UX05) quedaron pendientes.
- Validar con quien diseñó el logo el refuerzo de trazo en SOFTWARE (`src/components/Logo.tsx`).
