import { useState, type FormEvent } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Avatar, ChipEstado, ImagenCasa, fechaLarga, useTitulo } from '../components/comunes';
import { anfitrionDe, useDemo } from '../store';
import { campana, mesesOfertables, nombreMes } from '../data/campana';
import { hogares, HOGAR_DEMO } from '../data/hogares';

export default function CasaFicha() {
  const { id } = useParams();
  const casa = useDemo((s) => s.casas.find((c) => c.id === id));
  const anfitriones = useDemo((s) => s.anfitriones);
  const [foto, setFoto] = useState(0);
  const [formulario, setFormulario] = useState<null | 'estancia' | 'visita'>(null);
  const [enviada, setEnviada] = useState(false);
  useTitulo(casa?.titulo ?? 'Casa no encontrada', casa?.resumen);

  if (!casa) {
    return (
      <section className="seccion contenedor">
        <h1>No encontramos esta casa</h1>
        <p>Puede que la hayan retirado del programa. <Link to="/casas">Ver las casas disponibles</Link></p>
      </section>
    );
  }

  const anfitrion = anfitrionDe(anfitriones, casa.anfitrionId);
  const v = casa.verificacion;
  const solicitable = casa.estado !== 'pendiente' && casa.disponibilidad.length > 0;

  return (
    <article className="ficha">
      <div className="contenedor">
        <Link to="/casas" className="miga">Volver a todas las casas</Link>
        <div className="ficha__cabecera">
          <div>
            <div className="chips" style={{ marginBottom: 14 }}>
              <ChipEstado estado={casa.estado} />
              <span className="chip">{casa.zona}</span>
            </div>
            <h1>{casa.titulo}</h1>
            <p className="entradilla">{casa.resumen}</p>
          </div>
        </div>

        <div className="galeria">
          <div className="galeria__principal">
            <ImagenCasa casa={casa} indice={foto} />
          </div>
          <div className="galeria__miniaturas" role="group" aria-label="Fotos de la casa">
            {casa.fotos.map((_, i) => (
              <button key={i} aria-pressed={foto === i} onClick={() => setFoto(i)} aria-label={`Ver foto ${i + 1}`}>
                <ImagenCasa casa={casa} indice={i} pequena />
              </button>
            ))}
          </div>
          <p className="galeria__nota">Fotos ilustrativas de Alhama, de Jorge Velasco. La vivienda y sus datos son simulados.</p>
        </div>

        <div className="ficha__cuerpo">
          <div className="ficha__principal">
            <section>
              <h2>La casa</h2>
              <p>{casa.descripcion}</p>
              <dl className="datos">
                <div><dt>Superficie</dt><dd>{casa.m2} m²</dd></div>
                <div><dt>Dormitorios</dt><dd>{casa.dormitorios === 0 ? 'Estudio' : casa.dormitorios}</dd></div>
                <div><dt>Baños</dt><dd>{casa.banos}</dd></div>
                <div><dt>Plazas</dt><dd>Hasta {casa.plazas} personas</dd></div>
                <div><dt>Para trabajar</dt><dd>{casa.espacioTrabajo ?? 'Sin espacio específico'}</dd></div>
                <div><dt>Conexión</dt><dd>{casa.conexion.tipo}{casa.conexion.contratadaMbps ? `, ${casa.conexion.contratadaMbps} Mb contratados` : ''}</dd></div>
                <div><dt>Calefacción</dt><dd>{casa.calefaccion}</dd></div>
                <div><dt>Exterior</dt><dd>{casa.exterior ?? 'No tiene'}</dd></div>
                <div><dt>Mascotas</dt><dd>{casa.mascotas ? 'Sí' : 'No'}</dd></div>
                <div><dt>Accesibilidad</dt><dd>{casa.accesibilidad}</dd></div>
              </dl>
            </section>

            <section className={`verificacion ${v ? '' : 'verificacion--pendiente'}`} aria-labelledby="verif">
              <h2 id="verif">{v ? 'Comprobado por la intermediaria municipal' : 'Pendiente de comprobar'}</h2>
              {v ? (
                <>
                  <ul className="lista-check">
                    <li>Habitabilidad revisada en visita a la vivienda</li>
                    <li>Conexión medida: <b>{v.conexionMedidaMbps} Mb de bajada</b></li>
                    <li>Condiciones de la estancia firmadas con la propiedad</li>
                  </ul>
                  {v.nota && <p className="peq" style={{ marginTop: 12 }}>{v.nota}</p>}
                  <p className="peq suave mb-0" style={{ marginTop: 12 }}>{v.por} · {fechaLarga(v.fecha)}</p>
                </>
              ) : (
                <p className="mb-0">La ventanilla aún no ha visitado esta casa. No se puede solicitar hasta que la conexión y la habitabilidad estén comprobadas. Te avisamos de lo que encontremos, sea lo que sea.</p>
              )}
            </section>

            <section>
              <h2>Qué incluye el mes</h2>
              <ul className="lista-check">
                {casa.incluye.map((i) => <li key={i}>{i}</li>)}
              </ul>
            </section>

            <section>
              <h2>Lo que tienes cerca</h2>
              <dl className="datos datos--3">
                <div><dt>Coworking Termadomo</dt><dd>{casa.distancias.coworking}</dd></div>
                <div><dt>Centro de salud</dt><dd>{casa.distancias.centroSalud}</dd></div>
                <div><dt>Colegio</dt><dd>{casa.distancias.colegio}</dd></div>
              </dl>
              <p className="peq suave">Tiempos estimados. Granada queda a 46,8 km; hay 3 autobuses al día, de unos 80 minutos.</p>
            </section>

            <section>
              <h2>Normas de la casa</h2>
              <ul className="lista-check">
                {casa.normas.map((n) => <li key={n}>{n}</li>)}
              </ul>
            </section>

            {anfitrion && (
              <section className="anfitrion">
                <Avatar persona={anfitrion} tam={72} />
                <div>
                  <h2>Tu anfitrión: {anfitrion.nombre}</h2>
                  <p className="suave peq">{[anfitrion.edad, anfitrion.desde].filter(Boolean).join(' · ')}</p>
                  <p>“{anfitrion.presentacion}”</p>
                  {anfitrion.ofrece.length > 0 && (
                    <>
                      <h3>Durante tu mes, te ofrece</h3>
                      <ul className="lista-check">{anfitrion.ofrece.map((o) => <li key={o}>{o}</li>)}</ul>
                    </>
                  )}
                </div>
              </section>
            )}
          </div>

          <aside className="ficha__lateral">
            <div className="reserva">
              <p className="precio mb-0">{casa.precioMes} € <small>/ mes, orientativo</small></p>
              <p className="peq suave">Con suministros. Con la ayuda del programa: <b>{casa.precioMes - campana.ayuda.importe} €</b> ({campana.ayuda.plazas - campana.ayuda.concedidas} {campana.ayuda.plazas - campana.ayuda.concedidas === 1 ? 'plaza libre' : 'plazas libres'}).</p>

              <h3 className="reserva__titulo">Meses</h3>
              <ul className="calendario lista-limpia">
                {mesesOfertables.map((m) => {
                  const libre = casa.disponibilidad.includes(m);
                  return (
                    <li key={m} className={libre ? 'libre' : ''}>
                      <span>{nombreMes(m)}</span>
                      <small>{libre ? 'Libre' : 'No disponible'}</small>
                    </li>
                  );
                })}
              </ul>

              {enviada ? (
                <div className="nota nota--teal" role="status">
                  <p><b>Solicitud enviada.</b> {anfitrion?.nombre ?? 'La persona anfitriona'} la verá en su panel y Elena, de la ventanilla, os ha escrito ya.</p>
                  <Link to="/panel" className="boton boton--principal boton--peq" onClick={() => useDemo.getState().setRol('hogar')}>Ver en mi panel</Link>
                </div>
              ) : solicitable ? (
                formulario ? null : (
                  <div className="botones reserva__botones">
                    <button className="boton boton--principal" onClick={() => setFormulario('estancia')}>Solicitar estancia</button>
                    <button className="boton boton--secundario" onClick={() => setFormulario('visita')}>Pedir visita antes</button>
                  </div>
                )
              ) : (
                <p className="nota mb-0">Esta casa todavía no se puede solicitar. <Link to="/casas">Ver casas disponibles</Link></p>
              )}
            </div>
            {formulario && !enviada && <FormularioSolicitud tipo={formulario} casaId={casa.id} meses={casa.disponibilidad} onEnviada={() => setEnviada(true)} onCancelar={() => setFormulario(null)} />}
          </aside>
        </div>
      </div>
      <div style={{ height: 80 }} />
    </article>
  );
}

