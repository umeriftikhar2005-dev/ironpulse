const mongoose = require('mongoose');

// Supplement schema for future use (e.g. an admin panel to manage supplements).
// For now the Supplements page reads its content from frontend/src/data/supplements.js,
// as allowed by the project brief.
const supplementSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, unique: true },
    category: { type: String, enum: ['Protein', 'Performance', 'Vitamins & Minerals', 'Fatty Acids'], required: true },
    goals: [String],
    description: String,
    benefits: [String],
    precautions: [String],
    sideEffects: [String],
    interactions: [String],
    whoMayConsider: String,
    safety: String,
    imageUrl: String,
  },
  { timestamps: true }
);

module.exports = mongoose.model('Supplement', supplementSchema);
