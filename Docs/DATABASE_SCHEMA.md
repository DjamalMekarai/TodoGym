# TodoGym Pro - Complete Database Schema

## 📊 MongoDB Collections

---

### 1. Users Collection

```javascript
{
  _id: ObjectId,
  username: String,                    // Unique username
  email: String,                       // Unique email
  password: String,                    // Bcrypt hashed
  
  // Profile Information
  profile: {
    firstName: String,
    lastName: String,
    avatar: String,                    // URL to profile picture
    bio: String,
    dateOfBirth: Date,
    gender: String,                    // male, female, other
    location: {
      country: String,
      city: String,
      coordinates: {
        lat: Number,
        lng: Number
      }
    }
  },
  
  // Physical Stats
  stats: {
    height: Number,                    // cm
    weight: Number,                    // kg
    targetWeight: Number,
    bodyFat: Number,                   // percentage
    activityLevel: String,             // sedentary, light, moderate, active, very_active
    fitnessGoal: String                // lose_weight, maintain, gain_muscle, improve_fitness
  },
  
  // Fitness Profile
  fitnessProfile: {
    experience: String,                // beginner, intermediate, advanced
    availableEquipment: [String],      // dumbbells, barbell, machine, etc.
    workoutPreference: [String],       // cardio, strength, flexibility, etc.
    injuries: [String],
    limitations: [String]
  },
  
  // Nutrition Goals
  nutritionGoals: {
    dailyCalories: Number,
    protein: Number,                   // grams
    carbs: Number,
    fats: Number,
    water: Number,                     // ml
    dietType: String                   // standard, vegan, vegetarian, keto, paleo
  },
  
  // Settings
  settings: {
    language: String,                  // en, fr, es, de, etc.
    theme: String,                     // light, dark, auto
    units: String,                     // metric, imperial
    notifications: {
      email: Boolean,
      push: Boolean,
      workoutReminder: Boolean,
      mealReminder: Boolean,
      waterReminder: Boolean,
      socialUpdates: Boolean
    },
    privacy: {
      profileVisibility: String,       // public, friends, private
      showStats: Boolean,
      showActivity: Boolean
    }
  },
  
  // Social
  social: {
    followers: [ObjectId],             // User IDs
    following: [ObjectId],
    friends: [ObjectId],
    totalPosts: Number,
    totalLikes: Number
  },
  
  // Subscriptions & Achievements
  subscription: {
    type: String,                      // free, premium, pro
    startDate: Date,
    endDate: Date,
    status: String                     // active, expired, cancelled
  },
  
  achievements: [{
    type: ObjectId,                    // Achievement ID
    unlockedAt: Date
  }],
  
  // Authentication
  emailVerified: Boolean,
  verificationToken: String,
  resetPasswordToken: String,
  resetPasswordExpires: Date,
  twoFactorSecret: String,
  twoFactorEnabled: Boolean,
  
  // OAuth
  googleId: String,
  facebookId: String,
  appleId: String,
  
  // Device Tokens for Push Notifications
  deviceTokens: [{
    token: String,
    platform: String,                  // ios, android, web
    createdAt: Date
  }],
  
  // Metadata
  lastLogin: Date,
  loginCount: Number,
  isActive: Boolean,
  isDeleted: Boolean,
  createdAt: Date,
  updatedAt: Date
}
```

**Indexes:**
- `email` (unique)
- `username` (unique)
- `googleId`, `facebookId`, `appleId` (unique, sparse)
- `social.followers`, `social.following`

---

### 2. Exercises Collection

