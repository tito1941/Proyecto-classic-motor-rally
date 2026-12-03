import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { VehicleCard, VehicleCardData } from '../../shared/vehicle-card/vehicle-card';

const featuredVehicles: VehicleCardData[] = [
  {
    id: 'muestra-roadster',
    number: '01',
    category: 'Deportivo abierto',
    description:
      'Una silueta ligera y abierta, pensada para disfrutar del camino con todos los sentidos.',
    illustration: 'roadster',
    title: 'Roadster clásico',
  },
  {
    id: 'muestra-berlina',
    number: '02',
    category: 'Berlina histórica',
    description:
      'Líneas elegantes y espacio para viajar; un formato que marcó época en las carreteras.',
    illustration: 'saloon',
    title: 'Berlina de época',
  },
  {
    id: 'muestra-gran-turismo',
    number: '03',
    category: 'Gran turismo',
    description:
      'La combinación de comodidad y carácter deportivo en una carrocería de largo recorrido.',
    illustration: 'touring',
    title: 'Gran turismo europeo',
  },
];

@Component({
  imports: [RouterLink, VehicleCard],
  selector: 'app-home',
  styleUrl: './home.scss',
  templateUrl: './home.html',
})
export class Home {
  protected readonly featuredVehicles = featuredVehicles;
}
