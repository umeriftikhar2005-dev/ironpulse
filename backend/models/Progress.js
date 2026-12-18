const mongoose = require('mongoose');

// One document per user per day: body weight, measurements and water intake.
const progressSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    date: { type: String, required: true, match: /^\d{4}-\d{2}-\d{2}$/ }, // "YYYY-MM-DD"
    weight: { type: Number, min: 30, max: 300 }, // kg
    bodyFat: { type: Number, min: 2, max: 70 }, // %
    measurements: {
      chest: Number, // cm
      waist: Number,
      hips: Number,
      arms: Number,
      thighs: Number,
    },
    waterMl: { type: Number, default: 0, min: 0 },
    notes: { type: String, default: '' },
  },
  { timestamps: true }
);

// A user can only have one progress document per date
progressSchema.index({ user: 1, date: 1 }, { unique: true });

module.exports = mongoose.model('Progress', progressSchema);