```javascript
{
  _id: ObjectId,
  
  // Basic Info
  name: String,                        // Exercise name
  slug: String,                        // URL-friendly name
  description: String,
  instructions: [String],              // Step-by-step instructions
  
  // Classification
  category: String,                    // strength, cardio, flexibility, balance
  muscleGroups: [{
    primary: [String],                 // chest, back, legs, etc.
    secondary: [String]
  }],
  equipment: [String],                 // barbell, dumbbells, machine, bodyweight
  difficulty: String,                  // beginner, intermediate, advanced
  
  // Media
  media: {
    images: [String],                  // URLs to images
    videos: [String],                  // URLs to videos
    thumbnails: [String],
    animations: [String]               // GIF URLs
  },
  
  // Mechanics
  mechanics: {
    force: String,                     // push, pull, static
    movementType: String,              // compound, isolation
    plane: String                      // sagittal, frontal, transverse
  },
  
  // Variations & Alternatives
  variations: [ObjectId],              // Related exercise IDs
  alternatives: [ObjectId],
  
  // Safety & Tips
  commonMistakes: [String],
  safetyTips: [String],
  breathingPattern: String,
  
  // Metrics
  metrics: {
    views: Number,
    favorites: Number,
    averageRating: Number,
    totalRatings: Number
  },
  
  // AI/ML Data
  formCheckpoints: [{                  // For pose detection
    jointName: String,
    minAngle: Number,
    maxAngle: Number,
    phase: String                      // start, mid, end
  }],
  
  // Custom Exercises
  isCustom: Boolean,
  createdBy: ObjectId,                 // User ID (if custom)
  
  // Status
  isActive: Boolean,
  isApproved: Boolean,
  createdAt: Date,
  updatedAt: Date
}
```

**Indexes:**
- `slug` (unique)
- `name` (text index)
- `muscleGroups.primary`, `equipment`, `difficulty`
- `createdBy`

---

### 3. Workouts Collection

```javascript
{
  _id: ObjectId,
  userId: ObjectId,
  
  // Basic Info
  name: String,
  description: String,
  type: String,                        // strength, cardio, mixed, custom
  
  // Exercises in Workout
  exercises: [{
    exerciseId: ObjectId,
    order: Number,
    sets: Number,
    reps: Number,                      // or null for time-based
    duration: Number,                  // seconds (for timed exercises)
    weight: Number,                    // kg
    restTime: Number,                  // seconds
    notes: String,
    superset: Boolean,
    supersetGroup: Number              // Group ID for supersets
  }],
  
  // Workout Details
  details: {
    totalDuration: Number,             // minutes (estimated)
    difficulty: String,
    caloriesBurned: Number,            // estimated
    equipment: [String],
    muscleGroups: [String]
  },
  
  // Scheduling
  schedule: {
    isScheduled: Boolean,
    scheduledDate: Date,
    recurringPattern: String,          // daily, weekly, custom
    recurringDays: [Number]            // 0-6 (Sunday-Saturday)
  },
  
  // Tracking
  stats: {
    timesCompleted: Number,
    lastCompleted: Date,
    averageDuration: Number,
    totalVolume: Number                // Total weight lifted (kg)
  },
  
  // Sharing
  isPublic: Boolean,
  isTemplate: Boolean,
  sharedWith: [ObjectId],              // User IDs
  likes: Number,
  saves: Number,
  
  createdAt: Date,
  updatedAt: Date
}
```

**Indexes:**
- `userId`
- `schedule.scheduledDate`
- `isPublic`, `isTemplate`

---

### 4. WorkoutSessions Collection

```javascript
{
  _id: ObjectId,
  userId: ObjectId,
  workoutId: ObjectId,
  
  // Session Info
  startTime: Date,
  endTime: Date,
  duration: Number,                    // actual duration in seconds
  status: String,                      // in_progress, completed, cancelled
  
  // Session Data
  exercises: [{
    exerciseId: ObjectId,
    sets: [{
      setNumber: Number,
      reps: Number,
      weight: Number,
      duration: Number,
      isCompleted: Boolean,
      restTime: Number,
      oneRepMax: Number,               // calculated
      volume: Number,                  // weight * reps
      perceivedExertion: Number        // 1-10 scale
    }]
  }],
  
  // Performance Metrics
  metrics: {
    totalVolume: Number,               // kg
    totalReps: Number,
    totalSets: Number,
    caloriesBurned: Number,
    averageHeartRate: Number,
    maxHeartRate: Number
  },
  
  // Session Notes
  notes: String,
  mood: String,                        // great, good, okay, bad
  energy: Number,                      // 1-10
  difficulty: Number,                  // 1-10
  
  // GPS Data (for outdoor workouts)
  gpsData: {
    distance: Number,                  // meters
    route: [{
      lat: Number,
      lng: Number,
      timestamp: Date,
      altitude: Number,
      speed: Number
    }],
    averagePace: Number,
    maxSpeed: Number
  },
  
  createdAt: Date,
  updatedAt: Date
}
```

