// Horarios y etapas del recorrido.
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

// Actividades que aparecen en el cronograma.
const schedule: ScheduleActivity[] = [
  {
    id: 'arrival',
    time: '09:00',
    title: 'Recepción de participantes',
    description: 'Llegada y bienvenida en C. de la Vega, Velilla de San Antonio, según el plano del evento.',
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
      'Salida de los vehículos para iniciar el recorrido del rally.',
  },
  {
    id: 'pause',
    time: '13:00',
    title: 'Pausa y encuentro',
    description: 'Pausa para descansar y compartir la afición por los clásicos.',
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
    description: 'Despedida y cierre del encuentro.',
  },
];

// Etapas que aparecen junto al plano.
const stages: RouteStage[] = [
  {
    number: '01',
    label: 'Inicio',
    title: 'Punto de encuentro',
    description: 'Recepción y salida desde C. de la Vega, Velilla de San Antonio, según el plano del evento.',
  },
  {
    number: '02',
    label: 'Recorrido',
    title: 'Tramo de ida',
    description: 'Primer tramo de conducción desde la línea de salida.',
  },
  {
    number: '03',
    label: 'Parada',
    title: 'Punto de descanso',
    description: 'Pausa de los participantes antes del regreso.',
  },
  {
    number: '04',
    label: 'Regreso',
    title: 'Vuelta y concentración',
    description: 'Regreso al punto de encuentro y concentración de vehículos.',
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
