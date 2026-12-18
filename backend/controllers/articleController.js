const Article = require('../models/Article');
const { seedArticlesIfEmpty } = require('../utils/seed');
const { escapeRegex } = require('./exerciseController');

function estimateReadMins(text) {
  const words = text.split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 200));
}

// Admins can edit everything; other users only their own articles
function canEdit(user, article) {
  if (!user) return false;
  if (user.role === 'admin') return true;
  return article.author && article.author.toString() === user._id.toString();
}

// GET /api/articles?category=&search=
async function getArticles(req, res) {
  await seedArticlesIfEmpty();

  const filter = {};
  if (req.query.category && req.query.category !== 'All') filter.category = req.query.category;
  if (req.query.search) {
    const pattern = new RegExp(escapeRegex(req.query.search.trim()), 'i');
    filter.$or = [{ title: pattern }, { summary: pattern }];
  }

  const articles = await Article.find(filter).select('-content').sort({ publishedAt: -1 });
  res.json({
    articles: articles.map((a) => ({ ...a.toObject(), canEdit: canEdit(req.user, a) })),
    categories: Article.CATEGORIES,
  });
}

// GET /api/articles/:id
async function getArticle(req, res) {
  const article = await Article.findById(req.params.id);
  if (!article) return res.status(404).json({ message: 'Article not found' });
  res.json({ article: { ...article.toObject(), canEdit: canEdit(req.user, article) } });
}

// POST /api/articles
async function createArticle(req, res) {
  const { title, category, summary, content } = req.body;
  const article = await Article.create({
    title,
    category,
    summary,
    content,
    author: req.user._id,
    authorName: req.user.name,
    readMins: estimateReadMins(content || ''),
  });
  res.status(201).json({ article });
}

// PUT /api/articles/:id
async function updateArticle(req, res) {
  const article = await Article.findById(req.params.id);
  if (!article) return res.status(404).json({ message: 'Article not found' });
  if (!canEdit(req.user, article)) return res.status(403).json({ message: 'You can only edit your own articles' });

  ['title', 'category', 'summary', 'content'].forEach((f) => {
    if (req.body[f] !== undefined) article[f] = req.body[f];
  });
  article.readMins = estimateReadMins(article.content);
  await article.save();
  res.json({ article });
}

// DELETE /api/articles/:id
async function deleteArticle(req, res) {
  const article = await Article.findById(req.params.id);
  if (!article) return res.status(404).json({ message: 'Article not found' });
  if (!canEdit(req.user, article)) return res.status(403).json({ message: 'You can only delete your own articles' });
  await article.deleteOne();
  res.json({ message: 'Article deleted' });
}

module.exports = { getArticles, getArticle, createArticle, updateArticle, deleteArticle };
