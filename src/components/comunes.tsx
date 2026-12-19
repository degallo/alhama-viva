import { useEffect, useRef, useState, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { foto, altCasa, textosAlternativos, creditoFotos } from '../data/fotos';
import { Ilustracion, tipoDesdeClave } from './Ilustracion';
import type { Anfitrion, Casa, EstadoCasa } from '../data/tipos';
import { nombreMes } from '../data/campana';

/* ---------- Logo ---------- */
export function SimboloLogo() {
  return (
    <svg viewBox="0 0 40 40" aria-hidden="true">
      <rect width="40" height="40" rx="11" fill="#1d2c44" />
      <polygon points="8,19 20,9 32,19" fill="#e8704a" />
      <rect x="10.5" y="18.5" width="19" height="14" fill="#faf5ec" />
      <rect x="17" y="22" width="6" height="7" rx="1" fill="#f2b84b" />
    </svg>
  );
}

export function Logo({ className = 'logo' }: { className?: string }) {
  return (
    <Link to="/" className={className} aria-label="Alhama Viva, inicio">
      <SimboloLogo />
      <span>Alhama Viva</span>
    </Link>
  );
}

/* ---------- Título de página ---------- */
export function useTitulo(titulo: string, descripcion?: string) {
  useEffect(() => {
    document.title = titulo ? `${titulo} · Alhama Viva` : 'Alhama Viva · Antes de mudarte, prueba Alhama';
    if (descripcion) document.querySelector('meta[name="description"]')?.setAttribute('content', descripcion);
  }, [titulo, descripcion]);
}

/* ---------- Foto o ilustración ---------- */
export function Imagen({ clave, semilla, alt, pequena, className }: { clave: string; semilla: number; alt?: string; pequena?: boolean; className?: string }) {
  const src = foto(clave, pequena);
  const texto = alt ?? textosAlternativos[clave] ?? 'Imagen de Alhama';
  if (src) return <img src={src} alt={texto} loading="lazy" decoding="async" className={className} />;
  return <Ilustracion tipo={tipoDesdeClave(clave)} semilla={semilla} titulo={`${texto} (ilustración)`} className={className} />;
}

export function ImagenCasa({ casa, indice = 0, pequena }: { casa: Casa; indice?: number; pequena?: boolean }) {
  const subida = casa.fotosSubidas?.[indice];
  const clave = casa.fotos[indice] ?? casa.fotos[0];
  if (subida) return <img src={subida} alt={altCasa(clave, casa.titulo)} />;
  return <Imagen clave={clave} semilla={casa.semilla * 10 + indice} alt={altCasa(clave, casa.titulo)} pequena={pequena} />;
}

/* ---------- Estado de una casa ---------- */
export const textoEstado: Record<EstadoCasa, string> = {
  publicada: 'Disponible',
  pendiente: 'Pendiente de verificación',
  reservada: 'Reservada',
  'en-estancia': 'En estancia ahora',
  pausada: 'Pausada',
  retirada: 'Retirada',
};

export function ChipEstado({ estado }: { estado: EstadoCasa }) {
  const tono = estado === 'publicada' ? 'chip--teal' : estado === 'pendiente' ? 'chip--gold' : estado === 'en-estancia' ? 'chip--terra' : 'chip--gris';
  return <span className={`chip ${tono}`}>{textoEstado[estado]}</span>;
}

/* ---------- Tarjeta de casa ---------- */
export function CasaTarjeta({ casa }: { casa: Casa }) {
  return (
    <Link to={`/casas/${casa.id}`} className="casa-tarjeta">
      <div className="casa-tarjeta__img">
        <ImagenCasa casa={casa} pequena />
        <div className="casa-tarjeta__estado">
          <ChipEstado estado={casa.estado} />
        </div>
      </div>
      <div className="casa-tarjeta__cuerpo">
        <span className="casa-tarjeta__zona">{casa.zona}</span>
        <h3>{casa.titulo}</h3>
        <span className="casa-tarjeta__datos">
          {casa.dormitorios === 0 ? 'Estudio' : `${casa.dormitorios} dorm.`} · {casa.m2} m² · {casa.conexion.estado === 'verificada' ? `${casa.conexion.tipo}, ${casa.verificacion?.conexionMedidaMbps ?? '–'} Mb medidos` : 'Conexión por confirmar'}
        </span>
        <div className="chips">
          {casa.espacioTrabajo && <span className="chip">Espacio de trabajo</span>}
          {casa.exterior && <span className="chip">{casa.exterior}</span>}
          {casa.mascotas && <span className="chip">Mascotas</span>}
        </div>
        <div className="casa-tarjeta__precio">
          <span className="precio">
            {casa.precioMes} € <small>/ mes, orientativo</small>
          </span>
          <span className="peq suave">{casa.disponibilidad.map((m) => nombreMes(m).slice(0, 3)).join(', ')}</span>
        </div>
      </div>
    </Link>
  );
}

/* ---------- Avatar ilustrado ---------- */
const coloresAvatar = { terra: '#e8704a', teal: '#5fb3ba', gold: '#f2b84b', coral: '#f4a08a', navy: '#1d2c44' };
export function Avatar({ persona, tam = 56 }: { persona: Pick<Anfitrion, 'nombre' | 'color'>; tam?: number }) {
  const iniciales = persona.nombre
    .split(/\s+y\s+|\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0])
    .join('');
  const fondo = coloresAvatar[persona.color];
  return (
    <span className="avatar" style={{ width: tam, height: tam, background: fondo, color: persona.color === 'navy' ? '#faf5ec' : '#0b121b', fontSize: tam * 0.38 }} aria-hidden="true">
      {iniciales}
    </span>
  );
}

