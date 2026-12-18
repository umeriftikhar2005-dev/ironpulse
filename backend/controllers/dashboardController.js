const FitnessProfile = require('../models/FitnessProfile');
const Workout = require('../models/Workout');
const Meal = require('../models/Meal');
const Progress = require('../models/Progress');
const { addDays, todayFrom, workoutStreak } = require('../utils/calc');
const { getTargetsForUser } = require('./profileController');
const { getNextSession } = require('./workoutController');

// GET /api/dashboard?today=YYYY-MM-DD
// Collects everything the dashboard shows in one request.
async function getDashboard(req, res) {
  const userId = req.user._id;
  const today = todayFrom(req);
  const weekStart = addDays(today, -6);

  const [profile, targets, todaysMeals, todayProgress, workouts, weightEntries, weekMeals, nextSession] = await Promise.all([
    FitnessProfile.findOne({ user: userId }),
    getTargetsForUser(userId),
    Meal.find({ user: userId, date: today }),
    Progress.findOne({ user: userId, date: today }),
    Workout.find({ user: userId, completed: true }).sort({ date: -1 }),
    Progress.find({ user: userId, weight: { $exists: true, $ne: null } }).sort({ date: 1 }),
    Meal.find({ user: userId, date: { $gte: weekStart, $lte: today } }),
    getNextSession(userId),
  ]);

  // Today's nutrition totals
  const totals = todaysMeals.reduce(
    (sum, m) => ({
      calories: sum.calories + m.calories,
      protein: sum.protein + m.protein,
      carbs: sum.carbs + m.carbs,
      fat: sum.fat + m.fat,
    }),
    { calories: 0, protein: 0, carbs: 0, fat: 0 }
  );

  // Last 7 days: minutes trained and calories eaten per day
  const weeklyActivity = [];
  for (let i = 0; i < 7; i++) {
    const date = addDays(weekStart, i);
    const dayWorkouts = workouts.filter((w) => w.date === date);
    weeklyActivity.push({
      date,
      workouts: dayWorkouts.length,
      minutes: dayWorkouts.reduce((s, w) => s + (w.durationMin || 0), 0),
      calories: weekMeals.filter((m) => m.date === date).reduce((s, m) => s + m.calories, 0),
    });
  }

  res.json({
    today,
    profile,
    targets,
    totals,
    waterMl: todayProgress ? todayProgress.waterMl : 0,
    streak: workoutStreak(workouts.map((w) => w.date), today),
    totalWorkouts: workouts.length,
    workedOutToday: workouts.some((w) => w.date === today),
    weeklyActivity,
    weightHistory: weightEntries.slice(-30).map((e) => ({ date: e.date, weight: e.weight })),
    nextSession,
    recentWorkouts: workouts.slice(0, 3),
  });
}

module.exports = { getDashboard };
