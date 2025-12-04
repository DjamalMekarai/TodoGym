import React from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Box,
  Container,
  Typography,
  Button,
  Grid,
  Card,
  CardContent,
  CardActions,
  Stack,
  Chip,
  alpha,
  Paper,
  useTheme,
} from '@mui/material';
import {
  FitnessCenter,
  Restaurant,
  TrendingUp,
  Group,
  Psychology,
  Camera,
  CalendarMonth,
  Route,
  EmojiEvents,
  AutoAwesome,
  Security,
  Bolt,
  WorkspacePremium,
  Timeline,
} from '@mui/icons-material';
import { useThemeMode } from '../../context/ThemeContext';

const Home = () => {
  const navigate = useNavigate();
  const theme = useTheme();
  const { mode } = useThemeMode();

  const features = [
    {
      icon: <Psychology sx={{ fontSize: 40 }} />,
      title: 'AI Workout Generator',
      description: 'Get personalized workout plans powered by GPT-4 AI based on your goals, experience, and equipment.',
      color: '#FF6B35',
      badge: 'AI Powered',
    },
    {
      icon: <Camera sx={{ fontSize: 40 }} />,
      title: 'Form Correction',
      description: 'Real-time exercise form analysis using TensorFlow.js pose detection to prevent injuries.',
      color: '#004E89',
      badge: 'Computer Vision',
    },
    {
      icon: <Restaurant sx={{ fontSize: 40 }} />,
      title: 'Nutrition Tracking',
      description: 'Track calories, macros, meals, and water intake. Scan barcodes and get AI meal suggestions.',
      color: '#2ECC71',
      badge: 'Smart Tracking',
    },
    {
      icon: <TrendingUp sx={{ fontSize: 40 }} />,
      title: 'Progress Analytics',
      description: 'Visualize your fitness journey with advanced charts, weight tracking, and progress photos.',
      color: '#F39C12',
      badge: 'Data Driven',
    },
    {
      icon: <Group sx={{ fontSize: 40 }} />,
      title: 'Social Community',
      description: 'Share workouts, follow friends, like and comment on posts, build your fitness network.',
      color: '#3498DB',
      badge: 'Community',
    },
    {
      icon: <FitnessCenter sx={{ fontSize: 40 }} />,
      title: 'Exercise Library',
      description: '500+ exercises with detailed instructions, muscle groups, and difficulty levels.',
      color: '#E74C3C',
      badge: 'Comprehensive',
    },
    {
      icon: <CalendarMonth sx={{ fontSize: 40 }} />,
      title: 'Workout Calendar',
      description: 'Plan and schedule your workouts, set reminders, and track your consistency.',
      color: '#9B59B6',
      badge: 'Organized',
    },
    {
      icon: <Route sx={{ fontSize: 40 }} />,
      title: 'GPS Route Tracking',
      description: 'Track your runs, cycling routes, and outdoor activities with GPS mapping.',
      color: '#1ABC9C',
      badge: 'GPS Enabled',
    },
    {
      icon: <EmojiEvents sx={{ fontSize: 40 }} />,
      title: 'Goals & Habits',
      description: 'Set fitness goals, build healthy habits, track streaks, and celebrate milestones.',
      color: '#F1C40F',
      badge: 'Motivational',
    },
  ];

  const metrics = [
    { label: 'Active athletes', value: '120K+', sub: 'globally' },
    { label: 'AI workouts created', value: '4.8M', sub: 'sessions' },
    { label: 'Avg. progress', value: '63%', sub: 'faster results' },
    { label: 'Enterprise teams', value: '350+', sub: 'companies' },
  ];

  const trustBadges = [
    { icon: <Security />, title: 'Enterprise-grade security' },
    { icon: <Bolt />, title: 'Realtime AI insights' },
    { icon: <WorkspacePremium />, title: 'Certified coaches' },
    { icon: <Timeline />, title: 'Actionable analytics' },
  ];

  const partnerLogos = ['Fitbit', 'Under Armour', 'Nike', 'Adidas'];

  return (
    <Box sx={{ minHeight: '100vh', py: { xs: 6, md: 10 } }}>
      <Container maxWidth="lg">
        {/* Hero */}
        <Paper
          elevation={0}
          sx={{
            position: 'relative',
            overflow: 'hidden',
            borderRadius: 6,
            p: { xs: 4, md: 6 },
            mb: 8,
            background: theme.palette.gradient.primary,
            color: '#fff',
          }}
        >
          <Box
            sx={{
              position: 'absolute',
              inset: 0,
              background: 'radial-gradient(circle at 20% 20%, rgba(255,255,255,0.25), transparent 40%)',
            }}
          />
          <Stack spacing={3} sx={{ position: 'relative', zIndex: 1 }}>
            <Chip
              icon={<AutoAwesome />}
              label="AI-Powered Performance Cloud"
              sx={{
                width: 'fit-content',
                color: '#fff',
                backgroundColor: alpha('#fff', 0.15),
                backdropFilter: 'blur(8px)',
                fontWeight: 600,
              }}
            />
            <Typography variant="h2" sx={{ fontWeight: 800, maxWidth: 700 }}>
              Design your fittest life with enterprise-grade AI coaching
            </Typography>
            <Typography variant="h6" sx={{ maxWidth: 620, color: alpha('#fff', 0.9) }}>
              TodoGym Pro unifies workouts, nutrition, recovery, and community into one intelligent platform so teams and individuals can move faster, recover smarter, and perform better.
            </Typography>
            <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
              <Button
                variant="contained"
                size="large"
                onClick={() => navigate('/dashboard')}
                sx={{
                  px: 5,
                  borderRadius: 999,
                  fontSize: '1.05rem',
                  fontWeight: 700,
                  background: '#fff',
                  color: theme.palette.primary.main,
                  boxShadow: '0px 16px 40px rgba(255, 255, 255, 0.4), 0px 8px 16px rgba(255, 255, 255, 0.3)',
                  transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                  '&:hover': { 
                    color: theme.palette.primary.dark,
                    transform: 'translateY(-3px)',
                    boxShadow: '0px 20px 50px rgba(255, 255, 255, 0.5), 0px 12px 24px rgba(255, 255, 255, 0.4)',
                  },
                }}
              >
                Launch Control Center
              </Button>
              <Button
                variant="outlined"
                color="inherit"
                size="large"
                onClick={() => navigate('/login')}
                sx={{ 
                  borderRadius: 999, 
                  borderWidth: 2, 
                  fontWeight: 700, 
                  color: '#fff',
                  boxShadow: '0px 12px 30px rgba(255, 255, 255, 0.2)',
                  transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                  '&:hover': {
                    borderWidth: 2,
                    transform: 'translateY(-2px)',
                    boxShadow: '0px 16px 40px rgba(255, 255, 255, 0.3)',
                  },
                }}
              >
                Book live demo
              </Button>
            </Stack>
            <Grid container spacing={3} sx={{ mt: 1 }}>
              {metrics.map((metric) => (
                <Grid item xs={6} sm={3} key={metric.label}>
                  <Box>
                    <Typography variant="h4" fontWeight={800}>
                      {metric.value}
                    </Typography>
                    <Typography variant="body2" sx={{ textTransform: 'uppercase', letterSpacing: 1, color: alpha('#fff', 0.8) }}>
                      {metric.label}
                    </Typography>
                    <Typography variant="caption" sx={{ color: alpha('#fff', 0.65) }}>
                      {metric.sub}
                    </Typography>
                  </Box>
                </Grid>
              ))}
            </Grid>
          </Stack>
        </Paper>

        {/* Partners */}
        <Paper 
          sx={{ 
            borderRadius: 6, 
            p: 3, 
            mb: 8, 
            bgcolor: mode === 'dark' ? alpha(theme.palette.background.paper, 0.6) : '#fff',
            boxShadow: mode === 'dark' 
              ? '0 25px 60px rgba(0,0,0,0.3)' 
              : '0 25px 60px rgba(15,23,42,0.08)',
            backdropFilter: 'blur(10px)',
          }}
        >
          <Stack direction={{ xs: 'column', md: 'row' }} spacing={3} alignItems="center" justifyContent="space-between">
            <Typography variant="subtitle1" color="text.secondary">
              Trusted by performance teams at
            </Typography>
            <Stack direction="row" spacing={4} flexWrap="wrap" justifyContent="center">
              {partnerLogos.map((logo) => (
                <Typography 
                  key={logo} 
                  variant="h5" 
                  fontWeight={700} 
                  color={mode === 'dark' ? alpha('#fff', 0.5) : alpha('#0f172a', 0.5)}
                >
                  {logo}
                </Typography>
              ))}
            </Stack>
          </Stack>
        </Paper>

        {/* Trust badges */}
        <Grid container spacing={3} sx={{ mb: 6 }}>
          {trustBadges.map((badge) => (
            <Grid item xs={12} sm={6} md={3} key={badge.title}>
              <Paper 
                sx={{ 
                  p: 3, 
                  borderRadius: 4, 
                  textAlign: 'center', 
                  bgcolor: mode === 'dark' ? alpha(theme.palette.background.paper, 0.6) : '#fff',
                  boxShadow: mode === 'dark'
                    ? '0 18px 45px rgba(0,0,0,0.3)'
                    : '0 18px 45px rgba(15,23,42,0.08)',
                  backdropFilter: 'blur(10px)',
                  transition: 'transform 0.2s ease',
                  '&:hover': {
                    transform: 'translateY(-4px)',
                  },
                }}
              >
                <Box sx={{
                  width: 56,
                  height: 56,
                  borderRadius: 16,
                  mx: 'auto',
                  mb: 2,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  background: alpha(theme.palette.primary.main, 0.08),
                  color: theme.palette.primary.main,
                }}>
                  {badge.icon}
                </Box>
                <Typography fontWeight={600}>{badge.title}</Typography>
              </Paper>
            </Grid>
          ))}
        </Grid>

        {/* Features Grid */}
        <Typography
          variant="h3"
          sx={{
            textAlign: 'center',
            fontWeight: 700,
            mb: 2,
          }}
        >
          🚀 Enterprise Features
        </Typography>
        <Typography align="center" color="text.secondary" sx={{ mb: 6 }}>
          Modular building blocks that synchronize workouts, nutrition, recovery, accountability, and insights.
        </Typography>

        <Grid container spacing={4}>
          {features.map((feature, index) => (
            <Grid item xs={12} sm={6} md={4} key={index}>
              <Card
                sx={{
                  height: '100%',
                  borderRadius: 4,
                  bgcolor: mode === 'dark' ? alpha(theme.palette.background.paper, 0.6) : '#fff',
                  backdropFilter: 'blur(10px)',
                  transition: 'all 0.3s ease-in-out',
                  '&:hover': {
                    transform: 'translateY(-8px)',
                    boxShadow: mode === 'dark'
                      ? `0 12px 24px ${alpha(feature.color, 0.4)}`
                      : `0 12px 24px ${alpha(feature.color, 0.3)}`,
                  },
                }}
              >
                <CardContent sx={{ p: 3 }}>
                  <Box
                    sx={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      width: 80,
                      height: 80,
                      borderRadius: 3,
                      background: alpha(feature.color, 0.1),
                      color: feature.color,
                      mb: 2,
                    }}
                  >
                    {feature.icon}
                  </Box>

                  <Chip
                    label={feature.badge}
                    size="small"
                    sx={{
                      mb: 2,
                      background: alpha(feature.color, 0.1),
                      color: feature.color,
                      fontWeight: 600,
                    }}
                  />

                  <Typography variant="h6" gutterBottom fontWeight={700}>
                    {feature.title}
                  </Typography>

                  <Typography variant="body2" color="text.secondary" sx={{ lineHeight: 1.7 }}>
                    {feature.description}
                  </Typography>
                </CardContent>

                <CardActions sx={{ p: 3, pt: 0 }}>
                  <Button
                    size="small"
                    sx={{ color: feature.color, fontWeight: 600 }}
                    onClick={() => navigate('/dashboard')}
                  >
                    Learn More →
                  </Button>
                </CardActions>
              </Card>
            </Grid>
          ))}
        </Grid>

        {/* CTA Section */}
        <Paper
          elevation={0}
          sx={{
            mt: 10,
            p: { xs: 4, md: 8 },
            borderRadius: 6,
            position: 'relative',
            overflow: 'hidden',
            textAlign: 'center',
            background: mode === 'dark' 
              ? 'linear-gradient(135deg, #1A1A2E 0%, #0F0F1E 100%)'
              : 'linear-gradient(135deg, #0F1419 0%, #1A0E1F 100%)',
            color: '#fff',
          }}
        >
          <Box
            sx={{
              position: 'absolute',
              inset: 0,
              background: 'radial-gradient(circle at top right, rgba(255,107,53,0.25), transparent 50%), radial-gradient(circle at bottom left, rgba(0,78,137,0.2), transparent 50%)',
              zIndex: 0,
            }}
          />
          <Box sx={{ position: 'relative', zIndex: 1 }}>
            <Typography variant="h3" fontWeight={800} mb={2}>
              Ready to Transform Your Fitness?
            </Typography>
            <Typography variant="h6" mb={4} sx={{ opacity: 0.9, maxWidth: 700, mx: 'auto' }}>
              Join thousands of users achieving their fitness goals with AI-powered guidance
            </Typography>
            <Button
              variant="contained"
              size="large"
              onClick={() => navigate('/dashboard')}
              sx={{
                px: 6,
                py: 2,
                fontSize: '1.1rem',
                fontWeight: 700,
                borderRadius: 999,
                background: '#FFFFFF',
                color: theme.palette.primary.main,
                boxShadow: '0 12px 32px rgba(255,255,255,0.2)',
                transition: 'all 0.2s ease',
                '&:hover': {
                  background: '#F5F5F5',
                  transform: 'translateY(-2px)',
                  boxShadow: '0 16px 40px rgba(255,255,255,0.3)',
                },
              }}
            >
              Start Your Journey
            </Button>
          </Box>
        </Paper>
      </Container>
    </Box>
  );
};

export default Home;
