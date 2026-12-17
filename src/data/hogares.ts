import type { Hilo, Hogar, Solicitud } from './tipos';

// Hogares ficticios en distintas fases del piloto.
export const hogares: Hogar[] = [
  {
    id: 'h-laura-dani',
    nombre: 'Laura y Dani',
    miembros: 'Pareja, 34 y 36 años',
    procedencia: 'Granada capital',
    teletrabajo: 'Ella, 5 días; él, 3 días',
    fase: 'empadronado',
    nota: 'Hicieron su mes en junio, en la casa junto al Tajo. En julio firmaron un alquiler a largo plazo y se empadronaron.',
  },
  {
    id: 'h-irene',
    nombre: 'Irene',
    miembros: 'Vive sola, 29 años',
    procedencia: 'Granada capital',
    teletrabajo: '4 días',
    fase: 'estancia-terminada',
    nota: 'Terminó su mes en el piso del centro. Se está dando hasta septiembre para decidir.',
  },
  {
    id: 'h-sergio-nuria',
    nombre: 'Sergio y Nuria',
    miembros: 'Pareja con un bebé',
    procedencia: 'Maracena',
    teletrabajo: 'Él, 5 días; ella, 2 días',
    fase: 'decidio-no-mudarse',
    nota: 'Completaron la estancia. Nuria tiene tres días presenciales y los trayectos no les compensan. Vuelven a Granada.',
  },
  {
    id: 'h-ortega',
    nombre: 'Familia Ortega',
    miembros: 'Marta, Javier y dos hijos de 4 y 7 años',
    procedencia: 'Armilla',
    teletrabajo: 'Los dos, 3 días',
    fase: 'en-estancia',
    casaId: 'casa-07',
    nota: 'Pasando julio en la casa junto al colegio.',
  },
  {
    id: 'h-ana-pablo',
    nombre: 'Ana y Pablo',
    miembros: 'Pareja y su perra, Lola',
    procedencia: 'Granada capital',
    teletrabajo: 'Los dos, 5 días',
    fase: 'en-estancia',
    casaId: 'casa-09',
    nota: 'Pasando julio en la casa del balneario.',
  },
  {
    id: 'h-rocio-tomas',
    nombre: 'Rocío y Tomás',
    miembros: 'Pareja, 31 y 33 años, esperando su primer hijo',
    procedencia: 'Granada capital (Zaidín)',
    teletrabajo: 'Ella, 4 días; él, 2 días',
    fase: 'solicitud',
    nota: 'Hicieron la visita de exploración en junio. Han pedido estancia para septiembre.',
  },
];

// Usuarios de demostración del panel
export const HOGAR_DEMO = 'h-rocio-tomas';
export const ANFITRION_DEMO = 'a-carmen';

export const solicitudesIniciales: Solicitud[] = [
  {
    id: 's-1',
    tipo: 'estancia',
    casaId: 'casa-01',
    hogarId: 'h-rocio-tomas',
    hogarNombre: 'Rocío y Tomás',
    composicion: 'Dos adultos',
    diasTeletrabajo: 'Ella, 4 días; él, 2 días',
    mes: '2027-09',
    motivacion:
      'Pagamos 950 € por un piso de 60 m² en el Zaidín y vamos a ser tres. En la visita nos gustó mucho el casco, pero queremos ver cómo es un mes entero, con la rutina de trabajo y los días que Tomás baja a Granada.',
    estado: 'pendiente',
    creada: '2027-07-09',
    hiloId: 'hilo-1',
  },
  {
    id: 's-2',
    tipo: 'estancia',
    casaId: 'casa-09',
    hogarId: 'h-jorge',
    hogarNombre: 'Jorge',
    composicion: 'Un adulto',
    diasTeletrabajo: '5 días',
    mes: '2027-10',
    motivacion: 'Trabajo en soporte técnico en remoto y busco algo tranquilo. Vengo con mi gato.',
    estado: 'pendiente',
    creada: '2027-07-12',
    hiloId: 'hilo-2',
  },
  {
    id: 's-3',
    tipo: 'estancia',
    casaId: 'casa-07',
    hogarId: 'h-ortega',
    hogarNombre: 'Familia Ortega',
    composicion: 'Dos adultos y dos niños',
    diasTeletrabajo: 'Los dos, 3 días',
    mes: '2027-07',
    motivacion: 'Queremos saber si los niños se adaptan y si nos organizamos con los días presenciales.',
    estado: 'aceptada',
    creada: '2027-06-01',
    hiloId: 'hilo-3',
  },
];

export const hilosIniciales: Hilo[] = [
  {
    id: 'hilo-1',
    casaId: 'casa-01',
    hogarId: 'h-rocio-tomas',
    hogarNombre: 'Rocío y Tomás',
    anfitrionId: 'a-carmen',
    mensajes: [
      { id: 'm1', autor: 'hogar', texto: 'Hola, Carmen. Somos Rocío y Tomás, estuvimos en la visita de junio. Nos encantaría pasar septiembre en tu casa. ¿El despacho tiene enchufes suficientes para dos portátiles y un monitor?', fecha: '2027-07-09T10:12' },
      { id: 'm2', autor: 'anfitrion', texto: 'Hola, os recuerdo. Sí, hay regleta y cuatro enchufes. Si necesitáis una segunda mesa, tengo una plegable en el trastero.', fecha: '2027-07-09T13:40' },
      { id: 'm3', autor: 'intermediario', texto: 'Hola a los dos. Soy Elena, de la ventanilla. En cuanto Carmen confirme la fecha os paso el documento de condiciones y la solicitud de la ayuda de 200 €.', fecha: '2027-07-10T09:05' },
      { id: 'm4', autor: 'hogar', texto: 'Genial, gracias. Una duda más: ¿se puede aparcar cerca? Tomás baja dos días a la semana a Granada.', fecha: '2027-07-10T18:22' },
    ],
  },
  {
    id: 'hilo-2',
    casaId: 'casa-09',
    hogarId: 'h-jorge',
    hogarNombre: 'Jorge',
    anfitrionId: 'a-carmen',
    mensajes: [
      { id: 'm5', autor: 'hogar', texto: 'Buenas, me interesa la casa del balneario para octubre. Voy con un gato tranquilo. ¿Hay problema?', fecha: '2027-07-12T20:01' },
    ],
  },
  {
    id: 'hilo-3',
    casaId: 'casa-07',
    hogarId: 'h-ortega',
    hogarNombre: 'Familia Ortega',
    anfitrionId: 'a-dolores',
    mensajes: [
      { id: 'm6', autor: 'anfitrion', texto: 'Bienvenidos. Os he dejado en la cocina una lista con los horarios del mercado y el teléfono del pediatra.', fecha: '2027-07-01T11:00' },
      { id: 'm7', autor: 'hogar', texto: 'Muchas gracias, Dolores. Los niños ya han descubierto el columpio.', fecha: '2027-07-01T19:30' },
    ],
  },
];

// Respuestas simuladas cuando escribes en la mensajería de demo
export const respuestasAnfitrion = [
  'Perfecto, lo tengo en cuenta. Cualquier cosa me dices.',
  'Claro que sí. Si queréis, pasad un día antes y os enseño la casa con calma.',
  'Sin problema. Os dejo apuntado mi teléfono en la nevera para lo que haga falta.',
  'Muy buena pregunta. Os lo miro esta tarde y os contesto.',
];

export const respuestasHogar = [
  'Muchas gracias, nos quedamos mucho más tranquilos.',
  'Perfecto. ¿Te viene bien que lleguemos el día 1 por la tarde?',
  'Genial, lo hablamos y te decimos algo esta semana.',
];
