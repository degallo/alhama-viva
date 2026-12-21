// Las 16 diapositivas de la presentación final del Grupo 14, en el mismo estilo:
// Poppins, blanco y negro, y mucha foto (de Jorge Velasco). Cada una añade algo que se puede pulsar.
import { useEffect, useState, type CSSProperties, type ReactNode } from 'react';
import { foto, altDe, AUTOR_FOTOS } from '../../data/fotos';
import { Cuenta, QR, URL_WEB, num } from './piezas';

const F = ({ c, className = '', alt, pos }: { c: string; className?: string; alt?: string; pos?: string }) => (
  <img src={foto(c)} alt={alt ?? altDe(c)} className={className} style={pos ? { objectPosition: pos } : undefined} draggable={false} />
);

function Dato({ children, texto, fuente }: { children: ReactNode; texto: string; fuente?: string }) {
  return (
    <div className="ds-dato" tabIndex={fuente ? 0 : undefined}>
      <b>{children}</b>
      <span>{texto}</span>
      {fuente && <small className="ds-fuente">Fuente: {fuente}</small>}
    </div>
  );
}

/* 01 · Portada */
export function D01() {
  return (
    <div className="ds ds-portada">
      <div className="ds-portada__cab">
        <span>Marketing Social y Político · Universidad de Granada</span>
        <span>Presentado por el Grupo 14</span>
      </div>
      <p className="ds-rotulo">Un mes para probar un pueblo</p>
      <p className="ds-portada__intro">
        Alhama de Granada ha perdido casi la mitad de sus vecinos desde 1950. Proponemos que los hogares que teletrabajan en Granada vivan un mes en el pueblo antes de decidir, y que la política lo haga posible.
      </p>
      <h1 className="ds-portada__marca">Alhama Viva</h1>
      <F c="pueblo-recorte" className="ds-portada__pueblo" />
    </div>
  );
}

/* 02 · Un pueblo que se va apagando */
export function D02() {
  const [ano, setAno] = useState<1950 | 2025>(2025);
  return (
    <div className="ds ds-oscura ds-centrada">
      <F c="ventana-bn" className="ds-fondo ds-fondo--zoom" />
      <h2 className="ds-titulo ds-titulo--grande">Un pueblo que<br />se va apagando</h2>
      <p className="ds-sub">
        De{' '}
        <button className={`ds-alterna ${ano === 1950 ? 'activo' : ''}`} onClick={() => setAno(1950)}>10.564 vecinos en 1950</button>{' '}a{' '}
        <button className={`ds-alterna ${ano === 2025 ? 'activo' : ''}`} onClick={() => setAno(2025)}>5.547 en 2025</button>.
        <br />Con cada casa que se cierra, peligran servicios y comercio.
      </p>
      <div className="ds-ventanas" aria-label={`${ano === 1950 ? '10.564' : '5.547'} habitantes`}>
        {Array.from({ length: 40 }, (_, i) => (
          <span key={i} className={i < (ano === 1950 ? 40 : 21) ? 'encendida' : ''} style={{ transitionDelay: `${(i % 20) * 25}ms` }} />
        ))}
        <small>Cada luz, unos 264 vecinos. Pulsa los años.</small>
      </div>
      <div className="ds-cuatro ds-cuatro--abajo">
        <Dato texto="de población en la última década" fuente="IECA (2026)"><Cuenta valor={-8.6} dec={1} sufijo=" %" /></Dato>
        <Dato texto="personas que se van y que llegan en 2024" fuente="IECA (2026)"><Cuenta valor={345} />/<Cuenta valor={271} /></Dato>
        <Dato texto="muertes y nacimientos en 2024" fuente="IECA (2026)"><Cuenta valor={64} />/<Cuenta valor={42} /></Dato>
        <Dato texto="años de edad media" fuente="Diagnóstico (E1)"><Cuenta valor={44.5} dec={1} /></Dato>
      </div>
    </div>
  );
}

