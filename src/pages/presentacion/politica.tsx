// Diapositivas 9-15: prototipo web y parte política de la presentación del Grupo 14.
import { useEffect, useState } from 'react';
import {
  ArrowRight, BarChart3, Bus, Check, Clapperboard, ClipboardList, EyeOff, Flag, Globe, KeyRound, LayoutGrid, Lightbulb,
  MessagesSquare, Minus, Play, RotateCcw, Search, ShieldCheck, Sparkles, Target, Users, Vote, Wifi, Euro, Landmark, Home,
} from 'lucide-react';
import { Cabecera, Cielo, Cuenta, PuebloBanda, QR, URL_WEB, useCuenta } from './piezas';
import { SimboloLogo } from '../../components/comunes';

/* 9 · Prototipo web */
export function D09() {
  const base = import.meta.env.BASE_URL;
  const secciones = [
    { i: <Search size={18} />, t: 'Catálogo de casas con filtros: teletrabajo, conexión, mascotas…', r: '/casas' },
    { i: <Sparkles size={18} />, t: 'Recomendador en 5 preguntas, sin registro', r: '/prueba' },
    { i: <Home size={18} />, t: '«Ofrece tu casa»: la verifica el intermediario municipal', r: '/ofrece-tu-casa' },
    { i: <Users size={18} />, t: 'Red de acogida con vecinos anfitriones', r: '/acogida' },
    { i: <LayoutGrid size={18} />, t: '«Mi panel»: hogar, anfitrión e intermediario', r: '/panel' },
    { i: <BarChart3 size={18} />, t: 'Transparencia: objetivos, presupuesto y fases', r: '/transparencia' },
  ];
  const [ruta, setRuta] = useState('/');
  return (
    <div className="d d--claro">
      <Cabecera num="08" seccion="Alhama Viva · Prototipo web" titulo="No solo lo hemos pensado: lo hemos construido" />
      <div className="d09">
        <div className="d09-navegador">
          <div className="d09-barra">
            <i /><i /><i />
            <span>degallo.github.io/alhama-viva{ruta === '/' ? '' : `/#${ruta}`}</span>
            <button onClick={() => setRuta('/')} aria-label="Volver al inicio de la web"><RotateCcw size={14} /></button>
          </div>
          <div className="d09-marco">
            <iframe key={ruta} src={`${base}#${ruta}`} title="La web Alhama Viva, navegable dentro de la diapositiva" loading="lazy" />
          </div>
        </div>
        <div className="d09-lado">
          <p className="d09-pista">La web funciona dentro de la diapositiva. Elige una sección:</p>
          <ul className="d09-lista">
            {secciones.map((s) => (
              <li key={s.r}>
                <button className={ruta === s.r ? 'activa' : ''} onClick={() => setRuta(s.r)}>
                  <span className="d-icono d-icono--teal d-icono--peq">{s.i}</span>
                  {s.t}
                </button>
              </li>
            ))}
          </ul>
          <div className="d09-qr">
            <QR tam={150} />
            <div>
              <b>Escanéalo y pruébalo</b>
              <span>degallo.github.io/alhama-viva</span>
            </div>
          </div>
        </div>
      </div>
      <p className="d-fuente">* Prototipo académico: casas, personas, precios y cifras son simulados. La web no tramita solicitudes reales.</p>
    </div>
  );
}

