// Lee los coches y permite filtrar por búsqueda y categoría.
import { Component, computed, inject, signal } from '@angular/core';
import { VehicleCard } from '../../compartido/tarjeta-vehiculo/vehicle-card';
import { VehicleCatalogService } from '../../compartido/datos-vehiculos/vehicle-catalog.service';
import { Vehicle } from '../../compartido/datos-vehiculos/vehicle.model';

const ALL_CATEGORIES = 'Todas';

@Component({
  imports: [VehicleCard],
  selector: 'app-vehicle-catalog',
  styleUrl: './vehicle-catalog.scss',
  templateUrl: './vehicle-catalog.html',
})
export class VehicleCatalog {
  private readonly catalogService = inject(VehicleCatalogService);

  // Los Signals guardan los coches y el estado de los filtros.
  protected readonly vehicles = signal<Vehicle[]>([]);
  protected readonly searchTerm = signal('');
  protected readonly selectedCategory = signal(ALL_CATEGORIES);
  protected readonly isLoading = signal(true);
  protected readonly loadError = signal<string | null>(null);

  // Calcula las categorías disponibles a partir del catálogo.
  protected readonly categories = computed(() => [
    ALL_CATEGORIES,
    ...new Set(this.vehicles().map((vehicle) => vehicle.category)),
  ]);

  // Recalcula los resultados cuando cambia la búsqueda o la categoría.
  protected readonly filteredVehicles = computed(() => {
    const search = this.normalize(this.searchTerm());
    const category = this.selectedCategory();

    return this.vehicles().filter((vehicle) => {
      const matchesCategory = category === ALL_CATEGORIES || vehicle.category === category;
      const searchableContent = this.normalize(
        [
          vehicle.make,
          vehicle.model,
          vehicle.year,
          vehicle.category,
          vehicle.description,
          vehicle.history,
        ].join(' '),
      );

      return matchesCategory && searchableContent.includes(search);
    });
  });

  // Carga los coches al entrar en el catálogo.
  constructor() {
    this.catalogService.getVehicles().subscribe({
      next: (vehicles) => {
        this.vehicles.set(vehicles);
        this.isLoading.set(false);
      },
      error: (error: unknown) => {
        console.error('No se pudo cargar el catálogo de vehículos.', error);
        this.loadError.set(
          'No se ha podido cargar el catálogo. Comprueba la conexión e inténtalo de nuevo más tarde.',
        );
        this.isLoading.set(false);
      },
    });
  }

  // Guarda el texto que escribe el usuario.
  protected updateSearchTerm(value: string): void {
    this.searchTerm.set(value);
  }

  // Guarda la categoría elegida.
  protected updateCategory(value: string): void {
    this.selectedCategory.set(value);
  }

  // Restablece los dos filtros.
  protected resetFilters(): void {
    this.searchTerm.set('');
    this.selectedCategory.set(ALL_CATEGORIES);
  }

  // Normaliza mayúsculas y tildes para facilitar la búsqueda.
  private normalize(value: string | number): string {
    return value
      .toString()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .toLocaleLowerCase('es');
  }
}
