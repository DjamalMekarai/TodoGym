// OpenAI Service for AI Trainer Features
const OpenAI = require('openai');

class OpenAIService {
  constructor() {
    this.client = new OpenAI({
      apiKey: process.env.OPENAI_API_KEY,
    });
  }

  /**
   * Generate a personalized workout plan based on user goals and preferences
   */
  async generateWorkoutPlan(userProfile) {
    const {
      goal,
      experience,
      equipment,
      daysPerWeek,
      sessionDuration,
      focusAreas,
      injuries,
      age,
      gender
    } = userProfile;

    const prompt = `Create a detailed ${daysPerWeek}-day per week workout plan for a ${experience}-level ${gender} (age ${age}) with the following details:

Goal: ${goal}
Available Equipment: ${equipment.join(', ')}
Session Duration: ${sessionDuration} minutes
Focus Areas: ${focusAreas.join(', ')}
${injuries.length > 0 ? `Injuries/Limitations: ${injuries.join(', ')}` : 'No injuries or limitations'}

Provide a structured JSON response with this format:
{
  "title": "Plan title",
  "description": "Brief description",
  "duration": 12,
  "progressionStrategy": "How to progress",
  "weeks": [
    {
      "weekNumber": 1,
      "focus": "Week focus",
      "workouts": [
        {
          "dayOfWeek": 1,
          "name": "Workout name",
          "exercises": [
            {
              "name": "Exercise name",
              "sets": 3,
              "reps": "10-12",
              "restTime": 60,
              "notes": "Form tips"
            }
          ]
        }
      ]
    }
  ]
}`;

    try {
      const response = await this.client.chat.completions.create({
        model: 'gpt-4',
        messages: [
          {
            role: 'system',
            content: 'You are an expert personal trainer with certifications in strength training, physiology, and sports nutrition. Provide scientifically-backed, safe, and effective workout plans.'
          },
          {
            role: 'user',
            content: prompt
          }
        ],
        temperature: 0.7,
        max_tokens: 3000,
        response_format: { type: 'json_object' }
      });

      const plan = JSON.parse(response.choices[0].message.content);
      
      return {
        plan,
        tokensUsed: response.usage.total_tokens,
        model: response.model,
        generationTime: Date.now()
      };
    } catch (error) {
      console.error('OpenAI workout generation error:', error);
      throw new Error('Failed to generate workout plan');
    }
  }

  /**
   * AI Chatbot for fitness questions and guidance
   */
  async chat(userId, message, conversationHistory = []) {
    const systemPrompt = `You are an AI personal trainer and fitness coach. You provide:
- Workout advice and form guidance
- Nutrition recommendations
- Motivation and support
- Exercise modifications for injuries
- General fitness education

Be encouraging, supportive, and evidence-based. If a question is medical in nature, recommend consulting a healthcare professional.`;

    const messages = [
      { role: 'system', content: systemPrompt },
      ...conversationHistory,
      { role: 'user', content: message }
    ];

    try {
      const response = await this.client.chat.completions.create({
        model: 'gpt-4',
        messages,
        temperature: 0.8,
        max_tokens: 500
      });

      return {
        response: response.choices[0].message.content,
        tokensUsed: response.usage.total_tokens,
        model: response.model,
        finishReason: response.choices[0].finish_reason
      };
    } catch (error) {
      console.error('OpenAI chat error:', error);
      throw new Error('Failed to generate chat response');
    }
  }

  /**
   * Analyze form correction feedback and provide suggestions
   */
  async analyzeFormFeedback(exerciseName, formData) {
    const {
      overallScore,
      issues
    } = formData;

    const prompt = `As an expert fitness trainer, analyze this exercise form assessment:

Exercise: ${exerciseName}
Overall Score: ${overallScore}/100

Issues Detected:
${issues.map(issue => `- ${issue.type} (${issue.severity}): ${issue.description}`).join('\n')}

Provide:
1. Detailed explanation of each issue
2. Step-by-step corrections
3. Common mistakes to avoid
4. Progressive cues to improve form

Format as JSON:
{
  "summary": "Overall assessment",
  "corrections": [
    {
      "issue": "Issue name",
      "explanation": "Why this matters",
      "steps": ["Step 1", "Step 2"],
      "cues": ["Cue 1", "Cue 2"]
    }
  ],
  "additionalTips": ["Tip 1", "Tip 2"]
}`;

    try {
      const response = await this.client.chat.completions.create({
        model: 'gpt-4',
        messages: [
          { role: 'system', content: 'You are an expert strength coach specializing in biomechanics and exercise form.' },
          { role: 'user', content: prompt }
        ],
        temperature: 0.6,
        max_tokens: 1000,
        response_format: { type: 'json_object' }
      });

      return JSON.parse(response.choices[0].message.content);
    } catch (error) {
      console.error('OpenAI form analysis error:', error);
      throw new Error('Failed to analyze form feedback');
    }
  }

  /**
   * Generate nutrition recommendations
   */
  async generateMealPlan(userProfile, dietaryPreferences) {
    const {
      dailyCalories,
      protein,
      carbs,
      fats,
      dietType,
      allergies,
      dislikes
    } = dietaryPreferences;

    const prompt = `Create a 7-day meal plan with the following requirements:

Daily Targets:
- Calories: ${dailyCalories} kcal
- Protein: ${protein}g
- Carbs: ${carbs}g
- Fats: ${fats}g
- Diet Type: ${dietType}

Restrictions:
${allergies.length > 0 ? `- Allergies: ${allergies.join(', ')}` : ''}
${dislikes.length > 0 ? `- Dislikes: ${dislikes.join(', ')}` : ''}

Provide varied, balanced meals for breakfast, lunch, dinner, and 2 snacks per day.

Format as JSON with recipe details, macros, and prep instructions.`;

    try {
      const response = await this.client.chat.completions.create({
        model: 'gpt-4',
        messages: [
          { role: 'system', content: 'You are a registered dietitian specializing in sports nutrition and meal planning.' },
          { role: 'user', content: prompt }
        ],
        temperature: 0.7,
        max_tokens: 3500,
        response_format: { type: 'json_object' }
      });

      return JSON.parse(response.choices[0].message.content);
    } catch (error) {
      console.error('OpenAI meal plan generation error:', error);
      throw new Error('Failed to generate meal plan');
    }
  }
}

module.exports = new OpenAIService();