/* ---------- Contador animado ---------- */
export function Contador({ valor, decimales = 0, duracion = 1400 }: { valor: number; decimales?: number; duracion?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [mostrado, setMostrado] = useState(valor);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const reducido = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (reducido || !('IntersectionObserver' in window)) return;
    // Solo anima si la cifra aún no se ha visto: empieza desde 0 al entrar en pantalla.
    if (el.getBoundingClientRect().top < window.innerHeight) return;
    let raf = 0;
    const obs = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        obs.disconnect();
        const t0 = performance.now();
        const paso = (t: number) => {
          const p = Math.min(1, (t - t0) / duracion);
          setMostrado(valor * (1 - Math.pow(1 - p, 3)));
          if (p < 1) raf = requestAnimationFrame(paso);
        };
        raf = requestAnimationFrame(paso);
      },
      { threshold: 0.4 },
    );
    obs.observe(el);
    return () => {
      obs.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [valor, duracion]);
  return (
    <span ref={ref} aria-label={formatear(valor, decimales)}>
      <span aria-hidden="true">{formatear(mostrado, decimales)}</span>
    </span>
  );
}

export function formatear(n: number, decimales = 0) {
  // Siempre con punto de miles (como en las entregas del proyecto) y coma decimal.
  const [ent, dec] = Math.abs(n).toFixed(decimales).split('.');
  const conPuntos = ent.replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  return `${n < 0 ? '-' : ''}${conPuntos}${dec ? ',' + dec : ''}`;
}

/* ---------- Luces de progreso ---------- */
export function Luces({ actual, objetivo, enCurso = 0, etiqueta }: { actual: number; objetivo: number; enCurso?: number; etiqueta: string }) {
  return (
    <div className="luces" role="img" aria-label={`${etiqueta}: ${actual} de ${objetivo}${enCurso ? `, y ${enCurso} en curso` : ''}`}>
      {Array.from({ length: objetivo }, (_, i) => (
        <span key={i} className={`luz ${i < actual ? 'luz--on' : i < actual + enCurso ? 'luz--curso' : ''}`} />
      ))}
    </div>
  );
}

/* ---------- Cabecera de página interior ---------- */
export function CabeceraPagina({ etiqueta, titulo, children, fotoClave, fotoPos = 'center' }: { etiqueta?: string; titulo: string; children?: ReactNode; fotoClave?: string; fotoPos?: string }) {
  const src = fotoClave ? foto(fotoClave) : null;
  return (
    <header className={src ? 'pagina-cabecera pagina-cabecera--foto' : 'pagina-cabecera'}>
      {src && (
        <>
          <img className="pagina-cabecera__foto" src={src} alt="" aria-hidden="true" decoding="async" style={{ objectPosition: fotoPos }} />
          <span className="credito-foto">Foto: {creditoFotos}</span>
        </>
      )}
      <div className="contenedor">
        {etiqueta && <span className="etiqueta">{etiqueta}</span>}
        <h1>{titulo}</h1>
        {children && <div className="entradilla">{children}</div>}
      </div>
    </header>
  );
}

export function fechaLarga(iso: string) {
  const [a, m, d] = iso.slice(0, 10).split('-').map(Number);
  return `${d} de ${nombreMes(`${a}-${String(m).padStart(2, '0')}`)} de ${a}`;
}
