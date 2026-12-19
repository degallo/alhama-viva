// Presentación del Grupo 14 integrada en la web: diapositivas interactivas a pantalla completa.
import { useCallback, useEffect, useRef, useState, type ComponentType } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { ChevronLeft, ChevronRight, Download, LayoutGrid, Maximize, Minimize, X } from 'lucide-react';
import '../../styles/presentacion.css';
import { D01, D02, D03, D04, D05, D06, D07, D08 } from './social';
import { D09, D10, D11, D12, D13, D14, D15 } from './politica';
import { SimboloLogo, useTitulo } from '../../components/comunes';

interface Diapositiva { t: string; parte: 'Portada' | 'Parte social' | 'Parte política' | 'Cierre'; C: ComponentType; tema: 'noche' | 'claro' }

export const diapositivas: Diapositiva[] = [
  { t: 'Alhama Viva', parte: 'Portada', C: D01, tema: 'noche' },
  { t: 'Un pueblo que se va apagando', parte: 'Parte social', C: D02, tema: 'noche' },
  { t: 'Y sin embargo, hay una puerta abierta', parte: 'Parte social', C: D03, tema: 'claro' },
  { t: 'Hablamos con hogares, no con individuos', parte: 'Parte social', C: D04, tema: 'claro' },
  { t: 'Lo que frena no es el pueblo: es llegar sin red', parte: 'Parte social', C: D05, tema: 'claro' },
  { t: 'Antes de mudarte, prueba Alhama durante un mes', parte: 'Parte social', C: D06, tema: 'noche' },
  { t: 'Cinco palancas para quitarle miedo al cambio', parte: 'Parte social', C: D07, tema: 'claro' },
  { t: 'Un piloto pequeño, barato y con fecha', parte: 'Parte social', C: D08, tema: 'claro' },
  { t: 'No solo lo hemos pensado: lo hemos construido', parte: 'Parte social', C: D09, tema: 'claro' },
  { t: '¿Y si un mes de prueba no basta?', parte: 'Parte política', C: D10, tema: 'noche' },
  { t: 'Nadie propone probar antes de mudarse', parte: 'Parte política', C: D11, tema: 'claro' },
  { t: '¿Lo entienden como vivienda o como despoblación?', parte: 'Parte política', C: D12, tema: 'claro' },
  { t: 'La protagonista es la propuesta, no el partido', parte: 'Parte política', C: D13, tema: 'claro' },
  { t: 'Un mismo mensaje, público e igual para todos', parte: 'Parte política', C: D14, tema: 'claro' },
  { t: 'Volver a encender las luces del pueblo', parte: 'Cierre', C: D15, tema: 'noche' },
];

const ANCHO = 1600;
const ALTO = 900;

