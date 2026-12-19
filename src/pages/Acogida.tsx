import { useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { Avatar, CabeceraPagina, fechaLarga, useTitulo } from '../components/comunes';
import { intermediaria } from '../data/anfitriones';
import { agenda } from '../data/agenda';
import { useDemo } from '../store';

export default function Acogida() {
  useTitulo('Red de acogida', 'Vecinos anfitriones e intermediaria municipal: la red que acompaña a los hogares que vienen a probar Alhama.');
  const anfitriones = useDemo((s) => s.anfitriones);
  const casas = useDemo((s) => s.casas);
  const mostrarAviso = useDemo((s) => s.mostrarAviso);
  const [enviado, setEnviado] = useState(false);
  const [nombre, setNombre] = useState('');
  const [como, setComo] = useState('');

  const enviar = (e: FormEvent) => {
    e.preventDefault();
    if (!nombre.trim()) return;
    setEnviado(true);
    mostrarAviso('Gracias. La ventanilla te llamará para conocerte.');
  };

  return (
    <>
      <CabeceraPagina etiqueta="Red de acogida" titulo="Nadie llega solo" fotoClave="puente" fotoPos="center 45%">
        En un pueblo, la casa, la información y la confianza pasan de mano en mano. Quien llega de fuera no tiene esas manos. La red de acogida se las presta durante el primer mes.
      </CabeceraPagina>

      <section className="contenedor">
        <div className="intermediaria">
          <Avatar persona={{ nombre: intermediaria.nombre, color: 'navy' }} tam={88} />
          <div>
            <h2>{intermediaria.nombre}</h2>
            <p className="suave">{intermediaria.cargo}</p>
            <p className="mb-0">{intermediaria.presentacion}</p>
          </div>
        </div>
      </section>

      <section className="seccion" aria-labelledby="anfitriones">
        <div className="contenedor">
          <div className="cabecera-seccion">
            <h2 id="anfitriones">Los vecinos anfitriones</h2>
            <p className="entradilla">Propietarios, retornados y vecinos de toda la vida. Cada uno acompaña a un hogar durante su mes.</p>
          </div>
          <div className="rejilla rejilla--2">
            {anfitriones.map((a) => {
              const suyas = casas.filter((c) => c.anfitrionId === a.id && c.estado !== 'retirada');
              return (
                <article className="anfitrion-tarjeta" key={a.id}>
                  <Avatar persona={a} tam={64} />
                  <div>
                    <h3 className="mb-0">{a.nombre}</h3>
                    <p className="peq suave">{[a.edad, a.desde].filter(Boolean).join(' · ')}</p>
                    <p>“{a.presentacion}”</p>
                    {a.ofrece.length > 0 && <div className="chips" style={{ marginBottom: 12 }}>{a.ofrece.map((o) => <span className="chip" key={o}>{o}</span>)}</div>}
                    {suyas.length > 0 && (
                      <p className="peq mb-0">Su casa: {suyas.map((c, i) => <span key={c.id}>{i > 0 && ', '}<Link to={`/casas/${c.id}`}>{c.titulo}</Link></span>)}</p>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="seccion seccion--arena" aria-labelledby="sin-casa">
        <div className="contenedor dos-col">
          <div>
            <h2 id="sin-casa">Hazte anfitrión sin ofrecer casa</h2>
            <p className="entradilla">No hace falta tener una casa vacía. Basta con enseñar el pueblo, presentar a tu gente y estar para lo práctico durante un mes.</p>
            <ul className="lista-check">
              <li>Una tarde para enseñar el pueblo la primera semana</li>
              <li>Presentar a quien llega en tu asociación, AMPA o club</li>
              <li>Un teléfono al que llamar si algo se tuerce</li>
            </ul>
          </div>
          <form className="tarjeta" onSubmit={enviar}>
            {enviado ? (
              <p className="mb-0" role="status"><b>Gracias, {nombre.split(' ')[0]}.</b> Elena te llamará esta semana para conocerte y contarte cómo funciona.</p>
            ) : (
              <>
                <div className="campo"><label htmlFor="a-nom">Tu nombre</label><input id="a-nom" type="text" value={nombre} onChange={(e) => setNombre(e.target.value)} required /></div>
                <div className="campo">
                  <label htmlFor="a-como">¿Cómo te gustaría ayudar?</label>
                  <textarea id="a-como" value={como} onChange={(e) => setComo(e.target.value)} placeholder="Por ejemplo: soy de la AMPA y puedo presentar a familias con niños." />
                </div>
                <button className="boton boton--principal" type="submit">Quiero ser anfitrión</button>
                <p className="peq suave" style={{ marginTop: 12 }}>Simulación: este formulario no envía nada.</p>
              </>
            )}
          </form>
        </div>
      </section>

      <section className="seccion" aria-labelledby="agenda">
        <div className="contenedor">
          <div className="cabecera-seccion">
            <h2 id="agenda">Agenda de acogida</h2>
          </div>
          <ul className="agenda agenda--completa lista-limpia">
            {agenda.map((a) => (
              <li key={a.id}>
                <time dateTime={a.fecha}>
                  <b>{Number(a.fecha.slice(8))}</b>
                  <span>{fechaLarga(a.fecha).split(' de ')[1].slice(0, 3)}</span>
                </time>
                <div>
                  <h3>{a.titulo}</h3>
                  <p className="peq suave">{a.hora} · {a.lugar} · <span className="chip">{a.para}</span></p>
                  <p className="mb-0">{a.descripcion}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
