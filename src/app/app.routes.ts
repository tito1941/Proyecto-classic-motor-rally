// Asocia cada dirección con su pantalla. La ficha recibe el ID por la URL.
import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./paginas/inicio/home').then((module) => module.Home),
  },
  {
    path: 'catalogo',
    loadComponent: () =>
      import('./paginas/catalogo/vehicle-catalog').then(
        (module) => module.VehicleCatalog,
      ),
  },
    {
      path: 'catalogo/:id',
      loadComponent: () =>
        import('./paginas/ficha-vehiculo/vehicle-detail').then(
          (module) => module.VehicleDetail,
        ),
    },
  {
    path: 'programa',
    loadComponent: () =>
      import('./paginas/programa/program').then((module) => module.Program),
  },
  {
    path: 'inscripcion',
    loadComponent: () =>
      import('./paginas/inscripcion/registration').then(
        (module) => module.Registration,
      ),
  },
  {
    path: 'guia-estilo',
    loadComponent: () =>
      import('./paginas/guia-de-estilo/style-guide').then(
        (module) => module.StyleGuide,
      ),
  },
  {
    path: '**',
    loadComponent: () =>
      import('./paginas/pagina-no-encontrada/not-found').then(
        (module) => module.NotFound,
      ),
  },
];
