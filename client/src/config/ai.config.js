// OpenAI Configuration for TodoGym Pro
// This file contains the OpenAI API configuration for AI features

export const openAIConfig = {
  apiKey: process.env.REACT_APP_OPENAI_API_KEY || '',
  model: 'gpt-4',
  maxTokens: 2000,
  temperature: 0.7,
};

// AI Trainer Configuration
export const aiTrainerConfig = {
  // Workout Generation Settings
  workoutGeneration: {
    model: 'gpt-4',
    temperature: 0.7,
    maxTokens: 2000,
  },
  
  // Chatbot Settings
  chatbot: {
    model: 'gpt-4',
    temperature: 0.8,
    maxTokens: 1000,
    systemPrompt: `You are a professional fitness trainer and nutritionist AI assistant for TodoGym Pro. 
    Your role is to provide expert advice on:
    - Workout planning and exercise techniques
    - Nutrition and meal planning
    - Injury prevention and recovery
    - Motivation and fitness goals
    
    Always provide safe, evidence-based advice. If a user has a medical condition, 
    recommend consulting with a healthcare professional.`,
  },
  
  // Form Analysis Settings
  formAnalysis: {
    model: 'gpt-4',
    temperature: 0.5,
    maxTokens: 1500,
  },
  
  // Meal Analysis Settings
  mealAnalysis: {
    model: 'gpt-4-vision-preview',
    temperature: 0.6,
    maxTokens: 1000,
  },
};

// TensorFlow.js Pose Detection Configuration
export const poseDetectionConfig = {
  modelType: 'MoveNet.SinglePose.Lightning', // Fast and accurate
  minPoseConfidence: 0.3,
  minPartConfidence: 0.5,
  
  // Exercise-specific thresholds
  exercises: {
    squat: {
      minKneeAngle: 80,
      maxKneeAngle: 170,
      optimalKneeAngle: 90,
    },
    pushup: {
      minElbowAngle: 70,
      maxElbowAngle: 170,
      optimalElbowAngle: 90,
    },
    plank: {
      maxHipSag: 15, // degrees
      targetBodyAngle: 180, // straight line
    },
    deadlift: {
      minHipAngle: 90,
      maxBackCurvature: 10,
    },
  },
};

export default {
  openAI: openAIConfig,
  aiTrainer: aiTrainerConfig,
  poseDetection: poseDetectionConfig,
};
