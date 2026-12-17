import React, {createContext, useContext} from 'react';
import {interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';

export const COLORS = {cream: '#faf5ec', terra: '#e8704a', teal: '#5fb3ba', gold: '#f2b84b', coral: '#f4a08a', sand: '#e8dfc9'};
export const FONT_TITLE = 'Fraunces, serif';
export const FONT_TEXT = 'Source Sans 3, sans-serif';

type SceneCtx = {dur: number; narr: string};
export const SceneContext = createContext<SceneCtx>({dur: 300, narr: ''});
export const useScene = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const {dur, narr} = useContext(SceneContext);
  return {frame, fps, dur, narr, p: frame / dur};
};

const clampOpt = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const shadow = '0 4px 28px rgba(5,10,16,.9), 0 0 6px rgba(5,10,16,.6)';

/** Bloque que entra con un muelle en la fracción `a` de la escena y sale en `b`. */
export const Cue: React.FC<{
  a: number; b?: number; top: number; left?: number; width?: number; align?: 'left' | 'center' | 'right';
  children: React.ReactNode; style?: React.CSSProperties;
}> = ({a, b, top, left = 80, width = 920, align = 'left', children, style}) => {
  const {frame, fps, dur} = useScene();
  const f0 = a * dur;
  const k = spring({frame: frame - f0, fps, config: {damping: 16, stiffness: 110, mass: 0.7}});
  const fadeIn = interpolate(frame, [f0, f0 + 8], [0, 1], clampOpt);
  const end = (b ?? 1) * dur;
  const fadeOut = interpolate(frame, [end - 8, end], [1, 0], clampOpt);
  return (
    <div
      style={{
        position: 'absolute', top, left, width, textAlign: align, color: COLORS.cream, fontFamily: FONT_TEXT,
        textShadow: shadow, opacity: fadeIn * fadeOut,
        translate: `0px ${interpolate(k, [0, 1], [80, 0])}px`,
        scale: String(interpolate(k, [0, 1], [0.92, 1])),
        ...style,
      }}
    >
      {children}
    </div>
  );
};

export const Title: React.FC<{children: React.ReactNode; sub?: string; size?: number}> = ({children, sub, size = 100}) => (
  <Cue a={0.02} top={130}>
    <div style={{fontFamily: FONT_TITLE, fontSize: size, lineHeight: 1.02, letterSpacing: -1}}>{children}</div>
    {sub ? <div style={{fontWeight: 700, fontSize: 40, letterSpacing: 6, textTransform: 'uppercase', color: COLORS.sand, marginTop: 18}}>{sub}</div> : null}
  </Cue>
);

export const Chip: React.FC<{children: React.ReactNode; tone?: 'plain' | 'teal' | 'terra' | 'gold'; size?: number}> = ({children, tone = 'plain', size = 46}) => {
  const map = {
    plain: ['rgba(250,245,236,.14)', 'rgba(250,245,236,.5)'],
    teal: ['rgba(95,179,186,.30)', COLORS.teal],
    terra: ['rgba(232,112,74,.32)', COLORS.terra],
    gold: ['rgba(242,184,75,.28)', COLORS.gold],
  } as const;
  return (
    <span style={{display: 'inline-block', fontWeight: 700, fontSize: size, padding: '16px 34px', borderRadius: 70, margin: '0 14px 14px 0', background: map[tone][0], border: `2px solid ${map[tone][1]}`}}>
      {children}
    </span>
  );
};

export const Card: React.FC<{children: React.ReactNode; width?: number; style?: React.CSSProperties}> = ({children, width, style}) => (
  <div style={{width, background: 'rgba(8,14,22,.72)', border: '2px solid rgba(250,245,236,.3)', borderRadius: 40, padding: '26px 40px', ...style}}>{children}</div>
);

export const Label: React.FC<{children: React.ReactNode; color?: string; size?: number}> = ({children, color = COLORS.sand, size = 38}) => (
  <div style={{fontWeight: 700, fontSize: size, letterSpacing: 5, textTransform: 'uppercase', color}}>{children}</div>
);

export const Big: React.FC<{children: React.ReactNode; color?: string; size?: number}> = ({children, color = COLORS.teal, size = 160}) => (
  <div style={{fontFamily: FONT_TITLE, fontSize: size, lineHeight: 1, letterSpacing: -3, color}}>{children}</div>
);

export const fmt = (n: number) => String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, '.');

/** Contador animado entre las fracciones a y b de la escena. */
export const Count: React.FC<{from: number; to: number; a: number; b: number; suffix?: string; color?: string; size?: number}> = ({from, to, a, b, suffix = '', color = COLORS.cream, size = 160}) => {
  const {p} = useScene();
  const k = interpolate(p, [a, b], [0, 1], {...clampOpt, easing: (x) => 1 - Math.pow(1 - x, 3)});
  return <Big color={color} size={size}>{fmt(from + (to - from) * k)}{suffix}</Big>;
};

/** Subtítulos por frases, repartidos según la longitud del texto. */
export const Captions: React.FC = () => {
  const {p, narr} = useScene();
  const parts = (narr.match(/[^.,:;]+[.,:;]?/g) ?? []).map((s) => s.trim()).filter(Boolean);
  const phrases: string[] = [];
  parts.forEach((s) => { if (phrases.length && phrases[phrases.length - 1].split(' ').length < 4) phrases[phrases.length - 1] += ' ' + s; else phrases.push(s); });
  const total = phrases.reduce((a, c) => a + c.length, 0);
  let acc = 0; let current = '';
  phrases.forEach((s) => { const a = acc / total; acc += s.length; const b = acc / total; if (p >= 0.04 + a * 0.9 && p < 0.04 + b * 0.9 + 0.02) current = s; });
  if (!current) return null;
  return (
    <div style={{position: 'absolute', left: 70, width: 940, top: 1560, textAlign: 'center', fontFamily: FONT_TEXT, fontWeight: 700, fontSize: 54, lineHeight: 1.25, color: '#fff'}}>
      <span style={{background: 'rgba(8,14,22,.62)', padding: '4px 20px', borderRadius: 16, boxDecorationBreak: 'clone', WebkitBoxDecorationBreak: 'clone'}}>{current}</span>
    </div>
  );
};
