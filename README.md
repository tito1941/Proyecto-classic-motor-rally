# Classic Motor

Web Angular para el I Rally & Concentración Histórica Classic Motor.

## Enlaces

- Repositorio: [Proyecto Classic Motor en GitHub](https://github.com/tito1941/Proyecto-classic-motor-rally)
- Web publicada: pendiente de despliegue y verificación. No hay todavía una URL pública confirmada.

## Desarrollo

Requisitos: Node.js y npm.

```bash
npm install
npm start
```

La aplicación queda disponible en `http://localhost:4200/`.

```bash
npm run build
```

La salida de producción se genera en `dist/classic-motor/browser`.

## Secciones

- `/`: presentación, vehículos destacados y punto de encuentro.
- `/catalogo`: 12 fichas cargadas desde `public/data/vehicles.json`, con búsqueda y filtro reactivos mediante Angular Signals.
- `/programa`: agenda provisional y esquema de etapas; los horarios y el trazado requieren confirmación.
- `/inscripcion`: validación frontend; el formulario no envía ni guarda datos en un servidor.
- `/guia-estilo`: tokens, tipografía y componentes del sistema visual.

La ubicación indicada para la salida es el Recinto Ferial de Velilla de San Antonio. Las denominaciones y los datos del catálogo describen los vehículos presentados en esta web; no constituyen una lista de participantes inscritos.

## Arquitectura y accesibilidad

La aplicación usa Angular Standalone Components y `provideRouter`. Los vehículos se sirven como JSON local, las tarjetas son compartidas y los filtros se derivan con `signal` y `computed`. Los estilos están organizados en SCSS modular, con tokens en `src/styles/_variables.scss`, clases BEM, CSS Grid/Flexbox y diseño Mobile-First.

La interfaz contempla 375px, 768px y 1440px. Incluye HTML semántico, textos alternativos para imágenes informativas y foco visible con `:focus-visible`.

## Validación

- `npm run build`: compilación de producción verificada.
- Rutas comprobadas directamente en el servidor local: `/`, `/catalogo`, `/programa`, `/inscripcion` y `/guia-estilo`.
- `/guia-estilo` recargada directamente; la ruta responde correctamente en local.
- Catálogo comprobado con 12 tarjetas e imágenes cargadas.
- No se encontraron archivos `*.spec.ts`; no hay una suite de pruebas unitarias del proyecto que pueda ejecutarse.
- La publicación y las rutas directas en el dominio público siguen pendientes de verificar.

## Despliegue en Netlify

1. Sube el repositorio a GitHub y crea un sitio nuevo en Netlify conectado a ese repositorio.
2. Selecciona la rama `main`.
3. Configura el comando de build como `npm run build` y el directorio de publicación como `dist/classic-motor/browser`.
4. El archivo `public/_redirects` proporciona el fallback de Angular para las rutas internas.
5. Tras el despliegue, abre cada ruta directamente y recarga `/guia-estilo`. Añade aquí la URL pública solo después de comprobarla.

## Herramientas de apoyo

Se utilizó GitHub Copilot como asistente de IA para apoyar la implementación y revisión de componentes Angular, formularios, catálogo JSON y filtros, estilos responsive, accesibilidad, documentación y comprobaciones de compilación y navegación. El alumno debe revisar, comprender y poder explicar el código entregado.

> El alumno debe ser capaz de explicar y modificar en directo cualquier parte de su código; lo que no sepa explicar no se considerará de su autoría

## Defensa de tres minutos

- **Minuto 1:** mostrar Inicio y el catálogo en 375px, 768px y 1440px; navegar a `/guia-estilo`.
- **Minuto 2:** explicar Standalone Components y `provideRouter`, el filtrado con `signal`/`computed` y los tokens SCSS.
- **Minuto 3:** recorrer una tarjeta desde el JSON hasta el componente compartido y enseñar el estado vacío del filtro.

**Práctica de menos de 60 segundos:** cambiar `$color-racing-green` en `src/styles/_variables.scss`, guardar y comprobar el nuevo color en la navegación y en el botón principal de la guía.

## Preparación del ZIP

El paquete de entrega debe llamarse `DIW-T1-NN.zip`, incluir `.git` y excluir `node_modules`. Sustituye `NN` por el número asignado antes de entregarlo. Comprueba el contenido del archivo antes de subirlo.
