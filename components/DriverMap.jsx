'use client';

import { memo, useEffect, useState, useMemo } from 'react';
import { MapContainer, TileLayer, Marker, Polyline, useMap } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { fetchDrivingRoute } from '@/lib/geocoding';

delete L.Icon.Default.prototype._getIconUrl;

L.Icon.Default.mergeOptions({
  iconRetinaUrl:
    'https://unpkg.com/leaflet@1.7.1/dist/images/marker-icon-2x.png',
  iconUrl: 'https://unpkg.com/leaflet@1.7.1/dist/images/marker-icon.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.7.1/dist/images/marker-shadow.png',
});

const pickupIcon = new L.Icon({
  iconUrl: 'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-green.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.7.1/dist/images/marker-shadow.png',
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41],
});

const dropoffIcon = new L.Icon({
  iconUrl: 'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-red.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.7.1/dist/images/marker-shadow.png',
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41],
});

function FitRouteBounds({ positions }) {
  const map = useMap();

  useEffect(() => {
    if (!positions?.length) return;
    const bounds = L.latLngBounds(positions.map(([lat, lon]) => [lat, lon]));
    map.fitBounds(bounds, { padding: [40, 40] });
  }, [positions, map]);

  return null;
}

function DriverMap({ pickups = [], dropoff }) {
  const [routeLine, setRouteLine] = useState([]);

  const dropoffPosition = dropoff?.position ?? [-3.8333, 32.6];
  const pickupPositions = pickups.map((p) => p.position).filter(Boolean);
  const allMarkers = [...pickupPositions, dropoffPosition];

  const waypointsKey = useMemo(
    () => JSON.stringify([...pickupPositions, dropoffPosition]),
    [pickups, dropoffPosition]
  );

  useEffect(() => {
    const waypoints = [...pickupPositions, dropoffPosition];
    if (waypoints.length < 2) {
      setRouteLine([]);
      return;
    }

    let cancelled = false;

    fetchDrivingRoute(waypoints).then((line) => {
      if (!cancelled && line) setRouteLine(line);
    });

    return () => {
      cancelled = true;
    };
  }, [waypointsKey]);

  return (
    <MapContainer
      center={dropoffPosition}
      zoom={14}
      className="w-full h-full"
      scrollWheelZoom
    >
      <TileLayer
        attribution="&copy; OpenStreetMap"
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />

      {routeLine.length > 0 && (
        <Polyline
          positions={routeLine}
          pathOptions={{
            color: '#8069BF',
            weight: 5,
            opacity: 0.9,
            lineCap: 'round',
            lineJoin: 'round',
          }}
        />
      )}

      {pickups.map((pickup, index) => (
        <Marker
          key={`${pickup.vendorId}-${index}`}
          position={pickup.position}
          icon={pickupIcon}
        />
      ))}

      <Marker position={dropoffPosition} icon={dropoffIcon} />

      <FitRouteBounds positions={allMarkers.length ? allMarkers : [dropoffPosition]} />
    </MapContainer>
  );
}

export default memo(DriverMap);
