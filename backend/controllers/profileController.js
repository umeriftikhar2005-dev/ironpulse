const FitnessProfile = require('../models/FitnessProfile');
const User = require('../models/User');
const Progress = require('../models/Progress');
const AIPlan = require('../models/AIPlan');
const { calculateTargets, todayFrom } = require('../utils/calc');
const { publicUser } = require('./authController');

// GET /api/profile
async function getProfile(req, res) {
  const profile = await FitnessProfile.findOne({ user: req.user._id });
  res.json({ profile });
}

// PUT /api/profile  (create or update the fitness profile)
async function saveProfile(req, res) {
  const fields = ['age', 'gender', 'height', 'weight', 'goal', 'experience', 'equipment', 'daysPerWeek', 'activityLevel'];
  const data = {};
  fields.forEach((f) => {
    if (req.body[f] !== undefined) data[f] = req.body[f];
  });

  const profile = await FitnessProfile.findOneAndUpdate(
    { user: req.user._id },
    { ...data, user: req.user._id },
    { new: true, upsert: true, runValidators: true }
  );

  // The full name is stored on the user account
  const user = await User.findById(req.user._id);
  if (req.body.fullName && req.body.fullName.trim()) user.name = req.body.fullName.trim();
  user.onboarded = true;
  await user.save();

  // Record today's weight so the weight chart has a starting point
  if (data.weight) {
    await Progress.findOneAndUpdate(
      { user: req.user._id, date: todayFrom(req) },
      { weight: data.weight },
      { upsert: true, runValidators: true }
    );
  }

  res.json({ profile, user: publicUser(user) });
}

// Daily targets: taken from the active diet plan if there is one, otherwise estimated.
async function getTargetsForUser(userId) {
  const activeDiet = await AIPlan.findOne({ user: userId, type: 'diet', isActive: true });
  if (activeDiet && activeDiet.plan && activeDiet.plan.calories) {
    const p = activeDiet.plan;
    const profile = await FitnessProfile.findOne({ user: userId });
    const estimate = calculateTargets(profile);
    return {
      calories: p.calories,
      protein: p.protein,
      carbs: p.carbs,
      fat: p.fat,
      waterMl: estimate ? estimate.waterMl : 2500,
      source: 'plan',
    };
  }
  const profile = await FitnessProfile.findOne({ user: userId });
  const estimate = calculateTargets(profile);
  if (!estimate) return { calories: 2000, protein: 120, carbs: 230, fat: 60, waterMl: 2500, source: 'default' };
  return { ...estimate, source: 'estimate' };
}

// GET /api/profile/targets
async function getTargets(req, res) {
  res.json({ targets: await getTargetsForUser(req.user._id) });
}

module.exports = { getProfile, saveProfile, getTargets, getTargetsForUser };
