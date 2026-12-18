// Simple fitness calculations used by the dashboard, nutrition tracker and AI prompts.

const ACTIVITY_FACTORS = {
  sedentary: 1.2,
  light: 1.375,
  moderate: 1.55,
  active: 1.725,
  'very-active': 1.9,
};

// Estimated daily calorie and macro targets from the fitness profile.
// BMR uses the Mifflin–St Jeor equation.
function calculateTargets(profile) {
  if (!profile) return null;
  const { weight, height, age, gender, goal, activityLevel } = profile;

  let genderConstant = -78; // average of male (+5) and female (-161) for "other"
  if (gender === 'male') genderConstant = 5;
  if (gender === 'female') genderConstant = -161;

  const bmr = 10 * weight + 6.25 * height - 5 * age + genderConstant;
  let calories = bmr * (ACTIVITY_FACTORS[activityLevel] || 1.55);

  if (goal === 'lose-weight') calories -= 500;
  if (goal === 'build-muscle') calories += 300;
  if (goal === 'gain-strength') calories += 150;
  calories = Math.max(Math.round(calories / 10) * 10, 1200);

  // Protein in grams per kg of body weight
  const proteinPerKg = { 'lose-weight': 2.0, 'build-muscle': 1.8, 'gain-strength': 1.8 }[goal] || 1.6;
  const protein = Math.round(weight * proteinPerKg);
  const fat = Math.round((calories * 0.25) / 9); // 25% of calories from fat
  const carbs = Math.max(Math.round((calories - protein * 4 - fat * 9) / 4), 0);
  const waterMl = Math.round((weight * 35) / 250) * 250; // about 35 ml per kg

  return { calories, protein, carbs, fat, waterMl };
}

// ---- Date helpers. Dates are stored as "YYYY-MM-DD" strings. ----

function addDays(dateStr, days) {
  const d = new Date(dateStr + 'T00:00:00Z');
  d.setUTCDate(d.getUTCDate() + days);
  return d.toISOString().slice(0, 10);
}

function isValidDate(dateStr) {
  return typeof dateStr === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(dateStr);
}

// Today's date: the frontend sends its local date, we fall back to the server date.
function todayFrom(req) {
  const fromClient = req.query.today;
  return isValidDate(fromClient) ? fromClient : new Date().toISOString().slice(0, 10);
}

// Number of consecutive days (ending today or yesterday) that have a workout.
function workoutStreak(workoutDates, today) {
  const days = new Set(workoutDates);
  let day = days.has(today) ? today : addDays(today, -1);
  let streak = 0;
  while (days.has(day)) {
    streak += 1;
    day = addDays(day, -1);
  }
  return streak;
}

module.exports = { calculateTargets, addDays, isValidDate, todayFrom, workoutStreak };
