# Classic Motor

Web para el rally y la concentración histórica Classic Motor. La portada presenta el evento, el catálogo permite explorar vehículos ficticios de demostración y el programa muestra una agenda e itinerario provisionales; inscripción y guía de estilo están preparados para desarrollarse.

## Empezar

Instala las dependencias y arranca la aplicación:

```bash
npm install
npm start
```

Se abrirá en `http://localhost:4200/`.

## Páginas

- Inicio
- Catálogo de vehículos
- Programa e itinerario
- Inscripción
- Guía de estilo

El catálogo carga sus fichas desde `public/data/vehicles.json`; los filtros de búsqueda y categoría
se actualizan con Angular Signals. Las imágenes originales están en `src/images` y sus versiones
optimizadas se sirven desde `public/images/vehicles`. Todo el contenido es ilustrativo y no indica
que los vehículos fotografiados estén inscritos en el rally.

El programa del evento también utiliza horarios y etapas de demostración, separados de la plantilla
en `src/app/pages/program/program.ts`. No se muestra un trazado geográfico hasta disponer de datos
confirmados.

Para generar la versión de producción, ejecuta `npm run build`.

## Sistema visual

Los tokens de color, tipografía, espaciado, radios, sombras y breakpoints están centralizados en
`src/styles/_variables.scss`. Los estilos globales y de layout se encuentran en `src/styles/`;
la cabecera, navegación y pie compartidos se definen en `src/app/app.html` y `src/app/app.scss`.

El diseño es Mobile-First y contempla 375px, 768px y 1440px. Comprueba esos anchos desde las
herramientas de desarrollador del navegador, y verifica también que la navegación se pueda recorrer
con el teclado y que el indicador de foco sea visible.
