const exerciseSchema = `
  type Exercise {
    id: ID!
    title: String!
    reps: Int!
    load: Int!
    userId: ID
    createdAt: String!
    updatedAt: String!
  }

  extend type Query {
    exercises: [Exercise!]!
    exercise(id: ID!): Exercise
  }

  extend type Mutation {
    createExercise(title: String!, reps: Int!, load: Int!): Exercise!
    updateExercise(id: ID!, title: String, reps: Int, load: Int): Exercise!
    deleteExercise(id: ID!): DeleteResponse!
  }
`;

module.exports = exerciseSchema;
