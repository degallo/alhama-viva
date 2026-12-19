import { Link } from 'react-router-dom';
import { CabeceraPagina, Imagen, formatear, useTitulo } from '../components/comunes';
import { cifras, fuentes } from '../data/campana';

export default function Vivir() {
  useTitulo('Vivir en Alhama', 'Servicios, conexión, transporte y lo que tienes que saber antes de venir a vivir a Alhama de Granada.');
  const presupuesto = 100 * cifras.m2Granada; // lo que cuestan 100 m² en Granada capital
  const m2Alhama = Math.round(presupuesto / cifras.m2Alhama);

  return (
    <>
      <CabeceraPagina etiqueta="Vivir en Alhama" titulo="Cómo es el día a día, con lo bueno y lo que cuesta" foto="sierra-nieve" posicion="50% 55%">
        Alhama es cabecera de comarca: su centro de salud, sus colegios y su instituto dan servicio también a los pueblos de alrededor. Está a 46,8 km de Granada, entre la sierra y los Tajos.
      </CabeceraPagina>

      <section className="seccion seccion--papel" aria-labelledby="mismo-dinero">
        <div className="contenedor dos-col">
          <div>
            <h2 id="mismo-dinero">Con el mismo dinero</h2>
            <p className="entradilla">Lo que cuestan 100 m² en Granada capital da para unos {m2Alhama} m² en Alhama.</p>
            <p className="peq suave">Cálculo con precios medios: {formatear(cifras.m2Granada)} €/m² en Granada y unos {cifras.m2Alhama} €/m² en Alhama. Fuente: {fuentes.vivienda}. Es una referencia, no una tasación.</p>
          </div>
          <div className="barras" role="img" aria-label={`100 metros cuadrados en Granada frente a ${m2Alhama} en Alhama por el mismo precio`}>
            <div className="barra">
              <span className="barra__nombre">Granada capital</span>
              <span className="barra__relleno" style={{ width: `${(100 / m2Alhama) * 100}%`, background: 'var(--night)' }} />
              <span className="barra__valor">100 m²</span>
            </div>
            <div className="barra">
              <span className="barra__nombre">Alhama de Granada</span>
              <span className="barra__relleno" style={{ width: '100%', background: '#b5b5b5' }} />
              <span className="barra__valor">{m2Alhama} m²</span>
            </div>
            <p className="peq suave">Y la vivienda en Granada ha subido un {formatear(cifras.subidaGranada, 1)} % en un año.</p>
          </div>
        </div>
      </section>

      <section className="seccion" aria-labelledby="servicios">
        <div className="contenedor">
          <div className="cabecera-seccion">
            <h2 id="servicios">Lo que hay en el pueblo</h2>
          </div>
          <div className="rejilla rejilla--2 servicios">
            <article className="servicio">
              <Imagen clave="coworking-termadomo" semilla={31} />
              <div>
                <h3>Trabajar</h3>
                <p>El Ayuntamiento ofrece el edificio Termadomo como coworking para teletrabajadores. Durante la estancia de prueba tienes acceso. En el núcleo urbano hay fibra; fuera, la conexión hay que comprobarla casa por casa, y por eso la medimos antes de publicar cada vivienda.</p>
              </div>
            </article>
            <article className="servicio">
              <Imagen clave="centro-salud" semilla={32} />
              <div>
                <h3>Salud y educación</h3>
                <p>Centro de salud, colegios de infantil y primaria e instituto. Como cabecera comarcal, atienden también a los pueblos vecinos. La ventanilla te ayuda con el empadronamiento, la tarjeta sanitaria y la matrícula si decides quedarte.</p>
              </div>
            </article>
            <article className="servicio">
              <Imagen clave="tajo" semilla={33} />
              <div>
                <h3>El entorno</h3>
                <p>Los Tajos de Alhama, el casco histórico y el barrio árabe, la Iglesia de la Encarnación, el Balneario y, al lado, el Parque Natural Sierras de Tejeda, Almijara y Alhama. Caminos para andar desde la puerta de casa.</p>
              </div>
            </article>
            <article className="servicio">
              <Imagen clave="plaza" semilla={34} />
              <div>
                <h3>La vida en común</h3>
                <p>Asociaciones de vecinos, AMPA, clubes deportivos y grupos de senderismo. No hay que crear nada nuevo: la red de acogida te presenta a la gente que ya está.</p>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section className="seccion seccion--arena" aria-labelledby="moverse">
        <div className="contenedor dos-col">
          <div>
            <h2 id="moverse">Ir y venir a Granada</h2>
            <p className="entradilla">Son 46,8 km. Para los días de oficina, lo realista hoy es el coche.</p>
          </div>
          <dl className="datos datos--grandes">
            <div><dt>Distancia</dt><dd>{formatear(cifras.kmGranada, 1)} km</dd></div>
            <div><dt>Autobuses al día</dt><dd>{cifras.autobusesDia}</dd></div>
            <div><dt>Duración del autobús</dt><dd>unos {cifras.minutosAutobus} min</dd></div>
            <div><dt>Compartir coche</dt><dd>Te ponemos en contacto con otros vecinos que bajan</dd></div>
          </dl>
        </div>
      </section>

      <section className="seccion seccion--foto" aria-labelledby="saber">
        <div className="fondo"><Imagen clave="carretera-noche" /></div>
        <div className="contenedor">
          <div className="cabecera-seccion">
            <h2 id="saber">Lo que tienes que saber antes de venir</h2>
            <p className="entradilla">Preferimos que lo sepas ahora y no al mes de llegar. Para eso es la estancia de prueba.</p>
          </div>
          <ul className="saber lista-limpia">
            <li>
              <h3>Hay poca vivienda en el mercado</h3>
              <p>Muchas casas están cerradas y casi no se anuncian. Hay casas para probar, pero encontrar alquiler a largo plazo lleva tiempo. La ventanilla te ayuda, no te lo garantiza.</p>
            </li>
            <li>
              <h3>El transporte público es limitado</h3>
              <p>Tres autobuses al día a Granada, de unos 80 minutos. Si vas a la oficina varios días por semana, necesitarás coche o compartirlo.</p>
            </li>
            <li>
              <h3>La fibra no llega a todas partes</h3>
              <p>En el núcleo hay fibra. En cortijos y afueras hay que comprobarlo casa por casa. Cada ficha dice qué se ha medido y cuándo.</p>
            </li>
            <li>
              <h3>El teletrabajo depende de tu empresa</h3>
              <p>Si tu empresa puede pedirte más días presenciales, piénsalo antes de mudarte. En el último año, el 15 % de los trabajadores vio recortado su teletrabajo.</p>
            </li>
            <li>
              <h3>Tu gente se queda más lejos</h3>
              <p>Amigos, familia, abuelos que cuidan a los niños. Es lo que más pesa en la decisión, y por eso la estancia dura un mes entero.</p>
            </li>
            <li>
              <h3>Decidir que no también vale</h3>
              <p>La estancia es voluntaria. Si al final no es para ti, nadie te lo va a reprochar. Te vas con una respuesta clara.</p>
            </li>
          </ul>
        </div>
      </section>

      <section className="seccion" aria-labelledby="porque">
        <div className="contenedor dos-col">
          <div>
            <h2 id="porque">Por qué Alhama busca vecinos</h2>
            <p>Alhama ha perdido casi la mitad de su población desde 1950 y un {formatear(cifras.perdidaDecada, 1)} % en la última década. En 2024 se fueron {cifras.salidas2024} personas y llegaron {cifras.llegadas2024}; hubo {cifras.defunciones2024} defunciones y {cifras.nacimientos2024} nacimientos. La edad media es de {formatear(cifras.edadMedia, 1)} años.</p>
            <p>Mientras, los pueblos de menos de 5.000 habitantes de España ganaron {formatear(cifras.nuevosRuralesEspana)} vecinos en 2024. El 63 % de quienes buscan casa querría vivir en un entorno rural; solo el 11 % lo planea. Este programa quiere ayudar a dar ese paso, sin empujar a nadie.</p>
            <p className="peq suave">Fuentes: {fuentes.poblacion}; {fuentes.rural}; {fuentes.deseo}.</p>
          </div>
          <div className="poblacion" role="img" aria-label={`Población de Alhama: ${formatear(cifras.habitantes1950)} habitantes en 1950 y ${formatear(cifras.habitantes2025)} en 2025`}>
            <div className="poblacion__col">
              <span className="poblacion__barra" style={{ height: '100%' }} />
              <b>{formatear(cifras.habitantes1950)}</b>
              <span>1950</span>
            </div>
            <div className="poblacion__col">
              <span className="poblacion__barra poblacion__barra--hoy" style={{ height: `${(cifras.habitantes2025 / cifras.habitantes1950) * 100}%` }} />
              <b>{formatear(cifras.habitantes2025)}</b>
              <span>2025</span>
            </div>
          </div>
        </div>
        <div className="contenedor" style={{ marginTop: 48 }}>
          <div className="botones">
            <Link to="/casas" className="boton boton--principal">Ver casas para probar</Link>
            <Link to="/preguntas" className="boton boton--secundario">Más preguntas</Link>
          </div>
        </div>
      </section>
    </>
  );
}