/* 03 · Y sin embargo, hay una puerta abierta */
export function D03() {
  const [abierta, setAbierta] = useState(false);
  return (
    <div className="ds ds-d03">
      <div className="ds-col">
        <p className="ds-kicker">Lo que juega a favor de Alhama</p>
        <h2 className="ds-titulo">Y sin embargo,<br />hay una puerta<br />abierta</h2>
        <div className="ds-rejilla2">
          <Dato texto="de las personas ocupadas ya teletrabaja" fuente="INE (EPA) en InfoJobs (2026)"><Cuenta valor={15.6} dec={1} sufijo=" %" /></Dato>
          <Dato texto="nuevos vecinos en pueblos pequeños en 2024" fuente="MITECO (2025)"><Cuenta valor={68814} /></Dato>
          <Dato texto="en Alhama, frente a 2.685 € en Granada" fuente="idealista (2026); RealAdvisor (2026)"><Cuenta valor={900} sufijo=" €/m²" /></Dato>
          <Dato texto="hasta Granada para los días de oficina" fuente="Diagnóstico (E1)"><Cuenta valor={46.8} dec={1} sufijo=" km" /></Dato>
        </div>
        <div className="ds-deseo">
          <p><b>El 63 % querría vivir en un pueblo. Solo el 11 % lo planea.</b></p>
          <div className="ds-deseo__barras" aria-hidden="true">
            <span style={{ width: '63%' }}><i>Querría · 63 %</i></span>
            <span className="gris" style={{ width: '11%' }}><i>Lo planea · 11 %</i></span>
          </div>
          <p className="ds-suave">Sin idealizar: hay poco alquiler, tres autobuses al día y la fibra no llega a todas partes.</p>
        </div>
      </div>
      <button className={`ds-puerta ${abierta ? 'abierta' : ''}`} onClick={() => setAbierta((v) => !v)} aria-pressed={abierta} aria-label="Abrir la puerta">
        <F c="puerta" />
        <span className="ds-puerta__texto">{abierta ? 'Esa diferencia entre el 63 y el 11 es nuestra puerta.' : 'Pulsa la puerta'}</span>
      </button>
    </div>
  );
}

/* 04 · Hablamos con hogares, no con individuos */
const dudas = [
  { q: '«¿Y el trabajo de mi pareja?»', r: 'Buscamos hogares donde los dos teletrabajan al menos dos días por semana.' },
  { q: '«¿Y el colegio?»', r: 'Alhama es cabecera de comarca: colegios, instituto y centro de salud.' },
  { q: '«¿Y si nos arrepentimos?»', r: 'Por eso es un mes de prueba. Volver a Granada también vale.' },
];
export function D04() {
  const [abierta, setAbierta] = useState<number | null>(null);
  return (
    <div className="ds ds-d04">
      <div>
        <h2 className="ds-titulo">Hablamos con<br />hogares, no con<br />individuos</h2>
        <ul className="ds-dudas">
          {dudas.map((d, i) => (
            <li key={i} style={{ marginLeft: [0, 64, 22][i] }}>
              <button onClick={() => setAbierta(abierta === i ? null : i)} aria-expanded={abierta === i}>{d.q}</button>
              <p className={abierta === i ? 'visible' : ''}>{d.r}</p>
            </li>
          ))}
        </ul>
        <p className="ds-suave">Ya piensan en irse de Granada, pero Alhama todavía no está en su lista.</p>
        <p className="ds-negrita">Conducta objetivo: mudarse y empadronarse. El primer paso: vivir un mes en Alhama.</p>
      </div>
      <div className="ds-d04__lado">
        <p className="ds-negrita">La mudanza no la decide quien teletrabaja: la decide toda la familia.</p>
        <p className="ds-suave">Hogares de 28 a 45 años de Granada y su área metropolitana, que teletrabajan al menos dos días por semana y están cansados del coste y el ritmo de la ciudad.</p>
        <F c="sierra-nieve" className="ds-d04__foto" />
      </div>
    </div>
  );
}

