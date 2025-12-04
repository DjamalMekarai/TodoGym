# TodoGym - Quick Start Guide

## 🚀 5-Minute Setup

### Step 1: Install Everything
```bash
# Run the setup script
setup.bat

# Or manually:
cd server && npm install && cd ../client && npm install
```

### Step 2: Configure Environment
1. Copy `server/.env.example` to `server/.env`
2. Update MongoDB URI in `server/.env`
3. Copy `client/.env.example` to `client/.env.local`

### Step 3: Start Development
```bash
# Terminal 1 - Backend
cd server
npm run dev

# Terminal 2 - Frontend
cd client
npm start
```

## 📋 Common Commands

### Server
```bash
npm start          # Production mode
npm run dev        # Development with auto-reload
```

### Client
```bash
npm start          # Start development server
npm run build      # Build for production
npm test           # Run tests
```

## 🔗 Important URLs

- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:4000
- **GraphQL Playground**: http://localhost:4000/graphql

## 📂 Project Structure Quick Reference

```
TodoGym/
├── client/          # React frontend
│   └── src/
│       ├── components/    # UI components
│       ├── pages/         # Route pages
│       ├── graphql/       # Queries & mutations
│       ├── context/       # State management
│       └── hooks/         # Custom hooks
│
└── server/          # Node.js backend
    └── src/
        ├── graphql/       # Schema & resolvers
        ├── models/        # Database models
        ├── services/      # Business logic
        └── middleware/    # Auth, errors
```

## 🔑 Environment Variables

### Server (.env)
```
PORT=4000
MONGO_URI=mongodb://localhost:27017/todogym
JWT_SECRET=change-this-secret
NODE_ENV=development
```

### Client (.env.local)
```
REACT_APP_GRAPHQL_URI=http://localhost:4000/graphql
```

## 🎯 Test GraphQL API

Open `http://localhost:4000/graphql` and try:

```graphql
# Register a user
mutation {
  register(
    username: "testuser"
    email: "test@example.com"
    password: "password123"
  ) {
    token
    user { id username email }
  }
}

# Create an exercise
mutation {
  createExercise(title: "Push-ups", reps: 20, load: 0) {
    id title reps load
  }
}

# Get all exercises
query {
  exercises {
    id title reps load createdAt
  }
}
```

## 🐛 Common Issues

**MongoDB not connected?**
- Install MongoDB: https://www.mongodb.com/try/download/community
- Start MongoDB service
- Check MONGO_URI in .env

**Port already in use?**
```bash
# Windows
netstat -ano | findstr :4000
taskkill /PID <pid> /F
```

**Module not found?**
```bash
# Reinstall dependencies
cd server && npm install
cd client && npm install
```

## 📚 Key Files to Edit

### Add a new page:
1. Create `client/src/pages/NewPage/NewPage.jsx`
2. Add route in `client/src/App.jsx`

### Add GraphQL operation:
1. Define schema in `server/src/graphql/schema/`
2. Add resolver in `server/src/graphql/resolvers/`
3. Create query/mutation in `client/src/graphql/`

### Add a model:
1. Create in `server/src/models/NewModel.js`
2. Add schema in `server/src/graphql/schema/`
3. Add resolvers in `server/src/graphql/resolvers/`

## 🎓 Learn More

- Full documentation: `PROJECT_STRUCTURE.md`
- Server docs: `server/README.md`
- Client docs: `client/README.md`

---

**Need help? Check the detailed documentation in PROJECT_STRUCTURE.md**
