import { CabeceraPagina, Imagen, Luces, fechaLarga, formatear, useTitulo } from '../components/comunes';
import { campana, fases, presupuesto } from '../data/campana';
import { hogares } from '../data/hogares';
import type { FaseHogar } from '../data/tipos';

const textoFase: Record<FaseHogar, string> = {
  visita: 'Ha hecho la visita',
  solicitud: 'Ha pedido estancia',
  'en-estancia': 'En estancia',
  'estancia-terminada': 'Estancia terminada, decidiendo',
  empadronado: 'Empadronado en Alhama',
  'decidio-no-mudarse': 'Ha decidido no mudarse',
};

export default function Transparencia() {
  useTitulo('Transparencia', 'Indicadores, calendario y presupuesto del piloto Alhama Viva.');
  const ind = campana.indicadores;
  const total = presupuesto.reduce((a, p) => a + p.coste, 0);
  const especie = presupuesto.filter((p) => p.especie).reduce((a, p) => a + p.coste, 0);
  const ejecutado = presupuesto.reduce((a, p) => a + p.ejecutado, 0);

  return (
    <>
      <CabeceraPagina etiqueta="Transparencia" titulo="Cómo va el piloto, con todas las cifras" foto="fuente-bn" posicion="50% 55%">
        Datos a {fechaLarga(campana.hoy)}, mes {campana.mesActual} de 12. Contamos hogares que cambian de vida, no visitas a la web.
      </CabeceraPagina>

      <section className="contenedor">
        <div className="rejilla rejilla--3 indicadores claro">
          <article className="tarjeta">
            <h2 className="h3">Visitas de exploración</h2>
            <p className="indicador__num">{ind.visitas.actual}<span> de {ind.visitas.objetivo}</span></p>
            <Luces actual={ind.visitas.actual} objetivo={ind.visitas.objetivo} etiqueta="Visitas" />
            <p className="peq suave" style={{ marginTop: 12 }}>Objetivo para los seis primeros meses de intervención. Mide si Alhama entra en la lista de opciones.</p>
          </article>
          <article className="tarjeta">
            <h2 className="h3">Estancias completadas</h2>
            <p className="indicador__num">{ind.estancias.actual}<span> de {ind.estancias.objetivo} · {ind.estancias.enCurso} en curso</span></p>
            <Luces actual={ind.estancias.actual} enCurso={ind.estancias.enCurso} objetivo={ind.estancias.objetivo} etiqueta="Estancias" />
            <p className="peq suave" style={{ marginTop: 12 }}>Hogares que viven y teletrabajan un mes en Alhama. Mide si baja el riesgo percibido.</p>
          </article>
          <article className="tarjeta">
            <h2 className="h3">Hogares empadronados</h2>
            <p className="indicador__num">{ind.empadronados.actual}<span> de {ind.empadronados.objetivo}</span></p>
            <Luces actual={ind.empadronados.actual} objetivo={ind.empadronados.objetivo} etiqueta="Empadronados" />
            <p className="peq suave" style={{ marginTop: 12 }}>Objetivo principal en 12 meses. Se comprueba con garantías de privacidad.</p>
          </article>
        </div>
      </section>

      <section className="seccion" aria-labelledby="calendario">
        <div className="contenedor">
          <h2 id="calendario">Calendario del piloto</h2>
          <div className="cronograma" role="table" aria-label="Fases del piloto por meses">
            <div className="cronograma__fila cronograma__meses" role="row">
              <span role="columnheader" style={{ gridRow: 1, gridColumn: 1 }}><span className="sr-only">Fase</span></span>
              {Array.from({ length: 12 }, (_, i) => (
                <span role="columnheader" key={i} className={i + 1 === campana.mesActual ? 'hoy' : ''} style={{ gridRow: 1, gridColumn: i + 2 }}>{i + 1}</span>
              ))}
            </div>
            {fases.map((f, fi) => (
              <div className="cronograma__fila" role="row" key={f.nombre}>
                <span role="rowheader" className="cronograma__nombre" style={{ gridRow: fi + 2, gridColumn: 1 }}>
                  <b>{f.nombre}</b>
                  <small>{f.acciones}</small>
                </span>
                <span
                  role="cell"
                  className={`cronograma__barra ${campana.mesActual > f.meses[1] ? 'hecha' : campana.mesActual >= f.meses[0] ? 'actual' : ''}`}
                  style={{ gridRow: fi + 2, gridColumn: `${f.meses[0] + 1} / ${f.meses[1] + 2}` }}
                >
                  <span className="sr-only">Meses {f.meses[0]} a {f.meses[1]}</span>
                </span>
              </div>
            ))}
            <div className="cronograma__hoy" style={{ gridRow: `2 / ${fases.length + 2}`, gridColumn: `${campana.mesActual + 1}` }} aria-hidden="true" />
          </div>
          <p className="peq suave">El mes {campana.mesActual} está marcado. Piloto ficticio de enero a diciembre de 2027.</p>
        </div>
      </section>

      <section className="seccion seccion--papel" aria-labelledby="dinero">
        <div className="contenedor">
          <div className="cabecera-seccion">
            <h2 id="dinero">Presupuesto: {formatear(total)} €</h2>
            <p className="entradilla">{formatear(total - especie)} € monetarios y {formatear(especie)} € en especie. Ejecutado hasta hoy: {formatear(ejecutado)} €.</p>
          </div>
          <div className="tabla-scroll">
            <table className="tabla tabla--presupuesto">
              <thead>
                <tr><th>Partida</th><th>Para qué</th><th>Financiación</th><th className="num">Previsto</th><th>Ejecutado</th></tr>
              </thead>
              <tbody>
                {presupuesto.map((p) => (
                  <tr key={p.partida}>
                    <td><b>{p.partida}</b></td>
                    <td>{p.para}</td>
                    <td>{p.financiacion}</td>
                    <td className="num">{formatear(p.coste)} €</td>
                    <td>
                      <div className="ejecucion" aria-label={`${p.ejecutado} euros ejecutados de ${p.coste}`}>
                        <span style={{ width: `${(p.ejecutado / p.coste) * 100}%` }} />
                      </div>
                      <small>{formatear(p.ejecutado)} €</small>
                    </td>
                  </tr>
                ))}
              </tbody>
              <tfoot>
                <tr><td colSpan={3}><b>Total</b></td><td className="num"><b>{formatear(total)} €</b></td><td><small>{formatear(ejecutado)} €</small></td></tr>
              </tfoot>
            </table>
          </div>
          <p className="peq suave" style={{ marginTop: 14 }}>Cifras previstas del diseño del proyecto (E3). Lo ejecutado es simulado.</p>
        </div>
      </section>

      <section className="seccion" aria-labelledby="hogares">
        <div className="contenedor dos-col">
          <div>
            <h2 id="hogares">Los hogares del piloto</h2>
            <p className="entradilla">Dónde está cada hogar que ha pasado de la visita a la solicitud. Con su permiso y sin apellidos.</p>
          </div>
          <ul className="hogares lista-limpia">
            {hogares.map((h) => (
              <li key={h.id}>
                <div>
                  <b>{h.nombre}</b> <span className="suave peq">· {h.procedencia}</span>
                  <p className="peq mb-0">{h.nota}</p>
                </div>
                <span className={`chip ${h.fase === 'empadronado' ? 'chip--teal' : h.fase === 'en-estancia' ? 'chip--terra' : h.fase === 'decidio-no-mudarse' ? 'chip--gris' : 'chip--gold'}`}>{textoFase[h.fase]}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="seccion seccion--foto" aria-labelledby="etica">
        <div className="fondo"><Imagen clave="ventana-bn" /></div>
        <div className="contenedor">
          <div className="cabecera-seccion">
            <h2 id="etica">Nuestros compromisos</h2>
          </div>
          <ul className="saber lista-limpia">
            <li><h3>Información real</h3><p>Contamos también lo difícil: vivienda escasa, transporte limitado, conexión por confirmar fuera del núcleo.</p></li>
            <li><h3>Estancia voluntaria</h3><p>Nadie se compromete a mudarse. Decidir que no es un resultado tan válido como quedarse.</p></li>
            <li><h3>Sin presión a propietarios</h3><p>Condiciones claras y por escrito. Cada casa se puede retirar cuando su dueño quiera.</p></li>
            <li><h3>Recursos comprobados</h3><p>Ninguna casa se publica sin visita, conexión medida y condiciones firmadas.</p></li>
            <li><h3>Datos solo para esto</h3><p>Los datos de los hogares se usan para gestionar las estancias y evaluar el piloto. Nada más.</p></li>
            <li><h3>Sin conflictos de interés</h3><p>Ningún colaborador puede condicionar dónde decide vivir un hogar.</p></li>
          </ul>
        </div>
      </section>
    </>
  );
}