/* 05 · Lo que frena no es el pueblo */
const barreras = [
  { t: 'Sin contactos, no hay casa', d: 'Muchas viviendas siguen cerradas: se alquilan a gente de confianza.', m: 'Respuesta: la ventanilla municipal conoce las casas y presenta al hogar.' },
  { t: 'Miedo a equivocarse', d: 'Mudarse es difícil de deshacer, y pesa el miedo a no encajar.', m: 'Respuesta: un mes sin compromiso, con un vecino que acompaña.' },
  { t: 'Alhama no está en la lista', d: 'Compite con el área metropolitana y con otros pueblos.', m: 'Respuesta: dar a conocer el pueblo y la posibilidad de probarlo.' },
];
export function D05() {
  const [i, setI] = useState<number | null>(null);
  const [puente, setPuente] = useState(false);
  return (
    <div className="ds ds-d05">
      <div className="ds-col">
        <p className="ds-kicker">Por qué no dan el paso</p>
        <h2 className="ds-titulo">Lo que frena no es<br />el pueblo: es llegar<br />sin red</h2>
        <ol className="ds-barreras">
          {barreras.map((b, k) => (
            <li key={k}>
              <button onClick={() => setI(i === k ? null : k)} aria-expanded={i === k}>
                <b>{String(k + 1).padStart(2, '0')}</b>
                <span><strong>{b.t}</strong>{b.d}{i === k && <em>{b.m}</em>}</span>
              </button>
            </li>
          ))}
        </ol>
      </div>
      <div className="ds-d05__lado">
        <h3 className="ds-h3">Faltan los puentes</h3>
        <p className="ds-suave">Si un vecino anfitrión y la ventanilla municipal les abren una casa durante un mes, probarán. Y después podrán quedarse.</p>
        <button className={`ds-puente ${puente ? 'activo' : ''}`} onClick={() => setPuente((v) => !v)} aria-pressed={puente}>
          <F c="puente-recorte" />
          <span className="ds-puente__nota">
            {puente ? 'Capital social (Coleman, Woolcock): los lazos «puente» unen a quien llega con quien ya vive allí.' : 'Pulsa el puente'}
          </span>
        </button>
      </div>
    </div>
  );
}

/* 06 · Antes de mudarte, prueba Alhama un mes */
const pasos = [
  ['Conoce', 'Una visita de exploración para ver el pueblo con calma.'],
  ['Prueba', 'Un mes viviendo y teletrabajando, con un vecino anfitrión.'],
  ['Decide', 'Con libertad: decir que no también vale.'],
  ['Quédate', 'Ayuda con el alquiler largo, el padrón y el colegio.'],
];
export function D06() {
  const [p, setP] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setP((x) => (x + 1) % 4), 2600);
    return () => clearInterval(t);
  }, []);
  return (
    <div className="ds ds-oscura ds-centrada">
      <F c="noche-sierra" className="ds-fondo ds-fondo--zoom" />
      <h2 className="ds-titulo ds-titulo--grande">Antes de mudarte,<br />prueba Alhama un mes</h2>
      <p className="ds-sub">Una estancia de prueba con casa, vecino anfitrión y ventanilla municipal.</p>
      <div className="ds-cuatro ds-pasos">
        {pasos.map(([t, d], i) => (
          <button key={t} className={i === p ? 'activo' : ''} onClick={() => setP(i)} onMouseEnter={() => setP(i)}>
            <small>{String(i + 1).padStart(2, '0')}</small>
            <strong>{t}</strong>
            <span>{d}</span>
          </button>
        ))}
      </div>
      <p className="ds-meta">
        En doce meses: <b><Cuenta valor={12} /></b> hogares visitan · <b><Cuenta valor={6} /></b> prueban un mes · <b><Cuenta valor={3} /></b> se empadronan
      </p>
    </div>
  );
}

/* 07 · Cinco palancas */
const palancas = [
  ['Producto', 'Un mes en una casa del pueblo, con orientación municipal y un vecino anfitrión.', 'Lo que se ofrece no es una casa: es la oportunidad de probar sin arriesgar.'],
  ['Precio', 'Información clara, ayuda en la búsqueda y 200 € por estancia.', 'Baja el coste económico y, sobre todo, el de buscar casa sin conocer a nadie.'],
  ['Distribución', 'Casas preparadas, coworking Termadomo e intermediarios locales.', 'Todo en un mismo sitio: la ventanilla y la web.'],
  ['Comunicación', '«Antes de mudarte, prueba Alhama»: poner el pueblo en su lista.', 'Habla de metros, euros y minutos, no de culpa.'],
  ['Socios', 'Ayuntamiento, propietarios y asociaciones: casa, confianza y acogida.', 'Sin ellos no hay casas ni red de acogida.'],
];
export function D07() {
  const [a, setA] = useState<number | null>(null);
  return (
    <div className="ds ds-d07">
      <h2 className="ds-titulo">Cinco palancas para quitar<br />el miedo al cambio</h2>
      <div className="ds-palancas">
        {palancas.map(([t, d, m], i) => (
          <button key={t} className={a === i ? 'activo' : ''} onClick={() => setA(a === i ? null : i)} aria-expanded={a === i}>
            <strong>{t}</strong>
            <span>{d}</span>
            <em>{m}</em>
          </button>
        ))}
      </div>
      <p className="ds-cuerpo"><b>Con quién:</b> Ayuntamiento, propietarios, comercio, hostelería y Balneario. <b>En contra:</b> las empresas que piden ir a la oficina.</p>
      <F c="tajo-recorte" className="ds-d07__tajo" />
    </div>
  );
}

