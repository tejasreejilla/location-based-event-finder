// Map configuration (Leaflet + OSM)
// Google values kept for reference but not used when running without API keys
export const GOOGLE_MAPS_API_KEY = 'AIzaSyDZM0gi_og_PRsR9CucwIG1TL0-cibiXvg';
export const LIBRARIES = ['places'];

// Common container style reused across components
export const mapContainerStyle = {
  width: '100%',
  height: '400px'
};

export const defaultCenter = {
  lat: 40.7128,
  lng: -74.0060
};

// OpenStreetMap tile config for Leaflet
export const OSM_TILE_URL = 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png';
export const OSM_ATTRIBUTION = '&copy; OpenStreetMap contributors';