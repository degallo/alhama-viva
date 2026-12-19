import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { CabeceraPagina, CasaTarjeta, fechaLarga, useTitulo } from '../components/comunes';
import { useDemo } from '../store';
import { agenda } from '../data/agenda';
import type { Casa } from '../data/tipos';

type Quienes = 'solo' | 'pareja' | 'familia';

interface Respuestas {
  quienes: Quienes;
  diasFuera: number; // días presenciales en Granada
  despacho: boolean;
  colegio: boolean;
  mascota: boolean;
  sinCoche: boolean;
  exterior: boolean;
  presupuesto: number;
}

function puntuar(c: Casa, r: Respuestas): { puntos: number; razones: string[]; avisos: string[] } {
  let puntos = 0;
  const razones: string[] = [];
  const avisos: string[] = [];
  const plazasNecesarias = r.quienes === 'solo' ? 1 : r.quienes === 'pareja' ? 2 : 4;
  if (c.plazas < plazasNecesarias) return { puntos: -99, razones, avisos };
  if (r.mascota && !c.mascotas) return { puntos: -99, razones, avisos };
  if (r.quienes === 'familia' && c.dormitorios >= 3) { puntos += 3; razones.push(`${c.dormitorios} dormitorios para la familia`); }
  if (r.quienes !== 'familia' && c.plazas <= 4) puntos += 1;
  if (r.despacho && c.espacioTrabajo) { puntos += 3; razones.push('Tiene sitio para trabajar'); }
  if (r.despacho && !c.espacioTrabajo) avisos.push('No tiene un espacio pensado para trabajar');
  const mb = c.verificacion?.conexionMedidaMbps ?? 0;
  if (mb >= 250) { puntos += 2; razones.push(`Conexión medida de ${mb} Mb`); }
  else if (mb > 0) avisos.push(`Conexión medida de ${mb} Mb: suficiente para videollamadas, justa para subir archivos grandes`);
  const aPie = c.distancias.colegio.includes('a pie');
  if (r.colegio && aPie) { puntos += 3; razones.push(`Colegio a ${c.distancias.colegio}`); }
  if (r.colegio && !aPie) avisos.push('El colegio queda en coche');
  if (r.sinCoche && aPie) { puntos += 3; razones.push('Todo a mano sin coche'); }
  if (r.sinCoche && !aPie) { puntos -= 4; avisos.push('Fuera del núcleo: hará falta coche'); }
  if (r.exterior && c.exterior) { puntos += 2; razones.push(`${c.exterior} para desconectar`); }
  if (r.mascota && c.mascotas) razones.push('Admite mascotas');
  if (c.precioMes - 200 <= r.presupuesto) { puntos += 2; razones.push(`${c.precioMes - 200} € con la ayuda, dentro de tu presupuesto`); }
  else { puntos -= 2; avisos.push(`Con la ayuda se queda en ${c.precioMes - 200} €, por encima de lo que has dicho`); }
  if (r.diasFuera >= 3) avisos.push(`Con ${r.diasFuera} días presenciales en Granada son casi 100 km cada día de oficina: pensadlo bien`);
  if (c.estado !== 'publicada') puntos -= 1;
  return { puntos, razones, avisos };
}

