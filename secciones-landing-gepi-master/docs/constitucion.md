# Constitución del Proyecto — Landing Page GEPI Software

1. **Stack acotado:** React, TypeScript (strict), Tailwind CSS y Vite. Toda librería nueva (animaciones, íconos, UI) requiere justificación previa en el plan antes de instalarse.
2. **Spec antes que código:** Ninguna sección se programa ni se modifica sin pasar por la tríada `Spec -> Plan -> Tasks`. Si la spec y el código divergen, manda la spec.
3. **Aislamiento modular por sección:** Cada bloque de la landing (1 a 9) vive en su propia carpeta autocontenida, consumiendo exclusivamente tokens globales de diseño (colores, tipografía, espaciados) sin estilos globales que pisen a otro compañero.
4. **Contenido separado de la UI:** Todos los textos, servicios, precios y enlaces viven en archivos de datos tipados (`data/*.ts`), nunca hardcodeados dentro del JSX.
5. **Calidad verificable:** Ninguna tarea se da por cerrada sin pasar `tsc --noEmit`, `npm run build`, revisión responsive (mobile y desktop) y respeto a `prefers-reduced-motion` en animaciones.
6. **Idioma:** Código, componentes, tipos y commits en inglés técnico; interfaz, copy de marketing, specs y documentación en español.