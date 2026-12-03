import { Component, input } from '@angular/core';

export interface VehicleCardData {
  id: string;
  number: string;
  category: string;
  description: string;
  illustration: 'roadster' | 'saloon' | 'touring';
  title: string;
}

@Component({
  selector: 'app-vehicle-card',
  styleUrl: './vehicle-card.scss',
  templateUrl: './vehicle-card.html',
})
export class VehicleCard {
  readonly vehicle = input.required<VehicleCardData>();
}