export default function Prueba() {
  useTitulo('Quiero probar Alhama', 'Responde cinco preguntas y te recomendamos las casas que mejor encajan con tu hogar.');
  const casas = useDemo((s) => s.casas);
  const mostrarAviso = useDemo((s) => s.mostrarAviso);
  const [r, setR] = useState<Respuestas>({ quienes: 'pareja', diasFuera: 1, despacho: true, colegio: false, mascota: false, sinCoche: false, exterior: false, presupuesto: 400 });
  const [ver, setVer] = useState(false);
  const [apuntado, setApuntado] = useState(false);
  const cambia = <K extends keyof Respuestas>(k: K, v: Respuestas[K]) => { setR((x) => ({ ...x, [k]: v })); };
  const proximaVisita = agenda.find((a) => a.titulo === 'Visita de exploración');

  const recomendadas = useMemo(
    () =>
      casas
        .filter((c) => !['pendiente', 'retirada', 'pausada'].includes(c.estado) && c.disponibilidad.length)
        .map((c) => ({ casa: c, ...puntuar(c, r) }))
        .filter((x) => x.puntos > -50)
        .sort((a, b) => b.puntos - a.puntos)
        .slice(0, 3),
    [casas, r],
  );

  return (
    <>
      <CabeceraPagina etiqueta="Quiero probar Alhama" titulo="Cuéntanos cómo es tu hogar y te decimos qué casa encaja" foto="olivar-nieve" posicion="50% 70%">
        Cinco preguntas, sin registrarte. Te explicamos por qué te recomendamos cada casa, y también lo que no encaja.
      </CabeceraPagina>

      <section className="contenedor prueba">
        <form className="tarjeta cuestionario" onSubmit={(e) => { e.preventDefault(); setVer(true); setTimeout(() => document.getElementById('recomendaciones')?.scrollIntoView({ behavior: 'smooth' }), 50); }}>
          <fieldset className="campo">
            <legend>¿Quiénes vendríais?</legend>
            <div className="opciones">
              {([['solo', 'Yo solo o sola'], ['pareja', 'En pareja'], ['familia', 'Familia con niños']] as [Quienes, string][]).map(([v, t]) => (
                <label className="opcion" key={v}><input type="radio" name="quienes" checked={r.quienes === v} onChange={() => cambia('quienes', v)} /><span>{t}</span></label>
              ))}
            </div>
          </fieldset>
          <fieldset className="campo">
            <legend>¿Cuántos días a la semana tenéis que ir a Granada?</legend>
            <div className="opciones">
              {[0, 1, 2, 3].map((n) => (
                <label className="opcion" key={n}><input type="radio" name="dias" checked={r.diasFuera === n} onChange={() => cambia('diasFuera', n)} /><span>{n === 0 ? 'Ninguno' : n === 3 ? '3 o más' : n}</span></label>
              ))}
            </div>
          </fieldset>
          <fieldset className="campo">
            <legend>¿Qué necesitáis sí o sí?</legend>
            <label className="check"><input type="checkbox" checked={r.despacho} onChange={(e) => cambia('despacho', e.target.checked)} /> Un sitio para trabajar en casa</label>
            <label className="check"><input type="checkbox" checked={r.colegio} onChange={(e) => cambia('colegio', e.target.checked)} /> Colegio cerca, andando</label>
            <label className="check"><input type="checkbox" checked={r.sinCoche} onChange={(e) => cambia('sinCoche', e.target.checked)} /> Poder hacer vida sin coche</label>
            <label className="check"><input type="checkbox" checked={r.mascota} onChange={(e) => cambia('mascota', e.target.checked)} /> Venimos con mascota</label>
            <label className="check"><input type="checkbox" checked={r.exterior} onChange={(e) => cambia('exterior', e.target.checked)} /> Patio, terraza o huerto</label>
          </fieldset>
          <div className="campo">
            <label htmlFor="pres">Lo que podéis pagar al mes, ya con la ayuda: <b>{r.presupuesto} €</b></label>
            <input id="pres" type="range" min={100} max={500} step={10} value={r.presupuesto} onChange={(e) => cambia('presupuesto', Number(e.target.value))} />
          </div>
          <button className="boton boton--principal" type="submit">Ver casas recomendadas</button>
        </form>

        <div id="recomendaciones" className="recomendaciones">
          {!ver ? (
            <div className="tarjeta tarjeta--noche">
              <h2 className="h3">¿Todavía no sabes si Alhama es para vosotros?</h2>
              <p>Ven primero a la visita de exploración. Un sábado, sin compromiso, con la intermediaria municipal.</p>
              {proximaVisita && <p className="mb-0"><b>Próxima: {fechaLarga(proximaVisita.fecha)}, {proximaVisita.hora}.</b></p>}
            </div>
          ) : recomendadas.length === 0 ? (
            <div className="tarjeta">
              <h2 className="h3">Ahora mismo ninguna casa cumple todo</h2>
              <p>Escribe a la ventanilla: cada mes se suman casas nuevas y podemos avisarte. <Link to="/contacto">Escribir a la ventanilla</Link></p>
            </div>
          ) : (
            <>
              <h2>Estas casas encajan con vosotros</h2>
              <ol className="lista-limpia recomendadas">
                {recomendadas.map(({ casa, razones, avisos }, i) => (
                  <li key={casa.id} className="recomendada">
                    <CasaTarjeta casa={casa} />
                    <div>
                      <h3>{i === 0 ? 'La que más encaja' : `Opción ${i + 1}`}</h3>
                      {razones.length > 0 && <ul className="lista-check">{razones.map((x) => <li key={x}>{x}</li>)}</ul>}
                      {avisos.length > 0 && (
                        <div className="nota" style={{ marginTop: 14 }}>
                          <b>Ten en cuenta</b>
                          <ul className="peq" style={{ margin: '6px 0 0', paddingLeft: 18 }}>{avisos.map((x) => <li key={x}>{x}</li>)}</ul>
                        </div>
                      )}
                    </div>
                  </li>
                ))}
              </ol>
            </>
          )}

          <div className="tarjeta" style={{ marginTop: 24 }}>
            <h3>Apuntarse a la visita de exploración</h3>
            {apuntado ? (
              <p className="mb-0" role="status">Os hemos apuntado a la visita del {proximaVisita && fechaLarga(proximaVisita.fecha)}. Elena os escribirá con el punto de encuentro.</p>
            ) : (
              <>
                <p>Ver las casas en persona, conocer a algunos anfitriones y preguntar todo lo que queráis antes de pedir la estancia.</p>
                <button className="boton boton--secundario" onClick={() => { setApuntado(true); mostrarAviso('Apuntados a la próxima visita de exploración.'); }}>Apuntarnos a la visita</button>
              </>
            )}
          </div>
        </div>
      </section>
      <div style={{ height: 96 }} />
    </>
  );
}
