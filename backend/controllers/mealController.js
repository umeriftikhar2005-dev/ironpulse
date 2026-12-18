const Meal = require('../models/Meal');
const { isValidDate } = require('../utils/calc');

function pickMealFields(body) {
  const data = {};
  ['date', 'mealType', 'name', 'quantity', 'calories', 'protein', 'carbs', 'fat'].forEach((f) => {
    if (body[f] !== undefined) data[f] = body[f];
  });
  return data;
}

// GET /api/meals?date=YYYY-MM-DD   (or ?from=&to= for a range)
async function getMeals(req, res) {
  const filter = { user: req.user._id };
  if (isValidDate(req.query.date)) filter.date = req.query.date;
  else if (isValidDate(req.query.from) && isValidDate(req.query.to)) filter.date = { $gte: req.query.from, $lte: req.query.to };

  const meals = await Meal.find(filter).sort({ date: 1, createdAt: 1 });
  res.json({ meals });
}

// POST /api/meals
async function createMeal(req, res) {
  const meal = await Meal.create({ ...pickMealFields(req.body), user: req.user._id });
  res.status(201).json({ meal });
}

// PUT /api/meals/:id
async function updateMeal(req, res) {
  const meal = await Meal.findOneAndUpdate({ _id: req.params.id, user: req.user._id }, pickMealFields(req.body), {
    new: true,
    runValidators: true,
  });
  if (!meal) return res.status(404).json({ message: 'Meal not found' });
  res.json({ meal });
}

// DELETE /api/meals/:id
async function deleteMeal(req, res) {
  const meal = await Meal.findOneAndDelete({ _id: req.params.id, user: req.user._id });
  if (!meal) return res.status(404).json({ message: 'Meal not found' });
  res.json({ message: 'Meal deleted' });
}

module.exports = { getMeals, createMeal, updateMeal, deleteMeal };
