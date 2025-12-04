const mongoose = require('mongoose');

const exerciseSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Title is required'],
      trim: true,
    },
    reps: {
      type: Number,
      required: [true, 'Reps is required'],
      min: [1, 'Reps must be at least 1'],
    },
    load: {
      type: Number,
      required: [true, 'Load is required'],
      min: [0, 'Load must be at least 0'],
    },
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: false, // Make optional for now
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model('Exercise', exerciseSchema);
