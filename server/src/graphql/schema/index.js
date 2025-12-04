const userSchema = require('./userSchema');
const exerciseSchema = require('./exerciseSchema');
const todoSchema = require('./todoSchema');

const baseSchema = `
  type Query {
    _empty: String
  }

  type Mutation {
    _empty: String
  }

  type DeleteResponse {
    id: ID!
    message: String!
  }
`;

const typeDefs = [baseSchema, userSchema, exerciseSchema, todoSchema];

module.exports = typeDefs;
