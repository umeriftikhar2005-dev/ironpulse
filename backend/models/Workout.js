const mongoose = require('mongoose');

// A completed (logged) workout session.
const workoutSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    title: { type: String, required: [true, 'Workout title is required'], trim: true },
    date: { type: String, required: true, match: /^\d{4}-\d{2}-\d{2}$/ }, // "YYYY-MM-DD" in the user's local time
    durationMin: { type: Number, min: 0, max: 600, default: 0 },
    exercises: [
      {
        name: { type: String, required: true },
        sets: { type: Number, min: 0, default: 0 },
        reps: { type: String, default: '' },
        weight: { type: Number, min: 0, default: 0 }, // kg
      },
    ],
    notes: { type: String, default: '' },
    completed: { type: Boolean, default: true },
    plan: { type: mongoose.Schema.Types.ObjectId, ref: 'AIPlan' }, // set when logged from a saved plan
    dayIndex: { type: Number }, // which day of that plan
  },
  { timestamps: true }
);

module.exports = mongoose.model('Workout', workoutSchema);
