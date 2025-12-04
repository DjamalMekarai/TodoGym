const mongoose = require('mongoose');

const goalSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  title: {
    type: String,
    required: true,
    trim: true
  },
  description: {
    type: String,
    maxlength: 1000
  },
  type: {
    type: String,
    enum: ['weight', 'strength', 'endurance', 'habit', 'skill', 'other'],
    required: true
  },
  startValue: Number,
  targetValue: {
    type: Number,
    required: true
  },
  currentValue: Number,
  unit: String,
  startDate: {
    type: Date,
    default: Date.now
  },
  targetDate: Date,
  progress: {
    type: Number,
    default: 0,
    min: 0,
    max: 100
  },
  milestones: [{
    value: Number,
    date: Date,
    isReached: {
      type: Boolean,
      default: false
    },
    reachedAt: Date
  }],
  status: {
    type: String,
    enum: ['active', 'paused', 'completed', 'abandoned'],
    default: 'active'
  }
}, {
  timestamps: true
});

// Indexes
goalSchema.index({ userId: 1, status: 1 });
goalSchema.index({ targetDate: 1 });

module.exports = mongoose.model('Goal', goalSchema);
