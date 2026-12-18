const Progress = require('../models/Progress');
const FitnessProfile = require('../models/FitnessProfile');
const { isValidDate } = require('../utils/calc');

// GET /api/progress  (all body records, oldest first, for charts and tables)
async function getProgress(req, res) {
  const entries = await Progress.find({ user: req.user._id }).sort({ date: 1 });
  res.json({ entries });
}

// POST /api/progress  (create or update the body record for a date)
async function saveProgress(req, res) {
  const { date, weight, bodyFat, measurements, notes } = req.body;
  if (!isValidDate(date)) return res.status(400).json({ message: 'A valid date is required' });
  if (weight === undefined && bodyFat === undefined && !measurements) {
    return res.status(400).json({ message: 'Enter at least a weight, body fat or one measurement' });
  }

  const update = {};
  if (weight !== undefined) update.weight = weight;
  if (bodyFat !== undefined) update.bodyFat = bodyFat;
  if (measurements) update.measurements = measurements;
  if (notes !== undefined) update.notes = notes;

  const entry = await Progress.findOneAndUpdate({ user: req.user._id, date }, update, {
    new: true,
    upsert: true,
    runValidators: true,
  });

  // Keep the fitness profile weight in sync with the most recent weigh-in
  if (weight !== undefined) {
    const latest = await Progress.findOne({ user: req.user._id, weight: { $exists: true, $ne: null } }).sort({ date: -1 });
    if (latest) await FitnessProfile.updateOne({ user: req.user._id }, { weight: latest.weight });
  }

  res.json({ entry });
}

// PUT /api/progress/:id
async function updateProgress(req, res) {
  const update = {};
  ['weight', 'bodyFat', 'measurements', 'notes'].forEach((f) => {
    if (req.body[f] !== undefined) update[f] = req.body[f];
  });
  const entry = await Progress.findOneAndUpdate({ _id: req.params.id, user: req.user._id }, update, {
    new: true,
    runValidators: true,
  });
  if (!entry) return res.status(404).json({ message: 'Record not found' });
  res.json({ entry });
}

// DELETE /api/progress/:id  (clears the body stats but keeps the day's water intake)
async function deleteProgress(req, res) {
  const entry = await Progress.findOne({ _id: req.params.id, user: req.user._id });
  if (!entry) return res.status(404).json({ message: 'Record not found' });

  if (entry.waterMl > 0) {
    entry.weight = undefined;
    entry.bodyFat = undefined;
    entry.measurements = undefined;
    entry.notes = '';
    await entry.save();
  } else {
    await entry.deleteOne();
  }
  res.json({ message: 'Record deleted' });
}

// PUT /api/progress/water  { date, waterMl }
async function setWater(req, res) {
  const { date, waterMl } = req.body;
  if (!isValidDate(date)) return res.status(400).json({ message: 'A valid date is required' });
  const amount = Math.max(0, Math.min(Number(waterMl) || 0, 10000));

  const entry = await Progress.findOneAndUpdate({ user: req.user._id, date }, { waterMl: amount }, { new: true, upsert: true });
  res.json({ entry });
}

// GET /api/progress/water?date=
async function getWater(req, res) {
  const entry = await Progress.findOne({ user: req.user._id, date: req.query.date });
  res.json({ waterMl: entry ? entry.waterMl : 0 });
}

module.exports = { getProgress, saveProgress, updateProgress, deleteProgress, setWater, getWater };
