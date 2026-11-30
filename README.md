# Classic Motor

Web para el rally y la concentración histórica Classic Motor. Ahora mismo las páginas están preparadas, pero su contenido sigue pendiente.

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

Para generar la versión de producción, ejecuta `npm run build`.

## Sistema visual

Los tokens de color, tipografía, espaciado, radios, sombras y breakpoints están centralizados en
`src/styles/_variables.scss`. Los estilos globales y de layout se encuentran en `src/styles/`;
la cabecera, navegación y pie compartidos se definen en `src/app/app.html` y `src/app/app.scss`.

El diseño es Mobile-First y contempla 375px, 768px y 1440px. Comprueba esos anchos desde las
herramientas de desarrollador del navegador, y verifica también que la navegación se pueda recorrer
con el teclado y que el indicador de foco sea visible.