/* 10 · De lo social a lo político */
export function D10() {
  const [chip, setChip] = useState<number | null>(null);
  const [nivel, setNivel] = useState(0);
  const limites = [
    { i: <KeyRound size={18} />, t: 'Alquiler a largo plazo', d: 'Hay casas para probar un mes, pero pocas para quedarse: muchas siguen cerradas.' },
    { i: <Wifi size={18} />, t: 'Conectividad', d: 'La fibra está por confirmar fuera del núcleo urbano.' },
    { i: <Bus size={18} />, t: 'Transporte', d: '3 autobuses al día a Granada, de unos 80 minutos.' },
    { i: <Euro size={18} />, t: 'Financiación estable', d: 'Un piloto de 4.700 € no sostiene un programa en el tiempo.' },
  ];
  const niveles = [
    { i: <Vote size={20} />, t: 'Electoral', d: 'Un partido la incluye y pide el voto' },
    { i: <Landmark size={20} />, t: 'Parlamentaria', d: 'Consigue apoyos para aprobarla y financiarla' },
    { i: <ClipboardList size={20} />, t: 'Gubernamental', d: 'La Administración la ejecuta con municipios como Alhama' },
  ];
  return (
    <div className="d d--noche">
      <Cielo />
      <Cabecera num="09" seccion="De lo social a lo político" titulo="¿Y si un mes de prueba no basta?" />
      <p className="d10-intro">La intervención saca a la luz lo que no podemos garantizar solos:</p>
      <div className="d10-chips">
        {limites.map((l, i) => (
          <button key={l.t} className={`d-chip d-chip--terra d-chip--boton ${chip === i ? 'activo' : ''}`} onClick={() => setChip(chip === i ? null : i)} aria-pressed={chip === i}>
            {l.i} {l.t}
          </button>
        ))}
      </div>
      <p className="d10-limite" aria-live="polite">{chip !== null ? limites[chip].d : ' '}</p>
      <div className="d10-demanda">
        <span className="d-etq d-etq--oro">Nuestra demanda política</span>
        <p>Que el Gobierno de España, con la Junta de Andalucía y las entidades locales, impulse y financie programas de atracción de nuevos residentes: <span className="oro">vivienda rural accesible, teletrabajo, estancias de prueba y acogida municipal.</span></p>
      </div>
      <span className="d-etq d-etq--claro d10-etq">Modelo de intercambio triádico · pulsa para avanzar</span>
      <div className="d10-niveles">
        {niveles.map((n, i) => (
          <div key={n.t} className="d10-celda">
            <button className={`d10-nivel ${i <= nivel ? 'hecho' : ''} ${i === nivel ? 'actual' : ''}`} onClick={() => setNivel(i)} aria-pressed={i === nivel}>
              <span className="d-icono d-icono--teal">{n.i}</span>
              <span><b>{n.t}</b><small>{n.d}</small></span>
            </button>
            {i < 2 && <ArrowRight className={`d10-flecha ${i < nivel ? 'hecho' : ''}`} />}
          </div>
        ))}
      </div>
      <p className="d10-aviso">Estar en un programa no es estar aprobado, financiado ni ejecutado.</p>
      <PuebloBanda encendidas={0.75} forma="llano" alto={140} className="d-pie-pueblo" semilla={9} />
    </div>
  );
}

