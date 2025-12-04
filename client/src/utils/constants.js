export const APP_NAME = 'TodoGym';

export const API_ENDPOINTS = {
  GRAPHQL: process.env.REACT_APP_GRAPHQL_URI || 'http://localhost:4000/graphql',
};

export const ROUTES = {
  HOME: '/',
  DASHBOARD: '/dashboard',
  LOGIN: '/login',
  REGISTER: '/register',
  PROFILE: '/profile',
};

export const TODO_FILTERS = {
  ALL: 'all',
  ACTIVE: 'active',
  COMPLETED: 'completed',
};

export const MESSAGES = {
  LOGIN_SUCCESS: 'Successfully logged in!',
  LOGIN_ERROR: 'Invalid credentials. Please try again.',
  REGISTER_SUCCESS: 'Account created successfully!',
  EXERCISE_CREATED: 'Exercise added successfully!',
  EXERCISE_UPDATED: 'Exercise updated successfully!',
  EXERCISE_DELETED: 'Exercise deleted successfully!',
  TODO_CREATED: 'Todo added successfully!',
  TODO_UPDATED: 'Todo updated successfully!',
  TODO_DELETED: 'Todo deleted successfully!',
};
