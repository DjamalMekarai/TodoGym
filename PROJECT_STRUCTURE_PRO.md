# TodoGym Pro - Complete Project Structure

## 📁 Root Directory

```
TodoGym-Pro/
├── client/                          # Frontend Application
├── server/                          # Backend Application
├── mobile/                          # React Native App (Future)
├── docs/                            # Documentation
├── scripts/                         # Build & deployment scripts
├── docker-compose.yml              # Docker orchestration
├── .github/                        # GitHub Actions CI/CD
├── README.md
└── LICENSE
```

---

## ⚛️ Frontend Structure (client/)

```
client/
├── public/
│   ├── index.html
│   ├── manifest.json              # PWA manifest
│   ├── robots.txt
│   ├── service-worker.js          # PWA service worker
│   ├── firebase-messaging-sw.js   # FCM service worker
│   └── assets/
│       ├── icons/
│       ├── images/
│       └── animations/
│
├── src/
│   ├── App.jsx                    # Root component
│   ├── index.js                   # Entry point
│   ├── setupTests.js
│   │
│   ├── assets/                    # Static assets
│   │   ├── images/
│   │   │   ├── logo.svg
│   │   │   ├── default-avatar.png
│   │   │   ├── exercise-placeholders/
│   │   │   └── landing/
│   │   ├── videos/
│   │   │   └── tutorial-videos/
│   │   ├── animations/
│   │   │   └── lottie-files/
│   │   ├── fonts/
│   │   └── styles/
│   │       ├── variables.css
│   │       ├── global.css
│   │       ├── themes.css
│   │       └── animations.css
│   │
│   ├── components/                # Reusable components
│   │   │
│   │   ├── common/               # Common UI components
│   │   │   ├── Button/
│   │   │   │   ├── Button.jsx
│   │   │   │   ├── Button.styles.js
│   │   │   │   └── Button.test.js
│   │   │   ├── Input/
│   │   │   ├── Select/
│   │   │   ├── Checkbox/
│   │   │   ├── Radio/
│   │   │   ├── Switch/
│   │   │   ├── Slider/
│   │   │   ├── DatePicker/
│   │   │   ├── TimePicker/
│   │   │   ├── Card/
│   │   │   ├── Modal/
│   │   │   ├── Dialog/
│   │   │   ├── Drawer/
│   │   │   ├── Tabs/
│   │   │   ├── Accordion/
│   │   │   ├── Tooltip/
│   │   │   ├── Badge/
│   │   │   ├── Chip/
│   │   │   ├── Avatar/
│   │   │   ├── Loader/
│   │   │   ├── Spinner/
│   │   │   ├── Progress/
│   │   │   ├── Alert/
│   │   │   ├── Snackbar/
│   │   │   └── ErrorBoundary/
│   │   │
│   │   ├── layout/               # Layout components
│   │   │   ├── Header/
│   │   │   │   ├── Header.jsx
│   │   │   │   ├── SearchBar.jsx
│   │   │   │   ├── UserMenu.jsx
│   │   │   │   └── NotificationBell.jsx
│   │   │   ├── Sidebar/
│   │   │   │   ├── Sidebar.jsx
│   │   │   │   ├── SidebarNav.jsx
│   │   │   │   └── SidebarItem.jsx
│   │   │   ├── Footer/
│   │   │   ├── Container/
│   │   │   ├── Grid/
│   │   │   └── PageLayout/
│   │   │
│   │   ├── auth/                 # Authentication components
│   │   │   ├── LoginForm/
│   │   │   │   ├── LoginForm.jsx
│   │   │   │   ├── LoginForm.styles.js
│   │   │   │   └── SocialLogin.jsx
│   │   │   ├── RegisterForm/
│   │   │   ├── ForgotPassword/
│   │   │   ├── ResetPassword/
│   │   │   ├── EmailVerification/
│   │   │   ├── TwoFactorAuth/
│   │   │   ├── ProtectedRoute/
│   │   │   └── AuthGuard/
│   │   │
│   │   ├── dashboard/            # Dashboard widgets
│   │   │   ├── QuickStats/
│   │   │   │   ├── QuickStats.jsx
│   │   │   │   ├── StatCard.jsx
│   │   │   │   └── StatCard.styles.js
│   │   │   ├── ProgressCharts/
│   │   │   │   ├── WeightChart.jsx
│   │   │   │   ├── CalorieChart.jsx
│   │   │   │   ├── WorkoutFrequency.jsx
│   │   │   │   └── MacroDistribution.jsx
│   │   │   ├── RecentActivity/
│   │   │   ├── GoalProgress/
│   │   │   ├── WeeklyOverview/
│   │   │   ├── PersonalizedInsights/
│   │   │   ├── WidgetContainer/
│   │   │   └── CustomizableGrid/
│   │   │
│   │   ├── exercises/            # Exercise components
│   │   │   ├── ExerciseCard/
│   │   │   │   ├── ExerciseCard.jsx
│   │   │   │   ├── ExerciseMedia.jsx
│   │   │   │   └── ExerciseInfo.jsx
│   │   │   ├── ExerciseList/
│   │   │   │   ├── ExerciseList.jsx
│   │   │   │   └── ExerciseListItem.jsx
│   │   │   ├── ExerciseDetail/
│   │   │   │   ├── ExerciseDetail.jsx
│   │   │   │   ├── InstructionsTab.jsx
│   │   │   │   ├── VideoTab.jsx
│   │   │   │   ├── AlternativesTab.jsx
│   │   │   │   └── ReviewsTab.jsx
│   │   │   ├── ExerciseFilters/
│   │   │   │   ├── ExerciseFilters.jsx
│   │   │   │   ├── MuscleGroupFilter.jsx
│   │   │   │   ├── EquipmentFilter.jsx
│   │   │   │   └── DifficultyFilter.jsx
│   │   │   ├── ExerciseSearch/
│   │   │   ├── ExerciseVideo/
│   │   │   └── ExerciseAnimation/
│   │   │
│   │   ├── workouts/             # Workout components
│   │   │   ├── WorkoutCard/
│   │   │   ├── WorkoutList/
│   │   │   ├── WorkoutBuilder/
│   │   │   │   ├── WorkoutBuilder.jsx
│   │   │   │   ├── DragDropExercise.jsx
│   │   │   │   ├── ExerciseSelector.jsx
│   │   │   │   └── WorkoutPreview.jsx
│   │   │   ├── WorkoutSession/
│   │   │   │   ├── WorkoutSession.jsx
│   │   │   │   ├── ExerciseTimer.jsx
│   │   │   │   ├── RestTimer.jsx
│   │   │   │   ├── SetLogger.jsx
│   │   │   │   └── WorkoutSummary.jsx
│   │   │   ├── WorkoutHistory/
│   │   │   ├── WorkoutCalendar/
│   │   │   └── WorkoutTemplates/
│   │   │
│   │   ├── ai-trainer/           # AI Features
│   │   │   ├── AIWorkoutGenerator/
│   │   │   │   ├── AIWorkoutGenerator.jsx
│   │   │   │   ├── GoalSelector.jsx
│   │   │   │   ├── TimeSelector.jsx
│   │   │   │   ├── EquipmentSelector.jsx
│   │   │   │   ├── GenerationProgress.jsx
│   │   │   │   └── GeneratedPlan.jsx
│   │   │   ├── FormCorrection/
│   │   │   │   ├── FormCorrection.jsx
│   │   │   │   ├── WebcamCapture.jsx
│   │   │   │   ├── PoseDetection.jsx
│   │   │   │   ├── FormOverlay.jsx
│   │   │   │   ├── ScoreDisplay.jsx
│   │   │   │   ├── FeedbackPanel.jsx
│   │   │   │   └── FormHistory.jsx
│   │   │   └── Chatbot/
│   │   │       ├── Chatbot.jsx
│   │   │       ├── ChatWindow.jsx
│   │   │       ├── MessageList.jsx
│   │   │       ├── MessageBubble.jsx
│   │   │       ├── ChatInput.jsx
│   │   │       ├── QuickReplies.jsx
│   │   │       ├── VoiceInput.jsx
│   │   │       └── ChatHistory.jsx
│   │   │
│   │   ├── nutrition/            # Nutrition components
│   │   │   ├── MealPlanner/
│   │   │   │   ├── MealPlanner.jsx
│   │   │   │   ├── DayView.jsx
│   │   │   │   ├── WeekView.jsx
│   │   │   │   ├── MealSlot.jsx
│   │   │   │   └── ShoppingList.jsx
│   │   │   ├── CalorieCounter/
│   │   │   │   ├── CalorieCounter.jsx
│   │   │   │   ├── FoodSearch.jsx
│   │   │   │   ├── BarcodeScanner.jsx
│   │   │   │   ├── QuickAdd.jsx
│   │   │   │   ├── MealLog.jsx
│   │   │   │   └── NutritionSummary.jsx
│   │   │   ├── MacroTracker/
│   │   │   │   ├── MacroTracker.jsx
│   │   │   │   ├── MacroPieChart.jsx
│   │   │   │   ├── MacroProgress.jsx
│   │   │   │   └── MacroGoals.jsx
│   │   │   ├── RecipeDatabase/
│   │   │   │   ├── RecipeList.jsx
│   │   │   │   ├── RecipeCard.jsx
│   │   │   │   ├── RecipeDetail.jsx
│   │   │   │   ├── RecipeForm.jsx
│   │   │   │   └── RecipeSearch.jsx
│   │   │   ├── WaterTracker/
│   │   │   │   ├── WaterTracker.jsx
│   │   │   │   ├── WaterProgress.jsx
│   │   │   │   ├── QuickAddButtons.jsx
│   │   │   │   └── WaterHistory.jsx
│   │   │   └── NutritionDashboard/
│   │   │
│   │   ├── social/               # Social features
│   │   │   ├── Feed/
│   │   │   │   ├── Feed.jsx
│   │   │   │   ├── FeedItem.jsx
│   │   │   │   ├── CreatePost.jsx
│   │   │   │   └── FeedFilters.jsx
│   │   │   ├── Post/
│   │   │   │   ├── Post.jsx
│   │   │   │   ├── PostHeader.jsx
│   │   │   │   ├── PostContent.jsx
│   │   │   │   ├── PostImages.jsx
│   │   │   │   ├── PostActions.jsx
│   │   │   │   ├── LikeButton.jsx
│   │   │   │   └── CommentSection.jsx
│   │   │   ├── Profile/
│   │   │   │   ├── UserProfile.jsx
│   │   │   │   ├── ProfileHeader.jsx
│   │   │   │   ├── ProfileStats.jsx
│   │   │   │   ├── ProfilePosts.jsx
│   │   │   │   └── EditProfile.jsx
│   │   │   ├── Followers/
│   │   │   │   ├── FollowersList.jsx
│   │   │   │   ├── FollowingList.jsx
│   │   │   │   └── FollowButton.jsx
│   │   │   ├── Challenges/
│   │   │   └── Leaderboard/
│   │   │
│   │   ├── progress/             # Progress tracking
│   │   │   ├── ProgressDashboard/
│   │   │   ├── WeightTracker/
│   │   │   │   ├── WeightTracker.jsx
│   │   │   │   ├── WeightChart.jsx
│   │   │   │   ├── WeightForm.jsx
│   │   │   │   └── WeightHistory.jsx
│   │   │   ├── Measurements/
│   │   │   │   ├── MeasurementsTracker.jsx
│   │   │   │   ├── MeasurementForm.jsx
│   │   │   │   └── BodyDiagram.jsx
│   │   │   ├── ProgressPhotos/
│   │   │   │   ├── PhotoGallery.jsx
│   │   │   │   ├── PhotoUpload.jsx
│   │   │   │   ├── PhotoComparison.jsx
│   │   │   │   └── PhotoTimeline.jsx
│   │   │   ├── PersonalRecords/
│   │   │   └── ProgressReports/
│   │   │
│   │   ├── todo/                 # Todo & tasks
│   │   │   ├── TodoList/
│   │   │   │   ├── TodoList.jsx
│   │   │   │   ├── TodoItem.jsx
│   │   │   │   └── TodoForm.jsx
│   │   │   ├── TaskManager/
│   │   │   ├── HabitTracker/
│   │   │   │   ├── HabitTracker.jsx
│   │   │   │   ├── HabitCard.jsx
│   │   │   │   ├── HabitCalendar.jsx
│   │   │   │   └── HabitStreak.jsx
│   │   │   └── Goals/
│   │   │       ├── GoalList.jsx
│   │   │       ├── GoalCard.jsx
│   │   │       └── GoalProgress.jsx
│   │   │
│   │   ├── calculators/          # Health calculators
│   │   │   ├── BMICalculator/
│   │   │   ├── BodyFatCalculator/
│   │   │   ├── TDEECalculator/
│   │   │   ├── MacroCalculator/
│   │   │   ├── OneRepMaxCalculator/
│   │   │   └── IdealWeightCalculator/
│   │   │
│   │   ├── calendar/             # Calendar features
│   │   │   ├── WorkoutCalendar/
│   │   │   │   ├── WorkoutCalendar.jsx
│   │   │   │   ├── MonthView.jsx
│   │   │   │   ├── WeekView.jsx
│   │   │   │   ├── DayView.jsx
│   │   │   │   └── CalendarEvent.jsx
│   │   │   └── CalendarIntegration/
│   │   │
│   │   ├── gps/                  # GPS tracking
│   │   │   ├── ActivityTracker/
│   │   │   │   ├── ActivityTracker.jsx
│   │   │   │   ├── MapView.jsx
│   │   │   │   ├── LiveStats.jsx
│   │   │   │   └── ActivityControls.jsx
│   │   │   ├── RouteHistory/
│   │   │   ├── RouteDetail/
│   │   │   └── PopularRoutes/
│   │   │
│   │   ├── notifications/        # Notification system
│   │   │   ├── NotificationCenter/
│   │   │   ├── NotificationItem/
│   │   │   ├── NotificationSettings/
│   │   │   └── PushNotification/
│   │   │
│   │   └── settings/             # Settings components
│   │       ├── UserSettings/
│   │       ├── ProfileSettings/
│   │       ├── PreferenceSettings/
│   │       ├── NotificationSettings/
│   │       ├── PrivacySettings/
│   │       ├── LanguageSelector/
│   │       ├── ThemeSelector/
│   │       └── AccountManagement/
│   │
│   ├── pages/                    # Page components
│   │   ├── Landing/
│   │   │   └── Landing.jsx
│   │   ├── Home/
│   │   │   └── Home.jsx
│   │   ├── Auth/
│   │   │   ├── Login.jsx
│   │   │   ├── Register.jsx
│   │   │   ├── ForgotPassword.jsx
│   │   │   └── ResetPassword.jsx
│   │   ├── Dashboard/
│   │   │   └── Dashboard.jsx
│   │   ├── Exercises/
│   │   │   ├── ExerciseLibrary.jsx
│   │   │   └── ExerciseDetails.jsx
│   │   ├── Workouts/
│   │   │   ├── MyWorkouts.jsx
│   │   │   ├── WorkoutBuilder.jsx
│   │   │   ├── ActiveWorkout.jsx
│   │   │   └── WorkoutHistory.jsx
│   │   ├── AITrainer/
│   │   │   ├── AIWorkouts.jsx
│   │   │   ├── FormCorrection.jsx
│   │   │   └── Chatbot.jsx
│   │   ├── Nutrition/
│   │   │   ├── NutritionDashboard.jsx
│   │   │   ├── MealPlanner.jsx
│   │   │   ├── Recipes.jsx
│   │   │   └── FoodLog.jsx
│   │   ├── Social/
│   │   │   ├── Feed.jsx
│   │   │   ├── Profile.jsx
│   │   │   ├── Discover.jsx
│   │   │   └── Challenges.jsx
│   │   ├── Progress/
│   │   │   ├── ProgressOverview.jsx
│   │   │   ├── BodyMeasurements.jsx
│   │   │   └── ProgressPhotos.jsx
│   │   ├── Calendar/
│   │   │   └── Calendar.jsx
│   │   ├── GPS/
│   │   │   ├── Activities.jsx
│   │   │   └── Routes.jsx
│   │   ├── Settings/
│   │   │   └── Settings.jsx
│   │   └── NotFound/
│   │       └── NotFound.jsx
│   │
│   ├── features/                 # Feature modules (Redux slices)
│   │   ├── auth/
│   │   │   ├── authSlice.js
│   │   │   ├── authAPI.js
│   │   │   └── authSelectors.js
│   │   ├── exercises/
│   │   │   ├── exercisesSlice.js
│   │   │   ├── exercisesAPI.js
│   │   │   └── exercisesSelectors.js
│   │   ├── workouts/
│   │   ├── nutrition/
│   │   ├── social/
│   │   ├── progress/
│   │   ├── ai/
│   │   └── settings/
│   │
│   ├── hooks/                    # Custom React hooks
│   │   ├── useAuth.js
│   │   ├── useExercises.js
│   │   ├── useWorkouts.js
│   │   ├── useNutrition.js
│   │   ├── useSocial.js
│   │   ├── useProgress.js
│   │   ├── useAI.js
│   │   ├── useForm.js
│   │   ├── useDebounce.js
│   │   ├── useLocalStorage.js
│   │   ├── useMediaQuery.js
│   │   ├── useTheme.js
│   │   ├── useLanguage.js
│   │   ├── useNotifications.js
│   │   ├── useGeolocation.js
│   │   ├── useWebcam.js
│   │   ├── usePoseDetection.js
│   │   └── useInfiniteScroll.js
│   │
│   ├── context/                  # React Context providers
│   │   ├── AuthContext.jsx
│   │   ├── ThemeContext.jsx
│   │   ├── LanguageContext.jsx
│   │   ├── NotificationContext.jsx
│   │   └── SocketContext.jsx
│   │
│   ├── graphql/                  # GraphQL queries & mutations
│   │   ├── client.js
│   │   ├── queries/
│   │   │   ├── authQueries.js
│   │   │   ├── exerciseQueries.js
│   │   │   ├── workoutQueries.js
│   │   │   ├── nutritionQueries.js
│   │   │   ├── socialQueries.js
│   │   │   ├── progressQueries.js
│   │   │   └── userQueries.js
│   │   ├── mutations/
│   │   │   ├── authMutations.js
│   │   │   ├── exerciseMutations.js
│   │   │   ├── workoutMutations.js
│   │   │   ├── nutritionMutations.js
│   │   │   ├── socialMutations.js
│   │   │   ├── progressMutations.js
│   │   │   └── userMutations.js
│   │   ├── subscriptions/
│   │   │   ├── notificationSubscriptions.js
│   │   │   └── socialSubscriptions.js
│   │   └── fragments/
│   │       └── commonFragments.js
│   │
│   ├── services/                 # External API services
│   │   ├── openai.service.js
│   │   ├── tensorflow.service.js
│   │   ├── firebase.service.js
│   │   ├── maps.service.js
│   │   ├── food-api.service.js
│   │   ├── storage.service.js
│   │   ├── analytics.service.js
│   │   └── notification.service.js
│   │
│   ├── utils/                    # Utility functions
│   │   ├── validators/
│   │   │   ├── authValidators.js
│   │   │   ├── exerciseValidators.js
│   │   │   ├── nutritionValidators.js
│   │   │   └── commonValidators.js
│   │   ├── formatters/
│   │   │   ├── dateFormatters.js
│   │   │   ├── numberFormatters.js
│   │   │   └── textFormatters.js
│   │   ├── calculators/
│   │   │   ├── bmiCalculator.js
│   │   │   ├── calorieCalculator.js
│   │   │   ├── macroCalculator.js
│   │   │   ├── oneRepMaxCalculator.js
│   │   │   └── distanceCalculator.js
│   │   ├── helpers/
│   │   │   ├── arrayHelpers.js
│   │   │   ├── objectHelpers.js
│   │   │   ├── stringHelpers.js
│   │   │   └── dateHelpers.js
│   │   ├── constants/
│   │   │   ├── api.constants.js
│   │   │   ├── app.constants.js
│   │   │   ├── nutrition.constants.js
│   │   │   └── exercise.constants.js
│   │   ├── ai/
│   │   │   ├── poseDetection.js
│   │   │   ├── formAnalysis.js
│   │   │   └── workoutGenerator.js
│   │   └── storage.js
│   │
│   ├── routes/                   # Routing configuration
│   │   ├── AppRoutes.jsx
│   │   ├── PrivateRoute.jsx
│   │   └── routes.config.js
│   │
│   ├── store/                    # Redux store
│   │   ├── store.js
│   │   ├── rootReducer.js
│   │   └── middleware/
│   │       └── logger.js
│   │
│   ├── i18n/                     # Internationalization
│   │   ├── i18n.js
│   │   ├── locales/
│   │   │   ├── en/
│   │   │   │   ├── translation.json
│   │   │   │   ├── exercises.json
│   │   │   │   ├── nutrition.json
│   │   │   │   └── social.json
│   │   │   └── fr/
│   │   │       ├── translation.json
│   │   │       ├── exercises.json
│   │   │       ├── nutrition.json
│   │   │       └── social.json
│   │   └── config.js
│   │
│   ├── config/                   # App configuration
│   │   ├── app.config.js
│   │   ├── theme.config.js
│   │   └── firebase.config.js
│   │
│   └── types/                    # TypeScript types (if using TS)
│       ├── auth.types.ts
│       ├── exercise.types.ts
│       ├── workout.types.ts
│       └── nutrition.types.ts
│
├── .env.example
├── .env.local
├── .gitignore
├── package.json
├── package-lock.json
├── tsconfig.json               # If using TypeScript
├── craco.config.js            # For advanced CRA config
└── README.md
```

