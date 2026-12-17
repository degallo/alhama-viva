// Hero: el pueblo de noche sobre el tajo. Se encienden tantas ventanas como hogares
// han hecho ya la visita de exploración (dato de src/data/campana.ts).
import { useMemo, type CSSProperties } from 'react';

function azar(semilla: number) {
  let t = semilla;
  return () => {
    t = (t + 0x6d2b79f5) | 0;
    let r = Math.imul(t ^ (t >>> 15), 1 | t);
    r = (r + Math.imul(r ^ (r >>> 7), 61 | r)) ^ r;
    return ((r ^ (r >>> 14)) >>> 0) / 4294967296;
  };
}

interface Casa {
  x: number;
  y: number;
  w: number;
  h: number;
  tono: string;
  ventanas: { x: number; y: number; w: number; h: number }[];
}

export function PuebloNocturno({ encendidas }: { encendidas: number }) {
  const { casas, luces } = useMemo(() => {
    const r = azar(2027);
    const casas: Casa[] = [];
    // Filas de casas que suben por la ladera hacia la iglesia
    const filas = [
      { y: 470, x0: 160, x1: 900, n: 10 },
      { y: 424, x0: 170, x1: 890, n: 10 },
      { y: 380, x0: 230, x1: 880, n: 9 },
      { y: 338, x0: 300, x1: 870, n: 8 },
      { y: 298, x0: 370, x1: 850, n: 7 },
      { y: 260, x0: 440, x1: 820, n: 5 },
      { y: 226, x0: 500, x1: 780, n: 4 },
    ];
    for (const f of filas) {
      const paso = (f.x1 - f.x0) / f.n;
      for (let i = 0; i < f.n; i++) {
        const w = paso * (0.82 + r() * 0.22);
        const h = 46 + r() * 16;
        const x = f.x0 + i * paso + r() * 6;
        const y = f.y - h + r() * 6;
        const nv = w > 60 ? 2 : 1;
        const ventanas = Array.from({ length: nv }, (_, k) => ({
          x: x + (nv === 1 ? w / 2 - 5 : w * (0.24 + k * 0.42)),
          y: y + 15 + r() * 5,
          w: 11,
          h: 15,
        }));
        casas.push({ x, y, w, h, tono: r() > 0.5 ? '#f3ede0' : '#e9e1cf', ventanas });
      }
    }
    // Elegimos ventanas repartidas para encender
    const todas = casas.flatMap((c, ci) => c.ventanas.map((_, vi) => `${ci}-${vi}`));
    const luces = new Map<string, number>();
    const total = Math.min(encendidas, todas.length);
    for (let i = 0; i < total; i++) {
      const idx = Math.floor(((i + 0.5) / total) * todas.length + (r() - 0.5) * 3);
      let j = Math.max(0, Math.min(todas.length - 1, idx));
      while (luces.has(todas[j])) j = (j + 1) % todas.length;
      luces.set(todas[j], i);
    }
    return { casas, luces };
  }, [encendidas]);

  // Dibujamos de atrás hacia delante (las filas altas primero)
  const orden = [...casas.keys()].reverse();

  return (
    <svg viewBox="0 0 900 600" preserveAspectRatio="xMaxYMax meet" role="img" aria-labelledby="pueblo-titulo" className="pueblo-svg">
      <title id="pueblo-titulo">Ilustración de Alhama de noche sobre el tajo, con {encendidas} ventanas encendidas</title>
      <defs>
        <radialGradient id="luna" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#fff6dc" stopOpacity=".5" />
          <stop offset="1" stopColor="#fff6dc" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="roca" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#3b2f3a" />
          <stop offset="1" stopColor="#0e1520" />
        </linearGradient>
        <linearGradient id="fundido" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#fff" stopOpacity="0" />
          <stop offset=".14" stopColor="#fff" stopOpacity="1" />
        </linearGradient>
        <mask id="mascara">
          <rect width="900" height="600" fill="url(#fundido)" />
        </mask>
      </defs>
      {Array.from({ length: 34 }, (_, i) => (
        <circle key={i} cx={(i * 131) % 880 + 10} cy={(i * 67) % 200 + 10} r={i % 3 === 0 ? 1.5 : 1} fill="#faf5ec" opacity={0.3 + (i % 4) * 0.12} />
      ))}
      <circle cx="790" cy="96" r="110" fill="url(#luna)" />
      <circle cx="790" cy="96" r="28" fill="#f6efdc" />
      <g mask="url(#mascara)">
        <path d="M0 330 L110 270 L200 300 L310 230 L420 280 L520 214 L640 262 L740 224 L900 276 L900 500 L0 500 Z" fill="#16233a" />
      </g>
      <rect x="626" y="132" width="36" height="98" fill="#e9e1cf" />
      <rect x="633" y="148" width="9" height="14" fill="#2a3346" />
      <rect x="646" y="148" width="9" height="14" fill="#2a3346" />
      <polygon points="621,132 644,104 667,132" fill="#e8704a" />
      {orden.map((ci) => {
        const c = casas[ci];
        return (
          <g key={ci}>
            <rect x={c.x} y={c.y} width={c.w} height={c.h + 70} fill={c.tono} />
            <rect x={c.x + c.w - 7} y={c.y} width="7" height={c.h + 70} fill="#000" opacity=".07" />
            <polygon points={`${c.x - 5},${c.y + 1} ${c.x + c.w / 2},${c.y - 17} ${c.x + c.w + 5},${c.y + 1}`} fill="#e8704a" />
            <polygon points={`${c.x + c.w / 2},${c.y - 17} ${c.x + c.w + 5},${c.y + 1} ${c.x + c.w / 2},${c.y + 1}`} fill="#000" opacity=".1" />
            {c.ventanas.map((v, vi) => {
              const orden = luces.get(`${ci}-${vi}`);
              const viva = orden !== undefined;
              return (
                <rect
                  key={vi}
                  x={v.x}
                  y={v.y}
                  width={v.w}
                  height={v.h}
                  rx="1.5"
                  className={viva ? 'ventana-luz ventana-viva' : undefined}
                  fill={viva ? undefined : '#2a3346'}
                  style={viva ? ({ '--d': `${0.6 + orden * 0.32}s` } as CSSProperties) : undefined}
                />
              );
            })}
          </g>
        );
      })}
      <g mask="url(#mascara)">
        <path d="M0 520 C90 500 180 512 300 500 C430 486 560 506 680 494 C780 486 850 496 900 490 L900 600 L0 600 Z" fill="url(#roca)" />
        {Array.from({ length: 24 }, (_, i) => (
          <path key={i} d={`M${20 + i * 38} ${506 + (i % 3) * 5} l${i % 2 ? 7 : -5} 100`} stroke="#0b121b" strokeOpacity=".5" strokeWidth="3" fill="none" />
        ))}
      </g>
    </svg>
  );
}
