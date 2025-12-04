const Exercise = require('../models/Exercise');

const exerciseService = {
  getAllExercises: async (userId = null) => {
    const filter = userId ? { userId } : {};
    return await Exercise.find(filter).sort({ createdAt: -1 });
  },

  getExerciseById: async (id) => {
    return await Exercise.findById(id);
  },

  createExercise: async (data) => {
    return await Exercise.create(data);
  },

  updateExercise: async (id, data) => {
    return await Exercise.findByIdAndUpdate(id, data, { new: true, runValidators: true });
  },

  deleteExercise: async (id) => {
    return await Exercise.findByIdAndDelete(id);
  },
};

module.exports = exerciseService;
