const express = require('express');
const {
  getArticles,
  getArticle,
  createArticle,
  updateArticle,
  deleteArticle,
} = require('../controllers/articleController');
const { protect, optionalAuth } = require('../middleware/auth');

const router = express.Router();

// Reading articles is public; writing needs a logged-in user
router.get('/', optionalAuth, getArticles);
router.get('/:id', optionalAuth, getArticle);
router.post('/', protect, createArticle);
router.put('/:id', protect, updateArticle);
router.delete('/:id', protect, deleteArticle);

module.exports = router;