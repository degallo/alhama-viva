// Diapositivas 1-8: parte social de la presentación del Grupo 14.
import { useEffect, useRef, useState, type CSSProperties } from 'react';
import {
  AlertTriangle, BarChart3, Briefcase, Car, Coffee, Compass, Euro, HeartHandshake, Home, Hourglass, KeyRound, Landmark,
  Laptop, LogOut, MapPin, Megaphone, RotateCcw, Scale, Search, Sprout, Target, TrendingDown, Users, Handshake,
} from 'lucide-react';
import { Cabecera, Cielo, Cuenta, Persona, PuebloBanda, num, useCuenta } from './piezas';
import { SimboloLogo } from '../../components/comunes';

/* 1 · Portada */
export function D01() {
  const luz = useCuenta(1, 3200, 600);
  return (
    <div className="d d--noche">
      <Cielo />
      <div className="d-portada">
        <span className="d-etq d-etq--claro">Grupo 14 · Marketing social y político · Universidad de Granada</span>
        <h1 className="d-marca"><SimboloLogo /> Alhama Viva</h1>
        <p className="d-claim">Antes de mudarte, prueba Alhama</p>
        <p className="d-sub">Una propuesta social y política contra la despoblación de Alhama de Granada</p>
        <p className="d-autores">Javier Benítez Escobedo · Alejandro Manchón Alfonso · Daniel Ruiz García</p>
      </div>
      <PuebloBanda encendidas={luz} forma="colina" clicable alto={380} className="d-pie-pueblo" />
      <p className="d-pista">Pulsa una ventana para encenderla o apagarla</p>
    </div>
  );
}

/* 2 · El problema */
export function D02() {
  const [ano, setAno] = useState<1950 | 2025>(2025);
  const [poblacion, setPoblacion] = useState(10564);
  useEffect(() => {
    const destino = ano === 2025 ? 5547 : 10564;
    const desde = poblacion;
    if (desde === destino) return;
    let raf = 0;
    const t0 = performance.now() + (desde === 10564 && ano === 2025 ? 500 : 0);
    const paso = (t: number) => {
      const p = Math.max(0, Math.min(1, (t - t0) / 1800));
      setPoblacion(desde + (destino - desde) * (1 - Math.pow(1 - p, 3)));
      if (p < 1) raf = requestAnimationFrame(paso);
    };
    raf = requestAnimationFrame(paso);
    return () => cancelAnimationFrame(raf);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ano]);
  const [abierta, setAbierta] = useState<number | null>(null);
  const tarjetas = [
    { icono: <LogOut />, titulo: 'Se van 345', sub: 'llegan 271 (2024)', a: ['Salidas', 345], b: ['Llegadas', 271] },
    { icono: <Hourglass />, titulo: 'Mueren 64', sub: 'nacen 42 (2024)', a: ['Defunciones', 64], b: ['Nacimientos', 42] },
    { icono: <Users />, titulo: '44,5 años', sub: 'de edad media', a: null, b: null },
  ] as const;

  return (
    <div className="d d--noche">
      <Cielo />
      <Cabecera num="01" seccion="El problema" titulo="Un pueblo que se va apagando" />
      <div className="d02-cifras">
        <div>
          <span className="d02-gris">10.564</span>
          <span className="d-mini">1950 · habitantes</span>
        </div>
        <span className="d02-flecha">→</span>
        <div>
          <span className="d02-oro">{num(poblacion)}</span>
          <span className="d-mini">{ano === 2025 ? '2025' : '1950'} · habitantes</span>
        </div>
      </div>
      <div className="d-conmuta d02-conmuta" role="group" aria-label="Año">
        <button aria-pressed={ano === 1950} onClick={() => setAno(1950)}>1950</button>
        <button aria-pressed={ano === 2025} onClick={() => setAno(2025)}>2025</button>
      </div>
      <span className="d-chip d-chip--terra d02-chip"><TrendingDown size={18} /> −8,6 % de población en una década (2014-2024)</span>
      <div className="d02-tarjetas">
        {tarjetas.map((t, i) => (
          <button key={t.titulo} className={`d02-tarjeta ${abierta === i ? 'abierta' : ''}`} onClick={() => setAbierta(abierta === i ? null : i)} aria-expanded={abierta === i}>
            <span className="d-icono d-icono--terra">{t.icono}</span>
            <span><b>{t.titulo}</b><small>{t.sub}</small></span>
            {abierta === i && t.a && t.b && (
              <span className="d02-barras">
                {[t.a, t.b].map(([n, v]) => (
                  <span key={n as string} className="d02-barra">
                    <span>{n}</span>
                    <i style={{ width: `${((v as number) / (t.a![1] as number)) * 100}%` }} />
                    <b>{v}</b>
                  </span>
                ))}
              </span>
            )}
            {abierta === i && !t.a && <span className="d02-barras"><span className="d02-nota">La franja de 28 a 45 años es la que más falta en el pueblo.</span></span>}
          </button>
        ))}
      </div>
      <div className="d02-importa">
        <span className="d-icono d-icono--oro"><Target /></span>
        <div>
          <b>¿Por qué importa?</b>
          <p>Menos vecinos ponen en riesgo los servicios y el comercio del pueblo.<br />No es un bache: es un problema estructural.</p>
        </div>
      </div>
      <PuebloBanda encendidas={poblacion / 10564} forma="ladera" alto={430} className="d-pie-pueblo" semilla={21} />
      <p className="d-fuente">Fuentes: INE; IECA – SIMA (2026). Cambia el año para ver cómo se apagan las ventanas.</p>
    </div>
  );
}

