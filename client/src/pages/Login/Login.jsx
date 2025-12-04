import React, { useState } from 'react';
import { useMutation } from '@apollo/client';
import { LOGIN_USER } from '../../graphql/mutations/userMutations';
import { useNavigate, Link } from 'react-router-dom';
import {
  Box,
  Container,
  Card,
  CardContent,
  TextField,
  Button,
  Typography,
  Stack,
  Divider,
  IconButton,
  InputAdornment,
  Alert,
  Chip,
  alpha,
} from '@mui/material';
import {
  Visibility,
  VisibilityOff,
  FitnessCenter,
  Google,
  Facebook,
  Email,
  Lock,
  AutoAwesome,
} from '@mui/icons-material';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();

  const [login, { loading, error }] = useMutation(LOGIN_USER, {
    onCompleted: (data) => {
      localStorage.setItem('token', data.login.token);
      navigate('/dashboard');
    },
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    login({ variables: { email, password } });
  };

  return (
    <Box
      sx={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        background: `linear-gradient(135deg, ${alpha('#FF6B35', 0.1)} 0%, ${alpha('#004E89', 0.1)} 100%)`,
        py: 4,
      }}
    >
      <Container maxWidth="sm">
        <Card
          sx={{
            borderRadius: 4,
            boxShadow: '0 8px 32px rgba(0,0,0,0.1)',
            overflow: 'hidden',
          }}
        >
          {/* Header */}
          <Box
            sx={{
              background: 'linear-gradient(135deg, #FF6B35 0%, #004E89 100%)',
              color: '#FFFFFF',
              p: 4,
              textAlign: 'center',
            }}
          >
            <FitnessCenter sx={{ fontSize: 60, mb: 2 }} />
            <Typography variant="h4" fontWeight={700} gutterBottom>
              Welcome Back
            </Typography>
            <Typography variant="body1" sx={{ opacity: 0.9 }}>
              Sign in to continue your fitness journey
            </Typography>
          </Box>

          <CardContent sx={{ p: 4 }}>
            {/* Social Login */}
            <Stack spacing={2} sx={{ mb: 3 }}>
              <Button
                variant="outlined"
                fullWidth
                size="large"
                startIcon={<Google />}
                sx={{
                  py: 1.5,
                  borderRadius: 2,
                  textTransform: 'none',
                  fontSize: '1rem',
                }}
              >
                Continue with Google
              </Button>
              <Button
                variant="outlined"
                fullWidth
                size="large"
                startIcon={<Facebook />}
                sx={{
                  py: 1.5,
                  borderRadius: 2,
                  textTransform: 'none',
                  fontSize: '1rem',
                }}
              >
                Continue with Facebook
              </Button>
            </Stack>

            <Divider sx={{ my: 3 }}>
              <Chip label="OR" size="small" />
            </Divider>

            {/* Login Form */}
            <form onSubmit={handleSubmit}>
              <Stack spacing={3}>
                <TextField
                  fullWidth
                  label="Email Address"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <Email color="action" />
                      </InputAdornment>
                    ),
                  }}
                  sx={{
                    '& .MuiOutlinedInput-root': {
                      borderRadius: 2,
                    },
                  }}
                />

                <TextField
                  fullWidth
                  label="Password"
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <Lock color="action" />
                      </InputAdornment>
                    ),
                    endAdornment: (
                      <InputAdornment position="end">
                        <IconButton
                          onClick={() => setShowPassword(!showPassword)}
                          edge="end"
                        >
                          {showPassword ? <VisibilityOff /> : <Visibility />}
                        </IconButton>
                      </InputAdornment>
                    ),
                  }}
                  sx={{
                    '& .MuiOutlinedInput-root': {
                      borderRadius: 2,
                    },
                  }}
                />

                {error && (
                  <Alert severity="error" sx={{ borderRadius: 2 }}>
                    {error.message}
                  </Alert>
                )}

                <Button
                  type="submit"
                  variant="contained"
                  fullWidth
                  size="large"
                  disabled={loading}
                  sx={{
                    py: 1.5,
                    borderRadius: 2,
                    fontSize: '1.1rem',
                    background: 'linear-gradient(45deg, #FF6B35 30%, #FF8F66 90%)',
                    boxShadow: '0 4px 20px rgba(255, 107, 53, 0.4)',
                    '&:hover': {
                      background: 'linear-gradient(45deg, #FF5520 30%, #FF7B51 90%)',
                      boxShadow: '0 6px 25px rgba(255, 107, 53, 0.5)',
                    },
                  }}
                >
                  {loading ? 'Signing In...' : 'Sign In'}
                </Button>
              </Stack>
            </form>

            {/* Footer Links */}
            <Stack spacing={2} sx={{ mt: 3 }}>
              <Box sx={{ textAlign: 'center' }}>
                <Button
                  component={Link}
                  to="/forgot-password"
                  sx={{ textTransform: 'none' }}
                >
                  Forgot Password?
                </Button>
              </Box>

              <Divider />

              <Box sx={{ textAlign: 'center' }}>
                <Typography variant="body2" color="text.secondary">
                  Don't have an account?{' '}
                  <Button
                    component={Link}
                    to="/register"
                    sx={{
                      textTransform: 'none',
                      fontWeight: 600,
                      color: '#FF6B35',
                    }}
                  >
                    Sign Up Free
                  </Button>
                </Typography>
              </Box>

              <Box sx={{ textAlign: 'center', mt: 2 }}>
                <Chip
                  icon={<AutoAwesome />}
                  label="AI-Powered Fitness Platform"
                  size="small"
                  sx={{
                    bgcolor: alpha('#FF6B35', 0.1),
                    color: '#FF6B35',
                  }}
                />
              </Box>
            </Stack>
          </CardContent>
        </Card>

        {/* Quick Demo Access */}
        <Card sx={{ mt: 3, borderRadius: 2, bgcolor: alpha('#FFE5DC', 0.5) }}>
          <CardContent sx={{ textAlign: 'center', py: 2 }}>
            <Typography variant="body2" color="text.secondary" gutterBottom>
              Want to try it out first?
            </Typography>
            <Button
              variant="text"
              onClick={() => navigate('/dashboard')}
              sx={{ textTransform: 'none', fontWeight: 600, color: '#FF6B35' }}
            >
              Continue as Guest →
            </Button>
          </CardContent>
        </Card>
      </Container>
    </Box>
  );
};

export default Login;
