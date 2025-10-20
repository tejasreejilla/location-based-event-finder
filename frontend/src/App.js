import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { ThemeProvider, createTheme, CssBaseline } from '@mui/material';
import Navbar from './components/Layout/Navbar';
import SnackbarNotification from './components/Layout/SnackbarNotification';
import Login from './components/Auth/Login';
import Register from './components/Auth/Register';
import EventList from './components/Events/EventList';
import EventDetail from './components/Events/EventDetail';
import EventForm from './components/Events/EventForm';
import socketService from './utils/socket';
import {
  addEventRealtime,
  updateEventRealtime,
  deleteEventRealtime
} from './store/slices/eventSlice';
import { showSnackbar } from './store/slices/uiSlice';

const theme = createTheme({
  palette: {
    primary: {
      main: '#1976d2',
    },
    secondary: {
      main: '#dc004e',
    },
  },
  typography: {
    fontFamily: '"Roboto", "Helvetica", "Arial", sans-serif',
  },
});

function App() {
  const dispatch = useDispatch();

  useEffect(() => {
    // Connect to socket
    const socket = socketService.connect();

    // Listen for real-time event updates
    socketService.on('event:new', (event) => {
      dispatch(addEventRealtime(event));
      dispatch(showSnackbar({
        message: `New event: ${event.title}`,
        severity: 'info'
      }));
    });

    socketService.on('event:updated', (event) => {
      dispatch(updateEventRealtime(event));
    });

    socketService.on('event:deleted', (eventId) => {
      dispatch(deleteEventRealtime(eventId));
    });

    socketService.on('event:attendee:added', (data) => {
      // Refresh event if needed
      console.log('Attendee added:', data);
    });

    socketService.on('event:attendee:removed', (data) => {
      // Refresh event if needed
      console.log('Attendee removed:', data);
    });

    // Cleanup on unmount
    return () => {
      socketService.disconnect();
    };
  }, [dispatch]);

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Router>
        <Navbar />
        <Routes>
          <Route path="/" element={<EventList />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/events/create" element={<EventForm />} />
          <Route path="/events/:id" element={<EventDetail />} />
        </Routes>
        <SnackbarNotification />
      </Router>
    </ThemeProvider>
  );
}

export default App;