export default function Presentacion() {
  const { n } = useParams();
  const navigate = useNavigate();
  const total = diapositivas.length;
  const desdeUrl = Math.min(total, Math.max(1, Number(n) || 1)) - 1;
  const [actual, setActual] = useState(desdeUrl);
  const [escala, setEscala] = useState(1);
  const [indice, setIndice] = useState(false);
  const [completa, setCompleta] = useState(false);
  const [direccion, setDireccion] = useState<1 | -1>(1);
  const [pista, setPista] = useState(true);
  const escenario = useRef<HTMLDivElement>(null);
  const toque = useRef<{ x: number; y: number } | null>(null);
  const d = diapositivas[actual];

  useTitulo(`Presentación · ${d.t}`, 'Presentación interactiva del proyecto Alhama Viva (Grupo 14, Marketing Social y Político, UGR).');

  const ir = useCallback(
    (i: number | ((a: number) => number)) => {
      setActual((a) => {
        const destino = Math.min(total - 1, Math.max(0, typeof i === 'function' ? i(a) : i));
        if (destino !== a) {
          setDireccion(destino > a ? 1 : -1);
          setPista(false);
        }
        return destino;
      });
    },
    [total],
  );

  // La URL sigue a la diapositiva actual, y la diapositiva sigue a la URL (atrás/adelante del navegador)
  useEffect(() => {
    if (actual !== desdeUrl) navigate(`/presentacion/${actual + 1}`, { replace: true });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [actual]);
  useEffect(() => {
    setActual(desdeUrl);
  }, [desdeUrl]);

  // Escala del lienzo de 1600 x 900 al tamaño disponible
  useEffect(() => {
    const el = escenario.current;
    if (!el) return;
    const medir = () => setEscala(Math.min(el.clientWidth / ANCHO, el.clientHeight / ALTO));
    medir();
    const ro = new ResizeObserver(medir);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // Teclado
  useEffect(() => {
    const tecla = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement;
      if (t.closest('input, textarea, select') || e.metaKey || e.ctrlKey || e.altKey) return;
      if (['ArrowRight', 'PageDown'].includes(e.key) || (e.key === ' ' && !t.closest('button, a'))) { e.preventDefault(); ir((a) => a + 1); }
      else if (['ArrowLeft', 'PageUp'].includes(e.key)) { e.preventDefault(); ir((a) => a - 1); }
      else if (e.key === 'Home') ir(0);
      else if (e.key === 'End') ir(total - 1);
      else if (e.key === 'f' || e.key === 'F') conmutarCompleta();
      else if (e.key === 'i' || e.key === 'g') setIndice((v) => !v);
      else if (e.key === 'Escape') setIndice(false);
    };
    window.addEventListener('keydown', tecla);
    return () => window.removeEventListener('keydown', tecla);
  }, [ir, total]);

  useEffect(() => {
    const cambio = () => setCompleta(Boolean(document.fullscreenElement));
    document.addEventListener('fullscreenchange', cambio);
    return () => document.removeEventListener('fullscreenchange', cambio);
  }, []);

  const conmutarCompleta = () => {
    try {
      if (document.fullscreenElement) document.exitFullscreen();
      else document.documentElement.requestFullscreen?.();
    } catch { /* el navegador no lo permite */ }
  };

  const C = d.C;
  const pdf = `${import.meta.env.BASE_URL}presentacion/Alhama-Viva-Presentacion-Grupo-14.pdf`;

  return (
    <div className={`pres pres--${d.tema}`}>
      <header className="pres-barra">
        <Link to="/" className="pres-volver" aria-label="Volver a la web Alhama Viva">
          <SimboloLogo />
          <span>Volver a la web</span>
        </Link>
        <span className="pres-titulo">Presentación · Grupo 14</span>
        <div className="pres-acciones">
          <span className="pres-cuenta" aria-live="polite">{String(actual + 1).padStart(2, '0')} / {total}</span>
          <button onClick={() => setIndice(true)} aria-label="Ver todas las diapositivas (tecla I)"><LayoutGrid size={18} /><span>Índice</span></button>
          <a href={pdf} download aria-label="Descargar la presentación en PDF"><Download size={18} /><span>PDF</span></a>
          <button onClick={conmutarCompleta} aria-label={completa ? 'Salir de pantalla completa (tecla F)' : 'Pantalla completa (tecla F)'}>{completa ? <Minimize size={18} /> : <Maximize size={18} />}</button>
        </div>
      </header>

      <main
        className="pres-escenario"
        ref={escenario}
        onTouchStart={(e) => { toque.current = { x: e.touches[0].clientX, y: e.touches[0].clientY }; }}
        onTouchEnd={(e) => {
          if (!toque.current) return;
          const dx = e.changedTouches[0].clientX - toque.current.x;
          const dy = e.changedTouches[0].clientY - toque.current.y;
          if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) * 1.5) ir(actual + (dx < 0 ? 1 : -1));
          toque.current = null;
        }}
      >
        <div className="pres-lienzo" style={{ width: ANCHO, height: ALTO, transform: `translate(-50%, -50%) scale(${escala})` }}>
          <section key={actual} className={`pres-diapo entra-${direccion > 0 ? 'dcha' : 'izda'}`} aria-roledescription="diapositiva" aria-label={`${actual + 1} de ${total}: ${d.t}`}>
            <C />
            {actual > 0 && actual < total - 1 && (
              <footer className="d-pie">
                <span><SimboloLogo /> Alhama Viva · Grupo 14</span>
                <span>{d.parte}</span>
                <span>{String(actual + 1).padStart(2, '0')} / {total}</span>
              </footer>
            )}
          </section>
        </div>
        <button className="pres-flecha pres-flecha--izda" onClick={() => ir(actual - 1)} disabled={actual === 0} aria-label="Diapositiva anterior"><ChevronLeft /></button>
        <button className="pres-flecha pres-flecha--dcha" onClick={() => ir(actual + 1)} disabled={actual === total - 1} aria-label="Diapositiva siguiente"><ChevronRight /></button>
        <p className="pres-girar">Gira el móvil para ver las diapositivas más grandes</p>
        {pista && actual === 0 && <p className="pres-pista">Avanza con las flechas del teclado, los botones laterales o deslizando. Casi todo se puede pulsar.</p>}
      </main>

      <nav className="pres-progreso" aria-label="Diapositivas">
        {diapositivas.map((x, i) => (
          <button key={i} className={`${i === actual ? 'actual' : ''} ${i < actual ? 'vista' : ''} ${x.parte === 'Parte política' ? 'pol' : ''}`} onClick={() => ir(i)} aria-label={`${i + 1}. ${x.t}`} aria-current={i === actual ? 'step' : undefined} title={`${i + 1}. ${x.t}`} />
        ))}
      </nav>

      {indice && (
        <div className="pres-indice" role="dialog" aria-modal="true" aria-label="Índice de diapositivas" onClick={() => setIndice(false)}>
          <div className="pres-indice__caja" onClick={(e) => e.stopPropagation()}>
            <div className="pres-indice__cab">
              <h2>Índice</h2>
              <button onClick={() => setIndice(false)} aria-label="Cerrar el índice"><X /></button>
            </div>
            <ol>
              {diapositivas.map((x, i) => (
                <li key={i}>
                  <button className={i === actual ? 'actual' : ''} onClick={() => { ir(i); setIndice(false); }}>
                    <b>{String(i + 1).padStart(2, '0')}</b>
                    <span>{x.t}<small>{x.parte}</small></span>
                  </button>
                </li>
              ))}
            </ol>
            <p className="pres-atajos">Atajos: ← → para moverte, F pantalla completa, I índice, Inicio y Fin.</p>
          </div>
        </div>
      )}
    </div>
  );
}
