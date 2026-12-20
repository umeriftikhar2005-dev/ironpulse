const FitnessProfile = require('../models/FitnessProfile');
const ChatHistory = require('../models/ChatHistory');
const AIPlan = require('../models/AIPlan');
const { askAI, describeProfile } = require('../utils/ai');
const { calculateTargets } = require('../utils/calc');
const { workouts: templates } = require('../data/workoutTemplates');
const { templateToPlan } = require('./workoutController');

const SAFETY_RULES =
  'You give general fitness and nutrition education only. Never diagnose medical conditions, never prescribe medication or supplement doses. ' +
  'If the user mentions chest pain, fainting, severe or sudden pain, injury, pregnancy, an eating disorder or a medical condition, ' +
  'tell them to stop exercising if relevant and to consult a qualified healthcare professional (or emergency services for severe symptoms).';

// ---------------- Chatbot ----------------

// GET /api/ai/chat
async function getChat(req, res) {
  const chat = await ChatHistory.findOne({ user: req.user._id });
  res.json({ messages: chat ? chat.messages : [] });
}

// POST /api/ai/chat  { message }
async function sendMessage(req, res) {
  const message = (req.body.message || '').trim();
  if (!message) return res.status(400).json({ message: 'Please type a message' });
  if (message.length > 1500) return res.status(400).json({ message: 'Message is too long (max 1500 characters)' });

  const profile = await FitnessProfile.findOne({ user: req.user._id });
  let chat = await ChatHistory.findOne({ user: req.user._id });
  if (!chat) chat = new ChatHistory({ user: req.user._id, messages: [] });

  const systemPrompt =
    'You are IronPulse Coach, a friendly and motivating AI fitness and diet assistant inside the IronPulse app. ' +
    'Answer questions about workouts, exercises and technique, nutrition, meal ideas, recovery, sleep and motivation. ' +
    'Personalise answers using the user profile below. Keep answers clear and practical: usually under 200 words, ' +
    'using short paragraphs or "- " bullet points. If a question is unrelated to fitness, health or nutrition, politely steer back. ' +
    SAFETY_RULES +
    '\n\nUser profile: ' +
    describeProfile(req.user, profile);

  // Send only the last 10 messages as context to keep requests small
  const recent = chat.messages.slice(-10).map((m) => ({ role: m.role, content: m.content }));
  const reply = await askAI([{ role: 'system', content: systemPrompt }, ...recent, { role: 'user', content: message }]);

  chat.messages.push({ role: 'user', content: message });
  chat.messages.push({ role: 'assistant', content: reply });
  if (chat.messages.length > 100) chat.messages = chat.messages.slice(-100); // keep the history a reasonable size
  await chat.save();

  res.json({ reply, messages: chat.messages });
}

// DELETE /api/ai/chat
async function clearChat(req, res) {
  await ChatHistory.deleteOne({ user: req.user._id });
  res.json({ messages: [] });
}

// ---------------- Plan generation ----------------

const toNumber = (value) => Math.round(Number(value) || 0);

// POST /api/ai/workout-plan  { targetMuscles, sessionLength, notes }
async function generateWorkoutPlan(req, res) {
  const profile = await FitnessProfile.findOne({ user: req.user._id });
  if (!profile) return res.status(400).json({ message: 'Please complete your fitness profile first' });

  const inputs = {
    targetMuscles: Array.isArray(req.body.targetMuscles) ? req.body.targetMuscles.slice(0, 8) : [],
    sessionLength: toNumber(req.body.sessionLength) || 60,
    daysPerWeek: toNumber(req.body.daysPerWeek) || profile.daysPerWeek,
    notes: (req.body.notes || '').slice(0, 300),
  };

  const prompt =
    `Create a weekly workout plan for this person.\n` +
    `Profile: ${describeProfile(req.user, profile)}\n` +
    `Training days per week: ${inputs.daysPerWeek}. Session length: about ${inputs.sessionLength} minutes.\n` +
    `Target muscle groups: ${inputs.targetMuscles.join(', ') || 'balanced full body'}.\n` +
    `Extra notes from the user: ${inputs.notes || 'none'}.\n` +
    `Only use exercises possible with the listed equipment. Match volume to the experience level.\n` +
    `Reply with JSON only, in exactly this shape:\n` +
    `{"title": string, "summary": string (2 sentences), "days": [{"day": "Day 1", "focus": string, ` +
    `"exercises": [{"name": string, "sets": number, "reps": string, "rest": string, "notes": string}]}], ` +
    `"tips": [string, string, string]}\n` +
    `The "days" array must have exactly ${inputs.daysPerWeek} items, each with 4 to 7 exercises.`;

  const result = await askAI(
    [
      { role: 'system', content: 'You are an experienced strength and conditioning coach. ' + SAFETY_RULES },
      { role: 'user', content: prompt },
    ],
    { json: true, maxTokens: 5000 }
  );

  if (!Array.isArray(result.days) || result.days.length === 0) {
    return res.status(502).json({ message: 'The AI returned an incomplete plan, please try again' });
  }

  // Clean up the AI answer so the frontend always receives the same shape
  const plan = {
    title: result.title || 'My Workout Plan',
    summary: result.summary || '',
    daysPerWeek: inputs.daysPerWeek,
    sessionLength: inputs.sessionLength,
    days: result.days.map((d, i) => ({
      day: d.day || `Day ${i + 1}`,
      focus: d.focus || 'Workout',
      exercises: (d.exercises || []).map((e) => ({
        name: e.name || 'Exercise',
        sets: toNumber(e.sets) || 3,
        reps: String(e.reps || '8–12'),
        rest: String(e.rest || '60–90 s'),
        notes: e.notes || '',
      })),
    })),
    tips: Array.isArray(result.tips) ? result.tips : [],
  };

  res.json({ plan, inputs });
}