/* 08 · 4.700 € y doce meses */
const partidas: [string, number, boolean][] = [
  ['Coordinación municipal', 1200, true],
  ['Ayuda a 6 estancias', 1200, false],
  ['Captación de propietarios', 650, false],
  ['Comunicación', 300, false],
  ['Acogida vecinal', 300, true],
  ['Comprobar conexión', 300, false],
  ['Seguimiento y evaluación', 300, false],
  ['Materiales', 250, false],
  ['Herramientas digitales', 200, false],
];
const fases: [string, number, number][] = [
  ['Preparación', 1, 2], ['Puesta a punto', 3, 4], ['Lanzamiento', 5, 5], ['Estancias de prueba', 6, 9], ['Seguimiento', 6, 11], ['Evaluación', 12, 12],
];
export function D08() {
  const [ver, setVer] = useState<'todo' | 'dinero' | 'especie'>('todo');
  const [mes, setMes] = useState<number | null>(null);
  const total = partidas.filter(([, , e]) => ver === 'todo' || (ver === 'especie') === e).reduce((s, [, v]) => s + v, 0);
  return (
    <div className="ds ds-d08">
      <div className="ds-d08__cab">
        <div>
          <p className="ds-kicker">Cuánto cuesta y cuándo</p>
          <h2 className="ds-titulo"><Cuenta valor={4700} sufijo=" €" /> y doce meses</h2>
          <p className="ds-suave">3.200 € de dinero y 1.500 € en especie (en gris), con financiación mixta: Ayuntamiento, ayudas públicas, comercio local y voluntariado.</p>
        </div>
        <F c="fuente-bn" className="ds-d08__foto" />
      </div>
      <div className="ds-d08__cuerpo">
        <div>
          <div className="ds-seg" role="group" aria-label="Qué partidas ver">
            {(['todo', 'dinero', 'especie'] as const).map((k) => (
              <button key={k} className={ver === k ? 'activo' : ''} onClick={() => setVer(k)}>{k === 'todo' ? 'Todo' : k === 'dinero' ? 'Dinero' : 'En especie'}</button>
            ))}
            <span className="ds-seg__total">{num(total)} €</span>
          </div>
          <ul className="ds-barras">
            {partidas.map(([t, v, e]) => {
              const visible = ver === 'todo' || (ver === 'especie') === e;
              return (
                <li key={t} className={visible ? '' : 'apagada'}>
                  <span>{t}</span>
                  <i><s className={e ? 'gris' : ''} style={{ width: `${(v / 1200) * 100}%` }} /></i>
                  <b>{num(v)} €</b>
                </li>
              );
            })}
          </ul>
        </div>
        <div className="ds-gantt" onMouseLeave={() => setMes(null)}>
          <div className="ds-gantt__meses">
            <span />
            {Array.from({ length: 12 }, (_, i) => (
              <button key={i} className={mes === i + 1 ? 'activo' : ''} onMouseEnter={() => setMes(i + 1)} onFocus={() => setMes(i + 1)} onClick={() => setMes(i + 1)} aria-label={`Mes ${i + 1}`}>{i + 1}</button>
            ))}
          </div>
          {fases.map(([t, a, b]) => {
            const enMes = mes !== null && mes >= a && mes <= b;
            return (
              <div key={t} className={`ds-gantt__fila ${mes !== null ? (enMes ? 'activa' : 'tenue') : ''}`}>
                <span>{t}</span>
                <div><s style={{ gridColumn: `${a} / ${b + 1}` }} /></div>
              </div>
            );
          })}
          <p className="ds-suave">{mes ? `Mes ${mes}: ${fases.filter(([, a, b]) => mes >= a && mes <= b).map(([t]) => t.toLowerCase()).join(' y ')}.` : 'Al cerrar el año medimos dónde se cae el camino: visitas, estancias y traslados.'}</p>
        </div>
      </div>
    </div>
  );
}

