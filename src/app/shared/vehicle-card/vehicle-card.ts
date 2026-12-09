import { Component, input } from '@angular/core';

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
  selector: 'app-vehicle-card',
  styleUrl: './vehicle-card.scss',
  templateUrl: './vehicle-card.html',
})
export class VehicleCard {
  readonly vehicle = input.required<VehicleCardData>();
}
