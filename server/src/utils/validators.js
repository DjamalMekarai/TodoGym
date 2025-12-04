const validateExerciseInput = (title, reps, load) => {
  const errors = [];

  if (!title || title.trim().length === 0) {
    errors.push('Title is required');
  }

  if (reps === undefined || reps === null || reps < 1) {
    errors.push('Reps must be at least 1');
  }

  if (load === undefined || load === null || load < 0) {
    errors.push('Load must be at least 0');
  }

  return errors;
};

const validateTodoInput = (title) => {
  const errors = [];

  if (!title || title.trim().length === 0) {
    errors.push('Title is required');
  }

  return errors;
};

const validateUserInput = (email, password, username = null) => {
  const errors = [];

  // Email validation
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!email || !emailRegex.test(email)) {
    errors.push('Valid email is required');
  }

  // Password validation
  if (!password || password.length < 6) {
    errors.push('Password must be at least 6 characters');
  }

  // Username validation (if provided)
  if (username !== null && (!username || username.length < 3)) {
    errors.push('Username must be at least 3 characters');
  }

  return errors;
};

module.exports = {
  validateExerciseInput,
  validateTodoInput,
  validateUserInput,
};