/* 09 · Lo hemos construido: recorrido automático por la web (unos 18 segundos, sin pulsar nada) */
const tour: { n: string; ruta: string; t: string; d: string; x: number; y: number; v?: number }[] = [
  { n: 'inicio', ruta: '', t: 'La web de la campaña', d: 'Un mes para probar Alhama, a 46,8 km de Granada', x: 0.1807, y: 0.5334 },
  { n: 'casas', ruta: '/casas', t: 'Casas con filtros', d: 'Teletrabajo, conexión medida, mascotas, exterior', x: 0.1951, y: 0.8775 },
  { n: 'ficha', ruta: '/casas/casa-01', t: 'Ficha verificada', d: 'Lo que ha comprobado la ventanilla y la solicitud de estancia', x: 0.7597, y: 0.8008 },
  { n: 'prueba', ruta: '/prueba', t: 'Recomendador', d: 'Cinco preguntas y las casas que encajan con el hogar', x: 0.678, y: 0.3109 },
  { n: 'ofrece', ruta: '/ofrece-tu-casa', t: 'Ofrece tu casa', d: 'El vecino la publica paso a paso; la ventanilla la verifica', x: 0.209, y: 0.5609, v: 0.82 },
  { n: 'panel', ruta: '/panel', t: 'Panel y mensajes', d: 'Hogar y anfitrión hablan antes de llegar', x: 0.5695, y: 0.5183, v: 0.8 },
  { n: 'transparencia', ruta: '/transparencia', t: 'Transparencia', d: 'Objetivos, presupuesto y fases del piloto', x: 0.7685, y: 0.1312 },
];
const DUR = 2600;
const ANCHO_P = 860;
const ALTO_IMG = (ANCHO_P * 1500) / 1440;
const ALTO_P = 520;
const despl = (y: number, v = 0.5) => Math.min(Math.max(y * ALTO_IMG - ALTO_P * v, 0), ALTO_IMG - ALTO_P);
const urlTour = (n: string) => `${import.meta.env.BASE_URL}presentacion/tour/${n}.webp`;