**Indexes:**
- `userId`, `workoutId`
- `startTime`, `status`
- `createdAt` (for time-series queries)

---

### 5. Foods Collection

```javascript
{
  _id: ObjectId,
  
  // Basic Info
  name: String,
  brand: String,
  barcode: String,                     // UPC/EAN
  
  // Nutrition per serving
  nutrition: {
    servingSize: Number,               // grams
    servingUnit: String,               // g, ml, cup, piece
    calories: Number,
    protein: Number,                   // grams
    carbs: Number,
    fiber: Number,
    sugar: Number,
    fats: Number,
    saturatedFat: Number,
    transFat: Number,
    cholesterol: Number,               // mg
    sodium: Number,                    // mg
    
    // Micronutrients
    vitamins: {
      vitaminA: Number,
      vitaminC: Number,
      vitaminD: Number,
      vitaminE: Number,
      vitaminK: Number,
      vitaminB6: Number,
      vitaminB12: Number
    },
    minerals: {
      calcium: Number,
      iron: Number,
      magnesium: Number,
      potassium: Number,
      zinc: Number
    }
  },
  
  // Categorization
  category: String,                    // protein, vegetable, fruit, grain, dairy, etc.
  tags: [String],                      // vegan, gluten-free, organic, etc.
  
  // Images
  images: [String],
  
  // Source
  isCustom: Boolean,
  createdBy: ObjectId,
  dataSource: String,                  // usda, manual, api
  
  // Verification
  isVerified: Boolean,
  verifiedBy: ObjectId,
  
  createdAt: Date,
  updatedAt: Date
}
```

**Indexes:**
- `name` (text index)
- `barcode` (unique, sparse)
- `category`, `tags`

---

### 6. MealLogs Collection

```javascript
{
  _id: ObjectId,
  userId: ObjectId,
  
  // Meal Info
  date: Date,
  mealType: String,                    // breakfast, lunch, dinner, snack
  
  // Foods in meal
  foods: [{
    foodId: ObjectId,
    servings: Number,
    servingSize: Number,
    
    // Nutrition totals for this food item
    calories: Number,
    protein: Number,
    carbs: Number,
    fats: Number
  }],
  
  // Meal Totals
  totals: {
    calories: Number,
    protein: Number,
    carbs: Number,
    fats: Number,
    fiber: Number
  },
  
  // Additional Info
  notes: String,
  photos: [String],
  location: String,
  
  createdAt: Date,
  updatedAt: Date
}
```

**Indexes:**
- `userId`, `date`
- `mealType`

---

### 7. Recipes Collection

```javascript
{
  _id: ObjectId,
  userId: ObjectId,                    // Recipe creator
  
  // Basic Info
  title: String,
  description: String,
  images: [String],
  
  // Recipe Details
  prepTime: Number,                    // minutes
  cookTime: Number,
  totalTime: Number,
  servings: Number,
  difficulty: String,                  // easy, medium, hard
  cuisine: String,
  mealType: [String],                  // breakfast, lunch, dinner, snack
  dietType: [String],                  // vegan, vegetarian, keto, etc.
  
  // Ingredients
  ingredients: [{
    foodId: ObjectId,
    amount: Number,
    unit: String,
    notes: String
  }],
  
  // Instructions
  instructions: [{
    step: Number,
    description: String,
    image: String,
    timer: Number                      // optional timer in seconds
  }],
  
  // Nutrition per serving
  nutrition: {
    calories: Number,
    protein: Number,
    carbs: Number,
    fats: Number,
    fiber: Number
  },
  
  // User Engagement
  ratings: [{
    userId: ObjectId,
    rating: Number,                    // 1-5
    review: String,
    createdAt: Date
  }],
  averageRating: Number,
  totalRatings: Number,
  saves: Number,
  views: Number,
  
  // Sharing
  isPublic: Boolean,
  tags: [String],
  
  createdAt: Date,
  updatedAt: Date
}
```

