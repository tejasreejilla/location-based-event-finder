import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  Container,
  Grid,
  Box,
  Typography,
  CircularProgress,
  Alert,
  Pagination,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  TextField,
  Button,
  Paper,
  Chip
} from '@mui/material';
import FilterListIcon from '@mui/icons-material/FilterList';
import MyLocationIcon from '@mui/icons-material/MyLocation';
import { getEvents, setFilters, setUserLocation } from '../../store/slices/eventSlice';
import { showSnackbar } from '../../store/slices/uiSlice';
import { categoryColors } from '../../store/slices/eventSlice';
import EventCard from './EventCard';
import EventMap from './EventMap';

const EventList = () => {
  const dispatch = useDispatch();
  const { events, loading, error, filters, pagination } = useSelector((state) => state.events);
  const { mapView } = useSelector((state) => state.ui);

  const [localFilters, setLocalFilters] = useState({
    category: '',
    radius: 10000
  });

  const [showFilters, setShowFilters] = useState(false);

  useEffect(() => {
    fetchEvents();
  }, [filters.userLocation, pagination.page]);

  const fetchEvents = () => {
    const params = {
      page: pagination.page,
      limit: pagination.limit,
      ...filters,
      ...localFilters
    };

    if (filters.userLocation) {
      params.longitude = filters.userLocation.longitude;
      params.latitude = filters.userLocation.latitude;
      params.radius = localFilters.radius;
    }

    dispatch(getEvents(params));
  };

  const handleGetCurrentLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const location = {
            latitude: position.coords.latitude,
            longitude: position.coords.longitude
          };
          dispatch(setUserLocation(location));
          dispatch(showSnackbar({
            message: 'Location updated successfully',
            severity: 'success'
          }));
        },
        (error) => {
          dispatch(showSnackbar({
            message: 'Unable to get your location',
            severity: 'error'
          }));
        }
      );
    } else {
      dispatch(showSnackbar({
        message: 'Geolocation is not supported by your browser',
        severity: 'error'
      }));
    }
  };

  const handleFilterChange = (e) => {
    setLocalFilters({
      ...localFilters,
      [e.target.name]: e.target.value
    });
  };

  const handleApplyFilters = () => {
    dispatch(setFilters(localFilters));
    fetchEvents();
  };

  const handlePageChange = (event, value) => {
    dispatch(setFilters({ page: value }));
  };

  const categories = Object.keys(categoryColors);

  return (
    <Container maxWidth="xl" sx={{ mt: 4, mb: 4 }}>
      {/* Filters Section */}
      <Paper elevation={2} sx={{ p: 2, mb: 3 }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
          <Typography variant="h5">
            Discover Events Near You
          </Typography>
          <Box sx={{ display: 'flex', gap: 2 }}>
            <Button
              variant="outlined"
              startIcon={<MyLocationIcon />}
              onClick={handleGetCurrentLocation}
            >
              Use My Location
            </Button>
            <Button
              variant="outlined"
              startIcon={<FilterListIcon />}
              onClick={() => setShowFilters(!showFilters)}
            >
              Filters
            </Button>
          </Box>
        </Box>

        {showFilters && (
          <Grid container spacing={2} sx={{ mt: 1 }}>
            <Grid item xs={12} sm={4}>
              <FormControl fullWidth>
                <InputLabel>Category</InputLabel>
                <Select
                  name="category"
                  value={localFilters.category}
                  onChange={handleFilterChange}
                  label="Category"
                >
                  <MenuItem value="">All Categories</MenuItem>
                  {categories.map((cat) => (
                    <MenuItem key={cat} value={cat}>
                      <Box sx={{ display: 'flex', alignItems: 'center' }}>
                        <Box
                          sx={{
                            width: 16,
                            height: 16,
                            borderRadius: '50%',
                            backgroundColor: categoryColors[cat],
                            mr: 1
                          }}
                        />
                        {cat.charAt(0).toUpperCase() + cat.slice(1)}
                      </Box>
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Grid>

            <Grid item xs={12} sm={4}>
              <TextField
                fullWidth
                label="Search Radius (meters)"
                name="radius"
                type="number"
                value={localFilters.radius}
                onChange={handleFilterChange}
                InputProps={{ inputProps: { min: 1000, step: 1000 } }}
              />
            </Grid>

            <Grid item xs={12} sm={4}>
              <Button
                fullWidth
                variant="contained"
                onClick={handleApplyFilters}
                sx={{ height: '56px' }}
              >
                Apply Filters
              </Button>
            </Grid>
          </Grid>
        )}

        {filters.userLocation && (
          <Box sx={{ mt: 2 }}>
            <Chip
              label={`Showing events within ${localFilters.radius / 1000}km of your location`}
              color="primary"
              variant="outlined"
            />
          </Box>
        )}
      </Paper>

      {/* Map View */}
      {mapView && (
        <Box sx={{ mb: 3 }}>
          <EventMap />
        </Box>
      )}

      {/* Loading State */}
      {loading && (
        <Box sx={{ display: 'flex', justifyContent: 'center', p: 4 }}>
          <CircularProgress />
        </Box>
      )}

      {/* Error State */}
      {error && (
        <Alert severity="error" sx={{ mb: 3 }}>
          {error}
        </Alert>
      )}

      {/* Events Grid */}
      {!loading && events.length > 0 && (
        <>
          <Grid container spacing={3}>
            {events.map((event) => (
              <Grid item xs={12} sm={6} md={4} key={event._id}>
                <EventCard event={event} />
              </Grid>
            ))}
          </Grid>

          {/* Pagination */}
          {pagination.pages > 1 && (
            <Box sx={{ display: 'flex', justifyContent: 'center', mt: 4 }}>
              <Pagination
                count={pagination.pages}
                page={pagination.page}
                onChange={handlePageChange}
                color="primary"
                size="large"
              />
            </Box>
          )}
        </>
      )}

      {/* No Events State */}
      {!loading && events.length === 0 && (
        <Box sx={{ textAlign: 'center', py: 8 }}>
          <Typography variant="h6" color="text.secondary">
            No events found. Try adjusting your filters or location.
          </Typography>
        </Box>
      )}
    </Container>
  );
};

export default EventList;
