import React, { useEffect } from 'react';
import { useSelector } from 'react-redux';
import { MapContainer, TileLayer, Marker, Popup, CircleMarker } from 'react-leaflet';
import { Box, Chip, Typography, Button } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { categoryColors } from '../../store/slices/eventSlice';
import { OSM_TILE_URL, OSM_ATTRIBUTION } from '../../utils/mapsConfig';

const mapStyle = {
  width: '100%',
  height: '600px'
};

const defaultCenter = {
  lat: 40.7128,
  lng: -74.0060
};

const EventMap = () => {
  const navigate = useNavigate();
  const { events } = useSelector((state) => state.events);
  const { userLocation } = useSelector((state) => state.events.filters);

  const center = userLocation
    ? [userLocation.latitude, userLocation.longitude]
    : [defaultCenter.lat, defaultCenter.lng];

  // Ensure we have events array
  useEffect(() => {}, [events]);

  return (
    <MapContainer center={center} zoom={12} style={mapStyle} scrollWheelZoom>
      <TileLayer url={OSM_TILE_URL} attribution={OSM_ATTRIBUTION} />

      {/* User location marker */}
      {userLocation && (
        <CircleMarker
          center={[userLocation.latitude, userLocation.longitude]}
          radius={10}
          pathOptions={{ color: '#4285F4', fillColor: '#4285F4', fillOpacity: 1 }}
        />
      )}

      {/* Event markers */}
      {events.map((event) => {
        const [lng, lat] = event.location.coordinates;
        return (
          <Marker key={event._id} position={[lat, lng]}>
            <Popup>
              <Box sx={{ maxWidth: 250, p: 1 }}>
                <Typography variant="h6" gutterBottom>
                  {event.title}
                </Typography>
                <Chip
                  label={event.category}
                  size="small"
                  sx={{
                    backgroundColor: categoryColors[event.category] || categoryColors.other,
                    color: 'white',
                    mb: 1
                  }}
                />
                <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                  {event.description.substring(0, 100)}...
                </Typography>
                <Typography variant="caption" display="block" sx={{ mb: 1 }}>
                  {new Date(event.date).toLocaleDateString()} at{' '}
                  {new Date(event.date).toLocaleTimeString()}
                </Typography>
                <Button
                  variant="contained"
                  size="small"
                  fullWidth
                  onClick={() => navigate(`/events/${event._id}`)}
                >
                  View Details
                </Button>
              </Box>
            </Popup>
          </Marker>
        );
      })}
    </MapContainer>
  );
};

export default EventMap;