**Indexes:**
- `userId`
- `title` (text index)
- `cuisine`, `mealType`, `dietType`, `tags`
- `averageRating`

---

### 8. WaterLogs Collection

```javascript
{
  _id: ObjectId,
  userId: ObjectId,
  
  date: Date,
  
  logs: [{
    timestamp: Date,
    amount: Number,                    // ml
    type: String                       // water, tea, coffee, juice
  }],
  
  dailyTotal: Number,                  // ml
  dailyGoal: Number,                   // ml
  goalReached: Boolean,
  
  createdAt: Date,
  updatedAt: Date
}
```

**Indexes:**
- `userId`, `date` (compound, unique)

---

### 9. Posts Collection

```javascript
{
  _id: ObjectId,
  userId: ObjectId,
  
  // Post Content
  content: String,
  images: [String],
  videos: [String],
  
  // Post Type
  type: String,                        // text, workout, progress, achievement, recipe
  
  // Related Data
  workoutId: ObjectId,                 // if workout post
  recipeId: ObjectId,                  // if recipe post
  achievementId: ObjectId,             // if achievement post
  progressPhotoId: ObjectId,           // if progress post
  
  // Engagement
  likes: Number,
  comments: Number,
  shares: Number,
  
  // Privacy
  visibility: String,                  // public, friends, private
  
  // Hashtags & Mentions
  hashtags: [String],
  mentions: [ObjectId],                // User IDs
  
  // Status
  isEdited: Boolean,
  editedAt: Date,
  isPinned: Boolean,
  
  createdAt: Date,
  updatedAt: Date
}
```

**Indexes:**
- `userId`
- `createdAt` (for feed sorting)
- `hashtags`, `type`

---

### 10. Comments Collection

```javascript
{
  _id: ObjectId,
  postId: ObjectId,
  userId: ObjectId,
  
  content: String,
  
  // Threading
  parentCommentId: ObjectId,           // for nested comments
  replyCount: Number,
  
  // Engagement
  likes: Number,
  
  // Status
  isEdited: Boolean,
  editedAt: Date,
  isDeleted: Boolean,
  
  createdAt: Date,
  updatedAt: Date
}
```

**Indexes:**
- `postId`, `userId`
- `parentCommentId`

---

### 11. Likes Collection

```javascript
{
  _id: ObjectId,
  userId: ObjectId,
  
  targetId: ObjectId,                  // Post or Comment ID
  targetType: String,                  // post, comment
  
  createdAt: Date
}
```

**Indexes:**
- `userId`, `targetId` (compound, unique)
- `targetId`, `targetType`

---

### 12. Follows Collection

```javascript
{
  _id: ObjectId,
  followerId: ObjectId,                // User who follows
  followingId: ObjectId,               // User being followed
  
  status: String,                      // pending, accepted (for private accounts)
  
  createdAt: Date,
  updatedAt: Date
}
```

**Indexes:**
- `followerId`, `followingId` (compound, unique)
- `followingId`, `status`

---

### 13. ProgressLogs Collection