/* 11 · La causa en la agenda (29-N) */
type Valor = 'si' | 'medio' | 'no';
const columnas = ['Vivienda rural', 'Teletrabajo y conectividad', 'Figura tipo intermediario', 'Estancias de prueba'];
const partidos: { p: string; v: Valor[] }[] = [
  { p: 'PP', v: ['si', 'si', 'no', 'no'] },
  { p: 'PSOE', v: ['si', 'no', 'no', 'no'] },
  { p: 'Vox', v: ['medio', 'no', 'no', 'no'] },
  { p: 'Frente Amplio', v: ['si', 'si', 'si', 'no'] },
  { p: 'Podemos', v: ['medio', 'no', 'no', 'no'] },
  { p: 'Adelante Andalucía', v: ['medio', 'si', 'no', 'no'] },
];
function Marca({ v }: { v: Valor }) {
  if (v === 'si') return <span className="d11-m d11-m--si" aria-label="Lo recoge"><Check size={16} /></span>;
  if (v === 'medio') return <span className="d11-m d11-m--medio" aria-label="De forma genérica" />;
  return <span className="d11-m d11-m--no" aria-label="No consta"><Minus size={16} /></span>;
}
export function D11() {
  const [col, setCol] = useState<number | null>(3);
  const [fila, setFila] = useState<number | null>(3);
  const recogen = col === null ? 0 : partidos.filter((x) => x.v[col] === 'si').length;
  return (
    <div className="d d--claro">
      <Cabecera num="10" seccion="La causa en la agenda · Elecciones del 29-N" titulo="Nadie propone probar antes de mudarse" />
      <div className="d11">
        <div className="d-tarjeta d11-tabla">
          <table>
            <thead>
              <tr>
                <th />
                {columnas.map((c, i) => (
                  <th key={c}><button className={col === i ? 'activa' : ''} onClick={() => setCol(col === i ? null : i)} aria-pressed={col === i}>{c}</button></th>
                ))}
              </tr>
            </thead>
            <tbody>
              {partidos.map((x, fi) => (
                <tr key={x.p} className={fila === fi ? 'activa' : ''} onClick={() => setFila(fila === fi ? null : fi)}>
                  <th scope="row">{x.p}</th>
                  {x.v.map((v, ci) => <td key={ci} className={col === ci ? 'col' : ''}><Marca v={v} /></td>)}
                </tr>
              ))}
            </tbody>
          </table>
          <div className="d11-pie">
            <span><span className="d11-m d11-m--si"><Check size={12} /></span> Lo recoge</span>
            <span><span className="d11-m d11-m--medio" /> De forma genérica</span>
            <span><span className="d11-m d11-m--no"><Minus size={12} /></span> No consta</span>
            <span className="d11-elab">Elaboración propia a partir de los programas (E4)</span>
          </div>
          <p className="d11-resumen" aria-live="polite">
            {col === null ? 'Pulsa una columna o un partido.' : <><b>{columnas[col]}:</b> {recogen === 0 ? 'ningún partido lo recoge.' : `lo recogen ${recogen} de ${partidos.length} partidos.`}</>}
          </p>
          <p className="d11-obs"><Search size={16} /> <b>Observatorio 29-N:</b> la vivienda centró la campaña, pero en clave urbana; lo rural apareció sobre todo en PSOE y PP.</p>
        </div>
        <div className="d11-fa">
          <span className="d-etq d-etq--claro">Referencia programática</span>
          <h3>Frente Amplio</h3>
          <p>La única con una figura equivalente a nuestro intermediario municipal: las <b>oficinas comarcales</b>.</p>
          <div className="d-chips"><span className="d-chip d-chip--teal">POP · orientado al producto</span><span className="d-chip d-chip--oro">rasgos SOP</span></div>
          <small className="d11-lees">Lees-Marshment · clasificación provisional</small>
          <div className="d11-escanos"><b className="d-num d-num--oro"><Cuenta valor={10} duracion={900} /></b><span>diputados · 5,1 % en el 29-N<br /><small>(Sumar 2023: 31)</small></span></div>
          <p>En campaña, su eje fue la vivienda urbana: lo rural no llegó a su relato.</p>
          <p className="d11-leccion"><b className="oro">Lección:</b> mantenemos el encaje y rebajamos expectativas. La causa no es de ningún partido.</p>
        </div>
      </div>
    </div>
  );
}

