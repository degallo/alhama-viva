export type EstadoCasa = 'publicada' | 'pendiente' | 'reservada' | 'en-estancia' | 'pausada' | 'retirada';

export type Mes = '2027-08' | '2027-09' | '2027-10' | '2027-11' | string;

export interface Verificacion {
  fecha: string; // ISO
  por: string;
  habitabilidad: boolean;
  conexionMedidaMbps: number | null;
  condicionesFirmadas: boolean;
  nota?: string;
}

export interface Casa {
  id: string;
  titulo: string;
  zona: string;
  resumen: string;
  descripcion: string;
  dormitorios: number;
  banos: number;
  m2: number;
  plazas: number;
  espacioTrabajo: string | null;
  conexion: { tipo: string; contratadaMbps: number | null; estado: 'verificada' | 'por-confirmar' };
  calefaccion: string;
  mascotas: boolean;
  exterior: string | null; // patio, terraza, huerto...
  accesibilidad: string;
  distancias: { coworking: string; centroSalud: string; colegio: string };
  disponibilidad: Mes[];
  precioMes: number;
  incluye: string[];
  normas: string[];
  anfitrionId: string;
  estado: EstadoCasa;
  verificacion: Verificacion | null;
  coords: [number, number];
  fotos: string[]; // claves de fotos.ts
  semilla: number; // variación de la ilustración
  creadaPorUsuario?: boolean;
  fotosSubidas?: string[]; // miniaturas en base64 (formulario)
}

export interface Anfitrion {
  id: string;
  nombre: string;
  edad: string;
  perfil: 'propietaria' | 'propietario' | 'retornada' | 'retornado' | 'vecina' | 'vecino' | 'pareja';
  presentacion: string;
  ofrece: string[];
  desde: string;
  color: 'terra' | 'teal' | 'gold' | 'coral' | 'navy';
  creadoPorUsuario?: boolean;
}

export type FaseHogar = 'visita' | 'solicitud' | 'en-estancia' | 'estancia-terminada' | 'empadronado' | 'decidio-no-mudarse';

export interface Hogar {
  id: string;
  nombre: string;
  miembros: string;
  procedencia: string;
  teletrabajo: string;
  fase: FaseHogar;
  casaId?: string;
  nota: string;
}

export type EstadoSolicitud = 'pendiente' | 'aceptada' | 'otra-fecha' | 'rechazada' | 'cancelada';

export interface Solicitud {
  id: string;
  tipo: 'estancia' | 'visita';
  casaId: string;
  hogarId: string;
  hogarNombre: string;
  composicion: string;
  diasTeletrabajo: string;
  mes: Mes;
  mesPropuesto?: Mes;
  motivacion: string;
  estado: EstadoSolicitud;
  creada: string;
  hiloId: string;
}

export interface Mensaje {
  id: string;
  autor: 'hogar' | 'anfitrion' | 'intermediario';
  texto: string;
  fecha: string;
}

export interface Hilo {
  id: string;
  casaId: string;
  hogarId: string;
  hogarNombre: string;
  anfitrionId: string;
  mensajes: Mensaje[];
}
