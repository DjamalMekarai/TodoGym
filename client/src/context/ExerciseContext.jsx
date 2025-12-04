import React, { createContext, useState } from 'react';

export const ExerciseContext = createContext();

export const ExerciseProvider = ({ children }) => {
  const [exercises, setExercises] = useState([]);
  const [selectedExercise, setSelectedExercise] = useState(null);

  const addExercise = (exercise) => {
    setExercises([exercise, ...exercises]);
  };

  const updateExercise = (id, updatedExercise) => {
    setExercises(
      exercises.map((exercise) =>
        exercise.id === id ? { ...exercise, ...updatedExercise } : exercise
      )
    );
  };

  const deleteExercise = (id) => {
    setExercises(exercises.filter((exercise) => exercise.id !== id));
  };

  return (
    <ExerciseContext.Provider
      value={{
        exercises,
        setExercises,
        selectedExercise,
        setSelectedExercise,
        addExercise,
        updateExercise,
        deleteExercise,
      }}
    >
      {children}
    </ExerciseContext.Provider>
  );
};