export function D09() {
  const [i, setI] = useState(0);
  useEffect(() => {
    tour.forEach((e) => { const im = new Image(); im.src = urlTour(e.n); });
  }, []);
  useEffect(() => {
    const t = setTimeout(() => setI((x) => (x + 1) % tour.length), DUR);
    return () => clearTimeout(t);
  }, [i]);
  const e = tour[i];
  const s1 = despl(e.y, e.v);
  const s0 = i === 0 ? 0 : Math.max(0, s1 - 150);
  const ant = tour[(i + tour.length - 1) % tour.length];
  return (
    <div className="ds ds-d09">
      <h2 className="ds-titulo">No solo lo hemos pensado:<br />lo hemos construido</h2>
      <div className="ds-d09__cuerpo">
        <div className="ds-navegador">
          <div className="ds-navegador__barra"><i /><i /><i /><span>degallo.github.io/alhama-viva{e.ruta ? `/#${e.ruta}` : ''}</span></div>
          <div className="ds-tour" style={{ height: ALTO_P }}>
            <img className="ds-tour__img ds-tour__img--ant" src={urlTour(ant.n)} alt="" style={{ transform: `translateY(${-despl(ant.y, ant.v)}px)` }} draggable={false} />
            <img
              key={e.n}
              className="ds-tour__img"
              src={urlTour(e.n)}
              alt={`${e.t}: ${e.d}`}
              style={{ '--s0': `${-s0}px`, '--s1': `${-s1}px`, animationDuration: `${DUR}ms` } as CSSProperties}
              draggable={false}
            />
            <span className="ds-tour__cursor" style={{ left: e.x * ANCHO_P, top: e.y * ALTO_IMG - s1 }} aria-hidden="true">
              <svg viewBox="0 0 24 24" width="26" height="26"><path d="M4 2l15 9-6.5 1.6L16 20l-3 1.4-3.5-7.3L4 18z" fill="#161616" stroke="#fff" strokeWidth="1.5" strokeLinejoin="round" /></svg>
              <i key={e.n} />
            </span>
            <div className={`ds-tour__rotulo ${e.x < 0.5 ? 'dcha' : ''}`} key={`r-${e.n}`}>
              <strong>{e.t}</strong>
              <span>{e.d}</span>
            </div>
            <div className="ds-tour__barra" aria-hidden="true">
              {tour.map((t, k) => <s key={t.n} className={k < i ? 'hecho' : k === i ? 'ahora' : ''} style={k === i ? { animationDuration: `${DUR}ms` } : undefined} />)}
            </div>
          </div>
        </div>
        <div>
          <ol className="ds-lista ds-lista--tour">
            {tour.slice(1).map((t, k) => (
              <li key={t.n} className={i === k + 1 ? 'activo' : ''} onClick={() => setI(k + 1)}>
                <b>{String(k + 1).padStart(2, '0')}</b>{t.t}
              </li>
            ))}
          </ol>
          <div className="ds-qr">
            <QR tam={110} />
            <div><strong>Escanéalo<br />y pruébalo</strong><small>Prototipo académico: casas y personas simuladas</small></div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* 10 · ¿Y si un mes de prueba no basta? */
const vias = [
  ['Electoral', 'Un partido la lleva en su programa y pide el voto.', 'Nuestra propuesta entra en el debate de las elecciones.'],
  ['Parlamentaria', 'Consigue apoyos para aprobarla y financiarla.', 'Hace falta presupuesto: no basta con ganar el debate.'],
  ['Gubernamental', 'La Administración la pone en marcha con pueblos como Alhama.', 'El piloto de Alhama sirve de modelo para otros pueblos.'],
];
export function D10() {
  const [v, setV] = useState<number | null>(null);
  return (
    <div className="ds ds-oscura ds-centrada">
      <F c="calle-noche" className="ds-fondo ds-fondo--zoom" />
      <h2 className="ds-titulo ds-titulo--grande">¿Y si un mes de<br />prueba no basta?</h2>
      <p className="ds-sub">Alquiler a largo plazo, conexión, transporte y dinero estable no dependen de una web ni de unos vecinos.</p>
      <p className="ds-rotulo">Nuestra demanda política</p>
      <p className="ds-demanda">Que el Gobierno, con la Junta y los ayuntamientos, financie programas para atraer nuevos vecinos: vivienda rural, teletrabajo, estancias de prueba y acogida municipal.</p>
      <div className="ds-tres">
        {vias.map(([t, d, m], i) => (
          <button key={t} className={v === i ? 'activo' : ''} onClick={() => setV(v === i ? null : i)} aria-expanded={v === i}>
            <strong>{t}</strong>
            <span>{d}</span>
            <em>{m}</em>
          </button>
        ))}
      </div>
    </div>
  );
}

/* 11 · Nadie propone probar antes de mudarse */
type Marca = 'si' | 'medio' | 'no';
const columnas = ['Vivienda rural', 'Teletrabajo y conexión', 'Figura tipo ventanilla', 'Estancias de prueba'];
const partidos: [string, Marca[]][] = [
  ['PP', ['si', 'si', 'no', 'no']],
  ['PSOE', ['si', 'no', 'no', 'no']],
  ['Vox', ['medio', 'no', 'no', 'no']],
  ['Frente Amplio', ['si', 'si', 'si', 'no']],
  ['Podemos', ['medio', 'no', 'no', 'no']],
  ['Adelante Andalucía', ['medio', 'si', 'no', 'no']],
];
const M = ({ m }: { m: Marca }) => <i className={`ds-marca ds-marca--${m}`} aria-label={m === 'si' ? 'Lo recoge' : m === 'medio' ? 'De forma genérica' : 'No consta'} />;
export function D11() {
  const [col, setCol] = useState<number | null>(3);
  return (
    <div className="ds ds-d11">
      <div className="ds-col">
        <p className="ds-kicker">Lo que dicen los programas del 29-N</p>
        <h2 className="ds-titulo">Nadie propone<br />probar antes<br />de mudarse</h2>
        <table className="ds-tabla">
          <thead>
            <tr>
              <th />
              {columnas.map((c, i) => (
                <th key={c}><button className={col === i ? 'activo' : ''} onClick={() => setCol(col === i ? null : i)}>{c}</button></th>
              ))}
            </tr>
          </thead>
          <tbody>
            {partidos.map(([p, ms]) => (
              <tr key={p} className={p === 'Frente Amplio' ? 'fuerte' : ''}>
                <th scope="row">{p}</th>
                {ms.map((m, i) => <td key={i} className={col === i ? 'col' : ''}><M m={m} /></td>)}
              </tr>
            ))}
          </tbody>
        </table>
        <p className="ds-leyenda"><M m="si" /> Lo recoge <M m="medio" /> De forma genérica <M m="no" /> No consta</p>
      </div>
      <div className="ds-d11__lado">
        <F c="cueva-noche" className="ds-d11__foto" />
        <h3 className="ds-h3">Referencia: Frente Amplio</h3>
        <p className="ds-suave">La única con oficinas comarcales, parecidas a nuestra ventanilla municipal. Sacó 10 diputados (5,1 %).</p>
        <p className="ds-negrita">Lección: la causa no es de ningún partido.</p>
      </div>
    </div>
  );
}

/* 12 · ¿Vivienda o despoblación? */
export function D12() {
  const [votos, setVotos] = useState({ a: 0, b: 0 });
  const total = votos.a + votos.b;
  const pc = (n: number) => (total ? Math.round((n / total) * 100) : 0);
  return (
    <div className="ds ds-d12">
      <div className="ds-d12__cab">
        <h2 className="ds-titulo">¿Vivienda o<br />despoblación?</h2>
        <p className="ds-negrita">Antes de comunicar, hay que saber qué mensaje convence. <span className="ds-suave">Votad en clase: pulsad el encuadre que os convence más.</span></p>
      </div>
      <div className="ds-d12__encuadres">
        {([['a', 'ventana', 'Encuadre A · Vivienda', '«Una casa a menos de una hora de Granada: vive un mes en Alhama antes de decidir»'], ['b', 'olivar-nieve', 'Encuadre B · Despoblación', '«Que Alhama no se vacíe: nuevos vecinos para un pueblo con futuro»']] as const).map(([k, c, r, q]) => (
          <button key={k} className="ds-encuadre" onClick={() => setVotos((v) => ({ ...v, [k]: v[k] + 1 }))}>
            <F c={c} />
            <small className="ds-rotulo">{r}</small>
            <strong>{q}</strong>
            <span className="ds-voto">
              <i style={{ width: `${pc(votos[k])}%` }} />
              <em>{votos[k]} {votos[k] === 1 ? 'voto' : 'votos'}{total ? ` · ${pc(votos[k])} %` : ''}</em>
            </span>
          </button>
        ))}
      </div>
      <p className="ds-cuerpo">
        <b>Cómo:</b> dos grupos de discusión y una encuesta de 600 personas en la que la mitad ve A y la otra mitad, B. <b>Modelo:</b> el votante compara propuestas (elección racional), aunque las ideas del partido también pesan.
        {total > 0 && <button className="ds-enlace" onClick={() => setVotos({ a: 0, b: 0 })}>Reiniciar votos</button>}
      </p>
    </div>
  );
}

/* 13 · La protagonista es la propuesta */
export function D13() {
  const [lado, setLado] = useState<0 | 1 | null>(null);
  const tarjetas = [
    ['iglesia-nieve', 'Causa social', 'Alhama Viva', '«Antes de mudarte, prueba Alhama»'],
    ['tajo', 'Propuesta política', 'Alhama, un lugar para vivir', 'Verde oliva, beige y blanco. El partido es solo la referencia del análisis.'],
  ] as const;
  return (
    <div className="ds ds-d13">
      <h2 className="ds-titulo">La protagonista es la<br />propuesta, no el partido</h2>
      <div className="ds-d13__dos">
        {tarjetas.map(([c, r, t, d], i) => (
          <button key={t} className={`ds-tarjeta ${lado === null ? '' : lado === i ? 'activo' : 'tenue'}`} onMouseEnter={() => setLado(i as 0 | 1)} onMouseLeave={() => setLado(null)} onFocus={() => setLado(i as 0 | 1)} onBlur={() => setLado(null)}>
            <F c={c} />
            <small className="ds-rotulo">{r}</small>
            <strong>{t}</strong>
            <span>{d}</span>
          </button>
        ))}
      </div>
      <p className="ds-claim">«Alhama de Granada: vivienda rural, teletrabajo y nuevas oportunidades»</p>
    </div>
  );
}

/* 14 · Un mismo mensaje */
const canales = [
  ['Instagram · Reels', 'Presenta la propuesta en 45 segundos y lleva a la web.', 'Vídeo de 45 segundos'],
  ['Web Alhama Viva', 'Requisitos, costes y estado, para decidir con información.', 'degallo.github.io/alhama-viva'],
  ['Jornada abierta', 'Vecinos, asociaciones e instituciones: dudas cara a cara.', 'Jornada abierta en Alhama'],
];
const etica = [
  'Sin microsegmentación: el mismo mensaje para todos',
  'Sin datos de ideología, voto, religión, origen ni salud',
  'IA solo para redactar: ni testimonios ni voces falsas',
  'Emisor visible y estado real de la propuesta',
];
export function D14() {
  const [c, setC] = useState(0);
  return (
    <div className="ds ds-d14">
      <h2 className="ds-titulo">Un mismo mensaje,<br />público e igual para todos</h2>
      <div className="ds-d14__cuerpo">
        <div className="ds-movil">
          <F c="cueva-vertical" />
          <strong>Antes de mudarte, prueba Alhama</strong>
          <span key={c}>{canales[c][2]}</span>
        </div>
        <ol className="ds-canales">
          {canales.map(([t, d], i) => (
            <li key={t}>
              <button className={c === i ? 'activo' : ''} onClick={() => setC(i)} onMouseEnter={() => setC(i)}>
                <b>{String(i + 1).padStart(2, '0')}</b>
                <span><strong>{t}</strong>{d}</span>
              </button>
            </li>
          ))}
        </ol>
        <div className="ds-etica">
          <p className="ds-rotulo">Ética y datos</p>
          <ul>{etica.map((e) => <li key={e}>{e}</li>)}</ul>
        </div>
      </div>
    </div>
  );
}

/* 15 · Volver a encender las luces del pueblo */
export function D15() {
  return (
    <div className="ds ds-oscura ds-centrada ds-d15">
      <F c="carretera-noche" className="ds-fondo ds-fondo--zoom" />
      <h2 className="ds-titulo ds-titulo--grande">Volver a encender<br />las luces del pueblo</h2>
      <p className="ds-sub ds-negrita">Antes de mudarte, prueba Alhama.</p>
      <a className="ds-gracias" href={URL_WEB} target="_blank" rel="noreferrer">
        <QR tam={130} />
        <span><strong>Gracias</strong>degallo.github.io/alhama-viva</span>
      </a>
      <p className="ds-autores">Grupo 14 · Javier Benítez Escobedo · Alejandro Manchón Alfonso · Daniel Ruiz García</p>
    </div>
  );
}

/* 16 · Fuentes y créditos */
const fuentes = [
  'INE, vía Foro-Ciudad (2025): población de Alhama de Granada 1950-2025',
  'IECA – SIMA (2026): pérdida de población 2014-2024, movimientos migratorios y naturales de 2024',
  'INE (EPA) en InfoJobs (2025): teletrabajo en España',
  'MITECO (2025): nuevos residentes en municipios de menos de 5.000 habitantes',
  'Tinsa (2025) y RealAdvisor (2026): precio de la vivienda en Granada capital y en Alhama',
  'Fotocasa Research (2025): deseo y plan de vivir en un entorno rural',
  'CIS, estudio 3584 (2026): factores de voto y principales problemas',
  'Programas electorales de las elecciones del 29-N (análisis propio, entrega E4)',
];
export function D16() {
  return (
    <div className="ds ds-d16">
      <h2 className="ds-titulo">Fuentes y créditos</h2>
      <div className="ds-d16__cuerpo">
        <ul className="ds-fuentes">{fuentes.map((f) => <li key={f}>{f}</li>)}</ul>
        <div>
          <p className="ds-rotulo">Fotografías</p>
          <h3 className="ds-h3">{AUTOR_FOTOS}</h3>
          <p className="ds-suave">Prototipo web: degallo.github.io/alhama-viva. Las casas, personas y cifras de la web son simuladas.</p>
          <p className="ds-suave">Diapositiva de apoyo: no forma parte de la exposición.</p>
        </div>
      </div>
    </div>
  );
}
