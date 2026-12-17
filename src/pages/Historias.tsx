import { Link, useParams } from 'react-router-dom';
import { CabeceraPagina, Imagen, fechaLarga, useTitulo } from '../components/comunes';
import { historias } from '../data/historias';

export function Historias() {
  useTitulo('Historias', 'Diario de la campaña Alhama Viva: estancias, visitas, anfitriones y cifras del piloto.');
  const [primera, ...resto] = historias;
  return (
    <>
      <CabeceraPagina etiqueta="Diario de la campaña" titulo="Historias del piloto">
        Lo que pasa en las estancias, contado por quienes las viven. También cuando alguien decide volver a Granada.
      </CabeceraPagina>
      <section className="contenedor">
        <Link to={`/historias/${primera.slug}`} className="historia-destacada">
          <div className="historia-destacada__img"><Imagen clave={primera.foto} semilla={primera.semilla} /></div>
          <div>
            <span className="chip chip--terra">{primera.tipo}</span>
            <h2>{primera.titulo}</h2>
            <p>{primera.entradilla}</p>
            <p className="peq suave mb-0">{fechaLarga(primera.fecha)}</p>
          </div>
        </Link>
        <div className="rejilla rejilla--3" style={{ marginTop: 32 }}>
          {resto.map((h) => (
            <Link key={h.slug} to={`/historias/${h.slug}`} className="historia-tarjeta">
              <div className="historia-tarjeta__img"><Imagen clave={h.foto} semilla={h.semilla} pequena /></div>
              <div className="historia-tarjeta__cuerpo">
                <span className="chip">{h.tipo}</span>
                <h3>{h.titulo}</h3>
                <p className="peq suave">{h.entradilla}</p>
                <p className="peq suave mb-0">{fechaLarga(h.fecha)}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>
      <div style={{ height: 96 }} />
    </>
  );
}

export function Historia() {
  const { slug } = useParams();
  const h = historias.find((x) => x.slug === slug);
  useTitulo(h?.titulo ?? 'Historia no encontrada', h?.entradilla);
  if (!h) {
    return (
      <section className="seccion contenedor">
        <h1>No encontramos esta historia</h1>
        <Link to="/historias">Ver todas las historias</Link>
      </section>
    );
  }
  const otras = historias.filter((x) => x.slug !== h.slug).slice(0, 2);
  return (
    <article className="articulo">
      <div className="contenedor estrecho">
        <Link to="/historias" className="miga">Todas las historias</Link>
        <span className="chip chip--terra">{h.tipo}</span>
        <h1>{h.titulo}</h1>
        <p className="entradilla">{h.entradilla}</p>
        <p className="peq suave"><time dateTime={h.fecha}>{fechaLarga(h.fecha)}</time> · Historia simulada para el prototipo</p>
      </div>
      <div className="contenedor articulo__img"><Imagen clave={h.foto} semilla={h.semilla} /></div>
      <div className="contenedor estrecho articulo__cuerpo">
        {h.cuerpo.map((p, i) => <p key={i}>{p}</p>)}
        <hr className="separador" />
        <h2 className="h3">Sigue leyendo</h2>
        <ul className="lista-limpia" style={{ display: 'grid', gap: 10 }}>
          {otras.map((o) => <li key={o.slug}><Link to={`/historias/${o.slug}`}>{o.titulo}</Link></li>)}
        </ul>
      </div>
      <div style={{ height: 96 }} />
    </article>
  );
}
