// Tarjeta reutilizada en Inicio y Catálogo.
import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';

export interface VehicleCardData {
  id: string;
  number?: string;
  make: string;
  model: string;
  year?: number | null;
  category: string;
  power?: string | null;
  description: string;
  image?: string;
  imageAlt?: string;
  history?: string;
  illustration?: 'roadster' | 'saloon' | 'touring';
}

@Component({
  imports: [RouterLink],
  selector: 'app-vehicle-card',
  styleUrl: './vehicle-card.scss',
  templateUrl: './vehicle-card.html',
})
export class VehicleCard {
  // Recibe un coche por parámetro desde la página que usa la tarjeta.
  readonly vehicle = input.required<VehicleCardData>();
}
