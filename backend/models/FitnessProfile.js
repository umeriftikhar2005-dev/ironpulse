const mongoose = require('mongoose');

// One fitness profile per user, filled in during onboarding.
// Height is stored in cm and weight in kg (the frontend converts to lbs if the user prefers).
const fitnessProfileSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, unique: true },
    age: { type: Number, required: true, min: [13, 'Age must be at least 13'], max: [100, 'Age must be 100 or less'] },
    gender: { type: String, enum: ['male', 'female', 'other'], required: true },
    height: { type: Number, required: true, min: [100, 'Height must be at least 100 cm'], max: [250, 'Height must be 250 cm or less'] },
    weight: { type: Number, required: true, min: [30, 'Weight must be at least 30 kg'], max: [300, 'Weight must be 300 kg or less'] },
    goal: {
      type: String,
      enum: ['lose-weight', 'build-muscle', 'gain-strength', 'improve-fitness', 'maintain'],
      required: true,
    },
    experience: { type: String, enum: ['beginner', 'intermediate', 'advanced'], required: true },
    equipment: [{ type: String }],
    daysPerWeek: { type: Number, required: true, min: 1, max: 7 },
    activityLevel: {
      type: String,
      enum: ['sedentary', 'light', 'moderate', 'active', 'very-active'],
      default: 'moderate',
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('FitnessProfile', fitnessProfileSchema);
