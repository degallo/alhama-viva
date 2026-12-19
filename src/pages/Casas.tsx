import { lazy, Suspense, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { CabeceraPagina, CasaTarjeta, useTitulo } from '../components/comunes';
import { useDemo } from '../store';
import { mesesOfertables, nombreMes } from '../data/campana';

const MapaCasas = lazy(() => import('../components/MapaCasas'));

type Orden = 'recomendadas' | 'precio' | 'espacio';

export default function Casas() {
  useTitulo('Casas para una estancia de prueba', 'Casas en Alhama de Granada para vivir y teletrabajar un mes antes de decidir si te mudas.');
  const todas = useDemo((s) => s.casas);
  const [params, setParams] = useSearchParams();
  const vista = params.get('vista') === 'mapa' ? 'mapa' : 'lista';

  const [dorm, setDorm] = useState(0);
  const [trabajo, setTrabajo] = useState(false);
  const [conexion, setConexion] = useState(false);
  const [mascotas, setMascotas] = useState(false);
  const [exterior, setExterior] = useState(false);
  const [mes, setMes] = useState('');
  const [verTodas, setVerTodas] = useState(true);
  const [orden, setOrden] = useState<Orden>('recomendadas');

  const casas = useMemo(() => {
    let r = todas.filter((c) => c.estado !== 'retirada' && c.estado !== 'pausada');
    if (!verTodas) r = r.filter((c) => c.estado === 'publicada');
    if (dorm) r = r.filter((c) => c.dormitorios >= dorm);
    if (trabajo) r = r.filter((c) => c.espacioTrabajo);
    if (conexion) r = r.filter((c) => c.conexion.estado === 'verificada');
    if (mascotas) r = r.filter((c) => c.mascotas);
    if (exterior) r = r.filter((c) => c.exterior);
    if (mes) r = r.filter((c) => c.disponibilidad.includes(mes));
    const peso = (e: string) => (e === 'publicada' ? 0 : e === 'pendiente' ? 2 : 1);
    if (orden === 'precio') r = [...r].sort((a, b) => a.precioMes - b.precioMes);
    else if (orden === 'espacio') r = [...r].sort((a, b) => b.m2 - a.m2);
    else r = [...r].sort((a, b) => peso(a.estado) - peso(b.estado));
    return r;
  }, [todas, dorm, trabajo, conexion, mascotas, exterior, mes, verTodas, orden]);

  const limpiar = () => {
    setDorm(0);
    setTrabajo(false);
    setConexion(false);
    setMascotas(false);
    setExterior(false);
    setMes('');
  };

  const disponibles = todas.filter((c) => c.estado === 'publicada').length;

  return (
    <>
      <CabeceraPagina etiqueta="Casas del programa" titulo="Elige dónde pasar tu mes de prueba" fotoClave="puerta-balcon" fotoPos="center 40%">
        Hay {disponibles} casas disponibles ahora y otras reservadas o en estancia. Los precios son orientativos, incluyen suministros y se les descuenta la ayuda de 200 € mientras queden plazas.{' '}
        <Link to="/prueba">¿No sabes cuál? Te ayudamos a elegir.</Link>
      </CabeceraPagina>

      <div className="contenedor casas-layout">
        <aside className="filtros" aria-label="Filtros">
          <h2 className="filtros__titulo">Filtrar</h2>
          <div className="campo">
            <label htmlFor="f-mes">Mes que te interesa</label>
            <select id="f-mes" value={mes} onChange={(e) => setMes(e.target.value)}>
              <option value="">Cualquier mes</option>
              {mesesOfertables.map((m) => (
                <option key={m} value={m}>{nombreMes(m, true)}</option>
              ))}
            </select>
          </div>
          <fieldset className="campo">
            <legend>Dormitorios</legend>
            <div className="opciones">
              {[0, 1, 2, 3].map((n) => (
                <label className="opcion" key={n}>
                  <input type="radio" name="dorm" checked={dorm === n} onChange={() => setDorm(n)} />
                  <span>{n === 0 ? 'Todos' : `${n} o más`}</span>
                </label>
              ))}
            </div>
          </fieldset>
          <fieldset className="campo">
            <legend>Lo que necesitas</legend>
            <label className="check"><input type="checkbox" checked={trabajo} onChange={(e) => setTrabajo(e.target.checked)} /> Espacio para trabajar</label>
            <label className="check"><input type="checkbox" checked={conexion} onChange={(e) => setConexion(e.target.checked)} /> Conexión ya medida</label>
            <label className="check"><input type="checkbox" checked={mascotas} onChange={(e) => setMascotas(e.target.checked)} /> Admite mascotas</label>
            <label className="check"><input type="checkbox" checked={exterior} onChange={(e) => setExterior(e.target.checked)} /> Patio, terraza o huerto</label>
          </fieldset>
          <label className="check"><input type="checkbox" checked={!verTodas} onChange={(e) => setVerTodas(!e.target.checked)} /> Solo casas disponibles</label>
          <button className="boton boton--suave boton--peq" style={{ marginTop: 16 }} onClick={limpiar}>Quitar filtros</button>
        </aside>

        <div>
          <div className="barra-resultados">
            <p className="mb-0" aria-live="polite"><b>{casas.length}</b> {casas.length === 1 ? 'casa' : 'casas'}</p>
            <div className="barra-resultados__acciones">
              <label className="sr-only" htmlFor="orden">Ordenar</label>
              <select id="orden" value={orden} onChange={(e) => setOrden(e.target.value as Orden)} style={{ width: 'auto' }}>
                <option value="recomendadas">Disponibles primero</option>
                <option value="precio">Precio más bajo</option>
                <option value="espacio">Más espacio</option>
              </select>
              <div className="conmutador" role="group" aria-label="Vista">
                <button aria-pressed={vista === 'lista'} onClick={() => setParams({})}>Lista</button>
                <button aria-pressed={vista === 'mapa'} onClick={() => setParams({ vista: 'mapa' })}>Mapa</button>
              </div>
            </div>
          </div>

          {casas.length === 0 && (
            <div className="tarjeta">
              <h3>Ninguna casa cumple todo a la vez</h3>
              <p>Prueba a quitar algún filtro, o escribe a la ventanilla: hay casas que se suman al programa cada mes.</p>
              <button className="boton boton--suave boton--peq" onClick={limpiar}>Quitar filtros</button>
            </div>
          )}

          {vista === 'mapa' ? (
            <Suspense fallback={<p>Cargando el mapa…</p>}>
              <MapaCasas casas={casas} />
              <p className="peq suave" style={{ marginTop: 10 }}>Las ubicaciones son aproximadas: la dirección exacta se comparte al confirmar la estancia.</p>
            </Suspense>
          ) : (
            <div className="rejilla rejilla--3 rejilla--casas">
              {casas.map((c) => (
                <CasaTarjeta key={c.id} casa={c} />
              ))}
            </div>
          )}
        </div>
      </div>
      <div style={{ height: 96 }} />
    </>
  );
}
