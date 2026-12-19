// Piezas reutilizables de la presentación: cuentas animadas y código QR.
import { useEffect, useState, type ReactNode } from 'react';
import QRCode from 'qrcode';

export const URL_WEB = 'https://degallo.github.io/alhama-viva/';

const reducido = () => typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

/** Cuenta de 0 al valor al montar la diapositiva. */
export function useCuenta(valor: number, duracion = 1400, retraso = 0, desde = 0) {
  const [v, setV] = useState(reducido() ? valor : desde);
  useEffect(() => {
    if (reducido()) { setV(valor); return; }
    let raf = 0;
    const t0 = performance.now() + retraso;
    const paso = (t: number) => {
      const p = Math.max(0, Math.min(1, (t - t0) / duracion));
      setV(desde + (valor - desde) * (1 - Math.pow(1 - p, 3)));
      if (p < 1) raf = requestAnimationFrame(paso);
    };
    raf = requestAnimationFrame(paso);
    return () => cancelAnimationFrame(raf);
  }, [valor, duracion, retraso, desde]);
  return v;
}

export function num(n: number, dec = 0) {
  const [e, d] = Math.abs(n).toFixed(dec).split('.');
  return `${n < 0 ? '−' : ''}${e.replace(/\B(?=(\d{3})+(?!\d))/g, '.')}${d ? ',' + d : ''}`;
}

export function Cuenta({ valor, dec = 0, duracion, retraso, desde, sufijo }: { valor: number; dec?: number; duracion?: number; retraso?: number; desde?: number; sufijo?: ReactNode }) {
  const v = useCuenta(valor, duracion, retraso, desde);
  return (
    <span aria-label={`${num(valor, dec)}`}>
      <span aria-hidden="true">{num(v, dec)}</span>
      {sufijo}
    </span>
  );
}

/* ---------------- QR ---------------- */

export function QR({ url = URL_WEB, tam = 180 }: { url?: string; tam?: number }) {
  const [svg, setSvg] = useState('');
  useEffect(() => {
    QRCode.toString(url, { type: 'svg', margin: 1, color: { dark: '#161616', light: '#ffffff' } }).then(setSvg).catch(() => setSvg(''));
  }, [url]);
  return <div className="qr" style={{ width: tam, height: tam }} role="img" aria-label={`Código QR que abre ${url}`} dangerouslySetInnerHTML={{ __html: svg }} />;
}

