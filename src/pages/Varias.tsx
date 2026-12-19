import { useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { CabeceraPagina, useTitulo } from '../components/comunes';
import { preguntas } from '../data/faq';
import { campana } from '../data/campana';
import { useDemo } from '../store';
import { AUTOR_FOTOS } from '../data/fotos';

export function Proyecto() {
  useTitulo('Sobre el proyecto', 'Alhama Viva es un proyecto académico de marketing social de la Universidad de Granada.');
  return (
    <>
      <CabeceraPagina etiqueta="Sobre el proyecto" titulo="Un proyecto de marketing social para que Alhama gane vecinos" foto="tajo">
        Alhama Viva nace en la asignatura Marketing Social y Político de la Universidad de Granada. Esta web es el prototipo del canal principal de la campaña, simulada en plena marcha.
        <p style={{ marginTop: 20 }}><Link to="/presentacion" className="boton boton--principal">Ver la presentación interactiva</Link></p>
      </CabeceraPagina>
      <section className="contenedor estrecho articulo__cuerpo">
        <h2 className="h3">Qué queremos conseguir</h2>
        <p>Que hogares que teletrabajan desde Granada capital y su área metropolitana trasladen su residencia a Alhama de Granada y se empadronen. No pedimos que nadie "conozca" o "valore" el pueblo: queremos un cambio concreto que se pueda medir.</p>
        <p>Como mudarse es una decisión difícil de deshacer, proponemos un paso intermedio: vivir y teletrabajar un mes en Alhama antes de decidir.</p>

        <h2 className="h3">A quién nos dirigimos</h2>
        <p>A hogares de entre 28 y 45 años que teletrabajan al menos dos días por semana y están cansados del coste y el ritmo de la ciudad. Muchos quieren irse a un pueblo, pero Alhama todavía no está en su lista.</p>

        <h2 className="h3">Qué se lo impide</h2>
        <ul className="lista-check">
          <li>Sin contactos en el pueblo, es casi imposible encontrar casa: muchas están cerradas y no se anuncian.</li>
          <li>Mudarse da miedo porque cuesta mucho dar marcha atrás.</li>
          <li>Alhama no aparece entre las opciones que se plantean.</li>
        </ul>

        <h2 className="h3">Nuestra apuesta</h2>
        <p>Si los hogares encuentran en Alhama una red de acogida, con un vecino anfitrión y una intermediaria municipal que facilita información y una casa para probar un mes, será más fácil que lo prueben y, después, que se queden. Es lo que la teoría del capital social llama tender puentes entre quien llega y quien ya está.</p>

        <h2 className="h3">Objetivos del piloto (12 meses)</h2>
        <ul className="lista-check">
          <li>3 hogares empadronados en Alhama</li>
          <li>12 hogares que hacen una visita de exploración</li>
          <li>6 hogares que completan una estancia de un mes</li>
        </ul>
        <p>Presupuesto de 4.700 €: 3.200 € monetarios y 1.500 € en especie. <Link to="/transparencia">Ver el detalle</Link>.</p>

        <h2 className="h3">Socios (simulados)</h2>
        <p>Ayuntamiento de Alhama de Granada, propietarios de viviendas del municipio y asociaciones locales. Esta web no es oficial ni está respaldada por ninguna institución.</p>

        <h2 className="h3">Equipo</h2>
        <p>Grupo 14: Javier Benítez Escobedo, Alejandro Manchón Alfonso y Daniel Ruiz García. Asignatura Marketing Social y Político, Grado en Marketing e Investigación de Mercados, Universidad de Granada.</p>

        <div className="nota" style={{ marginTop: 28 }}>
          Todo lo que aparece en esta web es simulado: casas, anfitriones, hogares, mensajes y cifras de seguimiento. Las cifras sobre Alhama y el contexto (población, precios, teletrabajo) proceden de fuentes reales citadas en cada página.
        </div>
      </section>
      <div style={{ height: 96 }} />
    </>
  );
}

export function Preguntas() {
  useTitulo('Preguntas frecuentes');
  const grupos: [string, 'hogares' | 'anfitriones' | 'general'][] = [
    ['Si quieres venir a probar', 'hogares'],
    ['Si quieres ofrecer tu casa', 'anfitriones'],
    ['Sobre el programa', 'general'],
  ];
  return (
    <>
      <CabeceraPagina etiqueta="Preguntas frecuentes" titulo="Lo que nos preguntan antes de dar el paso" />
      <section className="contenedor estrecho">
        {grupos.map(([titulo, g]) => (
          <div key={g} style={{ marginBottom: 48 }}>
            <h2 className="h3">{titulo}</h2>
            {preguntas.filter((q) => q.grupo === g).map((q) => (
              <details className="faq" key={q.p}>
                <summary>{q.p}</summary>
                <p>{q.r}</p>
              </details>
            ))}
          </div>
        ))}
        <p>¿Otra duda? <Link to="/contacto">Escribe a la ventanilla</Link>.</p>
      </section>
      <div style={{ height: 96 }} />
    </>
  );
}

export function Contacto() {
  useTitulo('Contacto');
  const mostrarAviso = useDemo((s) => s.mostrarAviso);
  const v = campana.ventanilla;
  const [enviado, setEnviado] = useState(false);
  const [nombre, setNombre] = useState('');
  const [mensaje, setMensaje] = useState('');
  const [tema, setTema] = useState('Quiero probar Alhama');

  const enviar = (e: FormEvent) => {
    e.preventDefault();
    if (!nombre.trim() || !mensaje.trim()) return;
    setEnviado(true);
    mostrarAviso('Mensaje enviado a la ventanilla (simulación).');
  };

  return (
    <>
      <CabeceraPagina etiqueta="Ventanilla única" titulo="Escribe a la ventanilla de acogida">
        Una sola puerta para todo: casas, estancias, ayudas, empadronamiento y dudas de vecinos.
      </CabeceraPagina>
      <section className="contenedor dos-col">
        <div>
          <h2 className="h3">{v.nombre}</h2>
          <dl className="datos">
            <div><dt>Responsable</dt><dd>{v.responsable}</dd></div>
            <div><dt>Correo</dt><dd>{v.correo}</dd></div>
            <div><dt>Teléfono</dt><dd>{v.telefono}</dd></div>
            <div><dt>Horario</dt><dd>{v.horario}</dd></div>
          </dl>
          <p className="peq suave">Datos de contacto ficticios.</p>
        </div>
        <form className="tarjeta" onSubmit={enviar}>
          {enviado ? (
            <p className="mb-0" role="status"><b>Mensaje enviado.</b> Te respondemos en dos días laborables como máximo.</p>
          ) : (
            <>
              <div className="campo"><label htmlFor="c-nom">Nombre</label><input id="c-nom" type="text" value={nombre} onChange={(e) => setNombre(e.target.value)} required /></div>
              <div className="campo">
                <label htmlFor="c-tema">Sobre qué</label>
                <select id="c-tema" value={tema} onChange={(e) => setTema(e.target.value)}>
                  <option>Quiero probar Alhama</option>
                  <option>Quiero ofrecer mi casa</option>
                  <option>Ya estoy en estancia</option>
                  <option>Otra cosa</option>
                </select>
              </div>
              <div className="campo"><label htmlFor="c-msj">Mensaje</label><textarea id="c-msj" value={mensaje} onChange={(e) => setMensaje(e.target.value)} required /></div>
              <button className="boton boton--principal" type="submit">Enviar mensaje</button>
              <p className="peq suave" style={{ marginTop: 12 }}>Simulación: el mensaje no sale de tu navegador.</p>
            </>
          )}
        </form>
      </section>
      <div style={{ height: 96 }} />
    </>
  );
}

export function Privacidad() {
  useTitulo('Privacidad');
  return (
    <>
      <CabeceraPagina etiqueta="Privacidad" titulo="Qué hacemos con tus datos" />
      <section className="contenedor estrecho articulo__cuerpo">
        <div className="nota" style={{ marginBottom: 28 }}>
          En este prototipo no se recoge ningún dato. Lo que escribes en los formularios se guarda solo en el almacenamiento local de tu navegador y puedes borrarlo desde «Restablecer demo» en tu panel.
        </div>
        <p>En una versión real, la ventanilla de acogida trataría los datos personales con estos principios:</p>
        <h2 className="h3">Para qué</h2>
        <p>Solo para gestionar las visitas y las estancias de prueba, poner en contacto a hogares y anfitriones, tramitar la ayuda parcial y evaluar el piloto. No se usarían para ningún otro fin ni se cederían a terceros.</p>
        <h2 className="h3">Qué datos</h2>
        <p>Los mínimos: nombre de contacto, composición del hogar, días de teletrabajo, mes de interés y los mensajes que intercambies con tu anfitrión. Nunca pediríamos datos de salud, ideología ni similares.</p>
        <h2 className="h3">Evaluación</h2>
        <p>Para saber si el piloto funciona, contamos hogares que se empadronan. Esa comprobación se haría con tu consentimiento y de forma agregada.</p>
        <h2 className="h3">Tus derechos</h2>
        <p>Podrías consultar, corregir o borrar tus datos en cualquier momento escribiendo a la ventanilla.</p>
      </section>
      <div style={{ height: 96 }} />
    </>
  );
}

export function NoEncontrada() {
  useTitulo('Página no encontrada');
  return (
    <section className="seccion">
      <div className="contenedor estrecho">
        <h1>Esta página no existe</h1>
        <p className="entradilla">Puede que el enlace esté mal escrito o que la página se haya movido.</p>
        <div className="botones"><Link to="/" className="boton boton--principal">Ir al inicio</Link><Link to="/casas" className="boton boton--secundario">Ver casas</Link></div>
      </div>
    </section>
  );
}

export function Creditos() {
  useTitulo('Fuentes y créditos');
  const fuentesLista = [
    'INE, vía Foro-Ciudad (2025): población de Alhama de Granada 1950-2025',
    'IECA – SIMA (2026): pérdida de población 2014-2024, movimientos migratorios y naturales de 2024',
    'INE (EPA) en InfoJobs (2025): teletrabajo en España',
    'MITECO (2025): nuevos residentes en municipios de menos de 5.000 habitantes',
    'Tinsa (2025) y RealAdvisor (2026): precio de la vivienda en Granada capital y en Alhama',
    'Fotocasa Research (2025): deseo y plan de vivir en un entorno rural',
    'CIS, estudio 3584 (2026): factores de voto y principales problemas',
    'Programas electorales de las elecciones del 29-N (análisis propio, entrega E4)',
  ];
  return (
    <>
      <CabeceraPagina titulo="Fuentes y créditos" />
      <section className="contenedor creditos">
        <ol>
          {fuentesLista.map((f) => <li key={f}>{f}</li>)}
        </ol>
        <div>
          <span className="rotulo">Fotografías</span>
          <p className="creditos__autor">{AUTOR_FOTOS}</p>
          <p className="suave peq">Todas las fotos de Alhama de esta web y de la presentación. En las fichas de las casas se usan como fotos ilustrativas: las viviendas, las personas y las cifras de seguimiento son simuladas.</p>
          <p className="suave peq">Tipografía: Poppins (licencia SIL Open Font License). Mapa: © colaboradores de OpenStreetMap.</p>
          <p className="suave peq">Prototipo académico del Grupo 14 · Marketing Social y Político · Universidad de Granada.</p>
        </div>
      </section>
      <div style={{ height: 96 }} />
    </>
  );
}
