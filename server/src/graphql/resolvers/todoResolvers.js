const Todo = require('../../models/Todo');
const mongoose = require('mongoose');

const todoResolvers = {
  Query: {
    todos: async (_, __, { user }) => {
      // Return all todos (optionally filter by user if authenticated)
      const filter = user ? { userId: user.id } : {};
      return await Todo.find(filter).sort({ createdAt: -1 });
    },
    todo: async (_, { id }) => {
      if (!mongoose.Types.ObjectId.isValid(id)) {
        throw new Error('Invalid todo ID');
      }
      const todo = await Todo.findById(id);
      if (!todo) {
        throw new Error('Todo not found');
      }
      return todo;
    },
  },

  Mutation: {
    createTodo: async (_, { title, description }, { user }) => {
      if (!title) {
        throw new Error('Title is required');
      }

      const todo = await Todo.create({
        title,
        description: description || '',
        userId: user?.id || null,
      });

      return todo;
    },

    updateTodo: async (_, { id, title, description, completed }, { user }) => {
      if (!mongoose.Types.ObjectId.isValid(id)) {
        throw new Error('Invalid todo ID');
      }

      const todo = await Todo.findById(id);
      if (!todo) {
        throw new Error('Todo not found');
      }

      // Update fields if provided
      if (title !== undefined) todo.title = title;
      if (description !== undefined) todo.description = description;
      if (completed !== undefined) todo.completed = completed;

      await todo.save();
      return todo;
    },

    deleteTodo: async (_, { id }, { user }) => {
      if (!mongoose.Types.ObjectId.isValid(id)) {
        throw new Error('Invalid todo ID');
      }

      const todo = await Todo.findById(id);
      if (!todo) {
        throw new Error('Todo not found');
      }

      await Todo.findByIdAndDelete(id);

      return {
        id,
        message: 'Todo deleted successfully',
      };
    },

    toggleTodo: async (_, { id }, { user }) => {
      if (!mongoose.Types.ObjectId.isValid(id)) {
        throw new Error('Invalid todo ID');
      }

      const todo = await Todo.findById(id);
      if (!todo) {
        throw new Error('Todo not found');
      }

      todo.completed = !todo.completed;
      await todo.save();

      return todo;
    },
  },
};

module.exports = todoResolvers;