function FormularioSolicitud({ tipo, casaId, meses, onEnviada, onCancelar }: { tipo: 'estancia' | 'visita'; casaId: string; meses: string[]; onEnviada: () => void; onCancelar: () => void }) {
  const solicitar = useDemo((s) => s.solicitar);
  const mostrarAviso = useDemo((s) => s.mostrarAviso);
  const demo = hogares.find((h) => h.id === HOGAR_DEMO)!;
  const [nombre, setNombre] = useState(demo.nombre);
  const [composicion, setComposicion] = useState('Dos adultos');
  const [dias, setDias] = useState(demo.teletrabajo);
  const [mes, setMes] = useState(meses[0] ?? '');
  const [motivacion, setMotivacion] = useState('');
  const [acepta, setAcepta] = useState(false);
  const [error, setError] = useState('');

  const enviar = (e: FormEvent) => {
    e.preventDefault();
    if (!nombre.trim() || !motivacion.trim()) return setError('Falta el nombre del hogar o contarnos un poco por qué queréis probar.');
    if (!acepta) return setError('Para tramitar la solicitud necesitamos que aceptes el uso de los datos.');
    solicitar({ tipo, casaId, hogarNombre: nombre, composicion, diasTeletrabajo: dias, mes, motivacion });
    mostrarAviso(tipo === 'visita' ? 'Visita solicitada. La tienes en tu panel.' : 'Solicitud de estancia enviada. La tienes en tu panel.');
    onEnviada();
  };

  return (
    <form className="tarjeta formulario-solicitud" onSubmit={enviar} noValidate>
      <h3>{tipo === 'visita' ? 'Pedir una visita a la casa' : 'Solicitar la estancia'}</h3>
      <p className="peq suave">Rellenado con los datos del hogar de demostración. Puedes cambiarlos: nada sale de tu navegador.</p>
      <div className="campo">
        <label htmlFor="s-nombre">Nombre del hogar</label>
        <input id="s-nombre" type="text" value={nombre} onChange={(e) => setNombre(e.target.value)} />
      </div>
      <div className="campo">
        <label htmlFor="s-comp">Quiénes venís</label>
        <select id="s-comp" value={composicion} onChange={(e) => setComposicion(e.target.value)}>
          <option>Una persona</option>
          <option>Dos adultos</option>
          <option>Dos adultos y un niño</option>
          <option>Dos adultos y dos o más niños</option>
          <option>Otra composición</option>
        </select>
      </div>
      <div className="campo">
        <label htmlFor="s-dias">Días de teletrabajo a la semana</label>
        <input id="s-dias" type="text" value={dias} onChange={(e) => setDias(e.target.value)} />
      </div>
      <div className="campo">
        <label htmlFor="s-mes">{tipo === 'visita' ? 'Mes de la estancia que os interesa' : 'Mes de la estancia'}</label>
        <select id="s-mes" value={mes} onChange={(e) => setMes(e.target.value)}>
          {meses.map((m) => <option key={m} value={m}>{nombreMes(m, true)}</option>)}
        </select>
      </div>
      <div className="campo">
        <label htmlFor="s-mot">Contadle a la persona anfitriona quiénes sois</label>
        <textarea id="s-mot" value={motivacion} onChange={(e) => setMotivacion(e.target.value)} placeholder="Qué os trae a Alhama, cómo trabajáis, qué os preocupa…" />
      </div>
      <label className="check" style={{ marginBottom: 16 }}>
        <input type="checkbox" checked={acepta} onChange={(e) => setAcepta(e.target.checked)} />
        <span>Acepto que la ventanilla use estos datos solo para gestionar la estancia y evaluar el piloto. <Link to="/privacidad">Privacidad</Link></span>
      </label>
      {error && <p className="error" role="alert">{error}</p>}
      <div className="botones">
        <button type="submit" className="boton boton--principal">{tipo === 'visita' ? 'Pedir visita' : 'Enviar solicitud'}</button>
        <button type="button" className="boton boton--suave" onClick={onCancelar}>Cancelar</button>
      </div>
    </form>
  );
}
