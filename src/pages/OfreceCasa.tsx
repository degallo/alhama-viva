import { useState, type ChangeEvent } from 'react';
import { Link } from 'react-router-dom';
import { CabeceraPagina, useTitulo } from '../components/comunes';
import { useDemo } from '../store';
import { mesesOfertables, nombreMes } from '../data/campana';

const zonas = ['Casco histórico', 'Centro', 'Barrio árabe', 'Junto a los Tajos', 'Barrio alto', 'Ensanche', 'Afueras', 'Vega y cortijos', 'Entorno del balneario'];
const pasos = ['La vivienda', 'Equipamiento', 'Fotos', 'Meses y precio', 'Sobre ti', 'Revisar'];

interface Borrador {
  titulo: string;
  zona: string;
  dormitorios: number;
  banos: number;
  m2: number;
  plazas: number;
  descripcion: string;
  espacioTrabajo: string;
  conexionTipo: string;
  mbps: string;
  calefaccion: string;
  exterior: string;
  mascotas: boolean;
  accesibilidad: string;
  meses: string[];
  precio: number;
  normas: string;
  nombre: string;
  presentacion: string;
  ofrece: string;
  compromiso: boolean;
}

const vacio: Borrador = {
  titulo: '',
  zona: 'Casco histórico',
  dormitorios: 2,
  banos: 1,
  m2: 80,
  plazas: 3,
  descripcion: '',
  espacioTrabajo: '',
  conexionTipo: 'Fibra óptica',
  mbps: '',
  calefaccion: '',
  exterior: '',
  mascotas: false,
  accesibilidad: '',
  meses: [],
  precio: 400,
  normas: '',
  nombre: '',
  presentacion: '',
  ofrece: '',
  compromiso: false,
};

// Reduce una imagen a una miniatura para guardarla en el navegador sin llenar localStorage.
function miniatura(archivo: File): Promise<string> {
  return new Promise((ok, mal) => {
    const url = URL.createObjectURL(archivo);
    const img = new Image();
    img.onload = () => {
      const escala = Math.min(1, 520 / img.width);
      const c = document.createElement('canvas');
      c.width = Math.round(img.width * escala);
      c.height = Math.round(img.height * escala);
      c.getContext('2d')!.drawImage(img, 0, 0, c.width, c.height);
      URL.revokeObjectURL(url);
      ok(c.toDataURL('image/jpeg', 0.68));
    };
    img.onerror = mal;
    img.src = url;
  });
}

