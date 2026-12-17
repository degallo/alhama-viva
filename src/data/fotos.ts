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

export const textosAlternativos: Record<string, string> = {
  'hero-alhama-atardecer': 'Vista de Alhama de Granada al atardecer',
  tajo: 'Los Tajos de Alhama',
  'casco-historico': 'Calle del casco histórico de Alhama',
  'calle-encalada': 'Calle encalada de Alhama',
  plaza: 'Plaza de Alhama',
  'iglesia-encarnacion': 'Iglesia de la Encarnación',
  balneario: 'Entorno del Balneario de Alhama',
  sierra: 'Sierra junto a Alhama',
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
