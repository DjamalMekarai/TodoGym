import { gql } from '@apollo/client';

export const GET_EXERCISES = gql`
  query GetExercises {
    exercises {
      id
      title
      reps
      load
      createdAt
      updatedAt
    }
  }
`;

export const GET_EXERCISE = gql`
  query GetExercise($id: ID!) {
    exercise(id: $id) {
      id
      title
      reps
      load
      createdAt
      updatedAt
    }
  }
`;
