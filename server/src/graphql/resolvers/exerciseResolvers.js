const Exercise = require('../../models/Exercise');
const mongoose = require('mongoose');
const { validateExerciseInput } = require('../../utils/validators');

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
      // Validate input (a load of 0 kg is valid: bodyweight exercises)
      const errors = validateExerciseInput(title, reps, load);
      if (errors.length > 0) {
        throw new Error(errors.join(', '));
      }

      const exercise = await Exercise.create({
        title: title.trim(),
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

      // Check the new values together with the ones that stay unchanged
      const errors = validateExerciseInput(
        title ?? exercise.title,
        reps ?? exercise.reps,
        load ?? exercise.load
      );
      if (errors.length > 0) {
        throw new Error(errors.join(', '));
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
