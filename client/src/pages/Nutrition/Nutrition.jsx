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
  Tabs,
  Tab,
  Stack,
  Chip,
  IconButton,
  alpha,
  Paper,
  LinearProgress,
  Divider,
} from '@mui/material';
import {
  Restaurant,
  Add,
  Water,
  LocalFireDepartment,
  Egg,
  Cookie,
  LocalPizza,
  Delete,
  TrendingUp,
} from '@mui/icons-material';

const Nutrition = () => {
  const [activeTab, setActiveTab] = useState(0);
  const [meals, setMeals] = useState([]);
  const [waterIntake, setWaterIntake] = useState(0);
  const [newMeal, setNewMeal] = useState({
    name: '',
    calories: '',
    protein: '',
    carbs: '',
    fats: '',
  });

  // Daily targets
  const dailyTargets = {
    calories: 2000,
    protein: 150,
    carbs: 250,
    fats: 65,
    water: 8,
  };

  // Calculate totals
  const totals = meals.reduce(
    (acc, meal) => ({
      calories: acc.calories + parseInt(meal.calories || 0),
      protein: acc.protein + parseInt(meal.protein || 0),
      carbs: acc.carbs + parseInt(meal.carbs || 0),
      fats: acc.fats + parseInt(meal.fats || 0),
    }),
    { calories: 0, protein: 0, carbs: 0, fats: 0 }
  );

  const handleAddMeal = () => {
    if (newMeal.name && newMeal.calories) {
      setMeals([...meals, { ...newMeal, id: Date.now() }]);
      setNewMeal({ name: '', calories: '', protein: '', carbs: '', fats: '' });
    }
  };

  const handleDeleteMeal = (id) => {
    setMeals(meals.filter((meal) => meal.id !== id));
  };

  const addWaterGlass = () => {
    if (waterIntake < dailyTargets.water) {
      setWaterIntake(waterIntake + 1);
    }
  };

  const MacroCard = ({ icon, label, current, target, color }) => (
    <Card sx={{ borderRadius: 3, height: '100%' }}>
      <CardContent>
        <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
          <Box
            sx={{
              p: 1,
              borderRadius: 2,
              bgcolor: alpha(color, 0.1),
              color: color,
              mr: 2,
            }}
          >
            {icon}
          </Box>
          <Typography variant="h6" fontWeight={600}>
            {label}
          </Typography>
        </Box>
        <Typography variant="h4" fontWeight={700}>
          {current}
          <Typography component="span" variant="h6" color="text.secondary">
            {' '}
            / {target}
          </Typography>
        </Typography>
        <LinearProgress
          variant="determinate"
          value={Math.min((current / target) * 100, 100)}
          sx={{
            mt: 2,
            height: 8,
            borderRadius: 4,
            bgcolor: alpha(color, 0.1),
            '& .MuiLinearProgress-bar': {
              bgcolor: color,
              borderRadius: 4,
            },
          }}
        />
        <Typography variant="caption" color="text.secondary" sx={{ mt: 1, display: 'block' }}>
          {Math.round((current / target) * 100)}% of daily goal
        </Typography>
      </CardContent>
    </Card>
  );

  return (
    <Box sx={{ minHeight: '100vh', py: 4 }}>
      <Container maxWidth="lg">
        {/* Header */}
        <Box sx={{ mb: 4, textAlign: 'center' }}>
          <Chip icon={<Restaurant />} label="Smart Tracking" color="success" sx={{ mb: 2 }} />
          <Typography variant="h3" fontWeight={700} gutterBottom>
            🥗 Nutrition Tracker
          </Typography>
          <Typography variant="h6" color="text.secondary">
            Track your meals, macros, and water intake
          </Typography>
        </Box>

        {/* Macro Overview */}
        <Grid container spacing={3} sx={{ mb: 4 }}>
          <Grid item xs={12} sm={6} md={3}>
            <MacroCard
              icon={<LocalFireDepartment />}
              label="Calories"
              current={totals.calories}
              target={dailyTargets.calories}
              color="#FF6B35"
            />
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <MacroCard
              icon={<Egg />}
              label="Protein"
              current={totals.protein}
              target={dailyTargets.protein}
              color="#3498DB"
            />
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <MacroCard
              icon={<Cookie />}
              label="Carbs"
              current={totals.carbs}
              target={dailyTargets.carbs}
              color="#2ECC71"
            />
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <MacroCard
              icon={<LocalPizza />}
              label="Fats"
              current={totals.fats}
              target={dailyTargets.fats}
              color="#F39C12"
            />
          </Grid>
        </Grid>

        <Grid container spacing={4}>
          {/* Add Meal Form */}
          <Grid item xs={12} md={5}>
            <Card sx={{ borderRadius: 3 }}>
              <CardContent sx={{ p: 4 }}>
                <Typography variant="h5" fontWeight={600} gutterBottom>
                  Log Your Meal
                </Typography>
                <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
                  Add meals to track your nutrition
                </Typography>

                <Stack spacing={2}>
                  <TextField
                    fullWidth
                    label="Meal Name"
                    placeholder="e.g., Grilled Chicken Salad"
                    value={newMeal.name}
                    onChange={(e) => setNewMeal({ ...newMeal, name: e.target.value })}
                  />
                  <TextField
                    fullWidth
                    label="Calories"
                    type="number"
                    placeholder="e.g., 450"
                    value={newMeal.calories}
                    onChange={(e) => setNewMeal({ ...newMeal, calories: e.target.value })}
                  />
                  <Grid container spacing={2}>
                    <Grid item xs={4}>
                      <TextField
                        fullWidth
                        label="Protein (g)"
                        type="number"
                        value={newMeal.protein}
                        onChange={(e) => setNewMeal({ ...newMeal, protein: e.target.value })}
                      />
                    </Grid>
                    <Grid item xs={4}>
                      <TextField
                        fullWidth
                        label="Carbs (g)"
                        type="number"
                        value={newMeal.carbs}
                        onChange={(e) => setNewMeal({ ...newMeal, carbs: e.target.value })}
                      />
                    </Grid>
                    <Grid item xs={4}>
                      <TextField
                        fullWidth
                        label="Fats (g)"
                        type="number"
                        value={newMeal.fats}
                        onChange={(e) => setNewMeal({ ...newMeal, fats: e.target.value })}
                      />
                    </Grid>
                  </Grid>
                  <Button
                    variant="contained"
                    fullWidth
                    size="large"
                    startIcon={<Add />}
                    onClick={handleAddMeal}
                    disabled={!newMeal.name || !newMeal.calories}
                    sx={{
                      py: 1.5,
                      background: 'linear-gradient(45deg, #2ECC71 30%, #27AE60 90%)',
                    }}
                  >
                    Add Meal
                  </Button>
                </Stack>

                {/* Water Intake */}
                <Divider sx={{ my: 4 }} />
                <Typography variant="h6" fontWeight={600} gutterBottom>
                  Water Intake
                </Typography>
                <Box
                  sx={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    mt: 2,
                  }}
                >
                  <Box sx={{ display: 'flex', gap: 1 }}>
                    {[...Array(dailyTargets.water)].map((_, i) => (
                      <Water
                        key={i}
                        sx={{
                          fontSize: 32,
                          color: i < waterIntake ? '#3498DB' : alpha('#3498DB', 0.2),
                        }}
                      />
                    ))}
                  </Box>
                  <Button
                    variant="outlined"
                    startIcon={<Add />}
                    onClick={addWaterGlass}
                    disabled={waterIntake >= dailyTargets.water}
                  >
                    Add Glass
                  </Button>
                </Box>
                <Typography variant="caption" color="text.secondary" sx={{ mt: 1, display: 'block' }}>
                  {waterIntake} / {dailyTargets.water} glasses today
                </Typography>
              </CardContent>
            </Card>
          </Grid>

          {/* Meals List */}
          <Grid item xs={12} md={7}>
            <Card sx={{ borderRadius: 3 }}>
              <CardContent sx={{ p: 4 }}>
                <Typography variant="h5" fontWeight={600} gutterBottom>
                  Today's Meals
                </Typography>

                {meals.length === 0 ? (
                  <Box sx={{ textAlign: 'center', py: 6 }}>
                    <Restaurant sx={{ fontSize: 80, color: alpha('#2ECC71', 0.3), mb: 2 }} />
                    <Typography variant="h6" color="text.secondary" gutterBottom>
                      No meals logged yet
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      Start tracking your nutrition by adding meals
                    </Typography>
                  </Box>
                ) : (
                  <Stack spacing={2}>
                    {meals.map((meal) => (
                      <Paper key={meal.id} sx={{ p: 3, borderRadius: 2 }}>
                        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start' }}>
                          <Box>
                            <Typography variant="h6" fontWeight={600}>
                              {meal.name}
                            </Typography>
                            <Stack direction="row" spacing={1} sx={{ mt: 1 }}>
                              <Chip
                                icon={<LocalFireDepartment />}
                                label={`${meal.calories} cal`}
                                size="small"
                                sx={{ bgcolor: alpha('#FF6B35', 0.1), color: '#FF6B35' }}
                              />
                              <Chip
                                icon={<Egg />}
                                label={`P: ${meal.protein}g`}
                                size="small"
                                sx={{ bgcolor: alpha('#3498DB', 0.1), color: '#3498DB' }}
                              />
                              <Chip
                                icon={<Cookie />}
                                label={`C: ${meal.carbs}g`}
                                size="small"
                                sx={{ bgcolor: alpha('#2ECC71', 0.1), color: '#2ECC71' }}
                              />
                              <Chip
                                icon={<LocalPizza />}
                                label={`F: ${meal.fats}g`}
                                size="small"
                                sx={{ bgcolor: alpha('#F39C12', 0.1), color: '#F39C12' }}
                              />
                            </Stack>
                          </Box>
                          <IconButton
                            onClick={() => handleDeleteMeal(meal.id)}
                            sx={{ color: '#E74C3C' }}
                          >
                            <Delete />
                          </IconButton>
                        </Box>
                      </Paper>
                    ))}
                  </Stack>
                )}
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
};

export default Nutrition;