/* 3 · La oportunidad */
export function D03() {
  const coche = useRef<SVGAnimateMotionElement>(null);
  const [enMarcha, setEnMarcha] = useState(false);
  const viajar = () => { setEnMarcha(true); try { coche.current?.beginElement(); } catch { /* sin SMIL */ } };
  useEffect(() => { const t = setTimeout(viajar, 900); return () => clearTimeout(t); }, []);
  const [sinIdealizar, setSinIdealizar] = useState(false);
  const deseo = useCuenta(63, 1400, 400);
  const plan = useCuenta(11, 1400, 600);
  return (
    <div className="d d--claro">
      <Cabecera num="02" seccion="La oportunidad" titulo="Y sin embargo, hay una puerta abierta" />
      <div className="d03-stats">
        <div className="d-tarjeta d03-stat">
          <span className="d-icono d-icono--teal"><Laptop /></span>
          <div><b className="d-num d-num--teal"><Cuenta valor={15.6} dec={1} sufijo=" %" /></b><p>de las personas ocupadas teletrabajó en 2025</p></div>
        </div>
        <div className="d-tarjeta d03-stat">
          <span className="d-icono d-icono--teal"><Sprout /></span>
          <div><b className="d-num d-num--teal"><Cuenta valor={68814} retraso={150} /></b><p>nuevos vecinos en pueblos de menos de 5.000 habitantes en 2024</p></div>
        </div>
        <div className="d-tarjeta d03-stat">
          <span className="d-icono d-icono--terra"><Euro /></span>
          <div><b className="d-num d-num--terra">~<Cuenta valor={900} retraso={300} sufijo=" €" /></b><p>por m² en Alhama, frente a 2.685 €/m² en Granada capital</p></div>
        </div>
      </div>
      <div className="d03-banda">
        <div className="d03-par">
          <div><b className="d-num d-num--oro">{Math.round(deseo)} %</b><span className="d-mini">querría vivir en un pueblo</span><i className="d03-barra"><span style={{ width: `${deseo}%` }} /></i></div>
          <div><b className="d-num d-num--coral">{Math.round(plan)} %</b><span className="d-mini">lo planea de verdad</span><i className="d03-barra d03-barra--coral"><span style={{ width: `${plan}%` }} /></i></div>
        </div>
        <p>El deseo existe. Lo que falta es un camino seguro para dar el paso. <span className="d03-hueco">52 puntos de distancia</span></p>
      </div>
      <div className="d03-ruta">
        <svg viewBox="0 0 1440 170" aria-label="Trayecto de 46,8 km entre Granada y Alhama">
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <rect key={i} x={10 + i * 30} y={60 - (i % 3) * 18} width="24" height={100 + (i % 3) * 18} fill="#1d2c44" rx="2" />
          ))}
          {[0, 1, 2, 3, 4, 5].map((i) => [0, 1, 2].map((k) => <rect key={`${i}${k}`} x={16 + i * 30} y={80 + k * 22 - (i % 3) * 18} width="5" height="6" fill="#f2b84b" opacity=".8" />))}
          <path id="ruta" d="M200 140 C 450 110, 600 150, 800 125 S 1150 145, 1280 132" stroke="#f2b84b" strokeWidth="4" strokeDasharray="2 12" strokeLinecap="round" fill="none" />
          {[0, 1, 2, 3].map((i) => (
            <g key={i} transform={`translate(${1290 + i * 36} ${108 - (i % 2) * 14})`}>
              <rect width="32" height="42" fill="#faf5ec" stroke="#e3dac6" />
              <polygon points="-4,0 16,-16 36,0" fill="#e8704a" />
              <rect x="12" y="14" width="8" height="10" fill="#f2b84b" />
            </g>
          ))}
          <g className="d03-coche" style={{ visibility: enMarcha ? 'visible' : 'hidden' }}>
            <animateMotion ref={coche} dur="2.6s" fill="freeze" begin="indefinite" calcMode="spline" keyTimes="0;1" keySplines="0.45 0 0.25 1" path="M200 140 C 450 110, 600 150, 800 125 S 1150 145, 1280 132" />
            <g transform="translate(0 -8)">
              <rect x="-22" y="-14" width="44" height="18" rx="6" fill="#e8704a" />
              <rect x="-12" y="-24" width="24" height="12" rx="4" fill="#e8704a" />
              <rect x="-8" y="-21" width="16" height="7" rx="2" fill="#faf5ec" opacity=".8" />
              <circle cx="-12" cy="5" r="5" fill="#0b121b" />
              <circle cx="12" cy="5" r="5" fill="#0b121b" />
            </g>
          </g>
          <text x="40" y="168" className="d03-lugar">Granada</text>
          <text x="1300" y="168" className="d03-lugar">Alhama</text>
        </svg>
        <div className="d03-km">
          <b className="d-num d-num--terra">46,8 km</b> <span>a Granada · asumible los días presenciales</span>
          <button className="d-boton d-boton--suave" onClick={viajar}><Car size={18} /> Hacer el trayecto</button>
        </div>
      </div>
      <button className={`d03-aviso ${sinIdealizar ? 'abierto' : ''}`} onClick={() => setSinIdealizar((v) => !v)} aria-expanded={sinIdealizar}>
        <AlertTriangle size={18} /> <b>Sin idealizar:</b>
        {sinIdealizar ? <span> poco alquiler, 3 autobuses al día a Granada (unos 80 min) y fibra por confirmar fuera del núcleo.</span> : <span> pulsa para ver lo que no es tan fácil</span>}
      </button>
      <p className="d-fuente">Fuentes: INE (EPA) en InfoJobs (2025); MITECO (2025); Tinsa (2025) y RealAdvisor (2026); Fotocasa Research (2025)</p>
    </div>
  );
}

