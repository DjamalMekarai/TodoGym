import { useContext } from 'react';
import { ExerciseContext } from '../context/ExerciseContext';

export const useExercises = () => {
  const context = useContext(ExerciseContext);
  if (!context) {
    throw new Error('useExercises must be used within an ExerciseProvider');
  }
  return context;
};
