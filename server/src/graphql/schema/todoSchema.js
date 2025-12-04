const todoSchema = `
  type Todo {
    id: ID!
    title: String!
    description: String
    completed: Boolean!
    userId: ID
    createdAt: String!
    updatedAt: String!
  }

  extend type Query {
    todos: [Todo!]!
    todo(id: ID!): Todo
  }

  extend type Mutation {
    createTodo(title: String!, description: String): Todo!
    updateTodo(id: ID!, title: String, description: String, completed: Boolean): Todo!
    deleteTodo(id: ID!): DeleteResponse!
    toggleTodo(id: ID!): Todo!
  }
`;

module.exports = todoSchema;
