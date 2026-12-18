const mongoose = require('mongoose');

// Exercise library entry (shared by all users, seeded from backend/data/exercises.js).
const exerciseSchema = new mongoose.Schema({
  slug: { type: String, required: true, unique: true },
  name: { type: String, required: true },
  muscleGroup: { type: String, required: true }, // Chest, Back, Legs ...
  muscles: [String],
  primary: String,
  equipment: String,
  equipmentTags: [String], // gym, dumbbell, band, bodyweight, home
  level: { type: String, enum: ['Beginner', 'Intermediate', 'Advanced'] },
  sets: Number,
  reps: String,
  rest: Number, // seconds
  steps: [String],
  tip: String,
});

module.exports = mongoose.model('Exercise', exerciseSchema);
