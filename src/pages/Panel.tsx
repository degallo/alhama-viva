import { useEffect, useRef, useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { Avatar, ChipEstado, fechaLarga, useTitulo } from '../components/comunes';
import { anfitrionDe, useDemo, type Rol } from '../store';
import { campana, mesesOfertables, nombreMes } from '../data/campana';
import { HOGAR_DEMO, hogares } from '../data/hogares';
import { intermediaria } from '../data/anfitriones';
import type { Casa, EstadoSolicitud, Hilo, Solicitud } from '../data/tipos';

const roles: { id: Rol; texto: string }[] = [
  { id: 'hogar', texto: 'Hogar' },
  { id: 'anfitrion', texto: 'Anfitrión' },
  { id: 'intermediario', texto: 'Intermediaria municipal' },
];

const textoSolicitud: Record<EstadoSolicitud, string> = {
  pendiente: 'Esperando respuesta',
  aceptada: 'Aceptada',
  'otra-fecha': 'Propone otra fecha',
  rechazada: 'No aceptada',
  cancelada: 'Cancelada',
};

function ChipSolicitud({ estado }: { estado: EstadoSolicitud }) {
  const tono = estado === 'aceptada' ? 'chip--teal' : estado === 'pendiente' ? 'chip--gold' : estado === 'otra-fecha' ? 'chip--terra' : 'chip--gris';
  return <span className={`chip ${tono}`}>{textoSolicitud[estado]}</span>;
}

export default function Panel() {
  useTitulo('Mi panel');
  const rol = useDemo((s) => s.rol);
  const setRol = useDemo((s) => s.setRol);
  const restablecer = useDemo((s) => s.restablecer);
  const mostrarAviso = useDemo((s) => s.mostrarAviso);

  return (
    <>
      <section className="panel-cabecera">
        <div className="contenedor">
          <div className="panel-cabecera__fila">
            <div>
              <h1>Mi panel</h1>
              <p className="suave mb-0">Área privada simulada: sin contraseñas. Cambia de papel para ver cada lado del programa.</p>
            </div>
            <div className="conmutador conmutador--grande" role="tablist" aria-label="Ver como">
              {roles.map((r) => (
                <button key={r.id} role="tab" aria-selected={rol === r.id} onClick={() => setRol(r.id)}>
                  {r.texto}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>
      <div className="contenedor panel" role="tabpanel">
        {rol === 'hogar' && <PanelHogar />}
        {rol === 'anfitrion' && <PanelAnfitrion />}
        {rol === 'intermediario' && <PanelIntermediario />}
        <div className="panel__pie">
          <p className="peq suave mb-0">Lo que haces aquí se guarda solo en este navegador.</p>
          <button
            className="boton boton--suave boton--peq"
            onClick={() => {
              if (window.confirm('¿Volver a los datos iniciales de la demo? Se borrarán las casas, solicitudes y mensajes que hayas creado.')) {
                restablecer();
                mostrarAviso('Demo restablecida.');
              }
            }}
          >
            Restablecer demo
          </button>
        </div>
      </div>
    </>
  );
}

/* ================= HOGAR ================= */
function PanelHogar() {
  const todasSol = useDemo((s) => s.solicitudes);
  const casas = useDemo((s) => s.casas);
  const todosHilos = useDemo((s) => s.hilos);
  const solicitudes = todasSol.filter((x) => x.hogarId === HOGAR_DEMO);
  const hilos = todosHilos.filter((h) => h.hogarId === HOGAR_DEMO);
  const cancelar = useDemo((s) => s.cancelarSolicitud);
  const hogar = hogares.find((h) => h.id === HOGAR_DEMO)!;
  const aceptada = solicitudes.find((s) => s.estado === 'aceptada');

  return (
    <>
      <div className="panel__saludo">
        <h2>Hola, {hogar.nombre}</h2>
        <p className="suave">{hogar.miembros} · {hogar.procedencia} · Teletrabajo: {hogar.teletrabajo}</p>
      </div>

      <div className="panel__rejilla">
        <section className="tarjeta">
          <h3>Mis solicitudes</h3>
          {solicitudes.length === 0 ? (
            <p>Todavía no has pedido ninguna casa. <Link to="/casas">Ver casas</Link> o <Link to="/prueba">deja que te recomendemos</Link>.</p>
          ) : (
            <ul className="lista-solicitudes lista-limpia">
              {solicitudes.map((s) => {
                const casa = casas.find((c) => c.id === s.casaId);
                return (
                  <li key={s.id}>
                    <div>
                      <Link to={`/casas/${s.casaId}`}><b>{casa?.titulo ?? 'Casa'}</b></Link>
                      <p className="peq suave mb-0">
                        {s.tipo === 'visita' ? 'Visita previa' : 'Estancia'} · {nombreMes(s.mesPropuesto ?? s.mes, true)} · enviada el {fechaLarga(s.creada)}
                      </p>
                    </div>
                    <div className="lista-solicitudes__acciones">
                      <ChipSolicitud estado={s.estado} />
                      {s.estado === 'pendiente' && <button className="boton boton--suave boton--peq" onClick={() => cancelar(s.id)}>Cancelar</button>}
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </section>

        <section className="tarjeta">
          <h3>{aceptada ? 'Preparando la llegada' : 'Antes de venir'}</h3>
          <ul className="lista-tareas lista-limpia">
            <li className="hecha">Visita de exploración (junio de 2027)</li>
            <li className={solicitudes.length ? 'hecha' : ''}>Solicitar una casa</li>
            <li className={aceptada ? 'hecha' : ''}>Respuesta de la persona anfitriona</li>
            <li>Firmar el documento de condiciones</li>
            <li>Pedir la ayuda de {campana.ayuda.importe} €</li>
            <li>Llegada y café de bienvenida</li>
          </ul>
          <h4 style={{ marginTop: 20 }}>Documentos</h4>
          <ul className="documentos lista-limpia">
            <li><span>Guía de bienvenida a Alhama</span><span className="chip chip--teal">Disponible</span></li>
            <li><span>Documento de condiciones de la estancia</span><span className={`chip ${aceptada ? 'chip--gold' : 'chip--gris'}`}>{aceptada ? 'Para firmar' : 'Tras la aceptación'}</span></li>
            <li><span>Solicitud de la ayuda de {campana.ayuda.importe} €</span><span className={`chip ${aceptada ? 'chip--gold' : 'chip--gris'}`}>{aceptada ? 'Para enviar' : 'Tras la aceptación'}</span></li>
          </ul>
        </section>
      </div>

      <Mensajeria hilos={hilos} autor="hogar" />
    </>
  );
}

/* ================= ANFITRIÓN ================= */
function PanelAnfitrion() {
  const anfitriones = useDemo((s) => s.anfitriones);
  const activo = useDemo((s) => s.anfitrionActivo);
  const setActivo = useDemo((s) => s.setAnfitrionActivo);
  const todas = useDemo((s) => s.casas);
  const todasSol = useDemo((s) => s.solicitudes);
  const todosHilos = useDemo((s) => s.hilos);
  const cambiarEstado = useDemo((s) => s.cambiarEstadoCasa);
  const responder = useDemo((s) => s.responderSolicitud);
  const mostrarAviso = useDemo((s) => s.mostrarAviso);
  const [proponer, setProponer] = useState<Record<string, string>>({});

  const yo = anfitrionDe(anfitriones, activo) ?? anfitriones[0];
  const casas = todas.filter((c) => c.anfitrionId === yo.id);
  const ids = new Set(casas.map((c) => c.id));
  const solicitudes = todasSol.filter((s) => ids.has(s.casaId));
  const hilos = todosHilos.filter((h) => h.anfitrionId === yo.id);

  return (
    <>
      <div className="panel__saludo panel__saludo--fila">
        <Avatar persona={yo} tam={60} />
        <div>
          <h2 className="mb-0">Hola, {yo.nombre}</h2>
          <p className="suave mb-0">{yo.desde}</p>
        </div>
        <div className="campo panel__selector">
          <label htmlFor="anf">Ver como anfitrión de demo</label>
          <select id="anf" value={yo.id} onChange={(e) => setActivo(e.target.value)}>
            {anfitriones.map((a) => (
              <option key={a.id} value={a.id}>{a.nombre}{a.creadoPorUsuario ? ' (creado por ti)' : ''}</option>
            ))}
          </select>
        </div>
      </div>

      <section className="tarjeta">
        <h3>Solicitudes recibidas</h3>
        {solicitudes.length === 0 ? (
          <p className="mb-0">No tienes solicitudes todavía. Cuando un hogar pida tu casa, aparecerá aquí.</p>
        ) : (
          <ul className="lista-solicitudes lista-limpia">
            {solicitudes.map((s) => {
              const casa = casas.find((c) => c.id === s.casaId);
              return (
                <li key={s.id} className="solicitud">
                  <div>
                    <b>{s.hogarNombre}</b> · {s.composicion} · teletrabajo: {s.diasTeletrabajo}
                    <p className="peq suave mb-0">
                      {s.tipo === 'visita' ? 'Visita previa' : 'Estancia'} en «{casa?.titulo}» · {nombreMes(s.mesPropuesto ?? s.mes, true)}
                    </p>
                    <p className="solicitud__texto">“{s.motivacion}”</p>
                  </div>
                  <div className="lista-solicitudes__acciones">
                    <ChipSolicitud estado={s.estado} />
                    {s.estado === 'pendiente' && (
                      <>
                        <button className="boton boton--principal boton--peq" onClick={() => { responder(s.id, 'aceptada'); mostrarAviso(`Has aceptado la solicitud de ${s.hogarNombre}.`); }}>Aceptar</button>
                        <div className="proponer">
                          <label className="sr-only" htmlFor={`p-${s.id}`}>Mes alternativo</label>
                          <select id={`p-${s.id}`} value={proponer[s.id] ?? ''} onChange={(e) => setProponer((p) => ({ ...p, [s.id]: e.target.value }))}>
                            <option value="">Otro mes…</option>
                            {mesesOfertables.filter((m) => m !== s.mes).map((m) => <option key={m} value={m}>{nombreMes(m)}</option>)}
                          </select>
                          <button className="boton boton--suave boton--peq" disabled={!proponer[s.id]} onClick={() => { responder(s.id, 'otra-fecha', proponer[s.id]); mostrarAviso('Has propuesto otra fecha.'); }}>Proponer</button>
                        </div>
                        <button className="boton boton--suave boton--peq" onClick={() => responder(s.id, 'rechazada')}>No puedo</button>
                      </>
                    )}
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </section>

      <section style={{ marginTop: 28 }}>
        <div className="fila-titulo">
          <h3 className="mb-0">Mis casas</h3>
          <Link to="/ofrece-tu-casa" className="boton boton--suave boton--peq">Ofrecer otra casa</Link>
        </div>
        <div className="mis-casas">
          {casas.map((c) => (
            <MiCasa key={c.id} casa={c} onEstado={(e) => { cambiarEstado(c.id, e); mostrarAviso(e === 'retirada' ? 'Casa retirada del programa.' : e === 'pausada' ? 'Casa pausada: no recibirá solicitudes.' : 'Casa visible de nuevo.'); }} />
          ))}
          {casas.length === 0 && <p>Este anfitrión no tiene casas.</p>}
        </div>
      </section>

      <Mensajeria hilos={hilos} autor="anfitrion" />
    </>
  );
}

function MiCasa({ casa, onEstado }: { casa: Casa; onEstado: (e: Casa['estado']) => void }) {
  return (
    <article className="tarjeta mi-casa">
      <div>
        <ChipEstado estado={casa.estado} />
        <h4 style={{ margin: '10px 0 4px' }}><Link to={`/casas/${casa.id}`}>{casa.titulo}</Link></h4>
        <p className="peq suave mb-0">{casa.zona} · {casa.precioMes} € / mes · {casa.disponibilidad.map((m) => nombreMes(m)).join(', ')}</p>
        {casa.estado === 'pendiente' && <p className="peq mb-0" style={{ marginTop: 8 }}>La ventanilla te llamará para visitar la casa. Hasta entonces no es visible para solicitar.</p>}
      </div>
      <div className="botones">
        {casa.estado === 'publicada' && <button className="boton boton--suave boton--peq" onClick={() => onEstado('pausada')}>Pausar</button>}
        {casa.estado === 'pausada' && <button className="boton boton--suave boton--peq" onClick={() => onEstado('publicada')}>Reanudar</button>}
        {casa.estado !== 'retirada' && casa.estado !== 'en-estancia' && (
          <button className="boton boton--suave boton--peq" onClick={() => window.confirm('¿Retirar la casa del programa? Podrás volver a ofrecerla cuando quieras.') && onEstado('retirada')}>Retirar</button>
        )}
        {casa.estado === 'retirada' && <button className="boton boton--suave boton--peq" onClick={() => onEstado('pendiente')}>Volver a ofrecer</button>}
      </div>
    </article>
  );
}

/* ================= INTERMEDIARIA ================= */
function PanelIntermediario() {
  const casas = useDemo((s) => s.casas);
  const solicitudes = useDemo((s) => s.solicitudes);
  const hilos = useDemo((s) => s.hilos);
  const anfitriones = useDemo((s) => s.anfitriones);
  const pendientes = casas.filter((c) => c.estado === 'pendiente');
  const ind = campana.indicadores;

  return (
    <>
      <div className="panel__saludo">
        <h2>Hola, {intermediaria.nombre.split(' ')[0]}</h2>
        <p className="suave">{intermediaria.cargo} · {fechaLarga(campana.hoy)}</p>
      </div>

      <div className="kpis">
        <div className="kpi"><b>{ind.visitas.actual}/{ind.visitas.objetivo}</b><span>visitas de exploración</span></div>
        <div className="kpi"><b>{ind.estancias.actual}/{ind.estancias.objetivo}</b><span>estancias completadas, {ind.estancias.enCurso} en curso</span></div>
        <div className="kpi"><b>{ind.empadronados.actual}/{ind.empadronados.objetivo}</b><span>hogares empadronados</span></div>
        <div className="kpi"><b>{campana.ayuda.concedidas}/{campana.ayuda.plazas}</b><span>ayudas de {campana.ayuda.importe} € concedidas</span></div>
      </div>

      <section className="tarjeta" style={{ marginTop: 24 }}>
        <h3>Casas pendientes de verificar ({pendientes.length})</h3>
        {pendientes.length === 0 ? <p className="mb-0">No hay casas pendientes. Todo al día.</p> : pendientes.map((c) => <Verificar key={c.id} casa={c} anfitrion={anfitrionDe(anfitriones, c.anfitrionId)?.nombre ?? ''} />)}
      </section>

      <section className="tarjeta" style={{ marginTop: 24 }}>
        <h3>Solicitudes</h3>
        <div className="tabla-scroll">
          <table className="tabla">
            <thead>
              <tr><th>Hogar</th><th>Casa</th><th>Tipo</th><th>Mes</th><th>Estado</th></tr>
            </thead>
            <tbody>
              {solicitudes.map((s: Solicitud) => (
                <tr key={s.id}>
                  <td>{s.hogarNombre}</td>
                  <td><Link to={`/casas/${s.casaId}`}>{casas.find((c) => c.id === s.casaId)?.titulo}</Link></td>
                  <td>{s.tipo === 'visita' ? 'Visita' : 'Estancia'}</td>
                  <td>{nombreMes(s.mesPropuesto ?? s.mes)}</td>
                  <td><ChipSolicitud estado={s.estado} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <Mensajeria hilos={hilos} autor="intermediario" />
    </>
  );
}

function Verificar({ casa, anfitrion }: { casa: Casa; anfitrion: string }) {
  const verificar = useDemo((s) => s.verificarCasa);
  const mostrarAviso = useDemo((s) => s.mostrarAviso);
  const [hab, setHab] = useState(false);
  const [cond, setCond] = useState(false);
  const [mbps, setMbps] = useState('');
  const [nota, setNota] = useState('');
  const listo = hab && cond && mbps !== '';

  return (
    <div className="verificar">
      <div>
        <h4 className="mb-0"><Link to={`/casas/${casa.id}`}>{casa.titulo}</Link></h4>
        <p className="peq suave">{casa.zona} · Anfitrión: {anfitrion} · Conexión declarada: {casa.conexion.tipo}{casa.conexion.contratadaMbps ? `, ${casa.conexion.contratadaMbps} Mb` : ''}</p>
      </div>
      <div className="verificar__form">
        <label className="check"><input type="checkbox" checked={hab} onChange={(e) => setHab(e.target.checked)} /> Habitabilidad revisada en visita</label>
        <label className="check"><input type="checkbox" checked={cond} onChange={(e) => setCond(e.target.checked)} /> Condiciones firmadas con la propiedad</label>
        <div className="fila-campos">
          <div className="campo mb-0">
            <label htmlFor={`mb-${casa.id}`}>Conexión medida (Mb de bajada)</label>
            <input id={`mb-${casa.id}`} type="number" min={0} value={mbps} onChange={(e) => setMbps(e.target.value)} />
          </div>
          <div className="campo mb-0">
            <label htmlFor={`no-${casa.id}`}>Nota para los hogares (opcional)</label>
            <input id={`no-${casa.id}`} type="text" value={nota} onChange={(e) => setNota(e.target.value)} />
          </div>
        </div>
        <button className="boton boton--principal boton--peq" disabled={!listo} onClick={() => { verificar(casa.id, Number(mbps), nota); mostrarAviso(`«${casa.titulo}» verificada y publicada.`); }}>
          Verificar y publicar
        </button>
        {!listo && <p className="peq suave mb-0">Marca las dos comprobaciones e indica la velocidad medida.</p>}
      </div>
    </div>
  );
}

/* ================= MENSAJERÍA ================= */
function Mensajeria({ hilos, autor }: { hilos: Hilo[]; autor: 'hogar' | 'anfitrion' | 'intermediario' }) {
  const casas = useDemo((s) => s.casas);
  const anfitriones = useDemo((s) => s.anfitriones);
  const enviar = useDemo((s) => s.enviarMensaje);
  const [activo, setActivo] = useState<string | null>(hilos[0]?.id ?? null);
  const [texto, setTexto] = useState('');
  const fin = useRef<HTMLDivElement>(null);
  const hilo = hilos.find((h) => h.id === activo) ?? hilos[0];

  useEffect(() => {
    fin.current?.scrollIntoView({ block: 'nearest' });
  }, [hilo?.mensajes.length]);

  const nombreDe = (h: Hilo, a: string) => (a === 'hogar' ? h.hogarNombre : a === 'anfitrion' ? anfitrionDe(anfitriones, h.anfitrionId)?.nombre ?? 'Anfitrión' : 'Elena (ventanilla)');

  const mandar = (e: FormEvent) => {
    e.preventDefault();
    if (!hilo || !texto.trim()) return;
    enviar(hilo.id, autor, texto.trim());
    setTexto('');
  };

  return (
    <section className="tarjeta mensajeria" aria-labelledby="msj">
      <h3 id="msj">Mensajes</h3>
      {hilos.length === 0 ? (
        <p className="mb-0">Aún no tienes conversaciones.</p>
      ) : (
        <div className="mensajeria__cuerpo">
          <ul className="hilos lista-limpia" aria-label="Conversaciones">
            {hilos.map((h) => {
              const otro = autor === 'hogar' ? nombreDe(h, 'anfitrion') : h.hogarNombre;
              const ultimo = h.mensajes[h.mensajes.length - 1];
              return (
                <li key={h.id}>
                  <button aria-current={hilo?.id === h.id} onClick={() => setActivo(h.id)}>
                    <b>{autor === 'intermediario' ? `${h.hogarNombre} y ${nombreDe(h, 'anfitrion')}` : otro}</b>
                    <span>{casas.find((c) => c.id === h.casaId)?.titulo}</span>
                    <small>{ultimo?.texto.slice(0, 60)}{(ultimo?.texto.length ?? 0) > 60 ? '…' : ''}</small>
                  </button>
                </li>
              );
            })}
          </ul>
          {hilo && (
            <div className="chat">
              <div className="chat__mensajes" aria-live="polite">
                {hilo.mensajes.map((m) => (
                  <div key={m.id} className={`burbuja ${m.autor === autor ? 'burbuja--mia' : ''} burbuja--${m.autor}`}>
                    <span className="burbuja__autor">{m.autor === autor ? 'Tú' : nombreDe(hilo, m.autor)}</span>
                    <p className="mb-0">{m.texto}</p>
                    <time>{m.fecha.slice(11, 16)}</time>
                  </div>
                ))}
                <div ref={fin} />
              </div>
              <form className="chat__form" onSubmit={mandar}>
                <label className="sr-only" htmlFor="nuevo-msj">Escribe un mensaje</label>
                <input id="nuevo-msj" type="text" value={texto} onChange={(e) => setTexto(e.target.value)} placeholder="Escribe un mensaje" autoComplete="off" />
                <button className="boton boton--principal boton--peq" type="submit" disabled={!texto.trim()}>Enviar</button>
              </form>
            </div>
          )}
        </div>
      )}
    </section>
  );
}
