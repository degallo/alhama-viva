// Piezas reutilizables de la presentación: pueblo interactivo, personas, cuentas animadas y QR.
import { useEffect, useMemo, useState, type CSSProperties, type ReactNode } from 'react';
import QRCode from 'qrcode';

export const URL_WEB = 'https://degallo.github.io/alhama-viva/';

const reducido = () => typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

/** Cuenta de 0 al valor al montar la diapositiva. */
export function useCuenta(valor: number, duracion = 1400, retraso = 0, desde = 0) {
  const [v, setV] = useState(reducido() ? valor : desde);
  useEffect(() => {
    if (reducido()) { setV(valor); return; }
    let raf = 0;
    const t0 = performance.now() + retraso;
    const paso = (t: number) => {
      const p = Math.max(0, Math.min(1, (t - t0) / duracion));
      setV(desde + (valor - desde) * (1 - Math.pow(1 - p, 3)));
      if (p < 1) raf = requestAnimationFrame(paso);
    };
    raf = requestAnimationFrame(paso);
    return () => cancelAnimationFrame(raf);
  }, [valor, duracion, retraso, desde]);
  return v;
}

export function num(n: number, dec = 0) {
  const [e, d] = Math.abs(n).toFixed(dec).split('.');
  return `${n < 0 ? '−' : ''}${e.replace(/\B(?=(\d{3})+(?!\d))/g, '.')}${d ? ',' + d : ''}`;
}

export function Cuenta({ valor, dec = 0, duracion, retraso, desde, sufijo }: { valor: number; dec?: number; duracion?: number; retraso?: number; desde?: number; sufijo?: ReactNode }) {
  const v = useCuenta(valor, duracion, retraso, desde);
  return (
    <span aria-label={`${num(valor, dec)}`}>
      <span aria-hidden="true">{num(v, dec)}</span>
      {sufijo}
    </span>
  );
}

/* ---------------- Pueblo interactivo ---------------- */

function azar(semilla: number) {
  let t = semilla;
  return () => {
    t = (t + 0x6d2b79f5) | 0;
    let r = Math.imul(t ^ (t >>> 15), 1 | t);
    r = (r + Math.imul(r ^ (r >>> 7), 61 | r)) ^ r;
    return ((r ^ (r >>> 14)) >>> 0) / 4294967296;
  };
}

interface CasaP { x: number; y: number; w: number; h: number; tono: string; v: { x: number; y: number }[] }

/**
 * Banda de casas para el pie de las diapositivas. `encendidas` (0-1) decide qué parte de las
 * ventanas tiene luz. Con `clicable`, cada ventana se enciende o apaga al pulsarla.
 */
export function PuebloBanda({ encendidas = 1, forma = 'colina', semilla = 7, clicable = false, alto = 300, className, style }: { encendidas?: number; forma?: 'colina' | 'llano' | 'ladera'; semilla?: number; clicable?: boolean; alto?: number; className?: string; style?: CSSProperties }) {
  const { casas, orden, total } = useMemo(() => {
    const r = azar(semilla);
    const casas: CasaP[] = [];
    const W = 1600;
    const filas = forma === 'llano' ? 3 : forma === 'ladera' ? 7 : 6;
    for (let f = 0; f < filas; f++) {
      const y = alto - 20 - f * (forma === 'llano' ? 34 : 30);
      let x0 = 0, x1 = W;
      if (forma === 'colina') { const enc = f * 95; x0 = 180 + enc; x1 = W - 180 - enc * 0.8; }
      if (forma === 'ladera') { x0 = 900 + f * 70; x1 = W - f * 18; }
      if (forma === 'llano') { x0 = -20 + f * 30; x1 = W + 20 - f * 20; }
      const n = Math.max(2, Math.round((x1 - x0) / 66));
      const paso = (x1 - x0) / n;
      for (let i = 0; i < n; i++) {
        const w = paso * (0.86 + r() * 0.2);
        const h = 34 + r() * 14;
        const x = x0 + i * paso + r() * 6;
        const yy = y - h + r() * 5;
        const nv = w > 58 ? 2 : 1;
        const v = Array.from({ length: nv }, (_, k) => ({ x: x + (nv === 1 ? w / 2 - 6 : w * (0.22 + k * 0.44)), y: yy + 13 + r() * 4 }));
        casas.push({ x, y: yy, w, h, tono: r() > 0.5 ? '#f3ede0' : '#e9e1cf', v });
      }
    }
    const ids = casas.flatMap((c, ci) => c.v.map((_, vi) => `${ci}-${vi}`));
    const orden = new Map<string, number>();
    const mezcla = [...ids];
    for (let i = mezcla.length - 1; i > 0; i--) {
      const j = Math.floor(r() * (i + 1));
      [mezcla[i], mezcla[j]] = [mezcla[j], mezcla[i]];
    }
    mezcla.forEach((id, i) => orden.set(id, i / mezcla.length));
    return { casas, orden, total: ids.length };
  }, [forma, semilla, alto]);

  const [cambiadas, setCambiadas] = useState<Set<string>>(new Set());
  const conmutar = (id: string) => setCambiadas((s) => { const n = new Set(s); if (n.has(id)) n.delete(id); else n.add(id); return n; });
  const dibujo = [...casas.keys()].reverse();

  return (
    <svg viewBox={`0 0 1600 ${alto}`} preserveAspectRatio="xMidYMax slice" className={`pueblo-banda ${className ?? ''}`} style={style} role="img" aria-label={`Casas del pueblo con ${Math.round(encendidas * total)} ventanas encendidas`}>
      {forma === 'colina' && <path d={`M0 ${alto} C 300 ${alto - 120} 500 ${alto - 230} 800 ${alto - 240} C 1100 ${alto - 230} 1300 ${alto - 120} 1600 ${alto} Z`} fill="#16233a" opacity=".8" />}
      {forma === 'ladera' && <path d={`M700 ${alto} C 1000 ${alto - 200} 1300 ${alto - 270} 1600 ${alto - 280} L1600 ${alto} Z`} fill="#16233a" opacity=".8" />}
      {dibujo.map((ci) => {
        const c = casas[ci];
        return (
          <g key={ci}>
            <rect x={c.x} y={c.y} width={c.w} height={c.h + 80} fill={c.tono} />
            <rect x={c.x + c.w - 6} y={c.y} width="6" height={c.h + 80} fill="#000" opacity=".07" />
            <polygon points={`${c.x - 4},${c.y + 1} ${c.x + c.w / 2},${c.y - 15} ${c.x + c.w + 4},${c.y + 1}`} fill="#e8704a" />
            <polygon points={`${c.x + c.w / 2},${c.y - 15} ${c.x + c.w + 4},${c.y + 1} ${c.x + c.w / 2},${c.y + 1}`} fill="#000" opacity=".1" />
            {c.v.map((v, vi) => {
              const id = `${ci}-${vi}`;
              let luz = (orden.get(id) ?? 1) < encendidas;
              if (cambiadas.has(id)) luz = !luz;
              return (
                <rect
                  key={vi}
                  x={v.x}
                  y={v.y}
                  width="12"
                  height="15"
                  rx="1.5"
                  className={`pv ${luz ? 'pv--on' : ''} ${clicable ? 'pv--clic' : ''}`}
                  onClick={clicable ? () => conmutar(id) : undefined}
                />
              );
            })}
          </g>
        );
      })}
    </svg>
  );
}

