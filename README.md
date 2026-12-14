# Classic Motor

Web Angular para el I Rally & Concentración Histórica Classic Motor.

## Enlaces

- Repositorio: [Proyecto Classic Motor en GitHub](https://github.com/tito1941/Proyecto-classic-motor-rally)
- Web publicada: [Classic Motor en Vercel](https://proyecto-classic-motor-rally.vercel.app/)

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
- `/catalogo/:id`: ficha técnica individual; se abre al seleccionar una tarjeta.
- `/programa`: cronograma de la jornada y plano del recorrido.
- `/inscripcion`: validación frontend; el formulario no envía ni guarda datos en un servidor.
- `/guia-estilo`: tokens, tipografía y componentes del sistema visual.

El plano facilitado para el evento indica como punto de encuentro C. de la Vega, Velilla de San Antonio, con fecha 27 de diciembre de 2026. Las denominaciones y los datos del catálogo describen los vehículos presentados en esta web; no constituyen una lista de participantes inscritos.

## Arquitectura y accesibilidad

La aplicación usa Angular Standalone Components y `provideRouter`. Los vehículos se sirven como JSON local, las tarjetas compartidas enlazan a `/catalogo/:id` y la ficha individual carga el vehículo por su ID. Los filtros se derivan con `signal` y `computed`. Los estilos están organizados en SCSS modular, con tokens en `src/estilos/_variables.scss`, clases BEM, CSS Grid/Flexbox y diseño Mobile-First.

La interfaz contempla 375px, 768px y 1440px. Incluye HTML semántico, textos alternativos para imágenes informativas y foco visible con `:focus-visible`.

## Mapa del código para la defensa

- Rutas y menú: `src/app/app.routes.ts`.
- Pantallas: `src/app/paginas/` (inicio, catálogo, ficha, programa, inscripción, guía y página de error).
- Filtro con Signals: `src/app/paginas/catalogo/vehicle-catalog.ts`.
- Componente reutilizable y BEM de las tarjetas: `src/app/compartido/tarjeta-vehiculo/`.
- Servicio y modelo: `src/app/compartido/datos-vehiculos/`. Los datos están en `public/data/vehicles.json`.
- Colores, fuentes y espaciado: `src/estilos/_variables.scss`. Cada pantalla tiene su propio SCSS junto a su HTML y TypeScript.

## Validación

- `npm run build`: compilación de producción verificada.
- Rutas comprobadas directamente en el servidor local: `/`, `/catalogo`, `/programa`, `/inscripcion` y `/guia-estilo`.
- Navegación desde una tarjeta a `/catalogo/jaguar-e-type-series-1`, acceso directo a la ficha e ID inexistente comprobados en local.
- `/guia-estilo` recargada directamente; la ruta responde correctamente en local.
- Catálogo comprobado con 12 tarjetas e imágenes cargadas.
- No se encontraron archivos `*.spec.ts`; no hay una suite de pruebas unitarias del proyecto que pueda ejecutarse.
- Acceso directo comprobado en Vercel para las rutas principales, la guía y la ficha del Jaguar.

## Herramientas de apoyo

Se utilizó GitHub Copilot como asistente de IA para apoyar la implementación y revisión de componentes Angular, formularios, catálogo JSON y filtros, navegación a fichas individuales, estilos responsive, accesibilidad, documentación y comprobaciones de compilación y navegación.

También se utilizó ChatGPT para revisar la rúbrica, comprobar las rutas y el formulario en Vercel y ajustar los textos del programa, el rótulo del mapa y el contenido de las fichas y la inscripción. También ayudó a organizar las carpetas y a comentar el código para la defensa.

