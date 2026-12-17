export interface Actividad {
  id: string;
  fecha: string;
  hora: string;
  titulo: string;
  lugar: string;
  descripcion: string;
  para: 'Hogares interesados' | 'Hogares en estancia' | 'Vecinos y anfitriones' | 'Abierta a todos';
}

// Agenda simulada de acogida.
export const agenda: Actividad[] = [
  {
    id: 'act-1',
    fecha: '2027-07-22',
    hora: '19:30',
    titulo: 'Café de bienvenida',
    lugar: 'Ventanilla de acogida',
    descripcion: 'Encuentro informal entre los hogares en estancia, sus anfitriones y vecinos de la asociación.',
    para: 'Hogares en estancia',
  },
  {
    id: 'act-2',
    fecha: '2027-07-31',
    hora: '10:00',
    titulo: 'Visita de exploración',
    lugar: 'Salida desde Granada en coches compartidos',
    descripcion: 'Un sábado para ver casas abiertas, el colegio, el centro de salud y el coworking, con la intermediaria municipal.',
    para: 'Hogares interesados',
  },
  {
    id: 'act-3',
    fecha: '2027-08-07',
    hora: '20:00',
    titulo: 'Ruta por los Tajos al atardecer',
    lugar: 'Punto de encuentro en la plaza',
    descripcion: 'Paseo guiado por Antonio, anfitrión y vecino de toda la vida. Calzado cómodo.',
    para: 'Abierta a todos',
  },
  {
    id: 'act-4',
    fecha: '2027-08-28',
    hora: '10:00',
    titulo: 'Visita de exploración',
    lugar: 'Salida desde Granada en coches compartidos',
    descripcion: 'Segunda visita del verano. Plazas para seis hogares.',
    para: 'Hogares interesados',
  },
  {
    id: 'act-5',
    fecha: '2027-09-16',
    hora: '09:00',
    titulo: 'Jornada de teletrabajo en el coworking Termadomo',
    lugar: 'Coworking municipal Termadomo',
    descripcion: 'Mañana de trabajo compartida y desayuno con gente que ya teletrabaja desde Alhama.',
    para: 'Abierta a todos',
  },
  {
    id: 'act-6',
    fecha: '2027-09-23',
    hora: '18:00',
    titulo: 'Taller para anfitriones',
    lugar: 'Ventanilla de acogida',
    descripcion: 'Cómo preparar la casa, qué cubre el documento de condiciones y cómo resolver los problemas típicos.',
    para: 'Vecinos y anfitriones',
  },
];
