# TodoGym Server

GraphQL backend server for TodoGym application.

## Available Scripts

- `npm start` - Start production server
- `npm run dev` - Start development server with nodemon

## Environment Variables

Create a `.env` file with:

```
PORT=4000
MONGO_URI=mongodb://localhost:27017/todogym
JWT_SECRET=your-secret-key
NODE_ENV=development
```

## GraphQL Playground

Access the GraphQL playground at `http://localhost:4000/graphql` in development mode.
