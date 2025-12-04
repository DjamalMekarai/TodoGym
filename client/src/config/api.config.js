// API Configuration for TodoGym Pro
// Centralized API endpoints and configuration

// Base URLs
const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:4000';
const GRAPHQL_ENDPOINT = `${API_BASE_URL}/graphql`;
const REST_ENDPOINT = `${API_BASE_URL}/api`;
const WS_ENDPOINT = process.env.REACT_APP_WS_URL || 'ws://localhost:4000';

// API Configuration
export const apiConfig = {
  baseURL: API_BASE_URL,
  graphqlEndpoint: GRAPHQL_ENDPOINT,
  restEndpoint: REST_ENDPOINT,
  wsEndpoint: WS_ENDPOINT,
  timeout: 30000, // 30 seconds
  headers: {
    'Content-Type': 'application/json',
  },
};

// GraphQL API Endpoints
export const graphqlEndpoints = {
  query: GRAPHQL_ENDPOINT,
  subscription: WS_ENDPOINT + '/graphql',
};

// REST API Endpoints
export const restEndpoints = {
  // Auth
  auth: {
    login: `${REST_ENDPOINT}/auth/login`,
    register: `${REST_ENDPOINT}/auth/register`,
    logout: `${REST_ENDPOINT}/auth/logout`,
    refresh: `${REST_ENDPOINT}/auth/refresh`,
    forgotPassword: `${REST_ENDPOINT}/auth/forgot-password`,
    resetPassword: `${REST_ENDPOINT}/auth/reset-password`,
  },
  
  // User
  user: {
    profile: `${REST_ENDPOINT}/user/profile`,
    update: `${REST_ENDPOINT}/user/update`,
    uploadPhoto: `${REST_ENDPOINT}/user/upload-photo`,
  },
  
  // AI Services
  ai: {
    generateWorkout: `${REST_ENDPOINT}/ai/generate-workout`,
    chat: `${REST_ENDPOINT}/ai/chat`,
    analyzeForm: `${REST_ENDPOINT}/ai/analyze-form`,
    analyzeMeal: `${REST_ENDPOINT}/ai/analyze-meal`,
    generateMealPlan: `${REST_ENDPOINT}/ai/generate-meal-plan`,
  },
  
  // Uploads
  upload: {
    image: `${REST_ENDPOINT}/upload/image`,
    video: `${REST_ENDPOINT}/upload/video`,
    progressPhoto: `${REST_ENDPOINT}/upload/progress-photo`,
  },
  
  // Nutrition
  nutrition: {
    searchFood: `${REST_ENDPOINT}/nutrition/search-food`,
    scanBarcode: `${REST_ENDPOINT}/nutrition/scan-barcode`,
    logMeal: `${REST_ENDPOINT}/nutrition/log-meal`,
  },
  
  // Social
  social: {
    feed: `${REST_ENDPOINT}/social/feed`,
    post: `${REST_ENDPOINT}/social/post`,
    like: `${REST_ENDPOINT}/social/like`,
    comment: `${REST_ENDPOINT}/social/comment`,
    follow: `${REST_ENDPOINT}/social/follow`,
  },
};

// WebSocket Events
export const wsEvents = {
  // Connection
  CONNECT: 'connect',
  DISCONNECT: 'disconnect',
  ERROR: 'error',
  
  // Real-time updates
  NEW_POST: 'new_post',
  NEW_COMMENT: 'new_comment',
  NEW_LIKE: 'new_like',
  NEW_FOLLOWER: 'new_follower',
  NEW_MESSAGE: 'new_message',
  WORKOUT_STARTED: 'workout_started',
  WORKOUT_COMPLETED: 'workout_completed',
  
  // Notifications
  NOTIFICATION: 'notification',
  WORKOUT_REMINDER: 'workout_reminder',
  GOAL_ACHIEVED: 'goal_achieved',
  STREAK_MILESTONE: 'streak_milestone',
};

// HTTP Status Codes
export const httpStatus = {
  OK: 200,
  CREATED: 201,
  NO_CONTENT: 204,
  BAD_REQUEST: 400,
  UNAUTHORIZED: 401,
  FORBIDDEN: 403,
  NOT_FOUND: 404,
  CONFLICT: 409,
  VALIDATION_ERROR: 422,
  INTERNAL_SERVER_ERROR: 500,
};

// Request timeout settings
export const timeoutConfig = {
  default: 30000, // 30 seconds
  upload: 120000, // 2 minutes for file uploads
  ai: 60000, // 1 minute for AI requests
  longRunning: 180000, // 3 minutes for long operations
};

export default apiConfig;
