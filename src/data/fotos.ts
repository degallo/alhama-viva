// Mapa único de imágenes.
// Las claves corresponden a archivos en assets/fotos (sin extensión). Si la foto existe,
// se usa la versión optimizada en public/fotos; si no, la web dibuja una ilustración.
import disponibles from './fotos.generated.json';

const base = import.meta.env.BASE_URL;
const set = new Set<string>(disponibles as string[]);

export function foto(clave: string, pequena = false): string | null {
  if (!set.has(clave)) return null;
  return `${base}fotos/${clave}${pequena ? '-600' : ''}.webp`;
}

// Autor de las fotografías reales de Alhama que hay en assets/fotos.
export const creditoFotos = 'Jorge Velasco';

export const textosAlternativos: Record<string, string> = {
  'hero-alhama-atardecer': 'Alhama de Granada al anochecer, con la iglesia iluminada y la sierra nevada al fondo',
  tajo: 'Tajos y olivos en el entorno de Alhama en otoño',
  'casco-historico': 'Callejón empedrado del casco histórico de Alhama de noche',
  'calle-encalada': 'Calle encalada de Alhama',
  plaza: 'Fuente de piedra en el casco de Alhama',
  'pueblo-nevado': 'Alhama nevada, con la torre de la iglesia sobre el tajo',
  'carretera-noche': 'Carretera de entrada a Alhama de noche, con las estelas de luz de los coches',
  'ventana-abierta': 'Ventana abierta de una casa antigua con vistas a los olivares',
  puente: 'Puente de piedra sobre el río, entre árboles',
  'puerta-balcon': 'Puerta abierta a un balcón con vistas a los tejados y los olivares',
  'tajo-noche': 'Alhama iluminada de noche vista desde los Tajos',
  'iglesia-encarnacion': 'Iglesia de la Encarnación',
  balneario: 'Entorno del Balneario de Alhama',
  sierra: 'Alhama y sus olivares nevados, con la sierra al fondo',
  'coworking-termadomo': 'Coworking municipal Termadomo',
  'centro-salud': 'Centro de salud',
  colegio: 'Colegio',
  mercado: 'Mercado',
};

export function altCasa(clave: string, titulo: string): string {
  const parte = clave.split('/')[1];
  const nombres: Record<string, string> = {
    fachada: 'Fachada',
    salon: 'Salón',
    'espacio-trabajo': 'Espacio de trabajo',
    dormitorio: 'Dormitorio',
    exterior: 'Exterior',
  };
  return `${nombres[parte] ?? 'Foto'} de la vivienda: ${titulo}`;
}
