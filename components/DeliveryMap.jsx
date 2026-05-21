'use client';

import { memo, useEffect, useRef } from 'react';
import { MapContainer, TileLayer, Marker, useMap, useMapEvents } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

const KAHAMA_CENTER = [-3.8333, 32.6];

delete L.Icon.Default.prototype._getIconUrl;

L.Icon.Default.mergeOptions({
  iconRetinaUrl:
    'https://unpkg.com/leaflet@1.7.1/dist/images/marker-icon-2x.png',
  iconUrl: 'https://unpkg.com/leaflet@1.7.1/dist/images/marker-icon.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.7.1/dist/images/marker-shadow.png',
});

function MapViewSync({ position, flyTo }) {
  const map = useMap();
  const prevFlyTo = useRef(flyTo);

  useEffect(() => {
    if (flyTo !== prevFlyTo.current) {
      prevFlyTo.current = flyTo;
      map.flyTo(position, 15, { duration: 0.8 });
    }
  }, [flyTo, position, map]);

  return null;
}

function MapInteractions({ position, onPositionChange }) {
  useMapEvents({
    click(e) {
      onPositionChange([e.latlng.lat, e.latlng.lng]);
    },
  });

  return (
    <Marker
      position={position}
      draggable
      eventHandlers={{
        dragend(e) {
          const { lat, lng } = e.target.getLatLng();
          onPositionChange([lat, lng]);
        },
      }}
    />
  );
}

function DeliveryMap({ position, onPositionChange, flyTo }) {
  return (
    <MapContainer
      center={KAHAMA_CENTER}
      zoom={14}
      className="w-full h-full"
      scrollWheelZoom
    >
      <TileLayer
        attribution="&copy; OpenStreetMap contributors"
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      <MapInteractions position={position} onPositionChange={onPositionChange} />
      <MapViewSync position={position} flyTo={flyTo} />
    </MapContainer>
  );
}

export default memo(DeliveryMap);
