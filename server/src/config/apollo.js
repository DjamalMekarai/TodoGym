const { ApolloServer } = require('@apollo/server');
const { expressMiddleware } = require('@apollo/server/express4');
const typeDefs = require('../graphql/schema');
const resolvers = require('../graphql/resolvers');
const { authMiddleware } = require('../middleware/auth');

const createApolloServer = () => {
  return new ApolloServer({
    typeDefs,
    resolvers,
    formatError: (error) => {
      console.error('GraphQL Error:', error);
      return {
        message: error.message,
        code: error.extensions?.code || 'INTERNAL_SERVER_ERROR',
        path: error.path,
      };
    },
  });
};

const getApolloMiddleware = (server) => {
  return expressMiddleware(server, {
    context: async ({ req }) => {
      const user = await authMiddleware(req);
      return { user, req };
    },
  });
};

module.exports = { createApolloServer, getApolloMiddleware };