// POST /api/ai/diet-plan  { activityLevel, dietType, allergies, mealsPerDay, cuisine }
async function generateDietPlan(req, res) {
  const profile = await FitnessProfile.findOne({ user: req.user._id });
  if (!profile) return res.status(400).json({ message: 'Please complete your fitness profile first' });

  const inputs = {
    activityLevel: req.body.activityLevel || profile.activityLevel,
    dietType: req.body.dietType || 'No preference',
    allergies: (req.body.allergies || '').slice(0, 200),
    mealsPerDay: Math.min(Math.max(toNumber(req.body.mealsPerDay) || 4, 3), 6),
    cuisine: (req.body.cuisine || '').slice(0, 100),
  };

  // Our own estimate is given to the AI as a guide so the numbers stay realistic
  const estimate = calculateTargets({ ...profile.toObject(), activityLevel: inputs.activityLevel });

  const prompt =
    `Create a one-day sample diet plan for this person.\n` +
    `Profile: ${describeProfile(req.user, profile)}. Activity level: ${inputs.activityLevel}.\n` +
    `Estimated needs (Mifflin–St Jeor): about ${estimate.calories} kcal, ${estimate.protein} g protein, ` +
    `${estimate.carbs} g carbs, ${estimate.fat} g fat. Stay close to these unless there is a good reason.\n` +
    `Diet preference: ${inputs.dietType}. Allergies / foods to avoid: ${inputs.allergies || 'none'}. ` +
    `Preferred cuisine: ${inputs.cuisine || 'any'}. Number of meals: ${inputs.mealsPerDay}.\n` +
    `Reply with JSON only, in exactly this shape:\n` +
    `{"title": string, "summary": string (2 sentences), "calories": number, "protein": number, "carbs": number, "fat": number, ` +
    `"meals": [{"type": "Breakfast" | "Lunch" | "Dinner" | "Snack", "name": string, "items": [string], ` +
    `"calories": number, "protein": number, "carbs": number, "fat": number}], "tips": [string, string, string]}\n` +
    `Protein, carbs and fat are in grams. The meals must add up to roughly the daily totals.`;

  const result = await askAI(
    [
      { role: 'system', content: 'You are a sports nutrition coach who writes practical, affordable meal plans. ' + SAFETY_RULES },
      { role: 'user', content: prompt },
    ],
    { json: true, maxTokens: 4000 }
  );

  if (!Array.isArray(result.meals) || result.meals.length === 0) {
    return res.status(502).json({ message: 'The AI returned an incomplete plan, please try again' });
  }

  const plan = {
    title: result.title || 'My Diet Plan',
    summary: result.summary || '',
    calories: toNumber(result.calories) || estimate.calories,
    protein: toNumber(result.protein) || estimate.protein,
    carbs: toNumber(result.carbs) || estimate.carbs,
    fat: toNumber(result.fat) || estimate.fat,
    meals: result.meals.map((m) => ({
      type: m.type || 'Meal',
      name: m.name || 'Meal',
      items: Array.isArray(m.items) ? m.items : [],
      calories: toNumber(m.calories),
      protein: toNumber(m.protein),
      carbs: toNumber(m.carbs),
      fat: toNumber(m.fat),
    })),
    tips: Array.isArray(result.tips) ? result.tips : [],
  };

  res.json({ plan, inputs, estimate });
}

// ---------------- Saved plans ----------------

// GET /api/ai/plans?type=workout|diet
async function getPlans(req, res) {
  const filter = { user: req.user._id };
  if (req.query.type) filter.type = req.query.type;
  const plans = await AIPlan.find(filter).sort({ isActive: -1, createdAt: -1 });
  res.json({ plans });
}

// POST /api/ai/plans  { type, title, inputs, plan }   or   { type: 'workout', templateId }
async function savePlan(req, res) {
  const { type, inputs } = req.body;
  let { title, plan } = req.body;
  let source = 'ai';

  if (req.body.templateId) {
    const template = templates.find((t) => t.id === req.body.templateId);
    if (!template) return res.status(404).json({ message: 'Programme not found' });
    plan = templateToPlan(template);
    title = template.name;
    source = 'template';
  }

  if (!['workout', 'diet'].includes(type)) return res.status(400).json({ message: 'Plan type must be workout or diet' });
  if (!plan) return res.status(400).json({ message: 'Plan content is missing' });

  // The newly saved plan becomes the active one
  await AIPlan.updateMany({ user: req.user._id, type }, { isActive: false });
  const saved = await AIPlan.create({
    user: req.user._id,
    type,
    source,
    title: title || plan.title || 'My Plan',
    inputs: inputs || {},
    plan,
    isActive: true,
  });
  res.status(201).json({ plan: saved });
}

// PUT /api/ai/plans/:id/activate
async function activatePlan(req, res) {
  const plan = await AIPlan.findOne({ _id: req.params.id, user: req.user._id });
  if (!plan) return res.status(404).json({ message: 'Plan not found' });
  await AIPlan.updateMany({ user: req.user._id, type: plan.type }, { isActive: false });
  plan.isActive = true;
  await plan.save();
  res.json({ plan });
}

// DELETE /api/ai/plans/:id
async function deletePlan(req, res) {
  const plan = await AIPlan.findOneAndDelete({ _id: req.params.id, user: req.user._id });
  if (!plan) return res.status(404).json({ message: 'Plan not found' });
  res.json({ message: 'Plan deleted' });
}

module.exports = {
  getChat,
  sendMessage,
  clearChat,
  generateWorkoutPlan,
  generateDietPlan,
  getPlans,
  savePlan,
  activatePlan,
  deletePlan,
};
