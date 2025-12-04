// OpenAI Service for Client-Side AI Features
import OpenAI from 'openai';

class OpenAIClientService {
  constructor() {
    // Note: In production, API calls should go through your backend
    // This is a demonstration of client-side integration
    this.apiUrl = process.env.REACT_APP_API_URL || 'http://localhost:4000/graphql';
  }

  /**
   * Request workout plan generation from backend
   */
  async generateWorkoutPlan(userProfile) {
    try {
      const response = await fetch(`${this.apiUrl}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        },
        body: JSON.stringify({
          query: `
            mutation GenerateWorkoutPlan($input: WorkoutPlanInput!) {
              generateAIWorkoutPlan(input: $input) {
                id
                plan {
                  title
                  description
                  duration
                  weeks {
                    weekNumber
                    focus
                    workouts {
                      dayOfWeek
                      name
                      exercises {
                        name
                        sets
                        reps
                        restTime
                        notes
                      }
                    }
                  }
                }
                tokensUsed
                createdAt
              }
            }
          `,
          variables: { input: userProfile }
        })
      });

      const data = await response.json();
      
      if (data.errors) {
        throw new Error(data.errors[0].message);
      }

      return data.data.generateAIWorkoutPlan;
    } catch (error) {
      console.error('Workout plan generation error:', error);
      throw error;
    }
  }

  /**
   * Chat with AI trainer
   */
  async sendChatMessage(message, conversationHistory = []) {
    try {
      const response = await fetch(`${this.apiUrl}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        },
        body: JSON.stringify({
          query: `
            mutation SendChatMessage($message: String!, $history: [ChatMessageInput!]) {
              sendChatMessage(message: $message, history: $history) {
                id
                message
                response
                tokensUsed
                createdAt
              }
            }
          `,
          variables: {
            message,
            history: conversationHistory
          }
        })
      });

      const data = await response.json();
      
      if (data.errors) {
        throw new Error(data.errors[0].message);
      }

      return data.data.sendChatMessage;
    } catch (error) {
      console.error('Chat message error:', error);
      throw error;
    }
  }

  /**
   * Get form correction feedback
   */
  async getFormFeedback(exerciseName, formAnalysisData) {
    try {
      const response = await fetch(`${this.apiUrl}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        },
        body: JSON.stringify({
          query: `
            mutation GetFormFeedback($exerciseName: String!, $formData: FormAnalysisInput!) {
              analyzeExerciseForm(exerciseName: $exerciseName, formData: $formData) {
                summary
                corrections {
                  issue
                  explanation
                  steps
                  cues
                }
                additionalTips
              }
            }
          `,
          variables: {
            exerciseName,
            formData: formAnalysisData
          }
        })
      });

      const data = await response.json();
      
      if (data.errors) {
        throw new Error(data.errors[0].message);
      }

      return data.data.analyzeExerciseForm;
    } catch (error) {
      console.error('Form feedback error:', error);
      throw error;
    }
  }

  /**
   * Generate meal plan
   */
  async generateMealPlan(dietaryPreferences) {
    try {
      const response = await fetch(`${this.apiUrl}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        },
        body: JSON.stringify({
          query: `
            mutation GenerateMealPlan($preferences: MealPlanPreferencesInput!) {
              generateMealPlan(preferences: $preferences) {
                id
                weekPlan {
                  day
                  meals {
                    type
                    name
                    calories
                    protein
                    carbs
                    fats
                    ingredients
                    instructions
                  }
                }
                createdAt
              }
            }
          `,
          variables: { preferences: dietaryPreferences }
        })
      });

      const data = await response.json();
      
      if (data.errors) {
        throw new Error(data.errors[0].message);
      }

      return data.data.generateMealPlan;
    } catch (error) {
      console.error('Meal plan generation error:', error);
      throw error;
    }
  }
}

export default new OpenAIClientService();