export default function OfreceCasa() {
  useTitulo('Ofrece tu casa', 'Abre tu casa de Alhama un mes a un hogar que viene a probar. Con intermediación municipal y condiciones por escrito.');
  const publicarCasa = useDemo((s) => s.publicarCasa);
  const setRol = useDemo((s) => s.setRol);
  const mostrarAviso = useDemo((s) => s.mostrarAviso);
  const [paso, setPaso] = useState(0);
  const [b, setB] = useState<Borrador>(vacio);
  const [fotos, setFotos] = useState<string[]>([]);
  const [error, setError] = useState('');
  const [publicada, setPublicada] = useState<string | null>(null);

  const cambia = <K extends keyof Borrador>(k: K, v: Borrador[K]) => setB((x) => ({ ...x, [k]: v }));

  const validar = (): string => {
    if (paso === 0 && (!b.titulo.trim() || !b.descripcion.trim())) return 'Pon un título y cuéntanos cómo es la casa.';
    if (paso === 3 && b.meses.length === 0) return 'Elige al menos un mes en el que la casa esté libre.';
    if (paso === 4 && (!b.nombre.trim() || !b.presentacion.trim())) return 'Dinos tu nombre y preséntate en un par de frases.';
    if (paso === 5 && !b.compromiso) return 'Marca la casilla de condiciones para poder enviarla.';
    return '';
  };

  const siguiente = () => {
    const e = validar();
    setError(e);
    if (!e) setPaso((p) => p + 1);
  };

  const subirFotos = async (e: ChangeEvent<HTMLInputElement>) => {
    const archivos = Array.from(e.target.files ?? []).slice(0, 4 - fotos.length);
    try {
      const nuevas = await Promise.all(archivos.map(miniatura));
      setFotos((f) => [...f, ...nuevas].slice(0, 4));
    } catch {
      setError('No hemos podido leer alguna de las fotos. Prueba con JPG o PNG.');
    }
    e.target.value = '';
  };

  const publicar = () => {
    const e = validar();
    setError(e);
    if (e) return;
    const id = publicarCasa(
      {
        titulo: b.titulo.trim(),
        zona: b.zona,
        resumen: b.descripcion.trim().split('. ')[0].slice(0, 140),
        descripcion: b.descripcion.trim(),
        dormitorios: b.dormitorios,
        banos: b.banos,
        m2: b.m2,
        plazas: b.plazas,
        espacioTrabajo: b.espacioTrabajo.trim() || null,
        conexion: { tipo: b.conexionTipo, contratadaMbps: b.mbps ? Number(b.mbps) : null, estado: 'por-confirmar' },
        calefaccion: b.calefaccion.trim() || 'Por indicar',
        mascotas: b.mascotas,
        exterior: b.exterior.trim() || null,
        accesibilidad: b.accesibilidad.trim() || 'Por revisar en la visita',
        distancias: { coworking: 'Se estima en la visita', centroSalud: 'Se estima en la visita', colegio: 'Se estima en la visita' },
        disponibilidad: [...b.meses].sort(),
        precioMes: b.precio,
        incluye: ['Un mes de estancia con suministros incluidos', 'Visita previa con la intermediaria municipal', 'Vecino anfitrión durante toda la estancia', 'Acceso al coworking municipal Termadomo'],
        normas: b.normas.split('\n').map((n) => n.trim()).filter(Boolean),
        coords: [37.0063 + (Math.random() - 0.5) * 0.006, -3.9898 + (Math.random() - 0.5) * 0.008],
        fotosSubidas: fotos.length ? fotos : undefined,
      },
      { nombre: b.nombre.trim(), presentacion: b.presentacion.trim(), ofrece: b.ofrece.split('\n').map((o) => o.trim()).filter(Boolean) },
    );
    setPublicada(id);
    mostrarAviso('Oferta enviada. Queda pendiente de verificación por la ventanilla.');
    window.scrollTo(0, 0);
  };

  if (publicada) {
    return (
      <section className="seccion">
        <div className="contenedor estrecho">
          <span className="etiqueta">Oferta recibida</span>
          <h1>Gracias, {b.nombre.split(' ')[0]}. Tu casa está en camino.</h1>
          <p className="entradilla">La oferta queda <b>pendiente de verificación</b>. Así sigue:</p>
          <ol className="lista-pasos">
            <li>Elena, la intermediaria municipal, te llama esta semana para quedar.</li>
            <li>Visita la casa, comprueba que se puede vivir y trabajar en ella y mide la conexión.</li>
            <li>Firmáis las condiciones. Desde ese momento la casa aparece como disponible.</li>
            <li>Cuando llegue una solicitud, la ves en tu panel y decides tú.</li>
          </ol>
          <div className="botones" style={{ marginTop: 28 }}>
            <Link to="/panel" className="boton boton--principal" onClick={() => setRol('anfitrion')}>Ver mi oferta en el panel</Link>
            <Link to={`/casas/${publicada}`} className="boton boton--secundario">Ver la ficha</Link>
          </div>
          <p className="peq suave" style={{ marginTop: 24 }}>En la demo puedes cambiar a «Intermediaria municipal» en el panel y verificarla tú.</p>
        </div>
      </section>
    );
  }

  return (
    <>
      <CabeceraPagina etiqueta="Para vecinos de Alhama" titulo="Abre tu casa un mes a quien viene a probar" fotoClave="ventana-abierta" fotoPos="center 40%">
        Muchas casas siguen cerradas porque da reparo alquilar a alguien que no conoces. Aquí no llegas solo: la ventanilla municipal hace de ese conocido que avala a cada hogar.
      </CabeceraPagina>

      <section className="contenedor ofrece-intro">
        <div className="rejilla rejilla--3">
          <div>
            <h2 className="h3">Por qué merece la pena</h2>
            <ul className="lista-check">
              <li>Un hogar presentado por la ventanilla, no un desconocido</li>
              <li>Un mes cerrado: sabes cuándo empieza y cuándo acaba</li>
              <li>La casa vuelve a tener vida y se cuida</li>
              <li>Si os entendéis, un alquiler estable después</li>
            </ul>
          </div>
          <div>
            <h2 className="h3">Condiciones claras</h2>
            <ul className="lista-check">
              <li>La ventanilla visita la casa antes de publicarla</li>
              <li>Precio orientativo acordado contigo, con suministros</li>
              <li>Documento de condiciones firmado por las dos partes</li>
              <li>Tú aceptas o rechazas cada solicitud</li>
            </ul>
          </div>
          <div>
            <h2 className="h3">Sin presión</h2>
            <p>Nadie te va a insistir. Puedes pausar o retirar la casa cuando quieras desde tu panel; solo te pedimos respetar las estancias ya confirmadas.</p>
            <p className="mb-0"><Link to="/acogida">¿Prefieres ayudar sin ofrecer casa?</Link></p>
          </div>
        </div>
      </section>

      <section className="seccion">
        <div className="contenedor estrecho">
          <h2>Publica tu oferta</h2>
          <ol className="pasos-form" aria-label="Pasos del formulario">
            {pasos.map((p, i) => (
              <li key={p} className={i === paso ? 'actual' : i < paso ? 'hecho' : ''} aria-current={i === paso ? 'step' : undefined}>
                <span>{i + 1}</span> {p}
              </li>
            ))}
          </ol>

          <div className="tarjeta formulario-pasos">
            <h3>{pasos[paso]}</h3>

            {paso === 0 && (
              <>
                <div className="campo">
                  <label htmlFor="o-tit">Título de la casa</label>
                  <input id="o-tit" type="text" value={b.titulo} onChange={(e) => cambia('titulo', e.target.value)} placeholder="Por ejemplo: Casa con patio en el barrio árabe" />
                </div>
                <div className="campo">
                  <label htmlFor="o-zona">Zona</label>
                  <select id="o-zona" value={b.zona} onChange={(e) => cambia('zona', e.target.value)}>
                    {zonas.map((z) => <option key={z}>{z}</option>)}
                  </select>
                  <p className="ayuda">No pedimos la dirección: solo se comparte con el hogar al confirmar la estancia.</p>
                </div>
                <div className="fila-campos">
                  <div className="campo"><label htmlFor="o-dor">Dormitorios</label><input id="o-dor" type="number" min={0} max={8} value={b.dormitorios} onChange={(e) => cambia('dormitorios', Number(e.target.value))} /></div>
                  <div className="campo"><label htmlFor="o-ban">Baños</label><input id="o-ban" type="number" min={1} max={5} value={b.banos} onChange={(e) => cambia('banos', Number(e.target.value))} /></div>
                  <div className="campo"><label htmlFor="o-m2">Metros cuadrados</label><input id="o-m2" type="number" min={20} max={500} value={b.m2} onChange={(e) => cambia('m2', Number(e.target.value))} /></div>
                  <div className="campo"><label htmlFor="o-pla">Plazas</label><input id="o-pla" type="number" min={1} max={10} value={b.plazas} onChange={(e) => cambia('plazas', Number(e.target.value))} /></div>
                </div>
                <div className="campo">
                  <label htmlFor="o-desc">Cómo es la casa</label>
                  <textarea id="o-desc" value={b.descripcion} onChange={(e) => cambia('descripcion', e.target.value)} placeholder="Distribución, luz, lo mejor de la casa y también lo que conviene saber." />
                </div>
              </>
            )}

            {paso === 1 && (
              <>
                <div className="campo">
                  <label htmlFor="o-trab">Espacio para trabajar</label>
                  <input id="o-trab" type="text" value={b.espacioTrabajo} onChange={(e) => cambia('espacioTrabajo', e.target.value)} placeholder="Por ejemplo: cuarto con mesa grande junto a la ventana" />
                  <p className="ayuda">Déjalo en blanco si no hay un sitio pensado para trabajar.</p>
                </div>
                <div className="fila-campos">
                  <div className="campo">
                    <label htmlFor="o-con">Conexión a internet</label>
                    <select id="o-con" value={b.conexionTipo} onChange={(e) => cambia('conexionTipo', e.target.value)}>
                      <option>Fibra óptica</option>
                      <option>5G fijo</option>
                      <option>4G con antena</option>
                      <option>No tiene / no lo sé</option>
                    </select>
                  </div>
                  <div className="campo">
                    <label htmlFor="o-mb">Velocidad contratada (Mb)</label>
                    <input id="o-mb" type="number" min={0} value={b.mbps} onChange={(e) => cambia('mbps', e.target.value)} />
                  </div>
                </div>
                <p className="nota nota--teal">La velocidad real la mide la ventanilla en la visita. Es lo primero que miran los hogares.</p>
                <div className="fila-campos">
                  <div className="campo"><label htmlFor="o-cal">Calefacción</label><input id="o-cal" type="text" value={b.calefaccion} onChange={(e) => cambia('calefaccion', e.target.value)} /></div>
                  <div className="campo"><label htmlFor="o-ext">Patio, terraza, huerto…</label><input id="o-ext" type="text" value={b.exterior} onChange={(e) => cambia('exterior', e.target.value)} /></div>
                </div>
                <div className="campo"><label htmlFor="o-acc">Accesibilidad</label><input id="o-acc" type="text" value={b.accesibilidad} onChange={(e) => cambia('accesibilidad', e.target.value)} placeholder="Escaleras, planta baja, puerta estrecha…" /></div>
                <label className="check"><input type="checkbox" checked={b.mascotas} onChange={(e) => cambia('mascotas', e.target.checked)} /> Admito mascotas</label>
              </>
            )}

            {paso === 2 && (
              <>
                <p>Sube hasta cuatro fotos: fachada, salón, el sitio para trabajar y el exterior. Con el móvil y luz de día es suficiente.</p>
                <div className="campo">
                  <label htmlFor="o-fotos">Elegir fotos</label>
                  <input id="o-fotos" type="file" accept="image/*" multiple onChange={subirFotos} disabled={fotos.length >= 4} />
                  <p className="ayuda">Las fotos se quedan en tu navegador. Si no subes ninguna, usaremos una ilustración hasta que la ventanilla haga las suyas.</p>
                </div>
                {fotos.length > 0 && (
                  <ul className="fotos-previa lista-limpia">
                    {fotos.map((f, i) => (
                      <li key={i}>
                        <img src={f} alt={`Foto ${i + 1} subida`} />
                        <button type="button" className="boton boton--suave boton--peq" onClick={() => setFotos((x) => x.filter((_, j) => j !== i))}>Quitar</button>
                      </li>
                    ))}
                  </ul>
                )}
              </>
            )}

            {paso === 3 && (
              <>
                <fieldset className="campo">
                  <legend>¿Qué meses está libre?</legend>
                  <div className="opciones">
                    {mesesOfertables.map((m) => (
                      <label className="opcion" key={m}>
                        <input type="checkbox" checked={b.meses.includes(m)} onChange={(e) => cambia('meses', e.target.checked ? [...b.meses, m] : b.meses.filter((x) => x !== m))} />
                        <span>{nombreMes(m, true)}</span>
                      </label>
                    ))}
                  </div>
                </fieldset>
                <div className="campo">
                  <label htmlFor="o-pre">Precio orientativo del mes, con suministros: <b>{b.precio} €</b></label>
                  <input id="o-pre" type="range" min={250} max={700} step={10} value={b.precio} onChange={(e) => cambia('precio', Number(e.target.value))} />
                  <p className="ayuda">Las casas del programa están entre 300 y 600 €. Lo cerráis con la ventanilla en la visita.</p>
                </div>
                <div className="campo">
                  <label htmlFor="o-nor">Normas de la casa (una por línea)</label>
                  <textarea id="o-nor" value={b.normas} onChange={(e) => cambia('normas', e.target.value)} placeholder={'Sin fiestas\nRegar las plantas del patio'} />
                </div>
              </>
            )}

            {paso === 4 && (
              <>
                <div className="campo"><label htmlFor="o-nom">Tu nombre</label><input id="o-nom" type="text" value={b.nombre} onChange={(e) => cambia('nombre', e.target.value)} /></div>
                <div className="campo">
                  <label htmlFor="o-pres">Preséntate a quien llega</label>
                  <textarea id="o-pres" value={b.presentacion} onChange={(e) => cambia('presentacion', e.target.value)} placeholder="Quién eres, de qué conoces el pueblo, por qué abres la casa." />
                </div>
                <div className="campo">
                  <label htmlFor="o-ofr">Qué les puedes ofrecer ese mes (una cosa por línea)</label>
                  <textarea id="o-ofr" value={b.ofrece} onChange={(e) => cambia('ofrece', e.target.value)} placeholder={'Te enseño el mercado de los sábados\nTe presento en la AMPA'} />
                </div>
              </>
            )}

            {paso === 5 && (
              <>
                <dl className="datos revision">
                  <div><dt>Casa</dt><dd>{b.titulo || '—'}</dd></div>
                  <div><dt>Zona</dt><dd>{b.zona}</dd></div>
                  <div><dt>Tamaño</dt><dd>{b.dormitorios} dorm. · {b.banos} baño(s) · {b.m2} m² · {b.plazas} plazas</dd></div>
                  <div><dt>Conexión</dt><dd>{b.conexionTipo}{b.mbps ? `, ${b.mbps} Mb` : ''} (se medirá)</dd></div>
                  <div><dt>Meses</dt><dd>{b.meses.length ? [...b.meses].sort().map((m) => nombreMes(m)).join(', ') : '—'}</dd></div>
                  <div><dt>Precio orientativo</dt><dd>{b.precio} € / mes</dd></div>
                  <div><dt>Fotos</dt><dd>{fotos.length || 'Ninguna (ilustración provisional)'}</dd></div>
                  <div><dt>Anfitrión</dt><dd>{b.nombre || '—'}</dd></div>
                </dl>
                <label className="check" style={{ marginTop: 18 }}>
                  <input type="checkbox" checked={b.compromiso} onChange={(e) => cambia('compromiso', e.target.checked)} />
                  <span>Entiendo que la casa no se publica hasta que la ventanilla la visite y firmemos las condiciones, y que puedo retirarla cuando quiera.</span>
                </label>
              </>
            )}

            {error && <p className="error" role="alert" style={{ marginTop: 14 }}>{error}</p>}

            <div className="botones formulario-pasos__nav">
              {paso > 0 && <button type="button" className="boton boton--suave" onClick={() => { setError(''); setPaso((p) => p - 1); }}>Atrás</button>}
              {paso < pasos.length - 1 ? (
                <button type="button" className="boton boton--principal" onClick={siguiente}>Siguiente: {pasos[paso + 1].toLowerCase()}</button>
              ) : (
                <button type="button" className="boton boton--principal" onClick={publicar}>Enviar mi oferta</button>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
