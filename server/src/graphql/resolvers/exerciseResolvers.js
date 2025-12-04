const Exercise = require('../../models/Exercise');
const mongoose = require('mongoose');

const exerciseResolvers = {
  Query: {
    exercises: async (_, __, { user }) => {
      // Return all exercises (optionally filter by user if authenticated)
      const filter = user ? { userId: user.id } : {};
      return await Exercise.find(filter).sort({ createdAt: -1 });
    },
    exercise: async (_, { id }) => {
      if (!mongoose.Types.ObjectId.isValid(id)) {
        throw new Error('Invalid exercise ID');
      }
      const exercise = await Exercise.findById(id);
      if (!exercise) {
        throw new Error('Exercise not found');
      }
      return exercise;
    },
  },

  Mutation: {
    createExercise: async (_, { title, reps, load }, { user }) => {
      // Validate input
      if (!title || !reps || !load) {
        throw new Error('All fields are required');
      }

      const exercise = await Exercise.create({
        title,
        reps,
        load,
        userId: user?.id || null,
      });

      return exercise;
    },

    updateExercise: async (_, { id, title, reps, load }, { user }) => {
      if (!mongoose.Types.ObjectId.isValid(id)) {
        throw new Error('Invalid exercise ID');
      }

      const exercise = await Exercise.findById(id);
      if (!exercise) {
        throw new Error('Exercise not found');
      }

      // Update fields if provided
      if (title !== undefined) exercise.title = title;
      if (reps !== undefined) exercise.reps = reps;
      if (load !== undefined) exercise.load = load;

      await exercise.save();
      return exercise;
    },

    deleteExercise: async (_, { id }, { user }) => {
      if (!mongoose.Types.ObjectId.isValid(id)) {
        throw new Error('Invalid exercise ID');
      }

      const exercise = await Exercise.findById(id);
      if (!exercise) {
        throw new Error('Exercise not found');
      }

      await Exercise.findByIdAndDelete(id);

      return {
        id,
        message: 'Exercise deleted successfully',
      };
    },
  },
};

module.exports = exerciseResolvers;
