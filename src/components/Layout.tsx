import { Suspense, useEffect, useState } from 'react';
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom';
import { Logo } from './comunes';
import { useDemo } from '../store';
import { campana } from '../data/campana';

const enlaces = [
  { a: '/casas', texto: 'Casas' },
  { a: '/ofrece-tu-casa', texto: 'Ofrece tu casa' },
  { a: '/vivir-en-alhama', texto: 'Vivir en Alhama' },
  { a: '/acogida', texto: 'Red de acogida' },
  { a: '/historias', texto: 'Historias' },
  { a: '/transparencia', texto: 'Transparencia' },
  { a: '/presentacion', texto: 'Presentación' },
];

export function Layout() {
  const [abierto, setAbierto] = useState(false);
  const { pathname } = useLocation();
  const aviso = useDemo((s) => s.aviso);
  const cerrarAviso = useDemo((s) => s.cerrarAviso);

  useEffect(() => {
    setAbierto(false);
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <>
      <a href="#contenido" className="saltar" onClick={(e) => { e.preventDefault(); document.getElementById('contenido')?.focus(); }}>
        Saltar al contenido
      </a>
      <div className="prototipo" role="note">
        <strong>Prototipo académico</strong> · Universidad de Granada · Los datos, casas y personas son simulados
      </div>
      <header className="cabecera">
        <div className="contenedor cabecera__fila">
          <Logo />
          <button className="boton boton--suave boton--peq menu-boton" aria-expanded={abierto} aria-controls="nav-principal" onClick={() => setAbierto((v) => !v)}>
            {abierto ? 'Cerrar' : 'Menú'}
          </button>
          <nav id="nav-principal" className={`nav ${abierto ? 'abierto' : ''}`} aria-label="Principal">
            {enlaces.map((e) => (
              <NavLink key={e.a} to={e.a} className={({ isActive }) => (isActive ? 'activo' : undefined)}>
                {e.texto}
              </NavLink>
            ))}
            <Link to="/panel" className="boton boton--principal boton--peq">
              Mi panel
            </Link>
          </nav>
        </div>
      </header>
      <main id="contenido" tabIndex={-1} style={{ outline: 'none' }}>
        <Suspense fallback={<div className="contenedor seccion" aria-busy="true" />}>
          <Outlet />
        </Suspense>
      </main>
      <Pie />
      {aviso && (
        <div className="toast" role="status">
          <span>{aviso}</span>
          <button onClick={cerrarAviso}>Cerrar</button>
        </div>
      )}
    </>
  );
}

function Pie() {
  const v = campana.ventanilla;
  return (
    <footer className="pie">
      <div className="contenedor">
        <div className="pie__rejilla">
          <div>
            <Logo />
            <p style={{ maxWidth: '34ch' }}>{campana.claimLargo}. Una estancia de prueba con casa, vecino anfitrión y acompañamiento municipal.</p>
          </div>
          <div>
            <h2>Para hogares</h2>
            <ul>
              <li><Link to="/casas">Casas disponibles</Link></li>
              <li><Link to="/prueba">Quiero probar Alhama</Link></li>
              <li><Link to="/vivir-en-alhama">Vivir en Alhama</Link></li>
              <li><Link to="/preguntas">Preguntas frecuentes</Link></li>
              <li><Link to="/presentacion">Presentación del proyecto</Link></li>
            </ul>
          </div>
          <div>
            <h2>Para vecinos</h2>
            <ul>
              <li><Link to="/ofrece-tu-casa">Ofrece tu casa</Link></li>
              <li><Link to="/acogida">Red de acogida</Link></li>
              <li><Link to="/panel">Mi panel</Link></li>
            </ul>
          </div>
          <div>
            <h2>{v.nombre}</h2>
            <ul>
              <li>{v.responsable}</li>
              <li>{v.horario}</li>
              <li><Link to="/contacto">Escribir a la ventanilla</Link></li>
            </ul>
          </div>
        </div>
        <div className="pie__legal">
          <p>
            Socios de la campaña (simulados): Ayuntamiento de Alhama de Granada, propietarios de viviendas y asociaciones locales.{' '}
            <Link to="/proyecto">Sobre el proyecto</Link> · <Link to="/transparencia">Transparencia</Link> · <Link to="/privacidad">Privacidad</Link> · <Link to="/creditos">Fuentes y créditos</Link>
          </p>
          <p className="mb-0">
            Fotografías: Jorge Velasco. Prototipo académico de la asignatura Marketing Social y Político, Universidad de Granada, Grupo 14. No es una web oficial y no recoge datos: todo lo que escribes se queda en tu navegador.
          </p>
        </div>
      </div>
    </footer>
  );
}
