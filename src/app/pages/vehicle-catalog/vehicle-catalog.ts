import { Component, computed, inject, signal } from '@angular/core';
import { VehicleCard } from '../../shared/vehicle-card/vehicle-card';
import { VehicleCatalogService } from '../../shared/vehicle-catalog/vehicle-catalog.service';
import { Vehicle } from '../../shared/vehicle-catalog/vehicle.model';

const ALL_CATEGORIES = 'Todas';

@Component({
  imports: [VehicleCard],
  selector: 'app-vehicle-catalog',
  styleUrl: './vehicle-catalog.scss',
  templateUrl: './vehicle-catalog.html',
})
export class VehicleCatalog {
  private readonly catalogService = inject(VehicleCatalogService);

  protected readonly vehicles = signal<Vehicle[]>([]);
  protected readonly searchTerm = signal('');
  protected readonly selectedCategory = signal(ALL_CATEGORIES);
  protected readonly isLoading = signal(true);
  protected readonly loadError = signal<string | null>(null);

  protected readonly categories = computed(() => [
    ALL_CATEGORIES,
    ...new Set(this.vehicles().map((vehicle) => vehicle.category)),
  ]);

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

  protected updateSearchTerm(value: string): void {
    this.searchTerm.set(value);
  }

  protected updateCategory(value: string): void {
    this.selectedCategory.set(value);
  }

  protected resetFilters(): void {
    this.searchTerm.set('');
    this.selectedCategory.set(ALL_CATEGORIES);
  }

  private normalize(value: string | number): string {
    return value
      .toString()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .toLocaleLowerCase('es');
  }
}
