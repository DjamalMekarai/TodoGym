import React, { useState } from 'react';
import {
  Container,
  Box,
  Typography,
  Card,
  CardContent,
  Grid,
  TextField,
  Button,
  MenuItem,
  Select,
  FormControl,
  InputLabel,
  Chip,
  Stack,
  CircularProgress,
  Alert,
  alpha,
  Paper,
  Divider,
} from '@mui/material';
import {
  Psychology,
  FitnessCenter,
  AutoAwesome,
  CheckCircle,
  Timer,
  TrendingUp,
} from '@mui/icons-material';

const AITrainer = () => {
  const [loading, setLoading] = useState(false);
  const [workoutPlan, setWorkoutPlan] = useState(null);
  const [error, setError] = useState(null);
  
  const [formData, setFormData] = useState({
    fitnessGoal: '',
    experienceLevel: '',
    workoutsPerWeek: '',
    workoutDuration: '',
    equipment: '',
    focusArea: '',
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const generateWorkout = async () => {
    setLoading(true);
    setError(null);
    
    try {
      // Simulate AI workout generation (replace with actual API call)
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      const mockPlan = {
        title: `${formData.fitnessGoal} - ${formData.experienceLevel} Level`,
        description: 'AI-generated personalized workout plan based on your goals and preferences',
        weeks: [
          {
            weekNumber: 1,
            focus: 'Foundation Building',
            workouts: [
              {
                day: 'Monday',
                name: 'Upper Body Strength',
                exercises: [
                  { name: 'Push-ups', sets: 3, reps: 12, rest: '60s' },
                  { name: 'Dumbbell Rows', sets: 3, reps: 10, rest: '60s' },
                  { name: 'Shoulder Press', sets: 3, reps: 10, rest: '60s' },
                  { name: 'Bicep Curls', sets: 3, reps: 12, rest: '45s' },
                ],
              },
              {
                day: 'Wednesday',
                name: 'Lower Body Power',
                exercises: [
                  { name: 'Squats', sets: 4, reps: 12, rest: '90s' },
                  { name: 'Lunges', sets: 3, reps: 10, rest: '60s' },
                  { name: 'Leg Press', sets: 3, reps: 12, rest: '60s' },
                  { name: 'Calf Raises', sets: 3, reps: 15, rest: '45s' },
                ],
              },
              {
                day: 'Friday',
                name: 'Full Body Circuit',
                exercises: [
                  { name: 'Burpees', sets: 3, reps: 10, rest: '60s' },
                  { name: 'Mountain Climbers', sets: 3, reps: 20, rest: '45s' },
                  { name: 'Plank', sets: 3, reps: '60s', rest: '60s' },
                  { name: 'Jump Squats', sets: 3, reps: 12, rest: '60s' },
                ],
              },
            ],
          },
        ],
      };
      
      setWorkoutPlan(mockPlan);
    } catch (err) {
      setError('Failed to generate workout plan. Please try again.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box sx={{ minHeight: '100vh', py: 4 }}>
      <Container maxWidth="lg">
        {/* Header */}
        <Box sx={{ mb: 4, textAlign: 'center' }}>
          <Chip
            icon={<Psychology />}
            label="AI Powered"
            color="primary"
            sx={{ mb: 2 }}
          />
          <Typography variant="h3" fontWeight={700} gutterBottom>
            🤖 AI Workout Generator
          </Typography>
          <Typography variant="h6" color="text.secondary">
            Get personalized workout plans powered by artificial intelligence
          </Typography>
        </Box>

        <Grid container spacing={4}>
          {/* Input Form */}
          <Grid item xs={12} md={5}>
            <Card sx={{ borderRadius: 3, height: '100%' }}>
              <CardContent sx={{ p: 4 }}>
                <Typography variant="h5" fontWeight={600} gutterBottom>
                  Your Fitness Profile
                </Typography>
                <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
                  Tell us about your goals and preferences
                </Typography>

                <Stack spacing={3}>
                  <FormControl fullWidth>
                    <InputLabel>Fitness Goal</InputLabel>
                    <Select
                      name="fitnessGoal"
                      value={formData.fitnessGoal}
                      onChange={handleChange}
                      label="Fitness Goal"
                    >
                      <MenuItem value="Weight Loss">Weight Loss</MenuItem>
                      <MenuItem value="Muscle Gain">Muscle Gain</MenuItem>
                      <MenuItem value="General Fitness">General Fitness</MenuItem>
                      <MenuItem value="Strength Training">Strength Training</MenuItem>
                      <MenuItem value="Endurance">Endurance</MenuItem>
                    </Select>
                  </FormControl>

                  <FormControl fullWidth>
                    <InputLabel>Experience Level</InputLabel>
                    <Select
                      name="experienceLevel"
                      value={formData.experienceLevel}
                      onChange={handleChange}
                      label="Experience Level"
                    >
                      <MenuItem value="Beginner">Beginner</MenuItem>
                      <MenuItem value="Intermediate">Intermediate</MenuItem>
                      <MenuItem value="Advanced">Advanced</MenuItem>
                    </Select>
                  </FormControl>

                  <FormControl fullWidth>
                    <InputLabel>Workouts Per Week</InputLabel>
                    <Select
                      name="workoutsPerWeek"
                      value={formData.workoutsPerWeek}
                      onChange={handleChange}
                      label="Workouts Per Week"
                    >
                      <MenuItem value="3">3 days</MenuItem>
                      <MenuItem value="4">4 days</MenuItem>
                      <MenuItem value="5">5 days</MenuItem>
                      <MenuItem value="6">6 days</MenuItem>
                    </Select>
                  </FormControl>

                  <FormControl fullWidth>
                    <InputLabel>Workout Duration</InputLabel>
                    <Select
                      name="workoutDuration"
                      value={formData.workoutDuration}
                      onChange={handleChange}
                      label="Workout Duration"
                    >
                      <MenuItem value="30">30 minutes</MenuItem>
                      <MenuItem value="45">45 minutes</MenuItem>
                      <MenuItem value="60">60 minutes</MenuItem>
                      <MenuItem value="90">90 minutes</MenuItem>
                    </Select>
                  </FormControl>

                  <FormControl fullWidth>
                    <InputLabel>Available Equipment</InputLabel>
                    <Select
                      name="equipment"
                      value={formData.equipment}
                      onChange={handleChange}
                      label="Available Equipment"
                    >
                      <MenuItem value="Full Gym">Full Gym Access</MenuItem>
                      <MenuItem value="Dumbbells">Dumbbells Only</MenuItem>
                      <MenuItem value="Bodyweight">Bodyweight Only</MenuItem>
                      <MenuItem value="Home Setup">Basic Home Setup</MenuItem>
                    </Select>
                  </FormControl>

                  <FormControl fullWidth>
                    <InputLabel>Focus Area</InputLabel>
                    <Select
                      name="focusArea"
                      value={formData.focusArea}
                      onChange={handleChange}
                      label="Focus Area"
                    >
                      <MenuItem value="Full Body">Full Body</MenuItem>
                      <MenuItem value="Upper Body">Upper Body</MenuItem>
                      <MenuItem value="Lower Body">Lower Body</MenuItem>
                      <MenuItem value="Core">Core</MenuItem>
                    </Select>
                  </FormControl>

                  <Button
                    variant="contained"
                    size="large"
                    fullWidth
                    onClick={generateWorkout}
                    disabled={loading || !formData.fitnessGoal || !formData.experienceLevel}
                    startIcon={loading ? <CircularProgress size={20} /> : <AutoAwesome />}
                    sx={{
                      py: 1.5,
                      mt: 2,
                      background: 'linear-gradient(45deg, #FF6B35 30%, #FF8F66 90%)',
                      '&:hover': {
                        background: 'linear-gradient(45deg, #FF5520 30%, #FF7B51 90%)',
                      },
                    }}
                  >
                    {loading ? 'Generating...' : 'Generate AI Workout Plan'}
                  </Button>
                </Stack>
              </CardContent>
            </Card>
          </Grid>

          {/* Workout Plan Display */}
          <Grid item xs={12} md={7}>
            {error && (
              <Alert severity="error" sx={{ mb: 3 }}>
                {error}
              </Alert>
            )}

            {!workoutPlan && !loading && (
              <Card sx={{ borderRadius: 3, height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <CardContent sx={{ textAlign: 'center', p: 6 }}>
                  <Psychology sx={{ fontSize: 100, color: alpha('#FF6B35', 0.3), mb: 2 }} />
                  <Typography variant="h5" fontWeight={600} color="text.secondary" gutterBottom>
                    Your AI Workout Plan Will Appear Here
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Fill in your fitness profile and click generate to get started
                  </Typography>
                </CardContent>
              </Card>
            )}

            {workoutPlan && (
              <Card sx={{ borderRadius: 3 }}>
                <CardContent sx={{ p: 4 }}>
                  <Box sx={{ mb: 4 }}>
                    <Typography variant="h4" fontWeight={700} gutterBottom>
                      {workoutPlan.title}
                    </Typography>
                    <Typography variant="body1" color="text.secondary">
                      {workoutPlan.description}
                    </Typography>
                  </Box>

                  {workoutPlan.weeks.map((week, weekIndex) => (
                    <Box key={weekIndex} sx={{ mb: 4 }}>
                      <Typography variant="h6" fontWeight={600} gutterBottom>
                        Week {week.weekNumber}: {week.focus}
                      </Typography>

                      <Stack spacing={2}>
                        {week.workouts.map((workout, workoutIndex) => (
                          <Paper key={workoutIndex} sx={{ p: 3, borderRadius: 2 }}>
                            <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                              <FitnessCenter sx={{ mr: 1, color: '#FF6B35' }} />
                              <Typography variant="h6" fontWeight={600}>
                                {workout.day} - {workout.name}
                              </Typography>
                            </Box>

                            <Divider sx={{ mb: 2 }} />

                            {workout.exercises.map((exercise, exerciseIndex) => (
                              <Box
                                key={exerciseIndex}
                                sx={{
                                  display: 'flex',
                                  justifyContent: 'space-between',
                                  alignItems: 'center',
                                  py: 1.5,
                                  borderBottom: exerciseIndex < workout.exercises.length - 1 ? '1px solid #E0E0E0' : 'none',
                                }}
                              >
                                <Box>
                                  <Typography variant="body1" fontWeight={600}>
                                    {exercise.name}
                                  </Typography>
                                </Box>
                                <Box sx={{ display: 'flex', gap: 2 }}>
                                  <Chip
                                    label={`${exercise.sets} sets`}
                                    size="small"
                                    icon={<CheckCircle />}
                                    sx={{ bgcolor: alpha('#2ECC71', 0.1), color: '#2ECC71' }}
                                  />
                                  <Chip
                                    label={`${exercise.reps} reps`}
                                    size="small"
                                    icon={<TrendingUp />}
                                    sx={{ bgcolor: alpha('#3498DB', 0.1), color: '#3498DB' }}
                                  />
                                  <Chip
                                    label={exercise.rest}
                                    size="small"
                                    icon={<Timer />}
                                    sx={{ bgcolor: alpha('#F39C12', 0.1), color: '#F39C12' }}
                                  />
                                </Box>
                              </Box>
                            ))}
                          </Paper>
                        ))}
                      </Stack>
                    </Box>
                  ))}
                </CardContent>
              </Card>
            )}
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
};

export default AITrainer;
