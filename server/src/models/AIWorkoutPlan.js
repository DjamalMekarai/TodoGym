const mongoose = require('mongoose');

const aiWorkoutPlanSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  request: {
    goal: {
      type: String,
      required: true
    },
    experience: String,
    equipment: [String],
    daysPerWeek: Number,
    sessionDuration: Number,
    focusAreas: [String],
    injuries: [String]
  },
  plan: {
    title: String,
    description: String,
    duration: Number,
    progressionStrategy: String,
    weeks: [{
      weekNumber: Number,
      focus: String,
      workouts: [{
        dayOfWeek: Number,
        name: String,
        exercises: [{
          exerciseId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Exercise'
          },
          name: String,
          sets: Number,
          reps: String,
          weight: String,
          restTime: Number,
          notes: String
        }]
      }]
    }]
  },
  generatedBy: String,
  tokensUsed: Number,
  generationTime: Number,
  confidence: Number,
  rating: {
    type: Number,
    min: 1,
    max: 5
  },
  feedback: String,
  isActive: {
    type: Boolean,
    default: false
  },
  startedAt: Date,
  completedAt: Date
}, {
  timestamps: true
});

// Indexes
aiWorkoutPlanSchema.index({ userId: 1, isActive: 1 });
aiWorkoutPlanSchema.index({ createdAt: -1 });

module.exports = mongoose.model('AIWorkoutPlan', aiWorkoutPlanSchema);
