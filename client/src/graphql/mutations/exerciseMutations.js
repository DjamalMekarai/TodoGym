import { gql } from '@apollo/client';

export const CREATE_EXERCISE = gql`
  mutation CreateExercise($title: String!, $reps: Int!, $load: Int!) {
    createExercise(title: $title, reps: $reps, load: $load) {
      id
      title
      reps
      load
      createdAt
    }
  }
`;

export const UPDATE_EXERCISE = gql`
  mutation UpdateExercise($id: ID!, $title: String, $reps: Int, $load: Int) {
    updateExercise(id: $id, title: $title, reps: $reps, load: $load) {
      id
      title
      reps
      load
      updatedAt
    }
  }
`;

export const DELETE_EXERCISE = gql`
  mutation DeleteExercise($id: ID!) {
    deleteExercise(id: $id) {
      id
      message
    }
  }
`;
