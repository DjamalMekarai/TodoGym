import React from 'react';
import './ExerciseCard.module.css';

const ExerciseCard = ({ exercise }) => {
  return (
    <div className="exercise-card">
      <h3>{exercise.title}</h3>
      <div className="exercise-details">
        <p>
          <strong>Reps:</strong> {exercise.reps}
        </p>
        <p>
          <strong>Load:</strong> {exercise.load} kg
        </p>
      </div>
      <div className="exercise-actions">
        <button className="btn-edit">Edit</button>
        <button className="btn-delete">Delete</button>
      </div>
    </div>
  );
};

export default ExerciseCard;