/* ---------------- Personas ilustradas (abstractas) ---------------- */

const pieles = ['#f1c7a3', '#c98c64', '#8d5a3b', '#e9b48c', '#5e3b28'];
const pelos = ['#3b2a20', '#1d1410', '#6b4a2e', '#c9c2b8', '#2b1d16'];

export function Persona({ x, y, escala = 1, piel = 0, pelo = 0, ropa = '#5fb3ba', gafas = false, moño = false }: { x: number; y: number; escala?: number; piel?: number; pelo?: number; ropa?: string; gafas?: boolean; moño?: boolean }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${escala})`}>
      <path d="M-46 120 C-46 60 -30 44 0 44 C30 44 46 60 46 120 Z" fill={ropa} />
      <circle cx="0" cy="0" r="34" fill={pieles[piel % pieles.length]} />
      <path d="M-35 -2 C-36 -36 36 -40 35 -4 C24 -22 -20 -24 -35 -2 Z" fill={pelos[pelo % pelos.length]} />
      {moño && <circle cx="0" cy="-36" r="12" fill={pelos[pelo % pelos.length]} />}
      <circle cx="-11" cy="2" r="3" fill="#0b121b" />
      <circle cx="11" cy="2" r="3" fill="#0b121b" />
      <path d="M-9 14 Q0 21 9 14" stroke="#0b121b" strokeWidth="2.5" fill="none" strokeLinecap="round" />
      {gafas && (
        <g stroke="#0b121b" strokeWidth="2" fill="none">
          <circle cx="-11" cy="2" r="8" />
          <circle cx="11" cy="2" r="8" />
          <line x1="-3" y1="2" x2="3" y2="2" />
        </g>
      )}
    </g>
  );
}

/* ---------------- QR ---------------- */

export function QR({ url = URL_WEB, tam = 180 }: { url?: string; tam?: number }) {
  const [svg, setSvg] = useState('');
  useEffect(() => {
    QRCode.toString(url, { type: 'svg', margin: 1, color: { dark: '#0b121b', light: '#ffffff' } }).then(setSvg).catch(() => setSvg(''));
  }, [url]);
  return <div className="qr" style={{ width: tam, height: tam }} role="img" aria-label={`Código QR que abre ${url}`} dangerouslySetInnerHTML={{ __html: svg }} />;
}

/* ---------------- Estructura de una diapositiva ---------------- */

export function Cabecera({ num: n, seccion, titulo }: { num?: string; seccion: string; titulo: ReactNode }) {
  return (
    <header className="d-cab">
      <span className="d-etq">{n ? `${n} · ` : ''}{seccion}</span>
      <h2 className="d-tit">{titulo}</h2>
    </header>
  );
}

export function Cielo({ luna = true }: { luna?: boolean }) {
  const estrellas = useMemo(() => Array.from({ length: 60 }, (_, i) => ({ x: (i * 263) % 1600, y: (i * 137) % 560, r: i % 4 === 0 ? 1.6 : 1, o: 0.25 + (i % 5) * 0.1 })), []);
  return (
    <svg className="d-cielo" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      {estrellas.map((s, i) => <circle key={i} cx={s.x} cy={s.y} r={s.r} fill="#faf5ec" opacity={s.o} className={i % 7 === 0 ? 'titila' : undefined} />)}
      {luna && (
        <>
          <circle cx="1360" cy="130" r="120" fill="url(#halo)" />
          <circle cx="1360" cy="130" r="30" fill="#f6efdc" />
          <defs>
            <radialGradient id="halo">
              <stop offset="0" stopColor="#fff6dc" stopOpacity=".45" />
              <stop offset="1" stopColor="#fff6dc" stopOpacity="0" />
            </radialGradient>
          </defs>
        </>
      )}
    </svg>
  );
}
