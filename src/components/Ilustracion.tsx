// Ilustraciones de sustitución con la identidad de la campaña.
// Se usan cuando todavía no hay una foto real en assets/fotos.
import { useId, type JSX } from 'react';

export type TipoIlustracion = 'fachada' | 'salon' | 'espacio-trabajo' | 'exterior' | 'dormitorio' | 'pueblo';

const C = {
  cream: '#faf5ec',
  sand: '#e8dfc9',
  terra: '#e8704a',
  teal: '#5fb3ba',
  gold: '#f2b84b',
  coral: '#f4a08a',
  night: '#0b121b',
  navy: '#1d2c44',
  deep: '#0e1a2b',
  muro: '#f6f1e6',
  sombra: '#e3dac6',
};

function azar(semilla: number) {
  let t = semilla * 9301 + 49297;
  return () => {
    t |= 0;
    t = (t + 0x6d2b79f5) | 0;
    let r = Math.imul(t ^ (t >>> 15), 1 | t);
    r = (r + Math.imul(r ^ (r >>> 7), 61 | r)) ^ r;
    return ((r ^ (r >>> 14)) >>> 0) / 4294967296;
  };
}

const elige = <T,>(r: () => number, xs: T[]) => xs[Math.floor(r() * xs.length)];

const porSeccion: Record<string, TipoIlustracion> = {
  'coworking-termadomo': 'espacio-trabajo',
  'centro-salud': 'fachada',
  colegio: 'fachada',
  'calle-encalada': 'fachada',
  'casco-historico': 'fachada',
  mercado: 'exterior',
  balneario: 'exterior',
  sierra: 'exterior',
};

export function tipoDesdeClave(clave: string): TipoIlustracion {
  if (porSeccion[clave]) return porSeccion[clave];
  const parte = clave.includes('/') ? clave.split('/')[1] : clave;
  if (parte === 'fachada' || parte === 'salon' || parte === 'espacio-trabajo' || parte === 'exterior' || parte === 'dormitorio') return parte;
  return 'pueblo';
}

interface Props {
  tipo: TipoIlustracion;
  semilla: number;
  titulo?: string;
  className?: string;
}