/* 4 · Público objetivo */
const fasesTT = ['Precontemplación', 'Contemplación', 'Preparación', 'Acción', 'Mantenimiento'];
export function D04() {
  const [burbuja, setBurbuja] = useState<number | null>(null);
  const [respecto, setRespecto] = useState<'granada' | 'alhama'>('granada');
  const burbujas = [
    { t: '¿Y el trabajo de mi pareja?', r: 'Por eso hablamos con el hogar: si la pareja va a diario a Granada, quien teletrabaja no decide solo.', x: 180, y: 70 },
    { t: '¿Y el colegio?', r: 'Alhama es cabecera comarcal: colegios, instituto y centro de salud dan servicio también a los pueblos vecinos.', x: 440, y: 120 },
    { t: '¿Y si nos arrepentimos?', r: 'Mudarse es difícil de revertir. Por eso, primero un mes de prueba y sin compromiso.', x: 60, y: 175 },
  ];
  return (
    <div className="d d--claro">
      <Cabecera num="03" seccion="Público objetivo" titulo="Hablamos con hogares, no con individuos" />
      <div className="d04">
        <div className="d04-escena">
          <svg viewBox="0 0 640 420" className="d04-familia" aria-label="Ilustración de un hogar con dos adultos y un niño">
            <ellipse cx="300" cy="392" rx="250" ry="22" fill="#e8dfc9" />
            <circle cx="520" cy="210" r="90" fill="#fbe7c4" />
            <g transform="translate(470 230)">
              <polygon points="0,40 50,0 100,40" fill="#e8704a" />
              <rect x="10" y="40" width="80" height="70" fill="#faf5ec" stroke="#e3dac6" strokeWidth="3" />
              <rect x="40" y="62" width="20" height="24" fill="#f2b84b" />
            </g>
            <Persona x={200} y={250} escala={1.45} piel={0} pelo={2} ropa="#5fb3ba" moño />
            <Persona x={390} y={240} escala={1.55} piel={2} pelo={1} ropa="#e8704a" />
            <Persona x={295} y={300} escala={0.95} piel={3} pelo={0} ropa="#f2b84b" />
            <rect x="140" y="330" width="110" height="60" rx="6" fill="#1d2c44" />
            <rect x="150" y="338" width="90" height="44" rx="3" fill="#5fb3ba" opacity=".7" />
          </svg>
          {burbujas.map((b, i) => (
            <button key={b.t} className={`d04-burbuja ${burbuja === i ? 'activa' : ''}`} style={{ left: b.x, top: b.y }} onClick={() => setBurbuja(burbuja === i ? null : i)} aria-expanded={burbuja === i}>
              {b.t}
            </button>
          ))}
          {burbuja !== null && <div className="d04-respuesta" role="status"><b>{burbujas[burbuja].t}</b><p>{burbujas[burbuja].r}</p></div>}
          {burbuja === null && <p className="d04-pista">Pulsa una pregunta: son las que se hace el hogar antes de mudarse</p>}
        </div>
        <div className="d04-perfil">
          <span className="d-etq">Hogar tipo</span>
          <ul className="d04-lista">
            <li><span className="d-icono d-icono--teal d-icono--peq"><Users /></span>De 28 a 45 años</li>
            <li><span className="d-icono d-icono--teal d-icono--peq"><MapPin /></span>Granada capital y área metropolitana</li>
            <li><span className="d-icono d-icono--teal d-icono--peq"><Laptop /></span>Teletrabaja al menos 2 días por semana</li>
            <li><span className="d-icono d-icono--teal d-icono--peq"><Coffee /></span>Cansado del coste y del ritmo de la ciudad</li>
          </ul>
          <p className="d04-nota">La mudanza la decide toda la familia: el empleo de la pareja, el colegio y los abuelos cuentan.</p>
          <span className="d-etq">Modelo transteórico · dónde están</span>
          <div className="d-conmuta d04-conmuta" role="group" aria-label="Respecto a">
            <button aria-pressed={respecto === 'granada'} onClick={() => setRespecto('granada')}>Irse de Granada</button>
            <button aria-pressed={respecto === 'alhama'} onClick={() => setRespecto('alhama')}>Venir a Alhama</button>
          </div>
          <ol className="d04-fases">
            {fasesTT.map((f, i) => {
              const aqui = (respecto === 'granada' && i === 1) || (respecto === 'alhama' && i === 0);
              return <li key={f} className={aqui ? `aqui aqui--${respecto}` : ''}>{f}</li>;
            })}
          </ol>
          <p className="d04-explica">{respecto === 'granada' ? 'Contemplación: quieren irse de Granada, pero sin fecha ni plan.' : 'Precontemplación: Alhama aún no está en su lista. Primero hay que ponerla.'}</p>
        </div>
      </div>
      <div className="d-banda-oscura">
        <Target size={20} /> <b>Conducta objetivo:</b> mudarse y empadronarse en Alhama. <b className="oro">Paso intermedio:</b> vivir y teletrabajar allí un mes.
      </div>
    </div>
  );
}

