import React, { useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import {
  Container,
  Box,
  Typography,
  Paper,
  Button,
  Chip,
  Grid,
  Avatar,
  Divider,
  CircularProgress,
  Alert
} from '@mui/material';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import EventIcon from '@mui/icons-material/Event';
import PeopleIcon from '@mui/icons-material/People';
import PersonIcon from '@mui/icons-material/Person';
import AttachMoneyIcon from '@mui/icons-material/AttachMoney';
import VisibilityIcon from '@mui/icons-material/Visibility';
import { GoogleMap, useJsApiLoader, Marker } from '@react-google-maps/api';
import {
  getEvent,
  joinEvent,
  leaveEvent,
  deleteEvent
} from '../../store/slices/eventSlice';
import { showSnackbar } from '../../store/slices/uiSlice';
import { categoryColors } from '../../store/slices/eventSlice';

const mapContainerStyle = {
  width: '100%',
  height: '300px'
};

const EventDetail = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  
  const { currentEvent: event, loading, error } = useSelector((state) => state.events);
  const { user, isAuthenticated } = useSelector((state) => state.auth);

  const { isLoaded } = useJsApiLoader({
    googleMapsApiKey: process.env.REACT_APP_GOOGLE_MAPS_API_KEY || ''
  });

  useEffect(() => {
    dispatch(getEvent(id));
  }, [dispatch, id]);

  const handleJoinEvent = async () => {
    if (!isAuthenticated) {
      dispatch(showSnackbar({
        message: 'Please login to join events',
        severity: 'warning'
      }));
      navigate('/login');
      return;
    }

    try {
      await dispatch(joinEvent(id)).unwrap();
      dispatch(showSnackbar({
        message: 'Successfully joined the event!',
        severity: 'success'
      }));
    } catch (err) {
      dispatch(showSnackbar({
        message: err || 'Failed to join event',
        severity: 'error'
      }));
    }
  };

  const handleLeaveEvent = async () => {
    try {
      await dispatch(leaveEvent(id)).unwrap();
      dispatch(showSnackbar({
        message: 'You have left the event',
        severity: 'info'
      }));
    } catch (err) {
      dispatch(showSnackbar({
        message: err || 'Failed to leave event',
        severity: 'error'
      }));
    }
  };

  const handleDeleteEvent = async () => {
    if (window.confirm('Are you sure you want to delete this event?')) {
      try {
        await dispatch(deleteEvent(id)).unwrap();
        dispatch(showSnackbar({
          message: 'Event deleted successfully',
          severity: 'success'
        }));
        navigate('/');
      } catch (err) {
        dispatch(showSnackbar({
          message: err || 'Failed to delete event',
          severity: 'error'
        }));
      }
    }
  };

  if (loading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', p: 4 }}>
        <CircularProgress />
      </Box>
    );
  }

  if (error || !event) {
    return (
      <Container maxWidth="md" sx={{ mt: 4 }}>
        <Alert severity="error">
          {error || 'Event not found'}
        </Alert>
      </Container>
    );
  }

  const isOrganizer = user && event.organizer._id === user.id;
  const isAttendee = user && event.attendees.some(a => a._id === user.id || a === user.id);
  const isFull = event.maxAttendees && event.attendees.length >= event.maxAttendees;

  const [lng, lat] = event.location.coordinates;

  return (
    <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
      <Paper elevation={3} sx={{ p: 4 }}>
        {/* Header */}
        <Box sx={{ mb: 3 }}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', mb: 2 }}>
            <Typography variant="h3" component="h1">
              {event.title}
            </Typography>
            <Chip
              label={event.category}
              sx={{
                backgroundColor: categoryColors[event.category],
                color: 'white',
                fontSize: '1rem',
                px: 2,
                py: 3
              }}
            />
          </Box>

          <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
            <Chip label={event.status} color="primary" variant="outlined" />
            {event.price > 0 && (
              <Chip
                icon={<AttachMoneyIcon />}
                label={`$${event.price}`}
                color="success"
              />
            )}
            {event.price === 0 && <Chip label="Free" color="success" />}
          </Box>
        </Box>

        <Divider sx={{ mb: 3 }} />

        {/* Event Info Grid */}
        <Grid container spacing={3} sx={{ mb: 3 }}>
          <Grid item xs={12} md={6}>
            <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
              <EventIcon sx={{ mr: 1, color: 'primary.main' }} />
              <Box>
                <Typography variant="body2" color="text.secondary">
                  Start Date
                </Typography>
                <Typography variant="body1">
                  {new Date(event.date).toLocaleString()}
                </Typography>
              </Box>
            </Box>

            {event.endDate && (
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                <EventIcon sx={{ mr: 1, color: 'primary.main' }} />
                <Box>
                  <Typography variant="body2" color="text.secondary">
                    End Date
                  </Typography>
                  <Typography variant="body1">
                    {new Date(event.endDate).toLocaleString()}
                  </Typography>
                </Box>
              </Box>
            )}

            <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
              <PersonIcon sx={{ mr: 1, color: 'primary.main' }} />
              <Box>
                <Typography variant="body2" color="text.secondary">
                  Organizer
                </Typography>
                <Typography variant="body1">
                  {event.organizer.name}
                </Typography>
              </Box>
            </Box>
          </Grid>

          <Grid item xs={12} md={6}>
            <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
              <PeopleIcon sx={{ mr: 1, color: 'primary.main' }} />
              <Box>
                <Typography variant="body2" color="text.secondary">
                  Attendees
                </Typography>
                <Typography variant="body1">
                  {event.attendees.length}
                  {event.maxAttendees && ` / ${event.maxAttendees}`}
                </Typography>
              </Box>
            </Box>

            <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
              <VisibilityIcon sx={{ mr: 1, color: 'primary.main' }} />
              <Box>
                <Typography variant="body2" color="text.secondary">
                  Views
                </Typography>
                <Typography variant="body1">{event.views}</Typography>
              </Box>
            </Box>

            <Box sx={{ display: 'flex', alignItems: 'start', mb: 2 }}>
              <LocationOnIcon sx={{ mr: 1, color: 'primary.main' }} />
              <Box>
                <Typography variant="body2" color="text.secondary">
                  Location
                </Typography>
                <Typography variant="body1">{event.location.address}</Typography>
              </Box>
            </Box>
          </Grid>
        </Grid>

        <Divider sx={{ mb: 3 }} />

        {/* Description */}
        <Box sx={{ mb: 3 }}>
          <Typography variant="h5" gutterBottom>
            About This Event
          </Typography>
          <Typography variant="body1" paragraph>
            {event.description}
          </Typography>
        </Box>

        {/* Tags */}
        {event.tags && event.tags.length > 0 && (
          <Box sx={{ mb: 3 }}>
            <Typography variant="h6" gutterBottom>
              Tags
            </Typography>
            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
              {event.tags.map((tag) => (
                <Chip key={tag} label={tag} variant="outlined" />
              ))}
            </Box>
          </Box>
        )}

        {/* Map */}
        {isLoaded && (
          <Box sx={{ mb: 3 }}>
            <Typography variant="h6" gutterBottom>
              Event Location
            </Typography>
            <GoogleMap
              mapContainerStyle={mapContainerStyle}
              center={{ lat, lng }}
              zoom={15}
            >
              <Marker position={{ lat, lng }} />
            </GoogleMap>
          </Box>
        )}

        {/* Action Buttons */}
        <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>
          {isOrganizer ? (
            <>
              <Button
                variant="outlined"
                color="primary"
                onClick={() => navigate(`/events/${id}/edit`)}
              >
                Edit Event
              </Button>
              <Button
                variant="outlined"
                color="error"
                onClick={handleDeleteEvent}
              >
                Delete Event
              </Button>
            </>
          ) : (
            <>
              {isAttendee ? (
                <Button
                  variant="outlined"
                  color="warning"
                  onClick={handleLeaveEvent}
                >
                  Leave Event
                </Button>
              ) : (
                <Button
                  variant="contained"
                  color="primary"
                  onClick={handleJoinEvent}
                  disabled={isFull}
                >
                  {isFull ? 'Event Full' : 'Join Event'}
                </Button>
              )}
            </>
          )}
          <Button variant="outlined" onClick={() => navigate('/')}>
            Back to Events
          </Button>
        </Box>
      </Paper>
    </Container>
  );
};

export default EventDetail;