export function Ilustracion({ tipo, semilla, titulo, className }: Props) {
  const id = useId().replace(/:/g, '');
  const r = azar(semilla * 7 + tipo.length * 13);
  const cielos: [string, string][] = [
    ['#9fd3d6', '#f5e6c8'],
    ['#f4a08a', '#f7dcb1'],
    ['#1d2c44', '#4a5d7a'],
    ['#b9dfe0', '#faf5ec'],
  ];
  const cielo = tipo === 'pueblo' ? elige(r, [cielos[1], cielos[2]]) : elige(r, cielos);
  const acento = elige(r, [C.teal, C.terra, C.navy, C.coral]);
  const noche = cielo[0] === '#1d2c44';

  let contenido: JSX.Element;

  if (tipo === 'fachada') {
    const forma = semilla % 3;
    const puerta = elige(r, [C.teal, C.terra, C.navy, '#8b6642']);
    const muro = elige(r, [C.muro, '#f8f0e0', '#f3ece0']);
    const cristal = noche ? C.gold : '#a8c9cc';
    const maceta = (x: number, y: number, k: number) => (
      <g key={`m${x}-${y}`}>
        <rect x={x} y={y} width="16" height="12" rx="2" fill={C.terra} />
        <circle cx={x + 8} cy={y - 4} r={7 + (k % 3)} fill={k % 2 ? '#6fa266' : C.coral} />
      </g>
    );
    const reja = (x: number, y: number, w: number, h: number) => (
      <g key={`v${x}-${y}`}>
        <rect x={x} y={y} width={w} height={h} rx="3" fill={cristal} />
        {Array.from({ length: Math.round(w / 10) }, (_, i) => (
          <line key={i} x1={x + 5 + i * 10} y1={y} x2={x + 5 + i * 10} y2={y + h} stroke={C.night} strokeWidth="2" />
        ))}
        <rect x={x - 4} y={y + h} width={w + 8} height="5" fill={C.sombra} />
      </g>
    );
    contenido = (
      <>
        <rect width="400" height="300" fill={`url(#c${id})`} />
        {forma === 0 && (
          <>
            <rect x="-10" y="80" width="90" height="230" fill={C.sombra} />
            <rect x="330" y="96" width="90" height="214" fill={C.sombra} />
            <polygon points="70,84 200,32 330,84" fill={C.terra} />
            <rect x="70" y="82" width="260" height="8" fill="#c85a37" />
            <rect x="76" y="90" width="248" height="226" fill={muro} />
            <rect x="170" y="190" width="60" height="110" rx="30" fill={puerta} />
            <circle cx="219" cy="250" r="3.5" fill={C.gold} />
            {reja(100, 120, 40, 52)}
            {reja(260, 120, 40, 52)}
            {maceta(104, 178, semilla)}
            {maceta(276, 178, semilla + 1)}
          </>
        )}
        {forma === 1 && (
          <>
            <rect x="0" y="60" width="110" height="250" fill={C.sombra} />
            <rect x="300" y="110" width="110" height="200" fill="#efe7d6" />
            <polygon points="300,110 355,84 410,110" fill={C.terra} />
            <rect x="110" y="40" width="190" height="270" fill={muro} />
            <rect x="106" y="34" width="198" height="10" fill={C.sombra} />
            {[0, 1, 2, 3, 4].map((i) => <rect key={i} x={114 + i * 38} y={22} width="22" height="14" fill={muro} />)}
            {/* balcón */}
            <rect x="150" y="76" width="110" height="72" rx="3" fill={cristal} />
            <line x1="205" y1="76" x2="205" y2="148" stroke={C.night} strokeWidth="3" />
            <rect x="140" y="146" width="130" height="6" fill={C.night} />
            {Array.from({ length: 12 }, (_, i) => <line key={i} x1={144 + i * 11} y1="152" x2={144 + i * 11} y2="176" stroke={C.night} strokeWidth="2" />)}
            <rect x="140" y="174" width="130" height="4" fill={C.night} />
            {maceta(146, 140, semilla)}
            {maceta(246, 140, semilla + 2)}
            <rect x="180" y="210" width="50" height="94" rx="4" fill={puerta} />
            <rect x="186" y="216" width="38" height="36" rx="3" fill="#000" opacity=".12" />
            {reja(124, 216, 30, 40)}
            {reja(256, 216, 30, 40)}
          </>
        )}
        {forma === 2 && (
          <>
            <rect x="-10" y="70" width="70" height="240" fill="#efe7d6" />
            <rect x="60" y="66" width="290" height="250" fill={muro} />
            <polygon points="54,70 205,40 356,70" fill={C.terra} />
            <rect x="54" y="68" width="302" height="7" fill="#c85a37" />
            <rect x="350" y="92" width="60" height="220" fill={C.sombra} />
            {/* arco y puerta */}
            <path d="M88 304 v-86 a52 52 0 0 1 104 0 v86 z" fill={C.sombra} />
            <path d="M100 304 v-80 a40 40 0 0 1 80 0 v80 z" fill={puerta} />
            <line x1="140" y1="184" x2="140" y2="304" stroke="#000" strokeOpacity=".15" strokeWidth="3" />
            <circle cx="130" cy="262" r="3" fill={C.gold} />
            {/* ventana grande */}
            <rect x="222" y="110" width="96" height="84" rx="4" fill={cristal} />
            <line x1="270" y1="110" x2="270" y2="194" stroke="#fff" strokeWidth="4" />
            <line x1="222" y1="152" x2="318" y2="152" stroke="#fff" strokeWidth="4" />
            <rect x="214" y="194" width="112" height="7" fill={C.sombra} />
            {/* farol */}
            <line x1="200" y1="150" x2="200" y2="168" stroke={C.night} strokeWidth="3" />
            <rect x="192" y="168" width="16" height="22" rx="3" fill={noche ? C.gold : '#f6e2b4'} stroke={C.night} strokeWidth="2" />
            {/* banco y plantas */}
            <rect x="226" y="262" width="100" height="10" rx="3" fill="#b08559" />
            <rect x="232" y="272" width="8" height="30" fill="#8b6642" />
            <rect x="312" y="272" width="8" height="30" fill="#8b6642" />
            {maceta(66, 288, semilla)}
            {maceta(196, 288, semilla + 1)}
          </>
        )}
        <rect x="0" y="300" width="400" height="10" fill="#d8ccb2" />
      </>
    );
  } else if (tipo === 'salon' || tipo === 'dormitorio') {
    const sofa = elige(r, [C.teal, C.coral, C.navy]);
    contenido = (
      <>
        <rect width="400" height="300" fill={C.muro} />
        <rect y="220" width="400" height="80" fill="#d9c7a4" />
        <rect y="216" width="400" height="6" fill={C.sombra} />
        {/* ventana con sierra */}
        <rect x="236" y="48" width="120" height="120" rx="60" ry="10" fill={`url(#c${id})`} />
        <polygon points="236,150 270,104 300,130 330,96 356,128 356,168 236,168" fill="#7d9a8e" opacity=".85" />
        <rect x="236" y="48" width="120" height="120" rx="8" fill="none" stroke="#c9b897" strokeWidth="6" />
        <line x1="296" y1="48" x2="296" y2="168" stroke="#c9b897" strokeWidth="4" />
        {tipo === 'salon' ? (
          <>
            <rect x="34" y="160" width="170" height="60" rx="16" fill={sofa} />
            <rect x="26" y="146" width="26" height="74" rx="12" fill={sofa} />
            <rect x="186" y="146" width="26" height="74" rx="12" fill={sofa} />
            <rect x="60" y="148" width="40" height="30" rx="8" fill={C.gold} />
            <rect x="110" y="148" width="40" height="30" rx="8" fill={C.cream} />
            <rect x="60" y="236" width="120" height="10" rx="5" fill="#a77d55" />
            <line x1="70" y1="246" x2="70" y2="268" stroke="#a77d55" strokeWidth="5" />
            <line x1="170" y1="246" x2="170" y2="268" stroke="#a77d55" strokeWidth="5" />
            <line x1="214" y1="80" x2="214" y2="216" stroke={C.night} strokeWidth="3" />
            <path d="M196 80 h36 l-8 -26 h-20 z" fill={C.terra} />
          </>
        ) : (
          <>
            <rect x="30" y="150" width="190" height="70" rx="8" fill={C.cream} stroke={C.sombra} strokeWidth="3" />
            <rect x="30" y="120" width="12" height="100" fill="#a77d55" />
            <rect x="40" y="140" width="56" height="24" rx="10" fill={C.sand} />
            <rect x="96" y="160" width="124" height="60" rx="6" fill={sofa} />
          </>
        )}
        <rect x="40" y="62" width="70" height="54" rx="4" fill={C.terra} opacity=".85" />
        <circle cx="75" cy="89" r="14" fill={C.gold} />
      </>
    );
  } else if (tipo === 'espacio-trabajo') {
    contenido = (
      <>
        <rect width="400" height="300" fill={C.muro} />
        <rect y="236" width="400" height="64" fill="#d9c7a4" />
        <rect x="60" y="40" width="150" height="130" rx="8" fill={`url(#c${id})`} />
        <polygon points="60,150 96,108 130,132 168,96 210,138 210,170 60,170" fill="#7d9a8e" opacity=".85" />
        <rect x="60" y="40" width="150" height="130" rx="8" fill="none" stroke="#c9b897" strokeWidth="6" />
        <line x1="135" y1="40" x2="135" y2="170" stroke="#c9b897" strokeWidth="4" />
        {/* mesa */}
        <rect x="40" y="186" width="320" height="12" rx="4" fill="#b08559" />
        <line x1="60" y1="198" x2="60" y2="262" stroke="#8b6642" strokeWidth="6" />
        <line x1="340" y1="198" x2="340" y2="262" stroke="#8b6642" strokeWidth="6" />
        {/* portátil */}
        <path d="M150 184 h96 l-10 -54 h-76 z" fill={C.night} />
        <rect x="164" y="136" width="66" height="40" rx="2" fill={acento} opacity=".8" />
        <rect x="136" y="182" width="124" height="6" rx="3" fill="#2a3346" />
        {/* taza y planta */}
        <rect x="280" y="164" width="18" height="22" rx="4" fill={C.terra} />
        <rect x="312" y="160" width="24" height="26" rx="4" fill={C.cream} stroke={C.sombra} strokeWidth="2" />
        <circle cx="318" cy="150" r="10" fill="#6fa266" />
        <circle cx="330" cy="146" r="11" fill="#5f8f5a" />
        {/* silla */}
        <rect x="170" y="210" width="70" height="14" rx="6" fill={elige(r, [C.teal, C.coral, C.navy])} />
        <line x1="205" y1="224" x2="205" y2="270" stroke={C.night} strokeWidth="5" />
        <line x1="182" y1="276" x2="228" y2="276" stroke={C.night} strokeWidth="5" strokeLinecap="round" />
        {/* lámpara */}
        <line x1="96" y1="186" x2="110" y2="140" stroke={C.night} strokeWidth="3" />
        <path d="M100 140 h28 l-6 -16 h-16 z" fill={C.gold} />
      </>
    );
  } else if (tipo === 'exterior') {
    const conArbol = r() > 0.4;
    contenido = (
      <>
        <rect width="400" height="300" fill={`url(#c${id})`} />
        <polygon points="0,170 70,120 140,150 220,96 300,140 400,110 400,200 0,200" fill="#8fa89a" opacity=".7" />
        <rect y="180" width="400" height="120" fill={C.muro} />
        <rect y="176" width="400" height="8" fill={C.sombra} />
        <rect y="250" width="400" height="50" fill="#d9c7a4" />
        {conArbol ? (
          <>
            <rect x="80" y="160" width="12" height="96" fill="#8b6642" />
            <circle cx="86" cy="140" r="44" fill="#5f8f5a" />
            <circle cx="66" cy="128" r="6" fill={C.gold} />
            <circle cx="100" cy="150" r="6" fill={C.gold} />
            <circle cx="88" cy="118" r="6" fill={C.gold} />
          </>
        ) : (
          [40, 80, 120].map((x, i) => (
            <g key={x}>
              <rect x={x} y="222" width="28" height="30" rx="4" fill={C.terra} />
              <circle cx={x + 14} cy="212" r={14 + i * 3} fill={i === 1 ? C.coral : '#6fa266'} />
            </g>
          ))
        )}
        <rect x="200" y="214" width="130" height="10" rx="4" fill={C.cream} stroke={C.sombra} strokeWidth="2" />
        <line x1="214" y1="224" x2="214" y2="262" stroke={C.night} strokeWidth="4" />
        <line x1="316" y1="224" x2="316" y2="262" stroke={C.night} strokeWidth="4" />
        <rect x="176" y="226" width="20" height="36" rx="4" fill={acento} />
        <rect x="334" y="226" width="20" height="36" rx="4" fill={acento} />
        <circle cx="330" cy="54" r="22" fill={noche ? '#f6efdc' : C.gold} opacity=".9" />
      </>
    );
  } else {
    // pueblo
    const casas: JSX.Element[] = [];
    let k = 0;
    for (let fila = 0; fila < 5; fila++) {
      const y = 120 + fila * 34;
      const n = 6 + fila;
      for (let i = 0; i < n; i++) {
        const w = 38 + r() * 16;
        const x = (i / n) * 420 - 20 + r() * 12 + (fila % 2) * 10;
        const h = 34 + r() * 14;
        const luz = noche ? r() > 0.45 : false;
        casas.push(
          <g key={k++}>
            <rect x={x} y={y} width={w} height={h + 40} fill={fila % 2 ? C.muro : '#efe7d6'} />
            <polygon points={`${x - 4},${y} ${x + w / 2},${y - 14} ${x + w + 4},${y}`} fill={C.terra} />
            <rect x={x + w * 0.22} y={y + 12} width="8" height="10" fill={luz ? C.gold : '#56637a'} opacity={luz ? 1 : 0.55} />
            <rect x={x + w * 0.6} y={y + 12} width="8" height="10" fill={r() > 0.5 && noche ? C.gold : '#56637a'} opacity={0.75} />
          </g>,
        );
      }
    }
    contenido = (
      <>
        <rect width="400" height="300" fill={`url(#c${id})`} />
        <circle cx="320" cy="58" r="20" fill={noche ? '#f6efdc' : C.cream} opacity=".9" />
        <polygon points="0,140 60,96 120,124 190,80 260,118 330,86 400,120 400,300 0,300" fill={noche ? '#14223a' : '#c99b80'} opacity=".7" />
        <rect x="180" y="62" width="26" height="70" fill={C.muro} />
        <polygon points="176,62 193,40 210,62" fill={C.terra} />
        {casas}
        <rect y="282" width="400" height="18" fill={noche ? C.night : '#8b6a52'} opacity=".6" />
      </>
    );
  }

  return (
    <svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" role="img" aria-label={titulo ?? 'Ilustración'} className={className}>
      <defs>
        <linearGradient id={`c${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={cielo[0]} />
          <stop offset="1" stopColor={cielo[1]} />
        </linearGradient>
      </defs>
      {contenido}
    </svg>
  );
}