/* 5 · Barreras y teoría del cambio */
export function D05() {
  const [barrera, setBarrera] = useState(0);
  const [puentes, setPuentes] = useState(false);
  const [paso, setPaso] = useState(0);
  const barreras = [
    { icono: <KeyRound size={20} />, t: 'Sin red local, no hay casa', d: 'Muchas viviendas siguen cerradas: se alquilan a gente de confianza, y quien llega no conoce a nadie.', c: 'COM-B · Oportunidad física y social' },
    { icono: <Scale size={20} />, t: 'Miedo a equivocarse', d: 'Mudarse es difícil de revertir, y pesa el miedo a no encajar.', c: 'COM-B · Motivación reflexiva y automática' },
    { icono: <Search size={20} />, t: 'Alhama no está en la lista', d: 'Compite con el cinturón metropolitano y con otros pueblos.', c: 'COM-B · Capacidad psicológica' },
  ];
  const tender = () => { setPuentes(true); setPaso(0); [1, 2, 3].forEach((n) => setTimeout(() => setPaso(n), 500 + n * 650)); };
  return (
    <div className="d d--claro">
      <Cabecera num="04" seccion="Barreras y teoría del cambio" titulo="Lo que frena no es el pueblo: es llegar sin red" />
      <div className="d05">
        <ol className="d05-barreras">
          {barreras.map((b, i) => (
            <li key={b.t}>
              <button className={barrera === i ? 'activa' : ''} onClick={() => setBarrera(i)} aria-pressed={barrera === i}>
                <span className="d05-n">{i + 1}</span>
                <span>
                  <b>{b.icono} {b.t}</b>
                  <small>{b.d}</small>
                  <em>{b.c}</em>
                </span>
              </button>
            </li>
          ))}
        </ol>
        <div className="d-tarjeta d05-capital">
          <span className="d-etq d-etq--teal">Capital social · Coleman y Woolcock</span>
          <div className="d05-encab"><span>Recién llegados</span><b>{puentes ? 'Puentes tendidos' : 'Faltan los puentes'}</b><span>Vecinos de Alhama</span></div>
          <svg viewBox="0 0 700 250" className="d05-svg">
            <Persona x={70} y={140} escala={0.75} piel={0} pelo={2} ropa="#5fb3ba" moño />
            <Persona x={140} y={135} escala={0.8} piel={2} pelo={1} ropa="#e8704a" />
            <Persona x={105} y={175} escala={0.5} piel={3} ropa="#f2b84b" />
            <Persona x={570} y={140} escala={0.8} piel={4} pelo={1} ropa="#1d2c44" />
            <Persona x={640} y={140} escala={0.78} piel={0} pelo={3} ropa="#f4a08a" gafas />
            <g className={`d05-puente ${puentes ? 'visible' : ''}`}>
              <circle cx="290" cy="80" r="44" fill="#f2b84b" opacity=".35" />
              <Persona x={290} y={78} escala={0.62} piel={1} pelo={0} ropa="#f2b84b" />
              <circle cx="410" cy="80" r="44" fill="#5fb3ba" opacity=".35" />
              <Persona x={410} y={78} escala={0.62} piel={0} pelo={4} ropa="#5fb3ba" gafas />
              <text x="290" y="166" className="d05-rol"><tspan x="290">Vecino</tspan><tspan x="290" dy="17">anfitrión</tspan></text>
              <text x="410" y="166" className="d05-rol"><tspan x="410">Intermediario</tspan><tspan x="410" dy="17">municipal</tspan></text>
              <path d="M180 120 Q 230 70 250 82" className="d05-linea" />
              <path d="M335 80 L 365 80" className="d05-linea" />
              <path d="M455 82 Q 480 70 525 120" className="d05-linea" />
            </g>
            {!puentes && <text x="350" y="120" className="d05-hueco">?</text>}
          </svg>
          <div className="d05-hipotesis">
            {!puentes ? (
              <button className="d-boton" onClick={tender}><Handshake size={18} /> Tender puentes</button>
            ) : (
              <>
                <p className={paso >= 1 ? 'visible' : ''}><b className="terra">SI</b> encuentran una red de acogida y una casa para un mes de prueba,</p>
                <p className={paso >= 2 ? 'visible' : ''}><b className="teal">ENTONCES</b> será más probable que prueben a vivir y teletrabajar en Alhama</p>
                <p className={paso >= 3 ? 'visible' : ''}><b className="oro">Y DESPUÉS</b> que trasladen su residencia y se empadronen.</p>
                <button className="d-reinicia" onClick={() => { setPuentes(false); setPaso(0); }} aria-label="Volver a empezar"><RotateCcw size={16} /></button>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

/* 6 · Intervención social */
export function D06() {
  const [paso, setPaso] = useState(1);
  const pasos = [
    { icono: <Compass />, t: 'Conoce', d: 'Visita de exploración al pueblo', largo: 'Un sábado con el intermediario municipal: casas abiertas, colegio, centro de salud y coworking. Pone a Alhama en la lista.' },
    { icono: <Home />, t: 'Prueba', d: 'Un mes viviendo y teletrabajando, con un vecino anfitrión', largo: 'Casa preparada y comprobada, vecino anfitrión, coworking Termadomo y una ayuda de 200 € por estancia. Baja el riesgo percibido.' },
    { icono: <Scale />, t: 'Decide', d: 'Con libertad: decir que no también vale', largo: 'La estancia es voluntaria y no obliga a nada. Quien decide no quedarse se va con una respuesta clara, sin culpas.' },
    { icono: <HeartHandshake />, t: 'Quédate', d: 'Ayuda con alquiler largo, padrón y colegio', largo: 'Acompañamiento para el alquiler a largo plazo, el empadronamiento y la matrícula. Es la conducta que medimos.' },
  ];
  const objetivos = [
    { n: 12, t: 'hogares visitan Alhama', s: 'primeros 6 meses' },
    { n: 6, t: 'completan el mes de prueba', s: 'durante el año' },
    { n: 3, t: 'se empadronan', s: 'objetivo principal' },
  ];
  return (
    <div className="d d--noche">
      <Cielo luna={false} />
      <Cabecera num="05" seccion="Intervención social" titulo={<>Antes de mudarte, <span className="oro">prueba Alhama</span> durante un mes</>} />
      <ol className="d06-pasos">
        {pasos.map((p, i) => (
          <li key={p.t}>
            <button className={paso === i ? 'activo' : ''} onClick={() => setPaso(i)} aria-pressed={paso === i}>
              <span className="d06-circ">{p.icono}</span>
              <b><small>{i + 1}</small> {p.t}</b>
              <span>{p.d}</span>
            </button>
          </li>
        ))}
        <svg className="d06-camino" viewBox="0 0 1440 40" preserveAspectRatio="none" aria-hidden="true">
          <path d="M180 20 C 320 0, 420 40, 540 20 S 760 0, 900 20 S 1120 40, 1260 20" />
        </svg>
      </ol>
      <p className="d06-detalle" key={paso}>{pasos[paso].largo}</p>
      <span className="d-etq d-etq--claro d06-etq">Objetivos del piloto · 12 meses</span>
      <div className="d06-obj">
        {objetivos.map((o, i) => (
          <div key={o.n} className="d06-o" style={{ '--i': i } as CSSProperties}>
            <b className={`d-num ${i === 1 ? 'd-num--coral' : i === 2 ? 'd-num--oro' : 'd-num--teal'}`}><Cuenta valor={o.n} retraso={300 + i * 250} duracion={900} /></b>
            <span><b>{o.t}</b><small>{o.s}</small></span>
            {i < 2 && <span className="d06-flecha">→</span>}
          </div>
        ))}
      </div>
      <PuebloBanda encendidas={0.85} forma="llano" alto={150} className="d-pie-pueblo" semilla={5} />
    </div>
  );
}

/* 7 · Mix de marketing social */
export function D07() {
  const [volteadas, setVolteadas] = useState<Set<number>>(new Set());
  const voltear = (i: number) => setVolteadas((s) => { const n = new Set(s); if (n.has(i)) n.delete(i); else n.add(i); return n; });
  const palancas = [
    { i: <Home />, t: 'Producto', d: 'Estancia de prueba de un mes con vivienda, orientación municipal y un vecino anfitrión.', f: 'riesgo percibido y falta de contactos', c: 'CO M', tono: 'teal' },
    { i: <Euro />, t: 'Precio', d: 'Menos coste e incertidumbre: información clara, ayuda en la búsqueda y 200 € por estancia.', f: 'coste de mudarse y miedo a perder', c: ' OM', tono: 'terra' },
    { i: <MapPin />, t: 'Distribución', d: 'Casas preparadas para estancias, coworking Termadomo (si está disponible) e intermediarios locales.', f: 'escasez de vivienda accesible', c: 'CO ', tono: 'teal' },
    { i: <Megaphone />, t: 'Comunicación', d: '«Antes de mudarte, prueba Alhama»: poner el pueblo en su lista de opciones.', f: 'desconocimiento de Alhama', c: 'C M', tono: 'terra' },
    { i: <Handshake />, t: 'Socios', d: 'Ayuntamiento, propietarios y asociaciones: casa, confianza y acogida.', f: 'falta de vínculos con los vecinos', c: ' OM', tono: 'oro' },
  ];
  const actores = [
    { i: <Landmark size={20} />, t: 'Ayuntamiento', d: 'Mantener vecinos, servicios y financiación', rel: 'Favorece' },
    { i: <KeyRound size={20} />, t: 'Propietarios', d: 'Seguridad y rentabilidad al alquilar', rel: 'Tensión' },
    { i: <Coffee size={20} />, t: 'Comercio, hostelería y Balneario', d: 'Clientes durante todo el año', rel: 'Favorece' },
    { i: <Briefcase size={20} />, t: 'Empresas presenciales', d: 'Piden oficina: frenan el teletrabajo', rel: 'Tensión' },
  ];
  return (
    <div className="d d--claro">
      <Cabecera num="06" seccion="Mix de marketing social" titulo="Cinco palancas para quitarle miedo al cambio" />
      <div className="d07-palancas">
        {palancas.map((p, k) => (
          <button key={p.t} className={`d07-carta ${volteadas.has(k) ? 'volteada' : ''}`} onClick={() => voltear(k)} aria-pressed={volteadas.has(k)}>
            <span className="d07-cara">
              <span className={`d-icono d-icono--${p.tono}`}>{p.i}</span>
              <b>{p.t}</b>
              <span>{p.d}</span>
              <small className="d07-girar">Pulsa: ¿qué barrera ataca?</small>
            </span>
            <span className="d07-dorso">
              <b>{p.t}</b>
              <span className="d07-frena"><em>Frena:</em> {p.f}</span>
              <span className="d07-comb">
                {['C', 'O', 'M'].map((l) => <i key={l} className={p.c.includes(l) ? 'on' : ''}>{l}</i>)}
              </span>
              <small>COM-B · Capacidad, Oportunidad, Motivación</small>
            </span>
          </button>
        ))}
      </div>
      <div className="d-tarjeta d07-actores">
        <span className="d-etq">Actores e intereses</span>
        <div className="d07-lista">
          {actores.map((a) => (
            <div key={a.t} className="d07-actor">
              <span className="d-icono d-icono--oro d-icono--peq">{a.i}</span>
              <span><b>{a.t}</b><small>{a.d}</small></span>
              <span className={`d-chip ${a.rel === 'Favorece' ? 'd-chip--teal' : 'd-chip--terra'}`}>{a.rel}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* 8 · Presupuesto y cronograma */
const partidas = [
  { t: 'Coordinación municipal', v: 1200, especie: true, d: 'Contactar con propietarios, atender hogares y organizar el proyecto.' },
  { t: 'Ayuda a 6 estancias (200 €)', v: 1200, especie: false, d: 'Ayuda parcial de 200 € para seis estancias de un mes.' },
  { t: 'Captación de propietarios', v: 650, especie: false, d: 'Identificar viviendas y fijar las condiciones de participación.' },
  { t: 'Comunicación', v: 300, especie: false, d: 'Difundir la intervención entre hogares teletrabajadores de Granada.' },
  { t: 'Acogida vecinal', v: 300, especie: true, d: 'Vecinos anfitriones y actividades de integración.' },
  { t: 'Comprobar conectividad', v: 300, especie: false, d: 'Revisar conexión y recursos para teletrabajar.' },
  { t: 'Seguimiento y evaluación', v: 300, especie: false, d: 'Registrar visitas, estancias y cambios de residencia.' },
  { t: 'Materiales informativos', v: 250, especie: false, d: 'Fichas de viviendas, servicios y condiciones.' },
  { t: 'Herramientas digitales', v: 200, especie: false, d: 'Recurso informativo y formularios de contacto.' },
];
const fasesG = [
  { t: 'Preparación', s: 'Socios y recursos', a: 1, b: 2, c: '#e8dfc9' },
  { t: 'Puesta a punto', s: 'Casas, conexión y materiales', a: 3, b: 4, c: '#f4a08a' },
  { t: 'Lanzamiento', s: 'Difusión y primeras visitas', a: 5, b: 5, c: '#e8704a' },
  { t: 'Estancias de prueba', s: 'Un mes con vecino anfitrión', a: 6, b: 9, c: '#f2b84b' },
  { t: 'Seguimiento', s: 'Acompañar traslados', a: 6, b: 11, c: '#5fb3ba' },
  { t: 'Evaluación', s: 'Estancias, traslados y padrón', a: 12, b: 12, c: '#1d2c44' },
];
export function D08() {
  const [filtro, setFiltro] = useState<'todo' | 'dinero' | 'especie'>('todo');
  const [hover, setHover] = useState<number | null>(null);
  const [mes, setMes] = useState(6);
  const [listo, setListo] = useState(false);
  useEffect(() => { const t = setTimeout(() => setListo(true), 200); return () => clearTimeout(t); }, []);
  const visibles = partidas.filter((p) => filtro === 'todo' || (filtro === 'especie' ? p.especie : !p.especie));
  const total = visibles.reduce((a, p) => a + p.v, 0);
  const activas = fasesG.filter((f) => mes >= f.a && mes <= f.b);
  return (
    <div className="d d--claro">
      <Cabecera num="07" seccion="Presupuesto y cronograma" titulo="Un piloto pequeño, barato y con fecha" />
      <div className="d08">
        <div>
          <div className="d08-total">
            <b className="d-num d-num--teal">{num(total)} €</b>
            <div className="d-conmuta d-conmuta--col" role="group" aria-label="Tipo de financiación">
              <button aria-pressed={filtro === 'todo'} onClick={() => setFiltro('todo')}>Todo · 4.700 €</button>
              <button aria-pressed={filtro === 'dinero'} onClick={() => setFiltro('dinero')}><i className="punto punto--teal" /> 3.200 € monetarios</button>
              <button aria-pressed={filtro === 'especie'} onClick={() => setFiltro('especie')}><i className="punto punto--oro" /> 1.500 € en especie</button>
            </div>
          </div>
          <ul className="d08-barras">
            {visibles.map((p) => {
              const idx = partidas.indexOf(p);
              return (
                <li key={p.t} onMouseEnter={() => setHover(idx)} onMouseLeave={() => setHover(null)} onFocus={() => setHover(idx)} onBlur={() => setHover(null)} tabIndex={0}>
                  <span>{p.t}</span>
                  <i><span className={p.especie ? 'oro' : 'teal'} style={{ width: listo ? `${(p.v / 1200) * 100}%` : 0 }} /></i>
                  <b>{num(p.v)} €</b>
                </li>
              );
            })}
          </ul>
          <p className="d08-info">{hover !== null ? <><b>{partidas[hover].t}:</b> {partidas[hover].d}</> : <><b>Financiación mixta:</b> Ayuntamiento, ayudas públicas, comercio local, recursos propios y voluntariado vecinal.</>}</p>
        </div>
        <div className="d08-gantt">
          <span className="d-etq">12 meses · 6 fases</span>
          <div className="d08-meses">
            <span />
            {Array.from({ length: 12 }, (_, i) => <button key={i} className={mes === i + 1 ? 'actual' : ''} onClick={() => setMes(i + 1)} aria-label={`Mes ${i + 1}`}>{i + 1}</button>)}
          </div>
          {fasesG.map((f) => {
            const activa = mes >= f.a && mes <= f.b;
            return (
              <div key={f.t} className={`d08-fila ${activa ? 'activa' : ''}`}>
                <span><b>{f.t}</b><small>{f.s}</small></span>
                <span className="d08-pista">
                  <i style={{ gridColumn: `${f.a} / ${f.b + 1}`, background: f.c }} />
                </span>
              </div>
            );
          })}
          <div className="d08-cursor" style={{ '--m': mes } as CSSProperties} />
          <label className="d08-slider">
            <span>Mes {mes}</span>
            <input type="range" min={1} max={12} value={mes} onChange={(e) => setMes(Number(e.target.value))} aria-label="Mes del piloto" />
          </label>
          <p className="d08-info"><b>Mes {mes}:</b> {activas.map((a) => a.t.toLowerCase()).join(' y ') || '—'}.</p>
          <p className="d08-embudo"><BarChart3 size={18} /> Al cerrar, vemos dónde se cae el embudo: visitas → estancias → traslados.</p>
        </div>
      </div>
    </div>
  );
}
