import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

// Category colors for color-coding
export const categoryColors = {
  music: '#9C27B0',      // Purple
  sports: '#FF5722',     // Deep Orange
  technology: '#2196F3', // Blue
  food: '#FF9800',       // Orange
  art: '#E91E63',        // Pink
  education: '#4CAF50',  // Green
  business: '#607D8B',   // Blue Grey
  other: '#9E9E9E'       // Grey
};

const initialState = {
  events: [],
  currentEvent: null,
  popularEvents: [],
  categoryStats: [],
  filters: {
    category: '',
    status: 'upcoming',
    radius: 10000,
    userLocation: null
  },
  pagination: {
    page: 1,
    limit: 10,
    total: 0,
    pages: 0
  },
  loading: false,
  error: null
};

// Get all events
export const getEvents = createAsyncThunk(
  'events/getEvents',
  async (params, { rejectWithValue }) => {
    try {
      const queryParams = new URLSearchParams(params).toString();
      const response = await axios.get(`${API_URL}/events?${queryParams}`);
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response.data.message);
    }
  }
);

// Get single event
export const getEvent = createAsyncThunk(
  'events/getEvent',
  async (id, { rejectWithValue }) => {
    try {
      const response = await axios.get(`${API_URL}/events/${id}`);
      return response.data.data;
    } catch (error) {
      return rejectWithValue(error.response.data.message);
    }
  }
);

// Create event
export const createEvent = createAsyncThunk(
  'events/createEvent',
  async (eventData, { rejectWithValue, getState }) => {
    try {
      const { token } = getState().auth;
      const response = await axios.post(`${API_URL}/events`, eventData, {
        headers: { Authorization: `Bearer ${token}` }
      });
      return response.data.data;
    } catch (error) {
      return rejectWithValue(error.response.data.message);
    }
  }
);

// Update event
export const updateEvent = createAsyncThunk(
  'events/updateEvent',
  async ({ id, eventData }, { rejectWithValue, getState }) => {
    try {
      const { token } = getState().auth;
      const response = await axios.put(`${API_URL}/events/${id}`, eventData, {
        headers: { Authorization: `Bearer ${token}` }
      });
      return response.data.data;
    } catch (error) {
      return rejectWithValue(error.response.data.message);
    }
  }
);

// Delete event
export const deleteEvent = createAsyncThunk(
  'events/deleteEvent',
  async (id, { rejectWithValue, getState }) => {
    try {
      const { token } = getState().auth;
      await axios.delete(`${API_URL}/events/${id}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      return id;
    } catch (error) {
      return rejectWithValue(error.response.data.message);
    }
  }
);

// Join event
export const joinEvent = createAsyncThunk(
  'events/joinEvent',
  async (id, { rejectWithValue, getState }) => {
    try {
      const { token } = getState().auth;
      const response = await axios.post(`${API_URL}/events/${id}/join`, {}, {
        headers: { Authorization: `Bearer ${token}` }
      });
      return response.data.data;
    } catch (error) {
      return rejectWithValue(error.response.data.message);
    }
  }
);

// Leave event
export const leaveEvent = createAsyncThunk(
  'events/leaveEvent',
  async (id, { rejectWithValue, getState }) => {
    try {
      const { token } = getState().auth;
      const response = await axios.post(`${API_URL}/events/${id}/leave`, {}, {
        headers: { Authorization: `Bearer ${token}` }
      });
      return response.data.data;
    } catch (error) {
      return rejectWithValue(error.response.data.message);
    }
  }
);

// Get popular events
export const getPopularEvents = createAsyncThunk(
  'events/getPopularEvents',
  async (limit = 10, { rejectWithValue }) => {
    try {
      const response = await axios.get(`${API_URL}/events/popular?limit=${limit}`);
      return response.data.data;
    } catch (error) {
      return rejectWithValue(error.response.data.message);
    }
  }
);

// Get category stats
export const getCategoryStats = createAsyncThunk(
  'events/getCategoryStats',
  async (_, { rejectWithValue }) => {
    try {
      const response = await axios.get(`${API_URL}/events/stats/category`);
      return response.data.data;
    } catch (error) {
      return rejectWithValue(error.response.data.message);
    }
  }
);

const eventSlice = createSlice({
  name: 'events',
  initialState,
  reducers: {
    setFilters: (state, action) => {
      state.filters = { ...state.filters, ...action.payload };
    },
    clearFilters: (state) => {
      state.filters = {
        category: '',
        status: 'upcoming',
        radius: 10000,
        userLocation: null
      };
    },
    setUserLocation: (state, action) => {
      state.filters.userLocation = action.payload;
    },
    clearError: (state) => {
      state.error = null;
    },
    // Real-time update handlers
    addEventRealtime: (state, action) => {
      state.events.unshift(action.payload);
    },
    updateEventRealtime: (state, action) => {
      const index = state.events.findIndex(e => e._id === action.payload._id);
      if (index !== -1) {
        state.events[index] = action.payload;
      }
      if (state.currentEvent?._id === action.payload._id) {
        state.currentEvent = action.payload;
      }
    },
    deleteEventRealtime: (state, action) => {
      state.events = state.events.filter(e => e._id !== action.payload);
      if (state.currentEvent?._id === action.payload) {
        state.currentEvent = null;
      }
    }
  },
  extraReducers: (builder) => {
    builder
      // Get events
      .addCase(getEvents.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getEvents.fulfilled, (state, action) => {
        state.loading = false;
        state.events = action.payload.data;
        state.pagination = {
          page: action.payload.page,
          limit: action.payload.limit || 10,
          total: action.payload.total,
          pages: action.payload.pages
        };
      })
      .addCase(getEvents.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      // Get single event
      .addCase(getEvent.fulfilled, (state, action) => {
        state.currentEvent = action.payload;
      })
      // Create event
      .addCase(createEvent.fulfilled, (state, action) => {
        state.events.unshift(action.payload);
      })
      // Update event
      .addCase(updateEvent.fulfilled, (state, action) => {
        const index = state.events.findIndex(e => e._id === action.payload._id);
        if (index !== -1) {
          state.events[index] = action.payload;
        }
        state.currentEvent = action.payload;
      })
      // Delete event
      .addCase(deleteEvent.fulfilled, (state, action) => {
        state.events = state.events.filter(e => e._id !== action.payload);
      })
      // Join event
      .addCase(joinEvent.fulfilled, (state, action) => {
        const index = state.events.findIndex(e => e._id === action.payload._id);
        if (index !== -1) {
          state.events[index] = action.payload;
        }
        state.currentEvent = action.payload;
      })
      // Leave event
      .addCase(leaveEvent.fulfilled, (state, action) => {
        const index = state.events.findIndex(e => e._id === action.payload._id);
        if (index !== -1) {
          state.events[index] = action.payload;
        }
        state.currentEvent = action.payload;
      })
      // Get popular events
      .addCase(getPopularEvents.fulfilled, (state, action) => {
        state.popularEvents = action.payload;
      })
      // Get category stats
      .addCase(getCategoryStats.fulfilled, (state, action) => {
        state.categoryStats = action.payload;
      });
  }
});

export const {
  setFilters,
  clearFilters,
  setUserLocation,
  clearError,
  addEventRealtime,
  updateEventRealtime,
  deleteEventRealtime
} = eventSlice.actions;

export default eventSlice.reducer;