/* 12 · Investigación política */
export function D12() {
  const clave = 'alhama-viva-votos-encuadre';
  const [votos, setVotos] = useState<{ a: number; b: number }>(() => {
    try { return JSON.parse(localStorage.getItem(clave) ?? '') || { a: 0, b: 0 }; } catch { return { a: 0, b: 0 }; }
  });
  useEffect(() => { try { localStorage.setItem(clave, JSON.stringify(votos)); } catch { /* sin almacenamiento */ } }, [votos]);
  const total = votos.a + votos.b;
  const pa = total ? Math.round((votos.a / total) * 100) : 0;
  const [modelo, setModelo] = useState<'racional' | 'partidista'>('racional');
  const cis = [
    { t: 'Ideas del partido', v: 55.8, c: 'teal' },
    { t: 'Gestión', v: 37.4, c: 'teal2' },
    { t: 'Situación económica y social', v: 25.3, c: 'terra' },
  ];
  const ancho = useCuenta(1, 1200, 300);
  return (
    <div className="d d--claro">
      <Cabecera num="11" seccion="Investigación política y modelo de comportamiento" titulo="¿Lo entienden como vivienda o como despoblación?" />
      <div className="d12-encuadres">
        <button className="d12-enc d12-enc--a" onClick={() => setVotos((v) => ({ ...v, a: v.a + 1 }))}>
          <span className="d-chip d-chip--teal">Encuadre A · vivienda</span>
          <b>«Una casa a menos de una hora de Granada: vive un mes en Alhama antes de decidir»</b>
          <span className="d12-voto">+1 voto <em>{votos.a}</em></span>
        </button>
        <span className="d12-vs">vs</span>
        <button className="d12-enc d12-enc--b" onClick={() => setVotos((v) => ({ ...v, b: v.b + 1 }))}>
          <span className="d-chip d-chip--terra">Encuadre B · despoblación</span>
          <b>«Que Alhama no se vacíe: nuevos vecinos para un pueblo con futuro»</b>
          <span className="d12-voto">+1 voto <em>{votos.b}</em></span>
        </button>
      </div>
      <div className="d12-marcador">
        <span>Votación de la clase (solo en este navegador): ¿cuál os convence más?</span>
        <i><span className="a" style={{ width: total ? `${pa}%` : '50%' }} /><span className="b" style={{ width: total ? `${100 - pa}%` : '50%' }} /></i>
        <b>{total ? `A ${pa} % · B ${100 - pa} %` : 'Sin votos todavía'}</b>
        <button onClick={() => setVotos({ a: 0, b: 0 })} aria-label="Poner la votación a cero"><RotateCcw size={14} /></button>
      </div>
      <div className="d12-fila">
        <div className="d-tarjeta d12-como">
          <span className="d-etq">Cómo lo investigaríamos</span>
          <p><span className="d-icono d-icono--teal d-icono--peq"><MessagesSquare size={18} /></span><span><b>2 grupos de discusión</b> de 6-8 personas (25-44 años) con técnica proyectiva: «Si mudarse a Alhama fuese un coche, ¿cuál sería?»</span></p>
          <p><span className="d-icono d-icono--teal d-icono--peq"><ClipboardList size={18} /></span><span><b>Encuesta de 600 entrevistas</b> con experimento de encuadre: la mitad ve A y la otra mitad, B.</span></p>
        </div>
        <div className="d-tarjeta d12-cis">
          <span className="d-etq d-etq--teal">CIS · factores de voto</span>
          {cis.map((c) => (
            <div key={c.t} className="d12-barra">
              <span>{c.t}</span><b>{c.v.toString().replace('.', ',')} %</b>
              <i><span className={c.c} style={{ width: `${c.v * ancho * (100 / 60)}%` }} /></i>
            </div>
          ))}
          <p className="d12-nota">Y la vivienda batió récord como principal problema: 55,7 % (octubre).</p>
        </div>
        <div className="d12-modelo">
          <span className="d-etq d-etq--claro">Modelo de comportamiento</span>
          <div className="d-conmuta d-conmuta--oscuro" role="group" aria-label="Modelo">
            <button aria-pressed={modelo === 'racional'} onClick={() => setModelo('racional')}>Principal</button>
            <button aria-pressed={modelo === 'partidista'} onClick={() => setModelo('partidista')}>Complementario</button>
          </div>
          {modelo === 'racional' ? (
            <div key="r"><h3>Elección racional</h3><p>Compara medidas, costes y límites.</p></div>
          ) : (
            <div key="p"><h3>Identificación partidista</h3><p>El voto también se ancla en ideas.</p></div>
          )}
        </div>
      </div>
      <p className="d-fuente d12-fuente">Investigación diseñada, aún no realizada: no damos por ganador ningún encuadre. Fuente: CIS, estudio 3584 (2026).</p>
    </div>
  );
}

