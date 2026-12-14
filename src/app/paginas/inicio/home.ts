// Portada con coches destacados y mapa del punto de encuentro.
import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { VehicleCard, VehicleCardData } from '../../compartido/tarjeta-vehiculo/vehicle-card';

// Selecciona los tres vehículos de la portada.
const featuredVehicles: VehicleCardData[] = [
  {
    id: 'jaguar-e-type-series-1',
    number: '01',
    make: 'Jaguar',
    model: 'E-Type Series 1 3.8 Roadster',
    year: 1961,
    category: 'Deportivo',
    power: '265 CV',
    description: 'Un deportivo británico de líneas fluidas y motor XK de seis cilindros.',
    image: '/images/vehicles/Jaguar%20E-Type%20Spider.png',
    imageAlt: 'Jaguar E-Type descapotable plateado aparcado en un camino rural',
    history: 'Presentado en el Salón de Ginebra de 1961, se convirtió en un icono de Jaguar.',
  },
  {
    id: 'citroen-ds-21',
    number: '02',
    make: 'Citroën',
    model: 'DS 21',
    year: 1965,
    category: 'Berlina',
    power: '109 CV',
    description: 'Una berlina de gran confort, con perfil aerodinámico y suspensión hidroneumática.',
    image: '/images/vehicles/Citro%C3%ABn%20DS%2021.png',
    imageAlt: 'Citroën DS 21 verde oscuro descapotable en un campo',
    history: 'El DS 21 amplió la gama con un motor de mayor cilindrada a mediados de los años sesenta.',
  },
  {
    id: 'mercedes-benz-190-sl',
    number: '03',
    make: 'Mercedes-Benz',
    model: '190 SL',
    year: 1955,
    category: 'Roadster',
    power: '105 CV',
    description: 'Un descapotable de turismo con motor de cuatro cilindros y una línea elegante.',
    image: '/images/vehicles/Mercedes-Benz%20190%20SL.png',
    imageAlt: 'Mercedes-Benz 190 SL negro descapotable con tapicería roja',
    history: 'El 190 SL compartió la inspiración estilística del 300 SL en una configuración más accesible.',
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
