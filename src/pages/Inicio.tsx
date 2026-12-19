import { Link } from 'react-router-dom';
import { CasaTarjeta, Contador, Luces, useTitulo, fechaLarga, Imagen, formatear } from '../components/comunes';
import { campana, cifras, fuentes } from '../data/campana';
import { useDemo } from '../store';
import { agenda } from '../data/agenda';
import { preguntas } from '../data/faq';
import { historias } from '../data/historias';
import { AUTOR_FOTOS } from '../data/fotos';

export default function Inicio() {
  useTitulo('');
  const casas = useDemo((s) => s.casas);
  const destacadas = casas.filter((c) => c.estado === 'publicada').slice(0, 3);
  const ind = campana.indicadores;
  const base = import.meta.env.BASE_URL;
  const historia = historias[0];

  return (
    <>
      {/* HERO: la maqueta de la diapositiva 9, hecha realidad */}
      <section className="hero" aria-labelledby="hero-titulo">
        <div className="hero__foto"><Imagen clave="noche-sierra" eager /></div>
        <div className="contenedor hero__fila">
          <div className="hero__texto">
            <span className="rotulo">Alhama Viva</span>
            <h1 id="hero-titulo">Antes de mudarte, prueba Alhama</h1>
            <p className="hero__sub">Un mes en una casa del pueblo, a 46,8 km de Granada. Con un vecino que te abre la puerta y la ventanilla municipal de tu lado. Sin compromiso de quedarte.</p>
            <div className="botones">
              <Link to="/casas" className="boton boton--principal">Ver casas disponibles</Link>
              <Link to="/ofrece-tu-casa" className="boton boton--secundario">Ofrecer mi casa</Link>
            </div>
            <p className="hero__pie">Este año ya han venido <b>{ind.visitas.actual} hogares</b> de Granada a conocer Alhama.</p>
          </div>
        </div>
        <p className="credito">Foto: {AUTOR_FOTOS}</p>
      </section>

      {/* PORTADA: el titular gigante con el pueblo delante, como la diapositiva 1 */}
      <section className="portada" aria-labelledby="portada-titulo">
        <div className="contenedor portada__texto">
          <span className="rotulo">Un mes para probar un pueblo</span>
          <p>Alhama de Granada ha perdido casi la mitad de sus vecinos desde 1950. Proponemos que los hogares que teletrabajan en Granada vivan un mes en el pueblo antes de decidir.</p>
        </div>
        <h2 id="portada-titulo" className="portada__marca">Alhama Viva</h2>
        <Imagen clave="pueblo-recorte" className="portada__pueblo" alt="Casas de Alhama y la torre de la iglesia tras una nevada" />
      </section>

      {/* UN PUEBLO QUE SE VA APAGANDO */}
      <section className="seccion seccion--foto seccion--centrada" aria-labelledby="apagando">
        <div className="fondo"><Imagen clave="ventana-bn" /></div>
        <div className="contenedor">
          <div className="cabecera-seccion centrada">
            <h2 id="apagando">Un pueblo que se va apagando</h2>
            <p className="entradilla">De {formatear(cifras.habitantes1950)} vecinos en 1950 a {formatear(cifras.habitantes2025)} en 2025. Con cada casa que se cierra, peligran servicios y comercio.</p>
          </div>
          <div className="cifras">
            <div className="cifra"><span className="cifra__num">−<Contador valor={cifras.perdidaDecada} decimales={1} /><small> %</small></span><span className="cifra__texto">de población en la última década</span></div>
            <div className="cifra"><span className="cifra__num"><Contador valor={cifras.salidas2024} /> / <Contador valor={cifras.llegadas2024} /></span><span className="cifra__texto">personas que se van y que llegan en 2024</span></div>
            <div className="cifra"><span className="cifra__num"><Contador valor={cifras.defunciones2024} /> / <Contador valor={cifras.nacimientos2024} /></span><span className="cifra__texto">muertes y nacimientos en 2024</span></div>
            <div className="cifra"><span className="cifra__num"><Contador valor={cifras.edadMedia} decimales={1} /></span><span className="cifra__texto">años de edad media</span></div>
          </div>
          <p className="fuente-pie">Fuentes: {fuentes.poblacion}</p>
        </div>
      </section>

      {/* Y SIN EMBARGO, HAY UNA PUERTA ABIERTA */}
      <section className="seccion" aria-labelledby="puerta">
        <div className="contenedor con-foto">
          <div>
            <span className="etiqueta">Lo que juega a favor de Alhama</span>
            <h2 id="puerta">Y sin embargo, hay una puerta abierta</h2>
            <div className="cifras cifras--2">
              <div className="cifra"><span className="cifra__num"><Contador valor={cifras.teletrabajo} decimales={1} /><small> %</small></span><span className="cifra__texto">de las personas ocupadas ya teletrabaja</span><span className="cifra__fuente">{fuentes.teletrabajo}</span></div>
              <div className="cifra"><span className="cifra__num"><Contador valor={cifras.nuevosRuralesEspana} /></span><span className="cifra__texto">nuevos vecinos en pueblos pequeños en 2024</span><span className="cifra__fuente">{fuentes.rural}</span></div>
              <div className="cifra"><span className="cifra__num"><Contador valor={cifras.m2Alhama} /><small> €/m²</small></span><span className="cifra__texto">en Alhama, frente a {formatear(cifras.m2Granada)} € en Granada</span><span className="cifra__fuente">{fuentes.vivienda}</span></div>
              <div className="cifra"><span className="cifra__num"><Contador valor={cifras.kmGranada} decimales={1} /><small> km</small></span><span className="cifra__texto">hasta Granada para los días de oficina</span></div>
            </div>
            <p className="destacado">El {cifras.quierenRural} % querría vivir en un pueblo. Solo el {cifras.planeanRural} % lo planea.</p>
            <p className="suave peq">Sin idealizar: hay poco alquiler, tres autobuses al día y la fibra no llega a todas partes. <Link to="/vivir-en-alhama">Lo que tienes que saber antes de venir</Link></p>
          </div>
          <figure className="foto-lateral foto-lateral--alta">
            <Imagen clave="puerta" />
          </figure>
        </div>
      </section>

      {/* CÓMO FUNCIONA */}
      <section className="seccion seccion--foto seccion--centrada" aria-labelledby="como">
        <div className="fondo"><Imagen clave="sierra-nieve" /></div>
        <div className="contenedor">
          <div className="cabecera-seccion centrada">
            <h2 id="como">Antes de mudarte, prueba Alhama un mes</h2>
            <p className="entradilla">Una estancia de prueba con casa, vecino anfitrión y ventanilla municipal. En cada paso puedes parar.</p>
          </div>
          <ol className="pasos">
            {[
              ['Conoce', 'Una visita de exploración para ver el pueblo con calma: casas, colegio, centro de salud y coworking.'],
              ['Prueba', 'Un mes viviendo y teletrabajando, con un vecino anfitrión y una ayuda de 200 € mientras queden plazas.'],
              ['Decide', 'Con libertad: decir que no también vale. Vuelves a Granada con la respuesta.'],
              ['Quédate', 'Ayuda con el alquiler largo, el padrón y el colegio.'],
            ].map(([t, d], i) => (
              <li className="paso" key={t}>
                <span className="paso__num">{String(i + 1).padStart(2, '0')}</span>
                <h3>{t}</h3>
                <p>{d}</p>
              </li>
            ))}
          </ol>
          <p className="objetivos-linea">En doce meses: <b>{ind.visitas.objetivo}</b> hogares visitan · <b>{ind.estancias.objetivo}</b> prueban un mes · <b>{ind.empadronados.objetivo}</b> se empadronan</p>
        </div>
      </section>

      {/* CASAS */}
      <section className="seccion" aria-labelledby="destacadas">
        <div className="contenedor">
          <div className="fila-titulo">
            <div>
              <span className="etiqueta">Comprobadas por la ventanilla</span>
              <h2 id="destacadas" className="mb-0">Casas para probar este otoño</h2>
            </div>
            <Link to="/casas" className="boton boton--secundario">Ver las {casas.filter((c) => c.estado !== 'retirada').length} casas</Link>
          </div>
          <div className="rejilla rejilla--3" style={{ marginTop: 40 }}>
            {destacadas.map((c) => (
              <CasaTarjeta key={c.id} casa={c} />
            ))}
          </div>
        </div>
      </section>

      {/* LO QUE GANAS */}
      <section className="seccion seccion--arena" aria-labelledby="valor">
        <div className="contenedor">
          <div className="cabecera-seccion">
            <span className="etiqueta">Contado sin adornos</span>
            <h2 id="valor">Lo que ganas</h2>
          </div>
          <ol className="columnas">
            <li className="columna"><span className="columna__num">01</span><h3>Más casa por menos dinero</h3><p>Un metro cuadrado cuesta un tercio que en Granada. Con lo que pagas por un piso hay casas con patio, azotea o despacho.</p></li>
            <li className="columna"><span className="columna__num">02</span><h3>Tiempo y sitio para trabajar</h3><p>Un cuarto para ti, conexión medida y el coworking municipal Termadomo para cuando necesites salir de casa.</p></li>
            <li className="columna"><span className="columna__num">03</span><h3>Un sitio donde te conocen</h3><p>Vida tranquila, la sierra al lado y vecinos que te saludan por tu nombre. La red de acogida está para eso.</p></li>
          </ol>
        </div>
      </section>

      {/* PILOTO */}
      <section className="seccion seccion--foto" aria-labelledby="piloto">
        <div className="fondo"><Imagen clave="calle-noche" /></div>
        <div className="contenedor piloto">
          <div>
            <span className="etiqueta">Mes {campana.mesActual} de 12</span>
            <h2 id="piloto">Así va el piloto</h2>
            <p className="entradilla">Lo medimos en hogares, no en clics. Cifras a {fechaLarga(campana.hoy)}.</p>
            <Link to="/transparencia" className="boton boton--secundario" style={{ marginTop: 12 }}>Ver todas las cifras</Link>
          </div>
          <div className="progreso">
            <div className="progreso__fila">
              <span className="progreso__titulo">Visitas de exploración</span>
              <span className="progreso__num">{ind.visitas.actual} <span>de {ind.visitas.objetivo}</span></span>
              <Luces actual={ind.visitas.actual} objetivo={ind.visitas.objetivo} etiqueta="Visitas" />
            </div>
            <div className="progreso__fila">
              <span className="progreso__titulo">Estancias de un mes completadas</span>
              <span className="progreso__num">{ind.estancias.actual} <span>de {ind.estancias.objetivo}</span></span>
              <Luces actual={ind.estancias.actual} enCurso={ind.estancias.enCurso} objetivo={ind.estancias.objetivo} etiqueta="Estancias" />
            </div>
            <div className="progreso__fila">
              <span className="progreso__titulo">Hogares empadronados</span>
              <span className="progreso__num">{ind.empadronados.actual} <span>de {ind.empadronados.objetivo}</span></span>
              <Luces actual={ind.empadronados.actual} objetivo={ind.empadronados.objetivo} etiqueta="Empadronados" />
            </div>
            <div className="leyenda">
              <span><i className="luz luz--on" /> Conseguido</span>
              <span><i className="luz luz--curso" /> En curso</span>
              <span><i className="luz" /> Objetivo</span>
            </div>
          </div>
        </div>
      </section>

      {/* TESTIMONIO */}
      <section className="seccion" aria-labelledby="testimonio">
        <div className="contenedor testimonio">
          <div className="testimonio__img">
            <Imagen clave={historia.foto} />
          </div>
          <figure className="testimonio__texto">
            <span className="rotulo" id="testimonio">Primer hogar empadronado</span>
            <blockquote>
              <p>«No era el dinero solo. Era no tener un sitio donde trabajar sin oír la tele del vecino.»</p>
            </blockquote>
            <figcaption>
              Laura, que vino un mes con Dani a la casa junto al Tajo y se ha quedado. <Link to={`/historias/${historia.slug}`}>Leer su historia</Link>
            </figcaption>
          </figure>
        </div>
      </section>

      {/* VÍDEO, PRESENTACIÓN Y AGENDA */}
      <section className="seccion seccion--arena" aria-labelledby="agenda-titulo">
        <div className="contenedor video-agenda">
          <div className="video">
            <video controls preload="none" poster={`${base}video/poster.jpg`} playsInline>
              <source src={`${base}video/alhama-viva-e3.mp4`} type="video/mp4" />
            </video>
            <p className="peq suave">El vídeo de la campaña (3 min).</p>
            <Link to="/presentacion" className="boton boton--principal boton--peq">Ver la presentación del proyecto</Link>
          </div>
          <div>
            <span className="etiqueta">Para conocer el pueblo y a la gente</span>
            <h2 id="agenda-titulo">Próximas actividades</h2>
            <ul className="agenda lista-limpia">
              {agenda.slice(0, 4).map((a) => (
                <li key={a.id}>
                  <time dateTime={a.fecha}>
                    <b>{Number(a.fecha.slice(8))}</b>
                    <span>{fechaLarga(a.fecha).split(' de ')[1].slice(0, 3)}</span>
                  </time>
                  <div>
                    <h3>{a.titulo}</h3>
                    <p className="peq suave mb-0">{a.hora} · {a.lugar}</p>
                  </div>
                </li>
              ))}
            </ul>
            <Link to="/acogida">Toda la agenda de acogida</Link>
          </div>
        </div>
      </section>

      {/* VECINOS */}
      <section className="seccion" aria-labelledby="vecinos">
        <div className="contenedor con-foto con-foto--recorte">
          <div>
            <span className="etiqueta">Para vecinos de Alhama</span>
            <h2 id="vecinos">¿Tienes una casa cerrada?</h2>
            <p className="entradilla">Ábrela un mes a un hogar que viene a probar. La ventanilla visita la casa, conoce a quien llega y firma contigo las condiciones. Puedes retirarla cuando quieras.</p>
            <div className="botones" style={{ marginTop: 24 }}>
              <Link to="/ofrece-tu-casa" className="boton boton--principal">Ofrecer mi casa</Link>
              <Link to="/acogida" className="boton boton--secundario">Ser anfitrión sin casa</Link>
            </div>
          </div>
          <Imagen clave="puente-recorte" className="recorte" />
        </div>
      </section>

      {/* PREGUNTAS */}
      <section className="seccion seccion--arena" aria-labelledby="preguntas">
        <div className="contenedor dos-col">
          <div>
            <h2 id="preguntas">Lo que más nos preguntan</h2>
            <p className="suave">
              ¿Otra duda? <Link to="/preguntas">Todas las preguntas</Link> o <Link to="/contacto">escribe a la ventanilla</Link>.
            </p>
            <span className="rotulo" style={{ marginTop: 32 }}>Socios de la campaña</span>
            <ul className="socios lista-limpia">
              <li>Ayuntamiento de Alhama de Granada <span className="suave">(simulado)</span></li>
              <li>Propietarios de viviendas del municipio</li>
              <li>Asociaciones de vecinos, AMPA y clubes locales</li>
            </ul>
          </div>
          <div>
            {preguntas.slice(0, 4).map((q) => (
              <details className="faq" key={q.p}>
                <summary>{q.p}</summary>
                <p>{q.r}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
