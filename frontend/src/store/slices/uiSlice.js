import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  snackbar: {
    open: false,
    message: '',
    severity: 'info' // 'success', 'error', 'warning', 'info'
  },
  mapView: true,
  sidebarOpen: true
};

const uiSlice = createSlice({
  name: 'ui',
  initialState,
  reducers: {
    showSnackbar: (state, action) => {
      state.snackbar = {
        open: true,
        message: action.payload.message,
        severity: action.payload.severity || 'info'
      };
    },
    hideSnackbar: (state) => {
      state.snackbar.open = false;
    },
    toggleMapView: (state) => {
      state.mapView = !state.mapView;
    },
    toggleSidebar: (state) => {
      state.sidebarOpen = !state.sidebarOpen;
    }
  }
});

export const { showSnackbar, hideSnackbar, toggleMapView, toggleSidebar } = uiSlice.actions;
export default uiSlice.reducer;