```javascript
{
  _id: ObjectId,
  userId: ObjectId,
  
  date: Date,
  
  // Weight & Body Composition
  weight: Number,                      // kg
  bodyFat: Number,                     // percentage
  muscleMass: Number,                  // kg
  waterPercentage: Number,
  bmr: Number,                         // Basal Metabolic Rate
  
  // Body Measurements (cm)
  measurements: {
    neck: Number,
    shoulders: Number,
    chest: Number,
    leftArm: Number,
    rightArm: Number,
    waist: Number,
    hips: Number,
    leftThigh: Number,
    rightThigh: Number,
    leftCalf: Number,
    rightCalf: Number
  },
  
  // Photos
  photos: [{
    url: String,
    angle: String,                     // front, back, side
    thumbnail: String
  }],
  
  // Notes
  notes: String,
  mood: String,
  energy: Number,
  
  createdAt: Date,
  updatedAt: Date
}
```

**Indexes:**
- `userId`, `date`

---

### 14. PersonalRecords Collection

```javascript
{
  _id: ObjectId,
  userId: ObjectId,
  exerciseId: ObjectId,
  
  // Record Details
  recordType: String,                  // one_rep_max, max_reps, max_volume, longest_duration
  value: Number,
  unit: String,                        // kg, reps, seconds
  
  // Context
  workoutSessionId: ObjectId,
  date: Date,
  notes: String,
  videoUrl: String,
  
  // Verification
  isVerified: Boolean,
  
  createdAt: Date,
  updatedAt: Date
}
```

**Indexes:**
- `userId`, `exerciseId`
- `recordType`, `value`

---

### 15. Todos Collection

```javascript
{
  _id: ObjectId,
  userId: ObjectId,
  
  // Todo Info
  title: String,
  description: String,
  
  // Status
  completed: Boolean,
  completedAt: Date,
  
  // Priority & Category
  priority: String,                    // low, medium, high
  category: String,                    // workout, nutrition, health, personal
  
  // Due Date
  dueDate: Date,
  reminder: Date,
  
  // Subtasks
  subtasks: [{
    title: String,
    completed: Boolean
  }],
  
  createdAt: Date,
  updatedAt: Date
}
```

**Indexes:**
- `userId`
- `completed`, `dueDate`

---

### 16. Goals Collection

```javascript
{
  _id: ObjectId,
  userId: ObjectId,
  
  // Goal Info
  title: String,
  description: String,
  type: String,                        // weight, strength, endurance, habit
  
  // Target
  startValue: Number,
  targetValue: Number,
  currentValue: Number,
  unit: String,
  
  // Timeline
  startDate: Date,
  targetDate: Date,
  
  // Progress
  progress: Number,                    // percentage
  milestones: [{
    value: Number,
    date: Date,
    isReached: Boolean,
    reachedAt: Date
  }],
  
  // Status
  status: String,                      // active, paused, completed, abandoned
  
  createdAt: Date,
  updatedAt: Date
}
```

**Indexes:**
- `userId`
- `status`, `targetDate`

---

### 17. Habits Collection

```javascript
{
  _id: ObjectId,
  userId: ObjectId,
  
  // Habit Info
  name: String,
  description: String,
  icon: String,
  color: String,
  
  // Frequency
  frequency: String,                   // daily, weekly, custom
  targetDays: [Number],                // 0-6 (for weekly habits)
  targetCount: Number,                 // times per period
  
  // Tracking
  logs: [{
    date: Date,
    completed: Boolean,
    notes: String
  }],
  
  // Stats
  currentStreak: Number,
  longestStreak: Number,
  totalCompletions: Number,
  
  // Settings
  reminder: {
    enabled: Boolean,
    time: String,                      // HH:MM format
    days: [Number]
  },
  
  isActive: Boolean,
  
  createdAt: Date,
  updatedAt: Date
}
```

**Indexes:**
- `userId`
- `isActive`

---

### 18. Notifications Collection

```javascript
{
  _id: ObjectId,
  userId: ObjectId,
  
  // Notification Content
  type: String,                        // like, comment, follow, achievement, reminder, system
  title: String,
  message: String,
  
  // Related Data
  relatedUserId: ObjectId,             // User who triggered notification
  relatedPostId: ObjectId,
  relatedCommentId: ObjectId,
  relatedWorkoutId: ObjectId,
  
  // Action
  actionUrl: String,
  actionType: String,
  
  // Status
  isRead: Boolean,
  readAt: Date,
  
  // Priority
  priority: String,                    // low, normal, high
  
  // Delivery
  channels: {
    push: Boolean,
    email: Boolean,
    inApp: Boolean
  },
  sentAt: Date,
  
  createdAt: Date,
  expiresAt: Date
}
```

