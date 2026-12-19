const userResolvers = require('./userResolvers');
const exerciseResolvers = require('./exerciseResolvers');
const todoResolvers = require('./todoResolvers');

// Mongoose returns Date objects; without this, GraphQL turns them into a
// millisecond number ("1797669618477") that the client shows as "Invalid Date".
const toIso = (field) => (doc) => (doc[field] instanceof Date ? doc[field].toISOString() : doc[field]);
const timestamps = { createdAt: toIso('createdAt'), updatedAt: toIso('updatedAt') };

const resolvers = {
  User: timestamps,
  Exercise: timestamps,
  Todo: timestamps,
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
