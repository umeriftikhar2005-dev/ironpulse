const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const FitnessProfile = require('../models/FitnessProfile');
const Workout = require('../models/Workout');
const Meal = require('../models/Meal');
const Progress = require('../models/Progress');
const AIPlan = require('../models/AIPlan');
const ChatHistory = require('../models/ChatHistory');

function createToken(userId) {
  if (!process.env.JWT_SECRET) throw new Error('JWT_SECRET is not set on the server');
  return jwt.sign({ id: userId }, process.env.JWT_SECRET, { expiresIn: '7d' });
}

// The user data we send to the frontend (never the password).
function publicUser(user) {
  return {
    id: user._id,
    name: user.name,
    email: user.email,
    role: user.role,
    avatarUrl: user.avatarUrl,
    onboarded: user.onboarded,
    settings: user.settings,
    createdAt: user.createdAt,
  };
}

const emailPattern = /^\S+@\S+\.\S+$/;

// POST /api/auth/register
async function register(req, res) {
  const { name, email, password } = req.body;

  if (!name || !email || !password) {
    return res.status(400).json({ message: 'Name, email and password are required' });
  }
  if (!emailPattern.test(email)) {
    return res.status(400).json({ message: 'Please enter a valid email' });
  }
  if (password.length < 8 || !/[A-Za-z]/.test(password) || !/\d/.test(password)) {
    return res.status(400).json({ message: 'Password must be at least 8 characters and contain a letter and a number' });
  }

  const exists = await User.findOne({ email: email.toLowerCase() });
  if (exists) {
    return res.status(400).json({ message: 'An account with this email already exists' });
  }

  const hashedPassword = await bcrypt.hash(password, 10);
  const isAdmin = process.env.ADMIN_EMAIL && email.toLowerCase() === process.env.ADMIN_EMAIL.toLowerCase();

  const user = await User.create({
    name,
    email,
    password: hashedPassword,
    role: isAdmin ? 'admin' : 'user',
  });

  res.status(201).json({ token: createToken(user._id), user: publicUser(user) });
}

// POST /api/auth/login
async function login(req, res) {
  const { email, password } = req.body;
  if (!email || !password) {
    return res.status(400).json({ message: 'Email and password are required' });
  }

  const user = await User.findOne({ email: email.toLowerCase() });
  const passwordOk = user && (await bcrypt.compare(password, user.password));
  if (!passwordOk) {
    return res.status(401).json({ message: 'Incorrect email or password' });
  }

  res.json({ token: createToken(user._id), user: publicUser(user) });
}

// GET /api/auth/me
async function getMe(req, res) {
  res.json({ user: publicUser(req.user) });
}

// PUT /api/auth/me  (name, avatar, theme, units)
async function updateMe(req, res) {
  const { name, avatarUrl, theme, units } = req.body;
  const user = await User.findById(req.user._id);

  if (name !== undefined) {
    if (!name.trim()) return res.status(400).json({ message: 'Name cannot be empty' });
    user.name = name.trim();
  }
  if (avatarUrl !== undefined) user.avatarUrl = avatarUrl.trim();
  if (theme !== undefined) user.settings.theme = theme;
  if (units !== undefined) user.settings.units = units;

  await user.save();
  res.json({ user: publicUser(user) });
}

// PUT /api/auth/password
async function changePassword(req, res) {
  const { currentPassword, newPassword } = req.body;
  const user = await User.findById(req.user._id);

  if (!currentPassword || !(await bcrypt.compare(currentPassword, user.password))) {
    return res.status(400).json({ message: 'Current password is incorrect' });
  }
  if (!newPassword || newPassword.length < 8 || !/[A-Za-z]/.test(newPassword) || !/\d/.test(newPassword)) {
    return res.status(400).json({ message: 'New password must be at least 8 characters and contain a letter and a number' });
  }

  user.password = await bcrypt.hash(newPassword, 10);
  await user.save();
  res.json({ message: 'Password updated' });
}

// DELETE /api/auth/me  (deletes the account and all of the user's records)
async function deleteAccount(req, res) {
  const { password } = req.body;
  const user = await User.findById(req.user._id);
  if (!password || !(await bcrypt.compare(password, user.password))) {
    return res.status(400).json({ message: 'Password is incorrect' });
  }

  const userId = user._id;
  await Promise.all([
    FitnessProfile.deleteMany({ user: userId }),
    Workout.deleteMany({ user: userId }),
    Meal.deleteMany({ user: userId }),
    Progress.deleteMany({ user: userId }),
    AIPlan.deleteMany({ user: userId }),
    ChatHistory.deleteMany({ user: userId }),
  ]);
  await User.findByIdAndDelete(userId);
  res.json({ message: 'Account deleted' });
}

module.exports = { register, login, getMe, updateMe, changePassword, deleteAccount, publicUser };