**Indexes:**
- `userId`, `isRead`
- `createdAt`
- `expiresAt` (TTL index)

---

### 19. ChatMessages Collection

```javascript
{
  _id: ObjectId,
  userId: ObjectId,
  
  // Message
  message: String,
  
  // Chatbot Response
  response: String,
  responseTime: Number,                // ms
  
  // Context
  context: {
    previousMessages: [ObjectId],      // Last N message IDs
    userGoals: [String],
    userStats: Object,
    sessionId: String
  },
  
  // Intent & Entities
  intent: String,                      // workout_request, nutrition_advice, form_check
  entities: Object,                    // Extracted entities from NLP
  
  // Feedback
  rating: Number,                      // 1-5
  helpful: Boolean,
  
  // AI Metadata
  model: String,                       // gpt-4, gpt-3.5-turbo
  tokensUsed: Number,
  confidence: Number,
  
  createdAt: Date
}
```

**Indexes:**
- `userId`
- `createdAt`
- `context.sessionId`

---

### 20. FormAnalyses Collection

```javascript
{
  _id: ObjectId,
  userId: ObjectId,
  exerciseId: ObjectId,
  workoutSessionId: ObjectId,
  
  // Analysis Data
  videoUrl: String,
  thumbnailUrl: String,
  duration: Number,                    // seconds
  
  // Pose Detection Results
  frames: [{
    timestamp: Number,                 // milliseconds
    keypoints: [{
      name: String,                    // shoulder, elbow, hip, knee, etc.
      x: Number,
      y: Number,
      confidence: Number
    }],
    angles: [{
      joint: String,
      angle: Number,
      optimal: Number,
      deviation: Number
    }]
  }],
  
  // Overall Scores
  overallScore: Number,                // 0-100
  formScore: Number,
  rangeOfMotionScore: Number,
  stabilityScore: Number,
  tempoScore: Number,
  
  // Issues Detected
  issues: [{
    type: String,                      // poor_form, limited_rom, instability
    severity: String,                  // minor, moderate, major
    description: String,
    timestamp: Number,
    frameIndex: Number,
    suggestions: [String]
  }],
  
  // Recommendations
  recommendations: [String],
  
  // Processing Info
  processingTime: Number,              // ms
  modelVersion: String,
  
  createdAt: Date
}
```

**Indexes:**
- `userId`, `exerciseId`
- `workoutSessionId`
- `createdAt`

---

### 21. AIWorkoutPlans Collection

```javascript
{
  _id: ObjectId,
  userId: ObjectId,
  
  // Generation Request
  request: {
    goal: String,                      // build_muscle, lose_fat, improve_endurance
    experience: String,
    equipment: [String],
    daysPerWeek: Number,
    sessionDuration: Number,           // minutes
    focusAreas: [String],
    injuries: [String]
  },
  
  // Generated Plan
  plan: {
    title: String,
    description: String,
    duration: Number,                  // weeks
    progressionStrategy: String,
    
    weeks: [{
      weekNumber: Number,
      focus: String,
      workouts: [{
        dayOfWeek: Number,
        workoutId: ObjectId,
        exercises: [{
          exerciseId: ObjectId,
          sets: Number,
          reps: String,                // could be range like "8-12"
          weight: String,               // percentage or specific
          restTime: Number,
          notes: String
        }]
      }]
    }]
  },
  
  // AI Metadata
  generatedBy: String,                 // model name
  tokensUsed: Number,
  generationTime: Number,              // ms
  confidence: Number,
  
  // User Interaction
  rating: Number,
  feedback: String,
  isActive: Boolean,
  startedAt: Date,
  completedAt: Date,
  
  createdAt: Date,
  updatedAt: Date
}
```

