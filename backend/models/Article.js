const mongoose = require('mongoose');

const CATEGORIES = ['Training', 'Nutrition', 'Supplements', 'Protein', 'Health', 'Recovery', 'Lifestyle', 'Fitness Tips'];

// News & Articles. Content is plain text: blank lines separate paragraphs,
// lines starting with "## " are headings and lines starting with "- " are bullet points.
const articleSchema = new mongoose.Schema(
  {
    title: { type: String, required: [true, 'Title is required'], trim: true, maxlength: 140 },
    category: { type: String, enum: CATEGORIES, required: true },
    summary: { type: String, required: [true, 'Summary is required'], maxlength: 300 },
    content: { type: String, required: [true, 'Content is required'] },
    author: { type: mongoose.Schema.Types.ObjectId, ref: 'User' }, // empty for built-in articles
    authorName: { type: String, default: 'IronPulse Team' },
    readMins: { type: Number, default: 3 },
    publishedAt: { type: Date, default: Date.now },
  },
  { timestamps: true }
);

articleSchema.statics.CATEGORIES = CATEGORIES;

module.exports = mongoose.model('Article', articleSchema);