---

## 🖥️ Backend Structure (server/)

```
server/
├── src/
│   ├── index.js                # Entry point
│   ├── server.js               # Express server setup
│   │
│   ├── config/
│   │   ├── database.js         # MongoDB connection
│   │   ├── apollo.js           # GraphQL setup
│   │   ├── redis.js            # Redis cache
│   │   ├── aws.js              # AWS S3 configuration
│   │   ├── firebase.js         # Firebase Admin SDK
│   │   ├── openai.js           # OpenAI configuration
│   │   └── env.js              # Environment validation
│   │
│   ├── graphql/
│   │   ├── schema/
│   │   │   ├── index.js        # Combined schema
│   │   │   ├── types/
│   │   │   │   ├── user.type.js
│   │   │   │   ├── exercise.type.js
│   │   │   │   ├── workout.type.js
│   │   │   │   ├── nutrition.type.js
│   │   │   │   ├── social.type.js
│   │   │   │   ├── progress.type.js
│   │   │   │   ├── ai.type.js
│   │   │   │   └── common.type.js
│   │   │   ├── queries/
│   │   │   │   ├── user.queries.js
│   │   │   │   ├── exercise.queries.js
│   │   │   │   ├── workout.queries.js
│   │   │   │   ├── nutrition.queries.js
│   │   │   │   ├── social.queries.js
│   │   │   │   └── progress.queries.js
│   │   │   ├── mutations/
│   │   │   │   ├── user.mutations.js
│   │   │   │   ├── exercise.mutations.js
│   │   │   │   ├── workout.mutations.js
│   │   │   │   ├── nutrition.mutations.js
│   │   │   │   ├── social.mutations.js
│   │   │   │   ├── progress.mutations.js
│   │   │   │   └── ai.mutations.js
│   │   │   └── subscriptions/
│   │   │       ├── notification.subscriptions.js
│   │   │       └── social.subscriptions.js
│   │   │
│   │   └── resolvers/
│   │       ├── index.js         # Combined resolvers
│   │       ├── user.resolvers.js
│   │       ├── exercise.resolvers.js
│   │       ├── workout.resolvers.js
│   │       ├── nutrition.resolvers.js
│   │       ├── social.resolvers.js
│   │       ├── progress.resolvers.js
│   │       ├── ai.resolvers.js
│   │       └── scalars.js       # Custom scalar types
│   │
│   ├── models/                  # MongoDB models
│   │   ├── User.js
│   │   ├── Exercise.js
│   │   ├── Workout.js
│   │   ├── WorkoutPlan.js
│   │   ├── WorkoutSession.js
│   │   ├── Food.js
│   │   ├── Recipe.js
│   │   ├── MealLog.js
│   │   ├── MealPlan.js
│   │   ├── WaterLog.js
│   │   ├── Post.js
│   │   ├── Comment.js
│   │   ├── Like.js
│   │   ├── Follow.js
│   │   ├── ProgressLog.js
│   │   ├── PersonalRecord.js
│   │   ├── BodyMeasurement.js
│   │   ├── Activity.js
│   │   ├── Todo.js
│   │   ├── Goal.js
│   │   ├── Habit.js
│   │   ├── Notification.js
│   │   ├── ChatMessage.js
│   │   ├── FormAnalysis.js
│   │   └── AIWorkoutPlan.js
│   │
│   ├── services/                # Business logic
│   │   ├── auth/
│   │   │   ├── auth.service.js
│   │   │   ├── jwt.service.js
│   │   │   ├── oauth.service.js
│   │   │   └── twoFactor.service.js
│   │   ├── user/
│   │   │   └── user.service.js
│   │   ├── exercise/
│   │   │   └── exercise.service.js
│   │   ├── workout/
│   │   │   ├── workout.service.js
│   │   │   ├── workoutPlan.service.js
│   │   │   └── workoutSession.service.js
│   │   ├── nutrition/
│   │   │   ├── food.service.js
│   │   │   ├── recipe.service.js
│   │   │   ├── mealLog.service.js
│   │   │   ├── mealPlan.service.js
│   │   │   └── water.service.js
│   │   ├── social/
│   │   │   ├── post.service.js
│   │   │   ├── comment.service.js
│   │   │   ├── like.service.js
│   │   │   ├── follow.service.js
│   │   │   └── feed.service.js
│   │   ├── progress/
│   │   │   ├── progress.service.js
│   │   │   ├── measurement.service.js
│   │   │   └── personalRecord.service.js
│   │   ├── ai/
│   │   │   ├── openai.service.js
│   │   │   ├── workoutGenerator.service.js
│   │   │   ├── formAnalysis.service.js
│   │   │   └── chatbot.service.js
│   │   ├── gps/
│   │   │   └── activity.service.js
│   │   ├── notification/
│   │   │   ├── notification.service.js
│   │   │   ├── push.service.js
│   │   │   └── email.service.js
│   │   ├── storage/
│   │   │   ├── s3.service.js
│   │   │   └── cloudinary.service.js
│   │   ├── pdf/
│   │   │   └── pdfGenerator.service.js
│   │   └── analytics/
│   │       └── analytics.service.js
│   │
│   ├── middleware/
│   │   ├── auth.js              # JWT verification
│   │   ├── errorHandler.js      # Global error handler
│   │   ├── validation.js        # Input validation
│   │   ├── rateLimiter.js       # Rate limiting
│   │   ├── logger.js            # Request logging
│   │   ├── cors.js              # CORS configuration
│   │   ├── compression.js       # Response compression
│   │   ├── fileUpload.js        # File upload handling
│   │   └── cache.js             # Redis caching
│   │
│   ├── utils/
│   │   ├── validators/
│   │   │   ├── auth.validator.js
│   │   │   ├── exercise.validator.js
│   │   │   ├── workout.validator.js
│   │   │   ├── nutrition.validator.js
│   │   │   └── common.validator.js
│   │   ├── calculators/
│   │   │   ├── bmi.calculator.js
│   │   │   ├── calorie.calculator.js
│   │   │   ├── macro.calculator.js
│   │   │   └── oneRepMax.calculator.js
│   │   ├── helpers/
│   │   │   ├── date.helper.js
│   │   │   ├── string.helper.js
│   │   │   └── encryption.helper.js
│   │   ├── constants/
│   │   │   ├── errors.js
│   │   │   ├── messages.js
│   │   │   └── config.js
│   │   └── errors/
│   │       ├── AppError.js
│   │       ├── ValidationError.js
│   │       ├── AuthError.js
│   │       └── NotFoundError.js
│   │
│   ├── jobs/                    # Background jobs
│   │   ├── email.job.js
│   │   ├── notification.job.js
│   │   ├── analytics.job.js
│   │   └── cleanup.job.js
│   │
│   ├── websocket/               # WebSocket handlers
│   │   ├── socket.js
│   │   ├── chat.handler.js
│   │   ├── notification.handler.js
│   │   └── activity.handler.js
│   │
│   └── seeders/                 # Database seeders
│       ├── exercises.seeder.js
│       ├── foods.seeder.js
│       ├── recipes.seeder.js
│       └── users.seeder.js
│
├── tests/                       # Test files
│   ├── unit/
│   │   ├── services/
│   │   ├── utils/
│   │   └── models/
│   ├── integration/
│   │   ├── graphql/
│   │   └── api/
│   └── setup.js
│
├── .env.example
├── .env
├── .gitignore
├── package.json
├── package-lock.json
├── nodemon.json
├── jest.config.js
└── README.md
```

---

## 📚 Shared/Common (Optional)

```
shared/
├── constants/
│   ├── exerciseTypes.js
│   ├── nutritionConstants.js
│   └── errorCodes.js
├── types/
│   └── common.types.ts
└── utils/
    └── validators.js
```

---

See next document for database schemas...
