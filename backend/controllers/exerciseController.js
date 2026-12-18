const Exercise = require('../models/Exercise');
const { seedExercisesIfEmpty } = require('../utils/seed');
const { exerciseCategories } = require('../data/exercises');

// Escape special characters so user input can be used safely inside a RegExp
const escapeRegex = (text) => text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

// GET /api/exercises?search=&muscle=&level=
async function getExercises(req, res) {
  await seedExercisesIfEmpty();

  const filter = {};
  if (req.query.muscle && req.query.muscle !== 'All') filter.muscleGroup = req.query.muscle;
  if (req.query.level && req.query.level !== 'All') filter.level = req.query.level;
  if (req.query.search) {
    const pattern = new RegExp(escapeRegex(req.query.search.trim()), 'i');
    filter.$or = [{ name: pattern }, { muscles: pattern }, { equipment: pattern }];
  }

  const exercises = await Exercise.find(filter).sort({ muscleGroup: 1, name: 1 });
  res.json({ exercises, muscleGroups: exerciseCategories });
}

// GET /api/exercises/:id
async function getExercise(req, res) {
  const exercise = await Exercise.findById(req.params.id);
  if (!exercise) return res.status(404).json({ message: 'Exercise not found' });
  res.json({ exercise });
}

module.exports = { getExercises, getExercise, escapeRegex };
