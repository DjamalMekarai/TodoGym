const { gql } = require('apollo-server-express');

const nutritionTypes = gql`
  type Food {
    id: ID!
    name: String!
    brand: String
    barcode: String
    nutrition: NutritionInfo!
    category: String
    tags: [String!]
    images: [String!]
    isCustom: Boolean!
    createdBy: User
    dataSource: String
    isVerified: Boolean
    createdAt: String!
    updatedAt: String!
  }

  type NutritionInfo {
    servingSize: Float!
    servingUnit: String!
    calories: Float!
    protein: Float
    carbs: Float
    fiber: Float
    sugar: Float
    fats: Float
    saturatedFat: Float
    transFat: Float
    cholesterol: Float
    sodium: Float
    vitamins: Vitamins
    minerals: Minerals
  }

  type Vitamins {
    vitaminA: Float
    vitaminC: Float
    vitaminD: Float
    vitaminE: Float
    vitaminK: Float
    vitaminB6: Float
    vitaminB12: Float
  }

  type Minerals {
    calcium: Float
    iron: Float
    magnesium: Float
    potassium: Float
    zinc: Float
  }

  type MealLog {
    id: ID!
    userId: ID!
    date: String!
    mealType: String!
    foods: [MealFood!]!
    totals: MealTotals!
    notes: String
    photos: [String!]
    location: String
    createdAt: String!
    updatedAt: String!
  }

  type MealFood {
    foodId: ID!
    food: Food
    servings: Float!
    servingSize: Float!
    calories: Float!
    protein: Float!
    carbs: Float!
    fats: Float!
  }

  type MealTotals {
    calories: Float!
    protein: Float!
    carbs: Float!
    fats: Float!
    fiber: Float
  }

  type Recipe {
    id: ID!
    userId: ID!
    user: User
    title: String!
    description: String
    images: [String!]
    prepTime: Int
    cookTime: Int
    totalTime: Int
    servings: Int!
    difficulty: String
    cuisine: String
    mealType: [String!]
    dietType: [String!]
    ingredients: [RecipeIngredient!]!
    instructions: [RecipeStep!]!
    nutrition: NutritionInfo
    ratings: [RecipeRating!]
    averageRating: Float
    totalRatings: Int
    saves: Int
    views: Int
    isPublic: Boolean!
    tags: [String!]
    createdAt: String!
    updatedAt: String!
  }

  type RecipeIngredient {
    foodId: ID
    food: Food
    amount: Float!
    unit: String!
    notes: String
  }

  type RecipeStep {
    step: Int!
    description: String!
    image: String
    timer: Int
  }

  type RecipeRating {
    userId: ID!
    user: User
    rating: Int!
    review: String
    createdAt: String!
  }

  type WaterLog {
    id: ID!
    userId: ID!
    date: String!
    logs: [WaterEntry!]!
    dailyTotal: Float!
    dailyGoal: Float!
    goalReached: Boolean!
    createdAt: String!
    updatedAt: String!
  }

  type WaterEntry {
    timestamp: String!
    amount: Float!
    type: String!
  }

  input FoodInput {
    name: String!
    brand: String
    barcode: String
    nutrition: NutritionInfoInput!
    category: String
    tags: [String!]
    images: [String!]
  }

  input NutritionInfoInput {
    servingSize: Float!
    servingUnit: String!
    calories: Float!
    protein: Float
    carbs: Float
    fiber: Float
    sugar: Float
    fats: Float
  }

  input MealLogInput {
    date: String!
    mealType: String!
    foods: [MealFoodInput!]!
    notes: String
    photos: [String!]
  }

  input MealFoodInput {
    foodId: ID!
    servings: Float!
  }

  input WaterEntryInput {
    amount: Float!
    type: String!
  }

  extend type Query {
    food(id: ID!): Food
    foods(search: String, category: String, limit: Int): [Food!]!
    myMealLogs(startDate: String, endDate: String): [MealLog!]!
    recipes(cuisine: String, mealType: String, dietType: String): [Recipe!]!
    recipe(id: ID!): Recipe
    myWaterLog(date: String!): WaterLog
  }

  extend type Mutation {
    createFood(input: FoodInput!): Food!
    logMeal(input: MealLogInput!): MealLog!
    logWater(date: String!, water: WaterEntryInput!): WaterLog!
    createRecipe(input: RecipeInput!): Recipe!
    rateRecipe(recipeId: ID!, rating: Int!, review: String): Recipe!
  }
`;

module.exports = nutritionTypes;
