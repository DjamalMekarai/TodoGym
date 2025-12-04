const mongoose = require('mongoose');

const foodSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },
  brand: {
    type: String,
    trim: true
  },
  barcode: {
    type: String,
    unique: true,
    sparse: true
  },
  nutrition: {
    servingSize: {
      type: Number,
      required: true
    },
    servingUnit: {
      type: String,
      default: 'g'
    },
    calories: {
      type: Number,
      required: true
    },
    protein: Number,
    carbs: Number,
    fiber: Number,
    sugar: Number,
    fats: Number,
    saturatedFat: Number,
    transFat: Number,
    cholesterol: Number,
    sodium: Number,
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
  category: {
    type: String,
    enum: ['protein', 'vegetable', 'fruit', 'grain', 'dairy', 'legume', 'nut', 'snack', 'beverage', 'other']
  },
  tags: [String],
  images: [String],
  isCustom: {
    type: Boolean,
    default: false
  },
  createdBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  },
  dataSource: {
    type: String,
    enum: ['usda', 'manual', 'api'],
    default: 'manual'
  },
  isVerified: {
    type: Boolean,
    default: false
  },
  verifiedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  }
}, {
  timestamps: true
});

// Indexes
foodSchema.index({ name: 'text' });
foodSchema.index({ category: 1 });
foodSchema.index({ tags: 1 });

module.exports = mongoose.model('Food', foodSchema);
