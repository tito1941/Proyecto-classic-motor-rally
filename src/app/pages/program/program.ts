import { Component } from '@angular/core';

interface ScheduleActivity {
  id: string;
  time: string;
  title: string;
  description: string;
}

interface RouteStage {
  number: string;
  label: string;
  title: string;
  description: string;
}

const schedule: ScheduleActivity[] = [
  {
    id: 'arrival',
    time: '09:00',
    title: 'Recepción de participantes',
    description: 'Llegada y bienvenida en C. de la Vega, Villaviciosa, según el plano del evento.',
  },
  {
    id: 'checks',
    time: '10:00',
    title: 'Verificaciones y presentación',
    description: 'Revisión organizativa y tiempo para conocer los vehículos de la concentración.',
  },
  {
    id: 'start',
    time: '11:00',
    title: 'Salida del rally',
    description:
      'Inicio orientativo del recorrido, sujeto a la publicación del itinerario oficial.',
  },
  {
    id: 'pause',
    time: '13:00',
    title: 'Pausa y encuentro',
    description: 'Parada propuesta para descansar y compartir la afición por los clásicos.',
  },
  {
    id: 'return',
    time: '16:00',
    title: 'Regreso y exposición',
    description: 'Vuelta al punto de encuentro y espacio para contemplar los vehículos.',
  },
  {
    id: 'closing',
    time: '17:30',
    title: 'Cierre de la jornada',
    description: 'Despedida del encuentro; el horario definitivo se anunciará más adelante.',
  },
];

const stages: RouteStage[] = [
  {
    number: '01',
    label: 'Inicio',
    title: 'Punto de encuentro',
    description: 'Recepción y salida desde C. de la Vega, Villaviciosa, según el plano del evento.',
  },
  {
    number: '02',
    label: 'Recorrido',
    title: 'Tramo de ida',
    description: 'Primer tramo de conducción. Trazado, distancia y localidades por confirmar.',
  },
  {
    number: '03',
    label: 'Parada',
    title: 'Punto de descanso',
    description: 'Parada intermedia propuesta; el lugar y la duración no están definidos.',
  },
  {
    number: '04',
    label: 'Regreso',
    title: 'Vuelta y concentración',
    description: 'Regreso al punto de encuentro, sujeto al itinerario que apruebe la organización.',
  },
];

@Component({
  selector: 'app-program',
  styleUrl: './program.scss',
  templateUrl: './program.html',
})
export class Program {
  protected readonly schedule = schedule;
  protected readonly stages = stages;
}