**Indexes:**
- `userId`
- `isActive`

---

### 22. Activities Collection (GPS Tracking)

```javascript
{
  _id: ObjectId,
  userId: ObjectId,
  
  // Activity Info
  type: String,                        // running, cycling, walking, hiking
  name: String,
  description: String,
  
  // Time
  startTime: Date,
  endTime: Date,
  duration: Number,                    // seconds
  
  // GPS Data
  route: [{
    lat: Number,
    lng: Number,
    altitude: Number,                  // meters
    timestamp: Date,
    accuracy: Number,
    speed: Number,                     // m/s
    heartRate: Number
  }],
  
  // Stats
  stats: {
    distance: Number,                  // meters
    averagePace: Number,               // min/km
    averageSpeed: Number,              // km/h
    maxSpeed: Number,
    elevation: {
      gain: Number,                    // meters
      loss: Number,
      min: Number,
      max: Number
    },
    calories: Number,
    averageHeartRate: Number,
    maxHeartRate: Number
  },
  
  // Splits (for running)
  splits: [{
    distance: Number,                  // meters (usually 1000)
    duration: Number,                  // seconds
    pace: Number,
    elevation: Number
  }],
  
  // Weather
  weather: {
    temperature: Number,
    conditions: String,
    humidity: Number,
    windSpeed: Number
  },
  
  // Social
  isPublic: Boolean,
  likes: Number,
  comments: Number,
  
  // Map
  staticMapUrl: String,
  
  createdAt: Date,
  updatedAt: Date
}
```

**Indexes:**
- `userId`
- `type`, `startTime`

---

## 🔗 Relationships

### One-to-Many
- User → Workouts
- User → WorkoutSessions
- User → MealLogs
- User → Posts
- User → ProgressLogs
- Workout → WorkoutSessions
- Post → Comments

### Many-to-Many
- User ↔ User (Followers/Following via Follows collection)
- User ↔ Post (Likes via Likes collection)
- User ↔ Exercise (Favorites - virtual)

### Referenced Relationships
- WorkoutSession.workoutId → Workout._id
- Post.userId → User._id
- Comment.postId → Post._id
- MealLog.foods.foodId → Food._id

---

## 📈 Data Volume Estimates

**For 100,000 users:**
- Users: 100,000 documents
- Exercises: 5,000 documents (mostly static)
- Workouts: 500,000 documents (5 per user)
- WorkoutSessions: 5,000,000 documents (50 per user over time)
- Foods: 100,000 documents
- MealLogs: 10,000,000 documents (100 per user)
- Posts: 2,000,000 documents (20 per user)
- Comments: 10,000,000 documents
- Notifications: 20,000,000 documents

**Storage Requirements:**
- Estimated: 50-100 GB for 100K users
- With media (images/videos): +200-500 GB

---

## 🔒 Security Considerations

1. **Sensitive Data Encryption:**
   - User passwords (bcrypt)
   - Payment information (if stored)
   - OAuth tokens

2. **Field-Level Permissions:**
   - Profile privacy settings
   - Workout visibility
   - Social post privacy

3. **Data Retention:**
   - Delete old notifications (TTL index)
   - Archive inactive user data
   - Purge deleted user data after grace period

4. **Backup Strategy:**
   - Daily automated backups
   - Point-in-time recovery
   - Geographic redundancy

---

## 🚀 Performance Optimization

1. **Indexing Strategy:**
   - Compound indexes for common query patterns
   - Text indexes for search functionality
   - TTL indexes for auto-expiring data

2. **Caching:**
   - Redis for frequently accessed data
   - User sessions
   - Exercise library
   - Social feed

3. **Aggregation Pipelines:**
   - Dashboard statistics
   - Progress trends
   - Social feed generation
   - Leaderboards

4. **Sharding Strategy:**
   - Shard by userId for user-specific collections
   - Geographic sharding for global distribution

