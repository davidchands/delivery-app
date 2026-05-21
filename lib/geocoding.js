const NOMINATIM_HEADERS = { 'Accept-Language': 'en' };

export async function searchAddress(query) {
  if (!query || query.trim().length < 6) return null;

  const searchQuery = `${query.trim()}, Kahama, Tanzania`;
  const res = await fetch(
    `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(searchQuery)}&countrycodes=tz&limit=1`,
    { headers: NOMINATIM_HEADERS }
  );
  const data = await res.json();

  if (!data?.length) return null;

  const first = data[0];
  return {
    position: [parseFloat(first.lat), parseFloat(first.lon)],
    address: first.display_name,
  };
}

export async function reverseGeocode(lat, lon) {
  const res = await fetch(
    `https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lon}`,
    { headers: NOMINATIM_HEADERS }
  );
  const data = await res.json();
  return data?.display_name ?? `${lat.toFixed(5)}, ${lon.toFixed(5)}`;
}

export async function fetchDrivingRoute(waypoints) {
  if (waypoints.length < 2) return null;

  const coordString = waypoints
    .map(([lat, lon]) => `${lon},${lat}`)
    .join(';');

  const res = await fetch(
    `https://router.project-osrm.org/route/v1/driving/${coordString}?overview=full&geometries=geojson`
  );
  const data = await res.json();

  if (data.code !== 'Ok' || !data.routes?.[0]) return null;

  return data.routes[0].geometry.coordinates.map(([lon, lat]) => [lat, lon]);
}
