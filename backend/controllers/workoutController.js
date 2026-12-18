const Workout = require('../models/Workout');
const AIPlan = require('../models/AIPlan');
const { workouts: templates } = require('../data/workoutTemplates');
const { exerciseById } = require('../data/exercises');

// Only these fields may be set from the request body
function pickWorkoutFields(body) {
  const data = {};
  ['title', 'date', 'durationMin', 'exercises', 'notes', 'completed', 'plan', 'dayIndex'].forEach((f) => {
    if (body[f] !== undefined) data[f] = body[f];
  });
  return data;
}

// GET /api/workouts  (the user's workout history, newest first)
async function getWorkouts(req, res) {
  const workouts = await Workout.find({ user: req.user._id }).sort({ date: -1, createdAt: -1 });
  res.json({ workouts });
}

// POST /api/workouts
async function createWorkout(req, res) {
  const workout = await Workout.create({ ...pickWorkoutFields(req.body), user: req.user._id });
  res.status(201).json({ workout });
}

// PUT /api/workouts/:id
async function updateWorkout(req, res) {
  // Searching by both _id and user makes sure people can only edit their own records
  const workout = await Workout.findOneAndUpdate(
    { _id: req.params.id, user: req.user._id },
    pickWorkoutFields(req.body),
    { new: true, runValidators: true }
  );
  if (!workout) return res.status(404).json({ message: 'Workout not found' });
  res.json({ workout });
}

// DELETE /api/workouts/:id
async function deleteWorkout(req, res) {
  const workout = await Workout.findOneAndDelete({ _id: req.params.id, user: req.user._id });
  if (!workout) return res.status(404).json({ message: 'Workout not found' });
  res.json({ message: 'Workout deleted' });
}

// Converts a ready-made programme into the same shape the AI uses for workout plans
function templateToPlan(t) {
  return {
    title: t.name,
    summary: t.description,
    level: t.level,
    daysPerWeek: t.days,
    sessionLength: t.duration,
    equipment: t.equipment,
    days: t.sessions.map((s, i) => ({
      day: `Day ${i + 1}`,
      focus: s.name,
      exercises: s.items.map(([id, sets, reps, rest]) => ({
        name: exerciseById(id) ? exerciseById(id).name : id,
        sets,
        reps,
        rest: rest ? `${rest} s` : '—',
      })),
    })),
    tips: ['Warm up for 5–10 minutes before each session.', 'Add a little weight or one rep when every set feels solid.'],
  };
}

// GET /api/workouts/templates
async function getTemplates(req, res) {
  res.json({ templates: templates.map((t) => ({ id: t.id, color: t.color, ...templateToPlan(t) })) });
}

// The next session of the active workout plan (used by the dashboard and planner).
async function getNextSession(userId) {
  const plan = await AIPlan.findOne({ user: userId, type: 'workout', isActive: true });
  if (!plan || !plan.plan.days || plan.plan.days.length === 0) return null;

  const last = await Workout.findOne({ user: userId, plan: plan._id }).sort({ date: -1, createdAt: -1 });
  const dayIndex = last && typeof last.dayIndex === 'number' ? (last.dayIndex + 1) % plan.plan.days.length : 0;
  return { planId: plan._id, planTitle: plan.title, dayIndex, ...plan.plan.days[dayIndex] };
}

// GET /api/workouts/next
async function getNext(req, res) {
  res.json({ next: await getNextSession(req.user._id) });
}

module.exports = { getWorkouts, createWorkout, updateWorkout, deleteWorkout, getTemplates, getNext, getNextSession, templateToPlan };
