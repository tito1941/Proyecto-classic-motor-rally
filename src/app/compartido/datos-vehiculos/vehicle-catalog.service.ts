// Lee el JSON local para el catálogo y las fichas.
import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { map, Observable } from 'rxjs';
import { Vehicle } from './vehicle.model';

@Injectable({ providedIn: 'root' })
export class VehicleCatalogService {
  private readonly http = inject(HttpClient);

  getVehicles(): Observable<Vehicle[]> {
    return this.http.get<Vehicle[]>('/data/vehicles.json');
  }

  getVehicle(id: string): Observable<Vehicle | undefined> {
    return this.getVehicles().pipe(map((vehicles) => vehicles.find((vehicle) => vehicle.id === id)));
  }
}
