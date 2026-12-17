// Copia las fuentes y el vídeo de assets/ a public/ y optimiza las fotos de assets/fotos.
// Genera src/data/fotos.generated.json con la lista de fotos disponibles.
import { cpSync, existsSync, mkdirSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { join, relative, extname } from 'node:path';
import sharp from 'sharp';

const root = new URL('..', import.meta.url).pathname;
const A = (p) => join(root, 'assets', p);
const P = (p) => join(root, 'public', p);

mkdirSync(P('fonts'), { recursive: true });
cpSync(A('fonts'), P('fonts'), { recursive: true });
mkdirSync(P('video'), { recursive: true });
cpSync(A('video'), P('video'), { recursive: true });

const fotosDir = A('fotos');
const salida = P('fotos');
mkdirSync(salida, { recursive: true });
const lista = [];

function recorrer(dir) {
  for (const nombre of readdirSync(dir)) {
    const ruta = join(dir, nombre);
    if (statSync(ruta).isDirectory()) { recorrer(ruta); continue; }
    const ext = extname(nombre).toLowerCase();
    if (!['.jpg', '.jpeg', '.png', '.webp'].includes(ext)) continue;
    lista.push(relative(fotosDir, ruta).slice(0, -ext.length).split('\\').join('/'));
  }
}
if (existsSync(fotosDir)) recorrer(fotosDir);

for (const clave of lista) {
  const origen = readdirSync(join(fotosDir, clave, '..')).find((f) => f.startsWith(clave.split('/').pop() + '.'));
  const entrada = join(fotosDir, clave, '..', origen);
  const destino = join(salida, clave);
  mkdirSync(join(destino, '..'), { recursive: true });
  if (existsSync(destino + '.webp') && statSync(destino + '.webp').mtimeMs > statSync(entrada).mtimeMs) continue;
  await sharp(entrada).rotate().resize({ width: 1600, withoutEnlargement: true }).webp({ quality: 78 }).toFile(destino + '.webp');
  await sharp(entrada).rotate().resize({ width: 600, withoutEnlargement: true }).webp({ quality: 72 }).toFile(destino + '-600.webp');
}

writeFileSync(join(root, 'src/data/fotos.generated.json'), JSON.stringify(lista.sort(), null, 2) + '\n');
console.log(`Recursos copiados. Fotos disponibles: ${lista.length}`);
