// Busca un coche por su ID y abre su ficha completa.
import { Component, DestroyRef, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { catchError, of, switchMap } from 'rxjs';
import { VehicleCatalogService } from '../../compartido/datos-vehiculos/vehicle-catalog.service';
import { Vehicle } from '../../compartido/datos-vehiculos/vehicle.model';

@Component({
  imports: [RouterLink],
  selector: 'app-vehicle-detail',
  styleUrl: './vehicle-detail.scss',
  templateUrl: './vehicle-detail.html',
})
export class VehicleDetail {
  private readonly destroyRef = inject(DestroyRef);
  private readonly route = inject(ActivatedRoute);
  private readonly catalogService = inject(VehicleCatalogService);

  protected readonly vehicle = signal<Vehicle | null>(null);
  protected readonly isLoading = signal(true);
  protected readonly loadError = signal(false);

  // Lee el ID de la ruta y pide el coche al servicio.
  constructor() {
    this.route.paramMap
      .pipe(
        switchMap((params) => {
          this.vehicle.set(null);
          this.isLoading.set(true);
          this.loadError.set(false);

          const id = params.get('id');
          return id
            ? this.catalogService.getVehicle(id).pipe(
                catchError(() => {
                  this.loadError.set(true);
                  return of(undefined);
                }),
              )
            : of(undefined);
        }),
        takeUntilDestroyed(this.destroyRef),
      )
      .subscribe({
        next: (vehicle) => {
          this.vehicle.set(vehicle ?? null);
          this.isLoading.set(false);
        },
      });
  }
}