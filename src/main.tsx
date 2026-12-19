import { StrictMode, Suspense, lazy } from 'react';
import { createRoot } from 'react-dom/client';
import { HashRouter, Route, Routes } from 'react-router-dom';
import './styles/global.css';
import './styles/paginas.css';
import { Layout } from './components/Layout';
import Inicio from './pages/Inicio';
import Casas from './pages/Casas';
import CasaFicha from './pages/CasaFicha';

// El resto de páginas se cargan al visitarlas
const OfreceCasa = lazy(() => import('./pages/OfreceCasa'));
const Prueba = lazy(() => import('./pages/Prueba'));
const Panel = lazy(() => import('./pages/Panel'));
const Vivir = lazy(() => import('./pages/Vivir'));
const Acogida = lazy(() => import('./pages/Acogida'));
const Historias = lazy(() => import('./pages/Historias').then((m) => ({ default: m.Historias })));
const Historia = lazy(() => import('./pages/Historias').then((m) => ({ default: m.Historia })));
const Transparencia = lazy(() => import('./pages/Transparencia'));
const Proyecto = lazy(() => import('./pages/Varias').then((m) => ({ default: m.Proyecto })));
const Preguntas = lazy(() => import('./pages/Varias').then((m) => ({ default: m.Preguntas })));
const Contacto = lazy(() => import('./pages/Varias').then((m) => ({ default: m.Contacto })));
const Privacidad = lazy(() => import('./pages/Varias').then((m) => ({ default: m.Privacidad })));
const Presentacion = lazy(() => import('./pages/presentacion/Presentacion'));
const Creditos = lazy(() => import('./pages/Varias').then((m) => ({ default: m.Creditos })));
const NoEncontrada = lazy(() => import('./pages/Varias').then((m) => ({ default: m.NoEncontrada })));


createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <HashRouter>
      <Routes>
        <Route path="presentacion/:n?" element={<Suspense fallback={<div className="pres" />}><Presentacion /></Suspense>} />
        <Route element={<Layout />}>
          <Route index element={<Inicio />} />
          <Route path="casas" element={<Casas />} />
          <Route path="casas/:id" element={<CasaFicha />} />
          <Route path="ofrece-tu-casa" element={<OfreceCasa />} />
          <Route path="prueba" element={<Prueba />} />
          <Route path="panel" element={<Panel />} />
          <Route path="vivir-en-alhama" element={<Vivir />} />
          <Route path="acogida" element={<Acogida />} />
          <Route path="historias" element={<Historias />} />
          <Route path="historias/:slug" element={<Historia />} />
          <Route path="transparencia" element={<Transparencia />} />
          <Route path="proyecto" element={<Proyecto />} />
          <Route path="preguntas" element={<Preguntas />} />
          <Route path="contacto" element={<Contacto />} />
          <Route path="privacidad" element={<Privacidad />} />
          <Route path="creditos" element={<Creditos />} />
          <Route path="*" element={<NoEncontrada />} />
        </Route>
      </Routes>
    </HashRouter>
  </StrictMode>,
);
