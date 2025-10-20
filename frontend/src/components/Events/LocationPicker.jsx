import React, { useState } from 'react';
import { MapContainer, TileLayer, Marker, useMapEvents } from 'react-leaflet';
import { Box, TextField, CircularProgress, Alert, Button } from '@mui/material';
import { OSM_TILE_URL, OSM_ATTRIBUTION, mapContainerStyle, defaultCenter } from '../../utils/mapsConfig';

const ClickHandler = ({ onClick }) => {
  useMapEvents({
    click: (e) => {
      const { lat, lng } = e.latlng;
      onClick({ lat, lng });
    }
  });
  return null;
};

const LocationPicker = ({ onLocationSelect, initialLocation }) => {
  const [marker, setMarker] = useState(
    initialLocation
      ? { lat: initialLocation.coordinates[1], lng: initialLocation.coordinates[0] }
      : null
  );
  const [address, setAddress] = useState(initialLocation?.address || '');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSearch = async () => {
    if (!address || address.trim().length < 2) return;
    try {
      setLoading(true);
      setError('');
      const resp = await fetch(`https://nominatim.openstreetmap.org/search?q=${encodeURIComponent(address)}&format=json&addressdetails=1&limit=1`);
      const results = await resp.json();
      if (results && results.length > 0) {
        const r = results[0];
        const location = { lat: parseFloat(r.lat), lng: parseFloat(r.lon) };
        setMarker(location);
        const addr = r.display_name;
        setAddress(addr);

        const city = r.address?.city || r.address?.town || r.address?.village || '';
        const state = r.address?.state || '';
        const country = r.address?.country || '';

        onLocationSelect({
          type: 'Point',
          coordinates: [location.lng, location.lat],
          address: addr,
          city,
          state,
          country
        });
      } else {
        setError('No results found for the entered address.');
      }
    } catch (e) {
      setError('Failed to search location. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleMapClick = async (loc) => {
    setMarker(loc);
    try {
      setLoading(true);
      setError('');
      const resp = await fetch(`https://nominatim.openstreetmap.org/reverse?lat=${loc.lat}&lon=${loc.lng}&format=json&addressdetails=1`);
      const r = await resp.json();
      const addr = r.display_name || `${loc.lat.toFixed(5)}, ${loc.lng.toFixed(5)}`;
      setAddress(addr);

      const city = r.address?.city || r.address?.town || r.address?.village || '';
      const state = r.address?.state || '';
      const country = r.address?.country || '';

      onLocationSelect({
        type: 'Point',
        coordinates: [loc.lng, loc.lat],
        address: addr,
        city,
        state,
        country
      });
    } catch (e) {
      setError('Failed to reverse geocode.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box>
      <Box sx={{ display: 'flex', gap: 1, mb: 2 }}>
        <TextField
          fullWidth
          placeholder="Search for a location"
          value={address}
          onChange={(e) => setAddress(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter') handleSearch();
          }}
        />
        <Button variant="outlined" onClick={handleSearch}>Search</Button>
      </Box>

      {error && (
        <Alert severity="error" sx={{ mb: 2 }}>
          {error}
        </Alert>
      )}

      {loading && (
        <Box sx={{ display: 'flex', justifyContent: 'center', p: 2 }}>
          <CircularProgress />
        </Box>
      )}

      <MapContainer
        center={marker || defaultCenter}
        zoom={marker ? 15 : 10}
        style={mapContainerStyle}
        scrollWheelZoom
      >
        <TileLayer url={OSM_TILE_URL} attribution={OSM_ATTRIBUTION} />
        <ClickHandler onClick={handleMapClick} />
        {marker && <Marker position={marker} />}
      </MapContainer>
    </Box>
  );
};

export default LocationPicker;
