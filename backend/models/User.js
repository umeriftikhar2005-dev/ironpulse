const mongoose = require('mongoose');

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: [true, 'Name is required'], trim: true, maxlength: 60 },
    email: {
      type: String,
      required: [true, 'Email is required'],
      unique: true,
      lowercase: true,
      trim: true,
      match: [/^\S+@\S+\.\S+$/, 'Please enter a valid email'],
    },
    password: { type: String, required: true }, // stored as a bcrypt hash, never plain text
    role: { type: String, enum: ['user', 'admin'], default: 'user' },
    avatarUrl: { type: String, default: '' },
    onboarded: { type: Boolean, default: false }, // true once the fitness profile is filled in
    settings: {
      theme: { type: String, enum: ['light', 'dark'], default: 'light' },
      units: { type: String, enum: ['kg', 'lbs'], default: 'kg' },
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('User', userSchema);
