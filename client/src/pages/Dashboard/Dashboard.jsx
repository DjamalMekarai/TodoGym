import React, { useState } from 'react';
import { useQuery, useMutation } from '@apollo/client';
import {
  Container,
  Grid,
  Card,
  CardContent,
  Typography,
  Button,
  Box,
  CircularProgress,
  Alert,
  Chip,
  IconButton,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  alpha,
  Stack,
} from '@mui/material';
import {
  Add,
  FitnessCenter,
  TrendingUp,
  EmojiEvents,
  Psychology,
  Restaurant,
  CalendarToday,
  Delete,
  Edit,
} from '@mui/icons-material';
import { GET_EXERCISES } from '../../graphql/queries/exerciseQueries';
import { CREATE_EXERCISE, DELETE_EXERCISE } from '../../graphql/mutations/exerciseMutations';

const Dashboard = () => {
  const { loading, error, data, refetch } = useQuery(GET_EXERCISES);
  const [createExercise] = useMutation(CREATE_EXERCISE);
  const [deleteExercise] = useMutation(DELETE_EXERCISE);
  
  const [openDialog, setOpenDialog] = useState(false);
  const [newExercise, setNewExercise] = useState({ title: '', reps: '', load: '' });

  const handleCreateExercise = async () => {
    try {
      await createExercise({
        variables: {
          title: newExercise.title,
          reps: parseInt(newExercise.reps),
          load: parseInt(newExercise.load),
        },
      });
      setOpenDialog(false);
      setNewExercise({ title: '', reps: '', load: '' });
      refetch();
    } catch (err) {
      console.error('Error creating exercise:', err);
    }
  };

  const handleDeleteExercise = async (id) => {
    try {
      await deleteExercise({ variables: { id } });
      refetch();
    } catch (err) {
      console.error('Error deleting exercise:', err);
    }
  };

  const statsCards = [
    {
      title: 'Total Workouts',
      value: data?.exercises?.length || 0,
      icon: <FitnessCenter sx={{ fontSize: 40 }} />,
      color: '#FF6B35',
      change: '+12%',
    },
    {
      title: 'This Week',
      value: '5',
      icon: <CalendarToday sx={{ fontSize: 40 }} />,
      color: '#2ECC71',
      change: '+8%',
    },
    {
      title: 'Goals Achieved',
      value: '3',
      icon: <EmojiEvents sx={{ fontSize: 40 }} />,
      color: '#F1C40F',
      change: '+15%',
    },
    {
      title: 'Streak',
      value: '7 days',
      icon: <TrendingUp sx={{ fontSize: 40 }} />,
      color: '#3498DB',
      change: 'Keep it up!',
    },
  ];

  const quickActions = [
    { title: 'AI Workout', icon: <Psychology />, color: '#FF6B35', path: '/ai-trainer' },
    { title: 'Nutrition', icon: <Restaurant />, color: '#2ECC71', path: '/nutrition' },
    { title: 'Progress', icon: <TrendingUp />, color: '#F39C12', path: '/progress' },
  ];

  if (loading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '80vh' }}>
        <CircularProgress size={60} />
      </Box>
    );
  }

  return (
    <Box sx={{ minHeight: '100vh', py: 4 }}>
      <Container maxWidth="lg">
        {/* Header */}
        <Box sx={{ mb: 4 }}>
          <Typography variant="h3" fontWeight={700} gutterBottom>
            💪 Workout Dashboard
          </Typography>
          <Typography variant="h6" color="text.secondary">
            Track your fitness journey and achieve your goals
          </Typography>
        </Box>

        {/* Stats Grid */}
        <Grid container spacing={3} sx={{ mb: 4 }}>
          {statsCards.map((stat, index) => (
            <Grid item xs={12} sm={6} md={3} key={index}>
              <Card
                sx={{
                  borderRadius: 3,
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
                      background: alpha(stat.color, 0.1),
                      color: stat.color,
                      mb: 2,
                    }}
                  >
                    {stat.icon}
                  </Box>
                  <Typography variant="body2" color="text.secondary" gutterBottom>
                    {stat.title}
                  </Typography>
                  <Typography variant="h4" fontWeight={700} gutterBottom>
                    {stat.value}
                  </Typography>
                  <Chip
                    label={stat.change}
                    size="small"
                    sx={{
                      background: alpha(stat.color, 0.1),
                      color: stat.color,
                      fontWeight: 600,
                    }}
                  />
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>

        {/* Quick Actions */}
        <Card sx={{ borderRadius: 3, mb: 4, p: 3 }}>
          <Typography variant="h6" fontWeight={700} gutterBottom>
            ⚡ Quick Actions
          </Typography>
          <Stack direction="row" spacing={2} sx={{ mt: 2 }}>
            {quickActions.map((action, index) => (
              <Button
                key={index}
                variant="outlined"
                startIcon={action.icon}
                sx={{
                  borderRadius: 2,
                  py: 1.5,
                  borderColor: action.color,
                  color: action.color,
                  '&:hover': {
                    borderColor: action.color,
                    background: alpha(action.color, 0.1),
                  },
                }}
              >
                {action.title}
              </Button>
            ))}
          </Stack>
        </Card>

        {/* Recent Exercises */}
        <Card sx={{ borderRadius: 3, p: 3 }}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
            <Typography variant="h6" fontWeight={700}>
              🏋️ Recent Exercises
            </Typography>
            <Button
              variant="contained"
              startIcon={<Add />}
              onClick={() => setOpenDialog(true)}
              sx={{
                borderRadius: 2,
                background: 'linear-gradient(45deg, #FF6B35 30%, #FF8F66 90%)',
              }}
            >
              Add Exercise
            </Button>
          </Box>

          {error && (
            <Alert severity="info" sx={{ mb: 3 }}>
              No exercises yet. Click "Add Exercise" to get started! 🚀
            </Alert>
          )}

          {!loading && !error && data?.exercises?.length === 0 && (
            <Box sx={{ textAlign: 'center', py: 6 }}>
              <FitnessCenter sx={{ fontSize: 80, color: 'text.disabled', mb: 2 }} />
              <Typography variant="h6" color="text.secondary">
                No exercises yet
              </Typography>
              <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
                Start your fitness journey by adding your first exercise!
              </Typography>
              <Button
                variant="contained"
                startIcon={<Add />}
                onClick={() => setOpenDialog(true)}
                sx={{ background: 'linear-gradient(45deg, #FF6B35 30%, #FF8F66 90%)' }}
              >
                Add Your First Exercise
              </Button>
            </Box>
          )}

          <Grid container spacing={2}>
            {data?.exercises?.map((exercise) => (
              <Grid item xs={12} sm={6} md={4} key={exercise.id}>
                <Card
                  sx={{
                    borderRadius: 2,
                    border: '1px solid',
                    borderColor: 'divider',
                    transition: 'all 0.2s',
                    '&:hover': {
                      boxShadow: 3,
                      borderColor: '#FF6B35',
                    },
                  }}
                >
                  <CardContent>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', mb: 2 }}>
                      <Typography variant="h6" fontWeight={700}>
                        {exercise.title}
                      </Typography>
                      <IconButton size="small" color="error" onClick={() => handleDeleteExercise(exercise.id)}>
                        <Delete />
                      </IconButton>
                    </Box>
                    <Box sx={{ display: 'flex', gap: 1, mb: 1 }}>
                      <Chip label={`${exercise.reps} reps`} size="small" color="primary" variant="outlined" />
                      <Chip label={`${exercise.load} kg`} size="small" color="secondary" variant="outlined" />
                    </Box>
                    <Typography variant="caption" color="text.secondary">
                      {new Date(exercise.createdAt).toLocaleDateString()}
                    </Typography>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Card>

        {/* Add Exercise Dialog */}
        <Dialog open={openDialog} onClose={() => setOpenDialog(false)} maxWidth="sm" fullWidth>
          <DialogTitle>Add New Exercise</DialogTitle>
          <DialogContent>
            <TextField
              fullWidth
              label="Exercise Name"
              value={newExercise.title}
              onChange={(e) => setNewExercise({ ...newExercise, title: e.target.value })}
              sx={{ mt: 2, mb: 2 }}
            />
            <TextField
              fullWidth
              type="number"
              label="Reps"
              value={newExercise.reps}
              onChange={(e) => setNewExercise({ ...newExercise, reps: e.target.value })}
              sx={{ mb: 2 }}
            />
            <TextField
              fullWidth
              type="number"
              label="Load (kg)"
              value={newExercise.load}
              onChange={(e) => setNewExercise({ ...newExercise, load: e.target.value })}
            />
          </DialogContent>
          <DialogActions>
            <Button onClick={() => setOpenDialog(false)}>Cancel</Button>
            <Button
              variant="contained"
              onClick={handleCreateExercise}
              disabled={!newExercise.title || !newExercise.reps || !newExercise.load}
              sx={{ background: 'linear-gradient(45deg, #FF6B35 30%, #FF8F66 90%)' }}
            >
              Add Exercise
            </Button>
          </DialogActions>
        </Dialog>
      </Container>
    </Box>
  );
};

export default Dashboard;
