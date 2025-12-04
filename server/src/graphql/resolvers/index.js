const userResolvers = require('./userResolvers');
const exerciseResolvers = require('./exerciseResolvers');
const todoResolvers = require('./todoResolvers');

const resolvers = {
  Query: {
    ...userResolvers.Query,
    ...exerciseResolvers.Query,
    ...todoResolvers.Query,
  },
  Mutation: {
    ...userResolvers.Mutation,
    ...exerciseResolvers.Mutation,
    ...todoResolvers.Mutation,
  },
};

module.exports = resolvers;
