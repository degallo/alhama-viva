// Configuración única de la simulación. Cambia aquí la "fecha de hoy" y las cifras del piloto.

export const campana = {
  nombre: 'Alhama Viva',
  claim: 'Antes de mudarte, prueba Alhama',
  claimLargo: 'Antes de mudarte, prueba Alhama durante un mes',
  encuadreVivienda: 'Una casa a menos de una hora de Granada: vive un mes en Alhama antes de decidir.',
  llamada: 'Conoce Alhama, descubre las viviendas disponibles y solicita información para realizar una estancia de prueba.',

  // Piloto ficticio
  inicioPiloto: '2027-01-01',
  lanzamiento: '2027-05-01',
  hoy: '2027-07-15',
  mesActual: 7,

  indicadores: {
    visitas: { actual: 10, objetivo: 12, etiqueta: 'Hogares que han hecho la visita de exploración' },
    estancias: { actual: 3, enCurso: 2, objetivo: 6, etiqueta: 'Hogares que han completado un mes de estancia' },
    empadronados: { actual: 1, objetivo: 3, etiqueta: 'Hogares que se han empadronado en Alhama' },
  },

  ayuda: { importe: 200, plazas: 6, concedidas: 5 },

  ventanilla: {
    nombre: 'Ventanilla de acogida Alhama Viva',
    responsable: 'Elena Márquez, intermediaria municipal',
    correo: 'acogida@alhamaviva.example',
    telefono: '958 000 000',
    horario: 'De lunes a viernes, de 9:00 a 14:00, y jueves por la tarde con cita',
  },
} as const;

export const MESES_ES = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];

export function nombreMes(mes: string, conAno = false): string {
  const [a, m] = mes.split('-').map(Number);
  const n = MESES_ES[m - 1] ?? mes;
  return conAno ? `${n} de ${a}` : n;
}

export const mesesOfertables = ['2027-08', '2027-09', '2027-10', '2027-11'];

export const fases = [
  { nombre: 'Preparación', meses: [1, 2], acciones: 'Contacto con el Ayuntamiento, propietarios y asociaciones. Recursos y financiación.' },
  { nombre: 'Puesta a punto', meses: [3, 4], acciones: 'Confirmar viviendas, comprobar la conexión y preparar las fichas informativas.' },
  { nombre: 'Lanzamiento', meses: [5, 5], acciones: 'Difusión entre hogares teletrabajadores de Granada y primeras visitas de exploración.' },
  { nombre: 'Estancias de prueba', meses: [6, 9], acciones: 'Estancias de un mes con vecino anfitrión y acompañamiento.' },
  { nombre: 'Seguimiento', meses: [6, 11], acciones: 'Registro de experiencias, resolución de dificultades y acompañamiento a quien decide quedarse.' },
  { nombre: 'Evaluación', meses: [12, 12], acciones: 'Recuento de estancias, traslados y empadronamientos.' },
];

export const presupuesto = [
  { partida: 'Coordinación e intermediación municipal', para: 'Contactar con propietarios, atender hogares y organizar el proyecto.', coste: 1200, financiacion: 'Aportación en especie del Ayuntamiento', especie: true, ejecutado: 700 },
  { partida: 'Captación y mediación con propietarios', para: 'Identificar viviendas y fijar las condiciones de participación.', coste: 650, financiacion: 'Financiación monetaria de la intervención', especie: false, ejecutado: 650 },
  { partida: 'Materiales informativos', para: 'Fichas de viviendas, servicios y condiciones.', coste: 250, financiacion: 'Recursos de la organización promotora', especie: false, ejecutado: 250 },
  { partida: 'Herramientas digitales', para: 'Este portal y los formularios de contacto.', coste: 200, financiacion: 'Recursos de la organización promotora', especie: false, ejecutado: 200 },
  { partida: 'Comunicación', para: 'Difusión entre hogares teletrabajadores de Granada.', coste: 300, financiacion: 'Financiación de socios y colaboradores', especie: false, ejecutado: 220 },
  { partida: 'Apoyo a estancias de prueba', para: 'Ayuda parcial de 200 € para seis estancias de un mes.', coste: 1200, financiacion: 'Financiación pública o de colaboradores', especie: false, ejecutado: 600 },
  { partida: 'Acogida y acompañamiento', para: 'Vecinos anfitriones y actividades de integración.', coste: 300, financiacion: 'Aportaciones en especie', especie: true, ejecutado: 150 },
  { partida: 'Comprobación de recursos', para: 'Revisar conexión y recursos para teletrabajar en cada vivienda.', coste: 300, financiacion: 'Financiación monetaria', especie: false, ejecutado: 240 },
  { partida: 'Seguimiento y evaluación', para: 'Registrar visitas, estancias y cambios de residencia.', coste: 300, financiacion: 'Recursos de la organización promotora', especie: false, ejecutado: 120 },
];

// Cifras verificadas (ver CLAUDE.md, sección 2)
export const cifras = {
  habitantes1950: 10564,
  habitantes2025: 5547,
  perdidaDecada: 8.6,
  salidas2024: 345,
  llegadas2024: 271,
  defunciones2024: 64,
  nacimientos2024: 42,
  edadMedia: 44.5,
  kmGranada: 46.8,
  m2Alhama: 900,
  m2Granada: 2685,
  subidaGranada: 8.1,
  teletrabajo: 15.6,
  empresasHibrido: 39,
  nuevosRuralesEspana: 68814,
  quierenRural: 63,
  planeanRural: 11,
  autobusesDia: 3,
  minutosAutobus: 80,
};

export const fuentes = {
  poblacion: 'INE vía Foro-Ciudad (2025); IECA (2026)',
  movimientos: 'IECA (2026)',
  vivienda: 'idealista (2026); RealAdvisor (2026)',
  teletrabajo: 'INE (EPA) en InfoJobs (2026)',
  rural: 'MITECO (2025)',
  deseo: 'Fotocasa (2025)',
  transporte: 'Diagnóstico COM-B del proyecto (E2)',
};
