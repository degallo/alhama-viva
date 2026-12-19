import { Link } from 'react-router-dom';
import { PuebloNocturno } from '../components/PuebloNocturno';
import { CasaTarjeta, Contador, Luces, useTitulo, fechaLarga, Imagen, formatear } from '../components/comunes';
import { campana, cifras, fuentes } from '../data/campana';
import { foto, textosAlternativos, creditoFotos } from '../data/fotos';
import { useDemo } from '../store';
import { agenda } from '../data/agenda';
import { preguntas } from '../data/faq';
import { historias } from '../data/historias';

export default function Inicio() {
  useTitulo('');
  const casas = useDemo((s) => s.casas);
  const destacadas = casas.filter((c) => c.estado === 'publicada').slice(0, 3);
  const ind = campana.indicadores;
  const base = import.meta.env.BASE_URL;
  const historia = historias[0];
  const fotoHero = foto('hero-alhama-atardecer');

  return (
    <>
      {/* HERO */}
      <section className={fotoHero ? 'hero hero--foto' : 'hero'} aria-labelledby="hero-titulo">
        {fotoHero && (
          <>
            <img className="hero__foto" src={fotoHero} alt={textosAlternativos['hero-alhama-atardecer']} fetchPriority="high" decoding="async" />
            <span className="credito-foto">Foto: {creditoFotos}</span>
          </>
        )}
        <div className="contenedor hero__fila">
          <div className="hero__texto">
            <h1 id="hero-titulo">Antes de mudarte, prueba Alhama.</h1>
            <p className="hero__sub">
              Un mes en una casa del pueblo, a 46,8 km de Granada. Con un vecino que te abre la puerta y la ventanilla municipal de tu lado. Sin compromiso de quedarte.
            </p>
            <div className="botones">
              <Link to="/casas" className="boton boton--principal">Ver casas disponibles</Link>
              <Link to="/ofrece-tu-casa" className="boton boton--secundario">Ofrecer mi casa</Link>
            </div>
            <p className="hero__pie">
              {fotoHero ? (
                <>Este año ya han venido a conocer Alhama <b>{ind.visitas.actual}</b> hogares de Granada.</>
              ) : (
                <>Cada ventana encendida es un hogar de Granada que ya ha venido a conocer Alhama este año. Van <b>{ind.visitas.actual}</b>.</>
              )}
            </p>
          </div>
        </div>
        {!fotoHero && (
          <div className="hero__pueblo">
            <PuebloNocturno encendidas={ind.visitas.actual} />
          </div>
        )}
      </section>

      {/* CIFRAS */}
      <section className="seccion" aria-labelledby="cuentas">
        <div className="contenedor">
          <div className="cabecera-seccion">
            <h2 id="cuentas">Las cuentas de vivir a 46,8 km de Granada</h2>
            <p className="entradilla">Más metros por el mismo dinero, el mismo trabajo y un pueblo que necesita vecinos nuevos para mantener su colegio y su centro de salud.</p>
          </div>
          <div className="cifras">
            <div className="cifra">
              <span className="cifra__num"><Contador valor={cifras.m2Alhama} /><small>€/m²</small></span>
              <span className="cifra__texto">cuesta la vivienda en Alhama, frente a {formatear(cifras.m2Granada)} €/m² en Granada capital.</span>
              <span className="cifra__fuente">{fuentes.vivienda}</span>
            </div>
            <div className="cifra">
              <span className="cifra__num"><Contador valor={cifras.subidaGranada} decimales={1} /><small>%</small></span>
              <span className="cifra__texto">ha subido la vivienda en Granada capital en un solo año.</span>
              <span className="cifra__fuente">{fuentes.vivienda}</span>
            </div>
            <div className="cifra">
              <span className="cifra__num"><Contador valor={cifras.teletrabajo} decimales={1} /><small>%</small></span>
              <span className="cifra__texto">de las personas ocupadas teletrabajó en 2025. Tu trabajo ya no depende de dónde vives.</span>
              <span className="cifra__fuente">{fuentes.teletrabajo}</span>
            </div>
            <div className="cifra">
              <span className="cifra__num"><Contador valor={cifras.habitantes2025} /></span>
              <span className="cifra__texto">vecinos tiene hoy Alhama. En 1950 eran {formatear(cifras.habitantes1950)}.</span>
              <span className="cifra__fuente">{fuentes.poblacion}</span>
            </div>
          </div>
        </div>
      </section>

      {/* CÓMO FUNCIONA */}
      <section className="seccion seccion--arena" aria-labelledby="como">
        <div className="contenedor">
          <div className="cabecera-seccion">
            <h2 id="como">Cómo funciona</h2>
            <p className="entradilla">Mudarse es difícil de deshacer. Por eso aquí se va por pasos, y en cada uno puedes parar.</p>
          </div>
          <ol className="pasos">
            {[
              ['Conoce', 'Ven un sábado a la visita de exploración: casas abiertas, colegio, centro de salud y coworking, con la intermediaria municipal.'],
              ['Prueba', 'Vive y teletrabaja un mes en una casa del programa, con un vecino anfitrión y una ayuda de 200 € mientras queden plazas.'],
              ['Decide', 'Sin compromiso. Si no es para ti, vuelves a Granada con la respuesta. Eso también es un buen resultado.'],
              ['Quédate', 'Si decides venir, la ventanilla te ayuda con el alquiler a largo plazo, el empadronamiento y el colegio.'],
            ].map(([t, d], i) => (
              <li className="paso" key={t}>
                <div className="paso__marca">
                  <span className="paso__num">{i + 1}</span>
                  <span className="paso__linea" />
                </div>
                <h3>{t}</h3>
                <p>{d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* CASAS */}
      <section className="seccion" aria-labelledby="destacadas">
        <div className="contenedor">
          <div className="fila-titulo">
            <div className="cabecera-seccion mb-0">
              <h2 id="destacadas">Casas para probar este otoño</h2>
              <p className="entradilla">Cada casa la ha visitado la ventanilla: conexión medida, habitabilidad comprobada y condiciones por escrito.</p>
            </div>
            <Link to="/casas" className="boton boton--secundario">Ver las {casas.filter((c) => c.estado !== 'retirada').length} casas</Link>
          </div>
          <div className="rejilla rejilla--3" style={{ marginTop: 36 }}>
            {destacadas.map((c) => (
              <CasaTarjeta key={c.id} casa={c} />
            ))}
          </div>
        </div>
      </section>

      {/* PROPUESTA DE VALOR */}
      <section className="seccion seccion--papel" aria-labelledby="valor">
        <div className="contenedor valor">
          <div>
            <h2 id="valor">Lo que ganas, contado sin adornos</h2>
            <p className="entradilla">Y lo que no: el ocio de la ciudad queda a casi cincuenta kilómetros. Por eso proponemos probarlo antes.</p>
          </div>
          <dl className="valor__lista">
            <div>
              <dt>Más casa por menos dinero</dt>
              <dd>Con lo que pagas por un piso en Granada aquí hay casas con patio, azotea o despacho. Un metro cuadrado cuesta un tercio.</dd>
            </div>
            <div>
              <dt>Tiempo y sitio para trabajar</dt>
              <dd>Un cuarto para ti, conexión medida y el coworking municipal Termadomo para cuando necesites salir de casa.</dd>
            </div>
            <div>
              <dt>Un sitio donde te conocen</dt>
              <dd>Vida tranquila, la sierra al lado y vecinos que te saludan por tu nombre al segundo día. La red de acogida está para eso.</dd>
            </div>
          </dl>
        </div>
      </section>

      {/* PILOTO */}
      <section className="seccion seccion--noche" aria-labelledby="piloto">
        <div className="contenedor piloto">
          <div>
            <span className="etiqueta">Mes {campana.mesActual} de 12</span>
            <h2 id="piloto">Así va el piloto</h2>
            <p className="entradilla">Lo medimos en hogares, no en clics. Estas son las cifras a {fechaLarga(campana.hoy)}.</p>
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
              <span><i className="luz" /> Objetivo del piloto</span>
            </div>
          </div>
        </div>
      </section>

      {/* TESTIMONIO */}
      <section className="seccion" aria-labelledby="testimonio">
        <div className="contenedor testimonio">
          <div className="testimonio__img">
            <Imagen clave={historia.foto} semilla={historia.semilla} />
          </div>
          <figure className="testimonio__texto">
            <span className="etiqueta" id="testimonio">Primer hogar empadronado</span>
            <blockquote>
              <p>“No era el dinero solo. Era no tener un sitio donde trabajar sin oír la tele del vecino.”</p>
            </blockquote>
            <figcaption>
              Laura, que vino un mes con Dani a la casa junto al Tajo y se ha quedado. <Link to={`/historias/${historia.slug}`}>Leer su historia</Link>
            </figcaption>
          </figure>
        </div>
      </section>

      {/* VÍDEO Y AGENDA */}
      <section className="seccion seccion--arena" aria-labelledby="agenda-titulo">
        <div className="contenedor video-agenda">
          <div className="video">
            <video controls preload="none" poster={`${base}video/poster.jpg`} playsInline>
              <source src={`${base}video/alhama-viva-e3.mp4`} type="video/mp4" />
            </video>
            <p className="peq suave">El vídeo de la campaña: por qué Alhama, a quién se dirige y cómo funciona la estancia (3 min).</p>
          </div>
          <div>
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
        <div className="contenedor banda-vecinos">
          <div>
            <h2 id="vecinos">¿Tienes una casa cerrada en Alhama?</h2>
            <p className="entradilla">
              Ábrela un mes a un hogar que viene a probar. La ventanilla visita la casa, conoce a quien llega y firma contigo las condiciones. Puedes retirarla cuando quieras.
            </p>
          </div>
          <div className="botones">
            <Link to="/ofrece-tu-casa" className="boton boton--principal">Ofrecer mi casa</Link>
            <Link to="/acogida" className="boton boton--secundario">Ser anfitrión sin casa</Link>
          </div>
        </div>
      </section>

      {/* PREGUNTAS */}
      <section className="seccion seccion--papel" aria-labelledby="preguntas">
        <div className="contenedor dos-col">
          <div>
            <h2 id="preguntas">Lo que más nos preguntan</h2>
            <p className="suave">
              ¿No encuentras tu duda? <Link to="/preguntas">Todas las preguntas</Link> o <Link to="/contacto">escribe a la ventanilla</Link>.
            </p>
            <h3 className="socios-titulo">Socios de la campaña</h3>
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
