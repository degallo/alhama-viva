import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { casasIniciales } from './data/casas';
import { anfitriones as anfitrionesIniciales } from './data/anfitriones';
import { ANFITRION_DEMO, HOGAR_DEMO, hilosIniciales, respuestasAnfitrion, respuestasHogar, solicitudesIniciales } from './data/hogares';
import { campana } from './data/campana';
import type { Anfitrion, Casa, EstadoCasa, Hilo, Mensaje, Solicitud } from './data/tipos';

export type Rol = 'hogar' | 'anfitrion' | 'intermediario';

interface Estado {
  casas: Casa[];
  anfitriones: Anfitrion[];
  solicitudes: Solicitud[];
  hilos: Hilo[];
  rol: Rol;
  anfitrionActivo: string;
  aviso: string | null;

  setRol: (rol: Rol) => void;
  setAnfitrionActivo: (id: string) => void;
  mostrarAviso: (texto: string) => void;
  cerrarAviso: () => void;

  publicarCasa: (casa: Omit<Casa, 'id' | 'estado' | 'verificacion' | 'semilla' | 'fotos' | 'anfitrionId'>, anfitrion: Pick<Anfitrion, 'nombre' | 'presentacion' | 'ofrece'>) => string;
  verificarCasa: (id: string, mbps: number | null, nota: string) => void;
  cambiarEstadoCasa: (id: string, estado: EstadoCasa) => void;

  solicitar: (datos: Omit<Solicitud, 'id' | 'estado' | 'creada' | 'hiloId' | 'hogarId'>) => string;
  responderSolicitud: (id: string, respuesta: 'aceptada' | 'otra-fecha' | 'rechazada', mesPropuesto?: string) => void;
  cancelarSolicitud: (id: string) => void;
  enviarMensaje: (hiloId: string, autor: Mensaje['autor'], texto: string) => void;

  restablecer: () => void;
}

const ahora = () => `${campana.hoy}T${new Date().toTimeString().slice(0, 5)}`;
const uid = (p: string) => `${p}-${Math.random().toString(36).slice(2, 8)}`;

const inicial = () => ({
  casas: casasIniciales,
  anfitriones: anfitrionesIniciales,
  solicitudes: solicitudesIniciales,
  hilos: hilosIniciales,
  rol: 'hogar' as Rol,
  anfitrionActivo: ANFITRION_DEMO,
  aviso: null,
});

let temporizadorAviso: ReturnType<typeof setTimeout> | undefined;

