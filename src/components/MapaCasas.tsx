import { MapContainer, TileLayer, Circle, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import { Link } from 'react-router-dom';
import type { Casa } from '../data/tipos';
import { textoEstado } from './comunes';

const CENTRO: [number, number] = [37.0063, -3.9898];

export default function MapaCasas({ casas, alto = 520 }: { casas: Casa[]; alto?: number }) {
  return (
    <div className="mapa" style={{ height: alto }}>
      <MapContainer center={CENTRO} zoom={14} scrollWheelZoom={false} style={{ height: '100%', width: '100%' }}>
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">colaboradores de OpenStreetMap</a>'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        {casas.map((c) => (
          <Circle
            key={c.id}
            center={c.coords}
            radius={140}
            pathOptions={{
              color: c.estado === 'publicada' ? '#2a7178' : c.estado === 'pendiente' ? '#c98f1d' : '#b4471f',
              fillColor: c.estado === 'publicada' ? '#5fb3ba' : c.estado === 'pendiente' ? '#f2b84b' : '#e8704a',
              fillOpacity: 0.35,
              weight: 2,
            }}
          >
            <Popup>
              <strong>{c.titulo}</strong>
              <br />
              {c.zona} · {textoEstado[c.estado]}
              <br />
              {c.precioMes} € / mes, orientativo
              <br />
              <Link to={`/casas/${c.id}`}>Ver la casa</Link>
            </Popup>
          </Circle>
        ))}
      </MapContainer>
    </div>
  );
}
