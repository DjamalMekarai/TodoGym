# TodoGym Architecture Diagram

## 🏗️ System Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                         USER INTERFACE                          │
│                    (Browser - Port 3000)                        │
└─────────────────────────────────────────────────────────────────┘
                              │
                              │ HTTP/HTTPS
                              ▼
┌─────────────────────────────────────────────────────────────────┐
│                      REACT APPLICATION                          │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐        │
│  │    Pages     │  │  Components  │  │   Context    │        │
│  │ - Home       │  │ - Navbar     │  │ - Auth       │        │
│  │ - Dashboard  │  │ - Cards      │  │ - Exercise   │        │
│  │ - Login      │  │ - Forms      │  │ - Todo       │        │
│  └──────────────┘  └──────────────┘  └──────────────┘        │
│           │                │                  │                 │
│           └────────────────┴──────────────────┘                 │
│                          │                                       │
│                   ┌──────▼──────┐                               │
│                   │ Apollo Client│                               │
│                   └─────────────┘                               │
└─────────────────────────────────────────────────────────────────┘
                              │
                              │ GraphQL Queries/Mutations
                              ▼
┌─────────────────────────────────────────────────────────────────┐
│                    NODE.JS SERVER                               │
│                    (Express - Port 4000)                        │
│  ┌──────────────────────────────────────────────────────┐      │
│  │              Apollo Server (GraphQL)                  │      │
│  │  ┌────────────┐  ┌────────────┐  ┌──────────────┐  │      │
│  │  │   Schema   │  │  Resolvers │  │  Middleware  │  │      │
│  │  │ - User     │  │ - Query    │  │ - Auth       │  │      │
│  │  │ - Exercise │  │ - Mutation │  │ - Error      │  │      │
│  │  │ - Todo     │  └────────────┘  └──────────────┘  │      │
│  │  └────────────┘         │                            │      │
│  └─────────────────────────┼────────────────────────────┘      │
│                            │                                     │
│                     ┌──────▼──────┐                             │
│                     │   Services   │                             │
│                     │ - User Svc   │                             │
│                     │ - Exercise   │                             │
│                     │ - Todo Svc   │                             │
│                     └──────┬──────┘                             │
│                            │                                     │
│                     ┌──────▼──────┐                             │
│                     │   Models     │                             │
│                     │ (Mongoose)   │                             │
│                     └──────┬──────┘                             │
└────────────────────────────┼───────────────────────────────────┘
                             │
                             │ MongoDB Driver
                             ▼
┌─────────────────────────────────────────────────────────────────┐
│                       MONGODB DATABASE                          │
│                       (Port 27017)                              │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐        │
│  │  Users       │  │  Exercises   │  │   Todos      │        │
│  │  Collection  │  │  Collection  │  │  Collection  │        │
│  └──────────────┘  └──────────────┘  └──────────────┘        │
└─────────────────────────────────────────────────────────────────┘
```

---

## 🔄 Data Flow Diagram

### Authentication Flow
```
User Input (Login Form)
        │
        ▼
React Component (Login.jsx)
        │
        ▼
GraphQL Mutation (LOGIN_USER)
        │
        ▼
Apollo Client
        │
        ▼
HTTP Request to /graphql
        │
        ▼
Apollo Server
        │
        ▼
User Resolver (login)
        │
        ▼
User Service (validateUser)
        │
        ▼
User Model (MongoDB)
        │
        ▼
Password Verification (bcrypt)
        │
        ▼
Generate JWT Token
        │
        ▼
Return { token, user }
        │
        ▼
Apollo Client Cache
        │
        ▼
LocalStorage (token)
        │
        ▼
Update Context (AuthContext)
        │
        ▼
Redirect to Dashboard
```

### Exercise Creation Flow
```
User Input (Exercise Form)
        │
        ▼
React Component (ExerciseForm)
        │
        ▼
