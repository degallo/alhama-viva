// Mapa único de imágenes.
// Las fotografías son de Jorge Velasco (las mismas de la presentación final del Grupo 14).
// Las claves corresponden a archivos de assets/fotos (sin extensión). Las claves "de sección"
// (por ejemplo, "plaza") se resuelven a una de esas fotos con la tabla `alias`.
import disponibles from './fotos.generated.json';

const base = import.meta.env.BASE_URL;
const set = new Set<string>(disponibles as string[]);

export const AUTOR_FOTOS = 'Jorge Velasco';

/** Fotos rectangulares (sin recorte transparente), útiles para tarjetas y galerías. */
export const pool = ['iglesia-nieve', 'puerta', 'calle-noche', 'ventana', 'olivar-nieve', 'tajo', 'cueva-noche', 'noche-sierra', 'sierra-nieve', 'fuente-bn', 'ventana-bn', 'carretera-noche'];

const alias: Record<string, string> = {
  'hero-alhama-atardecer': 'noche-sierra',
  'casco-historico': 'calle-noche',
  'calle-encalada': 'puerta',
  plaza: 'iglesia-nieve',
  'iglesia-encarnacion': 'iglesia-nieve',
  balneario: 'tajo',
  sierra: 'sierra-nieve',
  'coworking-termadomo': 'ventana',
  'centro-salud': 'calle-noche',
  colegio: 'iglesia-nieve',
  mercado: 'fuente-bn',
};

function hash(s: string) {
  let h = 0;
  for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) | 0;
  return Math.abs(h);
}

/** Devuelve la clave de una foto que existe, sea cual sea la clave pedida. */
export function resolver(clave: string): string {
  const k = alias[clave] ?? clave;
  if (set.has(k)) return k;
  const disponiblesPool = pool.filter((p) => set.has(p));
  return disponiblesPool[hash(clave) % Math.max(1, disponiblesPool.length)] ?? k;
}

export function foto(clave: string, pequena = false): string {
  return `${base}fotos/${resolver(clave)}${pequena ? '-600' : ''}.webp`;
}

export const textosAlternativos: Record<string, string> = {
  'noche-sierra': 'Alhama de Granada de noche, con la sierra nevada al fondo',
  'sierra-nieve': 'Alhama entre olivares nevados, con la sierra detrás',
  'olivar-nieve': 'Olivares nevados alrededor del pueblo',
  'iglesia-nieve': 'Casas de Alhama y la torre de la iglesia tras una nevada',
  'pueblo-recorte': 'Casas de Alhama y la torre de la iglesia tras una nevada',
  ventana: 'Ventana abierta al campo desde una estancia en penumbra',
  'ventana-bn': 'Ventana abierta al campo desde una estancia en penumbra, en blanco y negro',
  puerta: 'Puerta de madera abierta al campo',
  'fuente-bn': 'Fuente de piedra en una plaza, en blanco y negro',
  'calle-noche': 'Calle del casco antiguo de noche',
  'cueva-noche': 'El pueblo iluminado de noche visto desde una cueva del tajo',
  'cueva-vertical': 'El pueblo iluminado de noche visto desde una cueva del tajo',
  tajo: 'Los Tajos de Alhama',
  'tajo-recorte': 'Los Tajos de Alhama',
  'puente-recorte': 'Puente de piedra sobre el río, entre árboles',
  'carretera-noche': 'Carretera de noche junto al pueblo, con estelas de luz',
};

export function altDe(clave: string): string {
  return textosAlternativos[resolver(clave)] ?? 'Fotografía de Alhama de Granada';
}

export function altCasa(clave: string, titulo: string): string {
  return `${altDe(clave)}. Foto ilustrativa para «${titulo}»`;
}
