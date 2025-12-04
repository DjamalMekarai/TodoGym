import React, { useState } from 'react';
import {
  Container,
  Box,
  Typography,
  Card,
  CardContent,
  Grid,
  Button,
  Stack,
  Chip,
  alpha,
  Paper,
  LinearProgress,
  Avatar,
  IconButton,
  useTheme,
} from '@mui/material';
import {
  TrendingUp,
  FitnessCenter,
  CalendarMonth,
  MonitorWeight,
  Photo,
  Add,
  TrendingDown,
  Remove,
  EmojiEvents,
} from '@mui/icons-material';
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  Area,
  AreaChart,
} from 'recharts';
import { useThemeMode } from '../../context/ThemeContext';

const Progress = () => {
  const [weight, setWeight] = useState(75);
  const [weeklyWorkouts, setWeeklyWorkouts] = useState(5);
  const theme = useTheme();
  const { mode } = useThemeMode();

  // Mock data for charts
  const weightData = [
    { date: 'Jan 1', weight: 80 },
    { date: 'Jan 8', weight: 79 },
    { date: 'Jan 15', weight: 78 },
    { date: 'Jan 22', weight: 77 },
    { date: 'Jan 29', weight: 76 },
    { date: 'Feb 5', weight: 75 },
  ];

  const workoutData = [
    { day: 'Mon', workouts: 1, calories: 350 },
    { day: 'Tue', workouts: 1, calories: 420 },
    { day: 'Wed', workouts: 0, calories: 0 },
    { day: 'Thu', workouts: 1, calories: 380 },
    { day: 'Fri', workouts: 1, calories: 450 },
    { day: 'Sat', workouts: 1, calories: 500 },
    { day: 'Sun', workouts: 0, calories: 0 },
  ];

  const muscleGroupData = [
    { group: 'Chest', workouts: 8 },
    { group: 'Back', workouts: 10 },
    { group: 'Legs', workouts: 12 },
    { group: 'Shoulders', workouts: 6 },
    { group: 'Arms', workouts: 9 },
    { group: 'Core', workouts: 7 },
  ];

  const stats = [
    {
      label: 'Total Workouts',
      value: '156',
      change: '+12%',
      icon: <FitnessCenter />,
      color: '#FF6B35',
    },
    {
      label: 'Weight Lost',
      value: '5 kg',
      change: '-6.3%',
      icon: <MonitorWeight />,
      color: '#2ECC71',
    },
    {
      label: 'Current Streak',
      value: '14 days',
      change: 'Personal best!',
      icon: <EmojiEvents />,
      color: '#F1C40F',
    },
    {
      label: 'This Week',
      value: weeklyWorkouts,
      change: '+2 from last week',
      icon: <CalendarMonth />,
      color: '#3498DB',
    },
  ];

  const goals = [
    { name: 'Lose 10kg', current: 5, target: 10, color: '#2ECC71' },
    { name: 'Workout 100 times', current: 75, target: 100, color: '#FF6B35' },
    { name: 'Run 50km', current: 32, target: 50, color: '#3498DB' },
  ];

  return (
    <Box sx={{ minHeight: '100vh', py: 4 }}>
      <Container maxWidth="lg">
        {/* Header */}
        <Box sx={{ mb: 4, textAlign: 'center' }}>
          <Chip icon={<TrendingUp />} label="Analytics" color="warning" sx={{ mb: 2 }} />
          <Typography variant="h3" fontWeight={700} gutterBottom>
            📈 Progress Tracker
          </Typography>
          <Typography variant="h6" color="text.secondary">
            Visualize your fitness journey and achievements
          </Typography>
        </Box>

        {/* Stats Grid */}
        <Grid container spacing={3} sx={{ mb: 4 }}>
          {stats.map((stat, index) => (
            <Grid item xs={12} sm={6} md={3} key={index}>
              <Card
                sx={{
                  borderRadius: 3,
                  height: '100%',
                  transition: 'transform 0.2s',
                  '&:hover': { transform: 'translateY(-4px)' },
                }}
              >
                <CardContent>
                  <Box
                    sx={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      width: 60,
                      height: 60,
                      borderRadius: 2,
                      bgcolor: alpha(stat.color, 0.1),
                      color: stat.color,
                      mb: 2,
                    }}
                  >
                    {stat.icon}
                  </Box>
                  <Typography variant="body2" color="text.secondary" gutterBottom>
                    {stat.label}
                  </Typography>
                  <Typography variant="h4" fontWeight={700}>
                    {stat.value}
                  </Typography>
                  <Chip
                    label={stat.change}
                    size="small"
                    sx={{
                      mt: 1,
                      bgcolor: alpha(stat.color, 0.1),
                      color: stat.color,
                      fontWeight: 600,
                    }}
                  />
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>

        <Grid container spacing={4}>
          {/* Weight Progress Chart */}
          <Grid item xs={12} md={8}>
            <Card sx={{ borderRadius: 3 }}>
              <CardContent sx={{ p: 4 }}>
                <Typography variant="h5" fontWeight={600} gutterBottom>
                  Weight Progress
                </Typography>
                <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
                  Your weight journey over time
                </Typography>
                <ResponsiveContainer width="100%" height={300}>
                  <AreaChart data={weightData}>
                    <defs>
                      <linearGradient id="colorWeight" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#2ECC71" stopOpacity={0.3} />
                        <stop offset="95%" stopColor="#2ECC71" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="date" />
                    <YAxis domain={[70, 85]} />
                    <Tooltip />
                    <Area
                      type="monotone"
                      dataKey="weight"
                      stroke="#2ECC71"
                      strokeWidth={3}
                      fillOpacity={1}
                      fill="url(#colorWeight)"
                    />
                  </AreaChart>
                </ResponsiveContainer>

                {/* Quick Actions */}
                <Stack direction="row" spacing={2} sx={{ mt: 3 }}>
                  <Button
                    variant="outlined"
                    startIcon={<Remove />}
                    onClick={() => setWeight(weight - 0.5)}
                    size="small"
                  >
                    -0.5kg
                  </Button>
                  <Typography variant="h6" fontWeight={600} sx={{ flexGrow: 1, textAlign: 'center' }}>
                    Current: {weight} kg
                  </Typography>
                  <Button
                    variant="outlined"
                    startIcon={<Add />}
                    onClick={() => setWeight(weight + 0.5)}
                    size="small"
                  >
                    +0.5kg
                  </Button>
                </Stack>
              </CardContent>
            </Card>
          </Grid>

          {/* Goals */}
          <Grid item xs={12} md={4}>
            <Card sx={{ borderRadius: 3 }}>
              <CardContent sx={{ p: 4 }}>
                <Typography variant="h5" fontWeight={600} gutterBottom>
                  Goals
                </Typography>
                <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
                  Track your fitness goals
                </Typography>

                <Stack spacing={3}>
                  {goals.map((goal, index) => (
                    <Box key={index}>
                      <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                        <Typography variant="body2" fontWeight={600}>
                          {goal.name}
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                          {goal.current}/{goal.target}
                        </Typography>
                      </Box>
                      <LinearProgress
                        variant="determinate"
                        value={(goal.current / goal.target) * 100}
                        sx={{
                          height: 8,
                          borderRadius: 4,
                          bgcolor: alpha(goal.color, 0.1),
                          '& .MuiLinearProgress-bar': {
                            bgcolor: goal.color,
                            borderRadius: 4,
                          },
                        }}
                      />
                    </Box>
                  ))}
                </Stack>

                <Button
                  variant="contained"
                  fullWidth
                  startIcon={<Add />}
                  sx={{
                    mt: 3,
                    background: 'linear-gradient(45deg, #FF6B35 30%, #FF8F66 90%)',
                  }}
                >
                  Add New Goal
                </Button>
              </CardContent>
            </Card>
          </Grid>

          {/* Weekly Activity */}
          <Grid item xs={12} md={6}>
            <Card sx={{ borderRadius: 3 }}>
              <CardContent sx={{ p: 4 }}>
                <Typography variant="h5" fontWeight={600} gutterBottom>
                  Weekly Activity
                </Typography>
                <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
                  Workouts and calories burned this week
                </Typography>
                <ResponsiveContainer width="100%" height={250}>
                  <BarChart data={workoutData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="day" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Bar dataKey="workouts" fill="#FF6B35" name="Workouts" />
                    <Bar dataKey="calories" fill="#2ECC71" name="Calories" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </Grid>

          {/* Muscle Group Distribution */}
          <Grid item xs={12} md={6}>
            <Card sx={{ borderRadius: 3 }}>
              <CardContent sx={{ p: 4 }}>
                <Typography variant="h5" fontWeight={600} gutterBottom>
                  Muscle Group Focus
                </Typography>
                <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
                  Distribution of workouts by muscle group
                </Typography>
                <ResponsiveContainer width="100%" height={250}>
                  <BarChart data={muscleGroupData} layout="vertical">
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis type="number" />
                    <YAxis type="category" dataKey="group" width={80} />
                    <Tooltip />
                    <Bar dataKey="workouts" fill="#3498DB" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </Grid>

          {/* Progress Photos */}
          <Grid item xs={12}>
            <Card sx={{ borderRadius: 3 }}>
              <CardContent sx={{ p: 4 }}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
                  <Box>
                    <Typography variant="h5" fontWeight={600} gutterBottom>
                      Progress Photos
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      Track your transformation visually
                    </Typography>
                  </Box>
                  <Button variant="contained" startIcon={<Photo />}>
                    Upload Photo
                  </Button>
                </Box>

                <Grid container spacing={2}>
                  {[1, 2, 3, 4].map((photo) => (
                    <Grid item xs={6} sm={3} key={photo}>
                      <Paper
                        sx={{
                          borderRadius: 2,
                          overflow: 'hidden',
                          position: 'relative',
                          paddingTop: '133%',
                          bgcolor: alpha('#E0E0E0', 0.3),
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                        }}
                      >
                        <Box
                          sx={{
                            position: 'absolute',
                            top: 0,
                            left: 0,
                            right: 0,
                            bottom: 0,
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            flexDirection: 'column',
                          }}
                        >
                          <Photo sx={{ fontSize: 60, color: alpha('#000', 0.2), mb: 1 }} />
                          <Typography variant="caption" color="text.secondary">
                            Week {photo * 2}
                          </Typography>
                        </Box>
                      </Paper>
                    </Grid>
                  ))}
                </Grid>
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
};

export default Progress;