GraphQL Mutation (CREATE_EXERCISE)
        │
        ▼
Apollo Client (with Auth token)
        │
        ▼
HTTP Request (Authorization header)
        │
        ▼
Apollo Server
        │
        ▼
Auth Middleware (verify JWT)
        │
        ▼
Exercise Resolver (createExercise)
        │
        ▼
Input Validation
        │
        ▼
Exercise Service (create)
        │
        ▼
Exercise Model (MongoDB)
        │
        ▼
Save to Database
        │
        ▼
Return New Exercise
        │
        ▼
Apollo Client Cache Update
        │
        ▼
Update Context (ExerciseContext)
        │
        ▼
Re-render UI with New Exercise
```

---

## 📦 Component Hierarchy

### Frontend Component Tree
```
App
├── AuthProvider
│   └── ExerciseProvider
│       └── TodoProvider
│           └── BrowserRouter
│               └── Layout
│                   ├── Navbar
│                   └── Routes
│                       ├── Home
│                       ├── Dashboard
│                       │   └── ExerciseCard[]
│                       └── Login
│                           └── LoginForm
```

---

## 🔐 Authentication Architecture

```
┌──────────────────────────────────────────────────────────┐
│  1. User Registration/Login                              │
│     └─> Submit credentials                               │
└───────────────────┬──────────────────────────────────────┘
                    │
                    ▼
┌──────────────────────────────────────────────────────────┐
│  2. Server Validation                                    │
│     ├─> Validate input                                   │
│     ├─> Check user existence                             │
│     └─> Hash password (bcrypt)                           │
└───────────────────┬──────────────────────────────────────┘
                    │
                    ▼
┌──────────────────────────────────────────────────────────┐
│  3. JWT Token Generation                                 │
│     ├─> Create payload { id, email }                     │
│     ├─> Sign with secret                                 │
│     └─> Set expiry (7 days)                              │
└───────────────────┬──────────────────────────────────────┘
                    │
                    ▼
┌──────────────────────────────────────────────────────────┐
│  4. Token Storage                                        │
│     └─> Store in localStorage                            │
└───────────────────┬──────────────────────────────────────┘
                    │
                    ▼
┌──────────────────────────────────────────────────────────┐
│  5. Subsequent Requests                                  │
│     ├─> Read token from localStorage                     │
│     ├─> Add to Authorization header                      │
│     └─> Send with GraphQL requests                       │
└───────────────────┬──────────────────────────────────────┘
                    │
                    ▼
┌──────────────────────────────────────────────────────────┐
│  6. Server Verification                                  │
│     ├─> Extract token from header                        │
│     ├─> Verify signature                                 │
│     ├─> Decode payload                                   │
│     └─> Attach user to context                           │
└──────────────────────────────────────────────────────────┘
```

---

## 🗄️ Database Schema

### User Collection
```json
{
  "_id": "ObjectId",
  "username": "String (unique, required)",
  "email": "String (unique, required)",
  "password": "String (hashed, required)",
  "createdAt": "Date",
  "updatedAt": "Date"
}
```

### Exercise Collection
```json
{
  "_id": "ObjectId",
  "title": "String (required)",
  "reps": "Number (required, min: 1)",
  "load": "Number (required, min: 0)",
  "userId": "ObjectId (ref: User, optional)",
  "createdAt": "Date",
  "updatedAt": "Date"
}
```

### Todo Collection
```json
{
  "_id": "ObjectId",
  "title": "String (required)",
  "description": "String",
  "completed": "Boolean (default: false)",
  "userId": "ObjectId (ref: User, optional)",
  "createdAt": "Date",
  "updatedAt": "Date"
}
```

---

## 🔌 GraphQL Schema Overview

### Types
```graphql
User {
  id, username, email, createdAt, updatedAt
}

Exercise {
  id, title, reps, load, userId, createdAt, updatedAt
}