/* 13 · Branding y posicionamiento */
export function D13() {
  const [valor, setValor] = useState<number | null>(null);
  const valores = [
    { t: 'Accesibilidad', d: 'Lenguaje claro: requisitos, costes y plazos a la vista.', c: 'teal' },
    { t: 'Transparencia', d: 'Estado real del programa: nada se presenta como ya aprobado.', c: 'oro' },
    { t: 'Cooperación', d: 'Estado, Junta y ayuntamientos trabajando juntos.', c: 'terra' },
  ];
  return (
    <div className="d d--claro">
      <Cabecera num="12" seccion="Branding y posicionamiento" titulo="La protagonista es la propuesta, no el partido" />
      <span className="d-etq d13-etq">Arquitectura de marca combinada</span>
      <div className="d13-arq">
        <div className="d13-causa">
          <span className="d-etq d-etq--claro">Causa social</span>
          <b><SimboloLogo /> Alhama Viva</b>
          <span className="oro">«Antes de mudarte, prueba Alhama»</span>
          <PuebloBanda encendidas={0.9} forma="llano" alto={90} className="d13-pueblo" semilla={13} />
        </div>
        <ArrowRight className="d13-flecha" />
        <div className="d13-propuesta">
          <span className="d-etq d-etq--oliva">Propuesta política</span>
          <b>
            <svg viewBox="0 0 48 48" width="48" height="48" aria-hidden="true"><path d="M4 40 Q 24 26 44 40 Z" fill="#6b7a3a" /><polygon points="12,22 24,12 36,22" fill="none" stroke="#4a5528" strokeWidth="3" /><rect x="15" y="22" width="18" height="14" fill="none" stroke="#4a5528" strokeWidth="3" /><rect x="21" y="27" width="6" height="9" fill="#4a5528" /></svg>
            Alhama, un lugar para vivir
          </b>
          <div className="d13-muestras">
            <i style={{ background: '#6b7a3a' }} /><i style={{ background: '#e6dcc3' }} /><i style={{ background: '#ffffff' }} />
            <span>Verde oliva, beige y blanco · casa y paisaje</span>
          </div>
        </div>
        <div className="d13-ref">
          <span className="d-etq d-etq--gris">Solo referencia</span>
          <b>Frente Amplio</b>
          <small>Base del análisis programático. No protagoniza las piezas y la candidata no aparece.</small>
        </div>
      </div>
      <div className="d13-fila">
        <div className="d-tarjeta d13-claim">
          <span className="d-etq">Claim</span>
          <b>«Alhama de Granada: vivienda rural, teletrabajo y nuevas oportunidades»</b>
        </div>
        <div className="d-tarjeta d13-pos">
          <span className="d-etq">Posicionamiento</span>
          <p>Una política pública que une <b>vivienda y repoblación</b>, diferenciada por las <b>estancias de prueba</b>.</p>
          <div className="d-chips">
            {valores.map((v, i) => (
              <button key={v.t} className={`d-chip d-chip--${v.c} d-chip--boton ${valor === i ? 'activo' : ''}`} onClick={() => setValor(valor === i ? null : i)} aria-pressed={valor === i}>{v.t}</button>
            ))}
          </div>
          <p className="d13-valor" aria-live="polite">{valor !== null ? valores[valor].d : 'Pulsa un valor de marca.'}</p>
        </div>
      </div>
      <div className="d-banda-oscura">
        <Target size={20} /> <b>Objetivo:</b> que la ciudadanía consulte la propuesta completa (requisitos, costes y estado). <b className="oro">Una consulta no es un voto.</b>
      </div>
    </div>
  );
}

