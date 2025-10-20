import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate, Link } from 'react-router-dom';
import {
  Container,
  Box,
  TextField,
  Button,
  Typography,
  Paper,
  Alert,
  CircularProgress,
  Grid,
  Divider,
  Chip,
  Stack
} from '@mui/material';
import MapIcon from '@mui/icons-material/Map';
import EventAvailableIcon from '@mui/icons-material/EventAvailable';
import PersonAddAlt1Icon from '@mui/icons-material/PersonAddAlt1';
import SecurityIcon from '@mui/icons-material/Security';
import { login, clearError } from '../../store/slices/authSlice';

const Login = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { loading, error, isAuthenticated } = useSelector((state) => state.auth);

  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });

  useEffect(() => {
    if (isAuthenticated) {
      navigate('/');
    }
    return () => {
      dispatch(clearError());
    };
  }, [isAuthenticated, navigate, dispatch]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch(login(formData));
  };

  return (
    <Box sx={{
      minHeight: 'calc(100vh - 64px)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      p: 2,
      background: 'linear-gradient(135deg, #f5f7ff 0%, #e6f0ff 100%)'
    }}>
      <Container maxWidth="md">
        <Paper elevation={4} sx={{ overflow: 'hidden', borderRadius: 3 }}>
          <Grid container>
            {/* Left: Login form */}
            <Grid item xs={12} md={6}>
              <Box sx={{ p: { xs: 3, md: 4 } }}>
                <Box sx={{ textAlign: 'center', mb: 2 }}>
                  <Typography variant="h4" component="h1" gutterBottom>
                    Welcome back
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Sign in to continue exploring events near you
                  </Typography>
                </Box>

                {error && (
                  <Alert severity="error" sx={{ mb: 2 }}>
                    {error}
                  </Alert>
                )}

                <form onSubmit={handleSubmit}>
                  <TextField
                    fullWidth
                    label="Email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    margin="normal"
                    required
                  />
                  
                  <TextField
                    fullWidth
                    label="Password"
                    name="password"
                    type="password"
                    value={formData.password}
                    onChange={handleChange}
                    margin="normal"
                    required
                  />

                  <Button
                    type="submit"
                    fullWidth
                    variant="contained"
                    size="large"
                    sx={{ mt: 3, mb: 2 }}
                    disabled={loading}
                  >
                    {loading ? <CircularProgress size={24} /> : 'Login'}
                  </Button>

                  <Box sx={{ textAlign: 'center' }}>
                    <Typography variant="body2">
                      Don't have an account?{' '}
                      <Link to="/register" style={{ textDecoration: 'none', color: '#1976d2' }}>
                        Register here
                      </Link>
                    </Typography>
                  </Box>
                </form>
              </Box>
            </Grid>

            {/* Right: Product details / website info */}
            <Grid item xs={12} md={6} sx={{
              background: 'linear-gradient(135deg, #1976d2 0%, #4dabf5 100%)',
              color: 'white'
            }}>
              <Box sx={{ p: { xs: 3, md: 4 } }}>
                <Typography variant="h4" sx={{ fontWeight: 700, mb: 1 }}>
                  Event Finder
                </Typography>
                <Typography variant="body1" sx={{ opacity: 0.9, mb: 3 }}>
                  Discover local events that match your interests. Browse on a map,
                  filter by category and distance, and join communities in real-time.
                </Typography>

                <Divider sx={{ borderColor: 'rgba(255,255,255,0.3)' }} />

                <Stack spacing={2} sx={{ mt: 3 }}>
                  <Stack direction="row" spacing={2} alignItems="center">
                    <MapIcon />
                    <Box>
                      <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>Map-first experience</Typography>
                      <Typography variant="body2" sx={{ opacity: 0.85 }}>
                        Explore events visually with an interactive map powered by OpenStreetMap.
                      </Typography>
                    </Box>
                  </Stack>

                  <Stack direction="row" spacing={2} alignItems="center">
                    <EventAvailableIcon />
                    <Box>
                      <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>Smart filtering</Typography>
                      <Typography variant="body2" sx={{ opacity: 0.85 }}>
                        Filter by category, status, and radius to find exactly what you want.
                      </Typography>
                    </Box>
                  </Stack>

                  <Stack direction="row" spacing={2} alignItems="center">
                    <PersonAddAlt1Icon />
                    <Box>
                      <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>Join & engage</Typography>
                      <Typography variant="body2" sx={{ opacity: 0.85 }}>
                        Join events, see who’s attending, and get updates in real time.
                      </Typography>
                    </Box>
                  </Stack>

                  <Stack direction="row" spacing={2} alignItems="center">
                    <SecurityIcon />
                    <Box>
                      <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>Privacy-friendly</Typography>
                      <Typography variant="body2" sx={{ opacity: 0.85 }}>
                        Your session is secured with tokens. Location usage is opt-in and editable.
                      </Typography>
                    </Box>
                  </Stack>
                </Stack>

                <Box sx={{ mt: 3 }}>
                  <Stack direction="row" spacing={1}>
                    <Chip label="Music" sx={{ bgcolor: 'rgba(255,255,255,0.15)', color: 'white' }} />
                    <Chip label="Sports" sx={{ bgcolor: 'rgba(255,255,255,0.15)', color: 'white' }} />
                    <Chip label="Tech" sx={{ bgcolor: 'rgba(255,255,255,0.15)', color: 'white' }} />
                    <Chip label="Art" sx={{ bgcolor: 'rgba(255,255,255,0.15)', color: 'white' }} />
                  </Stack>
                  <Typography variant="caption" sx={{ display: 'block', mt: 1, opacity: 0.8 }}>
                    Tip: New here? Head to Register and create your account in seconds.
                  </Typography>
                </Box>
              </Box>
            </Grid>
          </Grid>
        </Paper>
      </Container>
    </Box>
  );
};

export default Login;
