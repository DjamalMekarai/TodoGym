const Todo = require('../models/Todo');

const todoService = {
  getAllTodos: async (userId = null) => {
    const filter = userId ? { userId } : {};
    return await Todo.find(filter).sort({ createdAt: -1 });
  },

  getTodoById: async (id) => {
    return await Todo.findById(id);
  },

  createTodo: async (data) => {
    return await Todo.create(data);
  },

  updateTodo: async (id, data) => {
    return await Todo.findByIdAndUpdate(id, data, { new: true, runValidators: true });
  },

  deleteTodo: async (id) => {
    return await Todo.findByIdAndDelete(id);
  },

  toggleTodo: async (id) => {
    const todo = await Todo.findById(id);
    if (!todo) return null;
    todo.completed = !todo.completed;
    return await todo.save();
  },
};

module.exports = todoService;