/* 14 · Canales, vídeo y ética */
const fotogramas = ['Antes de mudarte, prueba Alhama', 'Vive un mes antes de decidir', 'Requisitos, costes, fuentes y estado', 'degallo.github.io/alhama-viva'];
export function D14() {
  const [canal, setCanal] = useState(0);
  const [cuadro, setCuadro] = useState(0);
  const [reproduciendo, setReproduciendo] = useState(false);
  useEffect(() => {
    if (!reproduciendo) return;
    if (cuadro >= fotogramas.length - 1) { const t = setTimeout(() => setReproduciendo(false), 2200); return () => clearTimeout(t); }
    const t = setTimeout(() => setCuadro((c) => c + 1), 2200);
    return () => clearTimeout(t);
  }, [reproduciendo, cuadro]);
  const canales = [
    { i: <Clapperboard size={20} />, t: 'Instagram · Reels', tipo: 'Unidireccional', d: 'Presenta la propuesta en 45 segundos y lleva a la web.', c: 'terra' },
    { i: <Globe size={20} />, t: 'Web Alhama Viva', tipo: 'Medio propio', d: 'Requisitos, costes, fuentes y estado: para evaluar con información.', c: 'teal' },
    { i: <MessagesSquare size={20} />, t: 'Jornada informativa abierta', tipo: 'Bidireccional', d: 'Vecinos, asociaciones e instituciones: dudas y objeciones cara a cara.', c: 'oro' },
  ];
  const etica = [
    { i: <ShieldCheck size={18} />, t: 'Sin microsegmentación:', d: 'no personalizamos mensajes con datos demográficos, laborales ni de residencia.' },
    { i: <EyeOff size={18} />, t: 'Descartamos', d: 'ideología, intención de voto, religión, origen, salud y perfiles psicológicos.' },
    { i: <Sparkles size={18} />, t: 'IA solo para redactar y hacer el storyboard:', d: 'ni testimonios, ni voces, ni imágenes falsas.' },
    { i: <Flag size={18} />, t: 'Emisor visible', d: 'y estado real del programa: nada se presenta como ya aprobado.' },
  ];
  return (
    <div className="d d--claro">
      <Cabecera num="13" seccion="Canales, vídeo y ética" titulo="Un mismo mensaje, público e igual para todos" />
      <div className="d14">
        <div className="d14-movil">
          <div className="d14-pantalla">
            <Cielo />
            <span className="d14-marca">Alhama Viva</span>
            <p className="d14-texto" key={cuadro}>{fotogramas[cuadro]}</p>
            <PuebloBanda encendidas={0.35 + cuadro * 0.2} forma="colina" alto={300} className="d14-pueblo" semilla={3} />
            <div className="d14-progreso">{fotogramas.map((_, i) => <i key={i} className={i <= cuadro ? 'on' : ''} />)}</div>
            {!reproduciendo && (
              <button className="d14-play" onClick={() => { setCuadro(0); setReproduciendo(true); }} aria-label="Reproducir el guion del vídeo">
                <Play size={28} />
              </button>
            )}
          </div>
          <span className="d14-tag"><Clapperboard size={16} /> Vídeo de 45 s · guion</span>
        </div>
        <div className="d14-canales">
          {canales.map((c, i) => (
            <div key={c.t} className="d14-celda">
              <button className={`d14-canal ${canal === i ? 'activo' : ''}`} onClick={() => setCanal(i)} aria-pressed={canal === i}>
                <span className={`d-icono d-icono--${c.c}`}>{c.i}</span>
                <span><b>{c.t} <em>{c.tipo}</em></b><small>{c.d}</small></span>
              </button>
              {i < 2 && <span className="d14-baja">↓</span>}
            </div>
          ))}
        </div>
        <div className="d14-etica">
          <span className="d-etq d-etq--claro">Ética, datos e IA</span>
          <ul>
            {etica.map((e) => <li key={e.t}><span className="oro">{e.i}</span><span><b>{e.t}</b> {e.d}</span></li>)}
          </ul>
        </div>
      </div>
    </div>
  );
}

/* 15 · Cierre */
export function D15() {
  const [encender, setEncender] = useState(0);
  return (
    <div className="d d--noche">
      <Cielo />
      <div className="d15">
        <div>
          <span className="d-etq d-etq--claro">Para terminar</span>
          <h2 className="d15-tit">Volver a encender las luces del pueblo</h2>
          <p className="d-claim">Antes de mudarte, prueba Alhama</p>
          <div className="d-chips d15-chips">
            <span className="d-chip d-chip--terra d-chip--osc">Social · probar antes de decidir</span>
            <span className="d-chip d-chip--teal d-chip--osc">Político · respaldo y financiación pública</span>
            <span className="d-chip d-chip--oro d-chip--osc">Marca · transparente e independiente</span>
          </div>
          {!encender && <button className="d-boton d-boton--oro" onClick={() => setEncender(1)}><Lightbulb size={20} /> Encender las luces</button>}
        </div>
        <div className="d15-qr">
          <QR tam={190} />
          <b>Pruébalo tú</b>
          <span>{URL_WEB.replace('https://', '').replace(/\/$/, '')}</span>
        </div>
      </div>
      {encender ? <PuebloCierre /> : <PuebloBanda encendidas={0.12} forma="colina" alto={330} className="d-pie-pueblo d15-pueblo" semilla={2} clicable />}
      <div className="d15-pie">
        <b>Gracias. ¿Preguntas?</b>
        <span>Grupo 14<br />Javier Benítez Escobedo · Alejandro Manchón Alfonso · Daniel Ruiz García</span>
      </div>
    </div>
  );
}
function PuebloCierre() {
  const luz = useCuenta(1, 3500, 100, 0.12);
  return <PuebloBanda encendidas={luz} forma="colina" alto={330} className="d-pie-pueblo d15-pueblo" semilla={2} clicable />;
}
