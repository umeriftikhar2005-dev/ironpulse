const mongoose = require('mongoose');

// A saved workout or diet plan. "plan" holds the JSON produced by the AI
// (or copied from a ready-made programme when source is "template").
const aiPlanSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    type: { type: String, enum: ['workout', 'diet'], required: true },
    source: { type: String, enum: ['ai', 'template'], default: 'ai' },
    title: { type: String, required: true },
    inputs: { type: mongoose.Schema.Types.Mixed, default: {} }, // what the user asked for
    plan: { type: mongoose.Schema.Types.Mixed, required: true },
    isActive: { type: Boolean, default: false }, // the plan currently followed
  },
  { timestamps: true }
);

module.exports = mongoose.model('AIPlan', aiPlanSchema);
