# TodoGym Pro - Complete Setup Guide

## 🚀 Quick Start

This guide will help you set up TodoGym Pro - a comprehensive fitness application with AI-powered features, nutrition tracking, social networking, and advanced progress monitoring.

---

## 📋 Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** (v18.0.0 or higher) - [Download](https://nodejs.org/)
- **MongoDB** (v6.0 or higher) - [Download](https://www.mongodb.com/try/download/community)
- **Git** - [Download](https://git-scm.com/downloads)
- **Redis** (optional, for caching) - [Download](https://redis.io/download)

### Required API Keys

You'll need to sign up for these services and obtain API keys:

1. **OpenAI API Key** (for AI features)
   - Sign up at: https://platform.openai.com/
   - Create API key in API Keys section
   - Pricing: Pay-as-you-go (GPT-4 recommended)

2. **Firebase** (for push notifications)
   - Create project at: https://console.firebase.google.com/
   - Enable Cloud Messaging
   - Download service account key

3. **AWS S3** (optional, for file storage)
   - Create account at: https://aws.amazon.com/
   - Create S3 bucket
   - Get access key and secret

4. **SendGrid** (optional, for email notifications)
   - Sign up at: https://sendgrid.com/
   - Get API key

---

## 📥 Installation

### 1. Clone the Repository

```bash
git clone https://github.com/your-username/TodoGym.git
cd TodoGym
```

### 2. Install Server Dependencies

```bash
cd server
npm install
```

**Key Dependencies Installed:**
- `@apollo/server` - GraphQL server
- `openai` - OpenAI API client for AI features
- `socket.io` - Real-time communication
- `firebase-admin` - Push notifications
- `aws-sdk` - File storage
- `bull` - Background job processing
- `ioredis` - Redis client for caching
- `mongoose` - MongoDB ODM
- `jsonwebtoken` - JWT authentication
- `bcryptjs` - Password hashing

### 3. Install Client Dependencies

```bash
cd ../client
npm install
```

**Key Dependencies Installed:**
- `@tensorflow/tfjs` - TensorFlow.js for pose detection
- `@tensorflow-models/pose-detection` - Pose detection models
- `@reduxjs/toolkit` - State management
- `@mui/material` - Material-UI components
- `react-chartjs-2` & `recharts` - Data visualization
- `i18next` - Internationalization
- `socket.io-client` - Real-time client
- `react-leaflet` - GPS mapping
- `firebase` - Firebase SDK
- `openai` - OpenAI client

---

## ⚙️ Configuration

### Server Configuration

1. **Create Environment File**

```bash
cd server
copy .env.example .env  # Windows
# or
cp .env.example .env    # Mac/Linux
```

2. **Edit `.env` File**

```env
# Server Configuration
NODE_ENV=development
PORT=4000

# Database
MONGODB_URI=mongodb://localhost:27017/todogym
MONGODB_TEST_URI=mongodb://localhost:27017/todogym_test

# JWT
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
JWT_EXPIRES_IN=7d

# OpenAI (Required for AI Features)
OPENAI_API_KEY=sk-your-openai-api-key-here

# Redis (Optional but recommended)
REDIS_HOST=localhost
REDIS_PORT=6379
REDIS_PASSWORD=

# AWS S3 (Optional)
AWS_ACCESS_KEY_ID=your-aws-access-key
AWS_SECRET_ACCESS_KEY=your-aws-secret-key
AWS_REGION=us-east-1
AWS_S3_BUCKET=your-bucket-name

# Firebase (For Push Notifications)
FIREBASE_PROJECT_ID=your-project-id
FIREBASE_PRIVATE_KEY=your-private-key
FIREBASE_CLIENT_EMAIL=your-client-email

# SendGrid (For Email Notifications)
SENDGRID_API_KEY=your-sendgrid-api-key
FROM_EMAIL=noreply@todogym.com

# CORS
CLIENT_URL=http://localhost:3000

# Rate Limiting
RATE_LIMIT_WINDOW_MS=900000
RATE_LIMIT_MAX_REQUESTS=100
```

### Client Configuration

1. **Create Environment File**

```bash
cd client
copy .env.example .env  # Windows
# or
cp .env.example .env    # Mac/Linux
```

2. **Edit `.env` File**

```env
# API Configuration
REACT_APP_API_URL=http://localhost:4000
REACT_APP_WS_URL=ws://localhost:4000
REACT_APP_GRAPHQL_ENDPOINT=http://localhost:4000/graphql

# Firebase (For Push Notifications)
REACT_APP_FIREBASE_API_KEY=your-firebase-api-key
REACT_APP_FIREBASE_AUTH_DOMAIN=your-project.firebaseapp.com
REACT_APP_FIREBASE_PROJECT_ID=your-project-id
REACT_APP_FIREBASE_STORAGE_BUCKET=your-project.appspot.com
REACT_APP_FIREBASE_MESSAGING_SENDER_ID=your-sender-id
REACT_APP_FIREBASE_APP_ID=your-app-id
REACT_APP_FIREBASE_MEASUREMENT_ID=your-measurement-id

# Google Maps (For GPS Features)
REACT_APP_GOOGLE_MAPS_API_KEY=your-google-maps-api-key

# App Configuration
REACT_APP_NAME=TodoGym Pro
REACT_APP_VERSION=2.0.0
REACT_APP_ENVIRONMENT=development
```

---

## 🗄️ Database Setup

### 1. Start MongoDB

**Windows:**
```bash
net start MongoDB
```

**Mac/Linux:**
```bash
sudo systemctl start mongod
```

**Using Docker:**
```bash
docker run -d -p 27017:27017 --name mongodb mongo:latest
```

### 2. Seed Database (Optional)

To populate the database with sample data:

```bash
cd server
npm run seed
```

This will create:
- Sample exercises (100+)
- Sample food items (500+)
- Sample recipes (50+)
- Test user accounts

---

## 🔧 Start Services

### Option 1: Start Services Separately

**Terminal 1 - Start Server:**
```bash
cd server
npm run dev
```

Server will start at: `http://localhost:4000`
GraphQL Playground: `http://localhost:4000/graphql`

**Terminal 2 - Start Client:**
```bash
cd client
npm start
```

Client will start at: `http://localhost:3000`

**Terminal 3 - Start Redis (Optional):**
```bash
redis-server
```

### Option 2: Use Concurrently (Recommended for Development)

From the root directory, you can start both client and server:

```bash
npm install -g concurrently
npm run dev
```

---

## 🧪 Testing

### Run Server Tests
```bash
cd server
npm test
```

### Run Client Tests
```bash
cd client
npm test
```

### Run E2E Tests
```bash
npm run test:e2e
```

---

## 🎯 Feature-Specific Setup

### AI Workout Generator

1. Ensure OpenAI API key is set in server `.env`
2. The AI uses GPT-4 model (requires OpenAI Plus subscription)
3. Test the feature:
   - Navigate to AI Trainer → Generate Workout
   - Fill in your goals and preferences
   - Click "Generate Workout Plan"

**Costs:** ~$0.03-0.10 per workout plan generation

### Exercise Form Correction

1. **No additional setup required** - TensorFlow.js runs in the browser
2. **Camera permissions** required in browser
3. Test the feature:
   - Navigate to AI Trainer → Form Correction
   - Allow camera access
   - Select an exercise (e.g., "Squat")
   - Perform the exercise in front of camera
   - Get real-time feedback

**Performance:** Works best with:
- Good lighting
- Full body visible in frame
- Stable internet connection

### AI Chatbot Trainer

1. Ensure OpenAI API key is configured
2. Navigate to AI Trainer → Chatbot
3. Start asking fitness questions!

**Example Questions:**
- "How do I build muscle?"
- "What should I eat before a workout?"
- "Can you explain proper squat form?"

### Social Feed

1. **WebSocket connection required** for real-time updates
2. Test by:
   - Creating a post
   - Liking posts
   - Following users
   - Commenting on posts

### GPS Activity Tracking

1. **Location permissions required**
2. Works best outdoors with GPS signal
3. Test by:
   - Navigate to GPS → Start Activity
   - Choose activity type (running, cycling, walking)
   - Allow location access
   - Start tracking

### Push Notifications

1. Firebase setup required (see Configuration section)
2. Add Firebase service worker to `client/public/`
3. Test by enabling notifications in Settings
4. Send test notification from Firebase Console

### Multi-Language Support

1. Default languages: English, French
2. Add more languages in `client/src/i18n/locales/`
3. Switch language in Settings → Language

---

## 🏗️ Building for Production

### Build Client

```bash
cd client
npm run build
```

Optimized production build will be created in `client/build/`

### Production Server Setup

```bash
cd server
npm start
```

### Docker Deployment

```bash
# Build images
docker-compose build

# Start all services
docker-compose up -d

# View logs
docker-compose logs -f
```

**Docker Compose includes:**
- Node.js server
- React client (served with nginx)
- MongoDB
- Redis

---

## 🔐 Security Best Practices

### Before Deploying to Production:

1. **Change all default secrets**
   - JWT_SECRET
   - Database passwords
   - API keys

2. **Enable HTTPS**
   - Use Let's Encrypt for SSL certificates
   - Configure reverse proxy (nginx/Apache)

3. **Set up CORS properly**
   - Whitelist only your domain
   - Remove localhost from allowed origins

4. **Rate Limiting**
   - Configure appropriate limits
   - Add rate limiting to expensive AI endpoints

5. **Environment Variables**
   - Never commit `.env` files
   - Use environment variable managers in production

6. **Database Security**
   - Enable authentication
   - Use strong passwords
   - Regularly backup data

---

## 📊 Monitoring & Logging

### Application Monitoring

**Winston Logger** is configured for server logging:

```javascript
// View logs
tail -f server/logs/error.log
tail -f server/logs/combined.log
```

### Database Monitoring

```bash
# MongoDB shell
mongo

# Show databases
show dbs

# Use database
use todogym

# Show collections
show collections

# Get collection stats
db.users.stats()
```

---

## 🐛 Troubleshooting

### Common Issues

**1. MongoDB Connection Error**
```
Error: connect ECONNREFUSED 127.0.0.1:27017
```
**Solution:** Start MongoDB service

---

**2. OpenAI API Error**
```
Error: OpenAI API key not found
```
**Solution:** Add `OPENAI_API_KEY` to server `.env`

---

**3. Port Already in Use**
```
Error: listen EADDRINUSE: address already in use :::4000
```
**Solution:** Kill process using port or change PORT in `.env`

---

**4. TensorFlow.js WebGL Error**
```
Error: WebGL backend initialization failed
```
**Solution:** 
- Update graphics drivers
- Try different browser (Chrome recommended)
- Enable hardware acceleration

---

**5. Camera Permission Denied**
```
Error: Permission denied
```
**Solution:** 
- Check browser permissions
- Use HTTPS (required for camera in production)
- Clear browser cache

---

## 📚 Additional Resources

- **Documentation:** `/docs` folder
- **API Documentation:** Visit GraphQL Playground at `http://localhost:4000/graphql`
- **Component Storybook:** (Coming soon)
- **Video Tutorials:** (Coming soon)

---

## 🆘 Getting Help

- **GitHub Issues:** [Create an issue](https://github.com/your-username/TodoGym/issues)
- **Discord Community:** [Join our server](https://discord.gg/todogym)
- **Email Support:** support@todogym.com

---

## 🎉 You're Ready!

Your TodoGym Pro application is now set up and ready to use!

### Next Steps:

1. ✅ Create your first account
2. ✅ Set up your fitness profile
3. ✅ Generate an AI workout plan
4. ✅ Log your first workout
5. ✅ Track your nutrition
6. ✅ Connect with friends on the social feed

**Happy training! 💪🏋️‍♀️**

---

## 📝 Version Information

- **Current Version:** 2.0.0
- **Last Updated:** December 2025
- **Node.js:** v18+
- **React:** v18.2
- **MongoDB:** v6.0+

