import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { VehicleCard, VehicleCardData } from '../../shared/vehicle-card/vehicle-card';

const featuredVehicles: VehicleCardData[] = [
  {
    id: 'muestra-roadster',
    number: '01',
    make: 'Roadster',
    model: 'clásico',
    category: 'Deportivo abierto',
    description:
      'Una silueta ligera y abierta, pensada para disfrutar del camino con todos los sentidos.',
    image: '/images/vehicles/northstar-roadster-1500.jpg',
    imageAlt:
      'Roadster clásico verde oscuro descapotable, fotografiado de frente y de lado en un camino',
  },
  {
    id: 'muestra-berlina',
    number: '02',
    make: 'Berlina',
    model: 'de época',
    category: 'Berlina histórica',
    description:
      'Líneas elegantes y espacio para viajar; un formato que marcó época en las carreteras.',
    image: '/images/vehicles/boreal-berlina-2000.jpg',
    imageAlt:
      'Berlina clásica roja de cuatro puertas, fotografiada de frente y de lado en una calle',
  },
  {
    id: 'muestra-gran-turismo',
    number: '03',
    make: 'Gran turismo',
    model: 'europeo',
    category: 'Gran turismo',
    description:
      'La combinación de comodidad y carácter deportivo en una carrocería de largo recorrido.',
    image: '/images/vehicles/lusitania-coupe-1800.jpg',
    imageAlt: 'Coupé clásico azul de dos puertas, fotografiado de lado en una carretera',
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
