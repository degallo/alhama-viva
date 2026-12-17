import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { HashRouter, Route, Routes } from 'react-router-dom';
import './styles/global.css';
import './styles/paginas.css';
import { Layout } from './components/Layout';
import Inicio from './pages/Inicio';
import Casas from './pages/Casas';
import CasaFicha from './pages/CasaFicha';
import OfreceCasa from './pages/OfreceCasa';
import Prueba from './pages/Prueba';
import Panel from './pages/Panel';
import Vivir from './pages/Vivir';
import Acogida from './pages/Acogida';
import { Historias, Historia } from './pages/Historias';
import Transparencia from './pages/Transparencia';
import { Proyecto, Preguntas, Contacto, Privacidad, NoEncontrada } from './pages/Varias';


createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <HashRouter>
      <Routes>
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
          <Route path="*" element={<NoEncontrada />} />
        </Route>
      </Routes>
    </HashRouter>
  </StrictMode>,
);