Todo {
  id, title, description, completed, userId, createdAt, updatedAt
}
```

### Queries
```graphql
# User Queries
me: User
user(id: ID!): User

# Exercise Queries
exercises: [Exercise!]!
exercise(id: ID!): Exercise

# Todo Queries
todos: [Todo!]!
todo(id: ID!): Todo
```

### Mutations
```graphql
# User Mutations
register(username, email, password): AuthPayload!
login(email, password): AuthPayload!

# Exercise Mutations
createExercise(title, reps, load): Exercise!
updateExercise(id, title, reps, load): Exercise!
deleteExercise(id): DeleteResponse!

# Todo Mutations
createTodo(title, description): Todo!
updateTodo(id, title, description, completed): Todo!
deleteTodo(id): DeleteResponse!
toggleTodo(id): Todo!
```

---

## 🚦 Request/Response Flow

### Successful Request
```
Client                    Server                    Database
  │                         │                           │
  ├─── GraphQL Query ──────>│                           │
  │                         │                           │
  │                         ├─── Verify Auth ──────────>│
  │                         │<─── Auth OK ──────────────┤
  │                         │                           │
  │                         ├─── Query Data ───────────>│
  │                         │<─── Return Data ──────────┤
  │                         │                           │
  │<─── JSON Response ──────┤                           │
  │                         │                           │
  └─── Update UI            │                           │
```

### Error Handling
```
Client                    Server                    Database
  │                         │                           │
  ├─── Invalid Request ────>│                           │
  │                         │                           │
  │                         ├─── Validate ──────────────>│
  │                         │<─── Validation Error ─────┤
  │                         │                           │
  │<─── Error Response ─────┤                           │
  │                         │                           │
  └─── Show Error Message   │                           │
```

---

## 📱 Application States

### Loading States
- Initial page load
- Data fetching
- Form submission
- Authentication check

### Success States
- Data loaded successfully
- Form submitted
- Authentication successful
- CRUD operation complete

### Error States
- Network error
- Authentication failed
- Validation error
- Server error

---

## 🔄 State Management Flow

```
User Action
    │
    ▼
Component Event Handler
    │
    ▼
GraphQL Mutation/Query
    │
    ▼
Apollo Client (Network Request)
    │
    ▼
Server Response
    │
    ▼
Apollo Cache Update
    │
    ├──> Context Update (if needed)
    │
    └──> Component Re-render
         │
         ▼
    Updated UI
```

---

## 🎨 Frontend Architecture Layers

```
┌─────────────────────────────────────┐
│         Presentation Layer          │
│  (Pages, Components, Styling)       │
└─────────────────┬───────────────────┘
                  │
┌─────────────────▼───────────────────┐
│         Application Layer           │
│  (Hooks, Context, Router)           │
└─────────────────┬───────────────────┘
                  │
┌─────────────────▼───────────────────┐
│           Data Layer                │
│  (GraphQL Queries, Mutations)       │
└─────────────────┬───────────────────┘
                  │
┌─────────────────▼───────────────────┐
│         Network Layer               │
│       (Apollo Client)               │
└─────────────────────────────────────┘
```

---

## 🖥️ Backend Architecture Layers

```
┌─────────────────────────────────────┐
│         API Layer                   │
│    (GraphQL Schema, Resolvers)      │
└─────────────────┬───────────────────┘
                  │
┌─────────────────▼───────────────────┐
│       Business Logic Layer          │
│         (Services)                  │
└─────────────────┬───────────────────┘
                  │
┌─────────────────▼───────────────────┐
│       Data Access Layer             │
│    (Models, Mongoose)               │
└─────────────────┬───────────────────┘
                  │
┌─────────────────▼───────────────────┐
│         Database                    │
│        (MongoDB)                    │
└─────────────────────────────────────┘
```

---

This architecture diagram provides a visual representation of how all the pieces fit together in your TodoGym application. Use it as a reference when working on different parts of the system!