export const useDemo = create<Estado>()(
  persist(
    (set, get) => ({
      ...inicial(),

      setRol: (rol) => set({ rol }),
      setAnfitrionActivo: (id) => set({ anfitrionActivo: id }),
      mostrarAviso: (texto) => {
        clearTimeout(temporizadorAviso);
        set({ aviso: texto });
        temporizadorAviso = setTimeout(() => set({ aviso: null }), 5000);
      },
      cerrarAviso: () => set({ aviso: null }),

      publicarCasa: (datos, perfil) => {
        const anfitrionId = uid('a');
        const id = uid('casa');
        const anfitrion: Anfitrion = {
          id: anfitrionId,
          nombre: perfil.nombre,
          edad: '',
          perfil: 'propietario',
          presentacion: perfil.presentacion,
          ofrece: perfil.ofrece,
          desde: 'En proceso de alta',
          color: 'teal',
          creadoPorUsuario: true,
        };
        const casa: Casa = {
          ...datos,
          id,
          anfitrionId,
          estado: 'pendiente',
          verificacion: null,
          semilla: 10 + get().casas.length,
          fotos: [`${id}/fachada`, `${id}/salon`, `${id}/espacio-trabajo`, `${id}/exterior`],
          creadaPorUsuario: true,
        };
        set((s) => ({ casas: [...s.casas, casa], anfitriones: [...s.anfitriones, anfitrion], anfitrionActivo: anfitrionId }));
        return id;
      },

      verificarCasa: (id, mbps, nota) =>
        set((s) => ({
          casas: s.casas.map((c) =>
            c.id === id
              ? {
                  ...c,
                  estado: 'publicada',
                  conexion: { ...c.conexion, estado: mbps ? 'verificada' : c.conexion.estado },
                  verificacion: {
                    fecha: campana.hoy,
                    por: 'Elena Márquez, intermediaria municipal',
                    habitabilidad: true,
                    conexionMedidaMbps: mbps,
                    condicionesFirmadas: true,
                    nota: nota || undefined,
                  },
                }
              : c,
          ),
        })),

      cambiarEstadoCasa: (id, estado) => set((s) => ({ casas: s.casas.map((c) => (c.id === id ? { ...c, estado } : c)) })),

      solicitar: (datos) => {
        const casa = get().casas.find((c) => c.id === datos.casaId);
        const id = uid('s');
        const hiloId = uid('hilo');
        const solicitud: Solicitud = { ...datos, id, hogarId: HOGAR_DEMO, estado: 'pendiente', creada: campana.hoy, hiloId };
        const hilo: Hilo = {
          id: hiloId,
          casaId: datos.casaId,
          hogarId: HOGAR_DEMO,
          hogarNombre: datos.hogarNombre,
          anfitrionId: casa?.anfitrionId ?? '',
          mensajes: [
            { id: uid('m'), autor: 'hogar', texto: datos.motivacion, fecha: ahora() },
            {
              id: uid('m'),
              autor: 'intermediario',
              texto: `Hola, soy Elena, de la ventanilla de acogida. He recibido vuestra solicitud de ${datos.tipo === 'visita' ? 'visita' : 'estancia'}. La persona anfitriona la verá en su panel; os escribo en cuanto haya respuesta.`,
              fecha: ahora(),
            },
          ],
        };
        set((s) => ({ solicitudes: [solicitud, ...s.solicitudes], hilos: [hilo, ...s.hilos] }));
        return id;
      },

      responderSolicitud: (id, respuesta, mesPropuesto) => {
        const sol = get().solicitudes.find((x) => x.id === id);
        if (!sol) return;
        const textos = {
          aceptada: 'Solicitud aceptada. Os espero. La ventanilla os enviará el documento de condiciones para firmar.',
          'otra-fecha': `Esa fecha no me viene bien. ¿Os encaja ${mesPropuesto ? 'en ' + mesPropuesto : 'otro mes'}?`,
          rechazada: 'Lo siento, esta vez no puede ser. La ventanilla os ayudará a encontrar otra casa.',
        };
        set((s) => ({
          solicitudes: s.solicitudes.map((x) => (x.id === id ? { ...x, estado: respuesta, mesPropuesto } : x)),
          casas: respuesta === 'aceptada' ? s.casas.map((c) => (c.id === sol.casaId && c.estado === 'publicada' ? { ...c, estado: 'reservada' } : c)) : s.casas,
          hilos: s.hilos.map((h) => (h.id === sol.hiloId ? { ...h, mensajes: [...h.mensajes, { id: uid('m'), autor: 'anfitrion', texto: textos[respuesta], fecha: ahora() }] } : h)),
        }));
      },

      cancelarSolicitud: (id) => set((s) => ({ solicitudes: s.solicitudes.map((x) => (x.id === id ? { ...x, estado: 'cancelada' } : x)) })),

      enviarMensaje: (hiloId, autor, texto) => {
        const m: Mensaje = { id: uid('m'), autor, texto, fecha: ahora() };
        set((s) => ({ hilos: s.hilos.map((h) => (h.id === hiloId ? { ...h, mensajes: [...h.mensajes, m] } : h)) }));
        if (autor === 'intermediario') return;
        // Respuesta simulada de la otra parte
        const banco = autor === 'hogar' ? respuestasAnfitrion : respuestasHogar;
        const otro: Mensaje['autor'] = autor === 'hogar' ? 'anfitrion' : 'hogar';
        setTimeout(() => {
          const hilo = get().hilos.find((h) => h.id === hiloId);
          if (!hilo) return;
          const texto = banco[hilo.mensajes.length % banco.length];
          set((s) => ({ hilos: s.hilos.map((h) => (h.id === hiloId ? { ...h, mensajes: [...h.mensajes, { id: uid('m'), autor: otro, texto, fecha: ahora() }] } : h)) }));
        }, 2200);
      },

      restablecer: () => set(inicial()),
    }),
    {
      name: 'alhama-viva-demo-v1',
      partialize: (s) => ({ casas: s.casas, anfitriones: s.anfitriones, solicitudes: s.solicitudes, hilos: s.hilos, rol: s.rol, anfitrionActivo: s.anfitrionActivo }),
    },
  ),
);

export const anfitrionDe = (anfitriones: Anfitrion[], id: string) => anfitriones.find((a) => a.id === id);
