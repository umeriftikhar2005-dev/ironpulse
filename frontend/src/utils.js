// Small helper functions and option lists shared by many pages.

// ---------- Dates ("YYYY-MM-DD" strings in the user's local time) ----------
export const todayStr = () => new Date().toLocaleDateString('en-CA');

export function addDays(dateStr, days) {
  const d = new Date(dateStr + 'T00:00:00');
  d.setDate(d.getDate() + days);
  return d.toLocaleDateString('en-CA');
}

export function formatDate(dateStr, options = { day: 'numeric', month: 'short', year: 'numeric' }) {
  if (!dateStr) return '';
  const d = dateStr.length === 10 ? new Date(dateStr + 'T00:00:00') : new Date(dateStr);
  return d.toLocaleDateString(undefined, options);
}

export const shortDate = (dateStr) => formatDate(dateStr, { day: 'numeric', month: 'short' });

// ---------- Weight units (the database always stores kg) ----------
const KG_PER_LB = 0.45359237;

export function displayWeight(kg, unit) {
  if (kg === undefined || kg === null || kg === '') return null;
  const value = unit === 'lbs' ? kg / KG_PER_LB : kg;
  return Math.round(value * 10) / 10;
}

export function toKg(value, unit) {
  const n = Number(value);
  const kg = unit === 'lbs' ? n * KG_PER_LB : n;
  return Math.round(kg * 10) / 10;
}

// ---------- Option lists ----------
export const GOALS = [
  { value: 'lose-weight', label: 'Lose weight' },
  { value: 'build-muscle', label: 'Build muscle' },
  { value: 'gain-strength', label: 'Gain strength' },
  { value: 'improve-fitness', label: 'Improve fitness' },
  { value: 'maintain', label: 'Maintain & stay healthy' },
];

export const EXPERIENCE = [
  { value: 'beginner', label: 'Beginner', hint: 'Less than 6 months of training' },
  { value: 'intermediate', label: 'Intermediate', hint: '6 months to 2 years' },
  { value: 'advanced', label: 'Advanced', hint: 'More than 2 years' },
];

export const EQUIPMENT = [
  { value: 'full-gym', label: 'Full gym' },
  { value: 'dumbbells', label: 'Dumbbells' },
  { value: 'barbell', label: 'Barbell & plates' },
  { value: 'resistance-bands', label: 'Resistance bands' },
  { value: 'kettlebell', label: 'Kettlebell' },
  { value: 'cardio-machines', label: 'Cardio machines' },
  { value: 'bodyweight', label: 'Bodyweight only' },
];

export const ACTIVITY = [
  { value: 'sedentary', label: 'Sedentary', hint: 'Desk job, little exercise' },
  { value: 'light', label: 'Lightly active', hint: 'Exercise 1–3 days a week' },
  { value: 'moderate', label: 'Moderately active', hint: 'Exercise 3–5 days a week' },
  { value: 'active', label: 'Very active', hint: 'Hard exercise 6–7 days a week' },
  { value: 'very-active', label: 'Extremely active', hint: 'Physical job plus training' },
];

export const MEAL_TYPES = [
  { value: 'breakfast', label: 'Breakfast' },
  { value: 'lunch', label: 'Lunch' },
  { value: 'dinner', label: 'Dinner' },
  { value: 'snack', label: 'Snacks' },
];

export const MUSCLE_GROUPS = ['Chest', 'Back', 'Shoulders', 'Arms', 'Legs', 'Glutes', 'Core', 'Full body'];

export function labelOf(list, value) {
  const item = list.find((o) => o.value === value);
  return item ? item.label : value;
}

export const initials = (name = '') =>
  name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0].toUpperCase())
    .join('');

export const round = (n) => Math.round(Number(n) || 0);
