const express = require('express');
const {
  getProgress,
  saveProgress,
  updateProgress,
  deleteProgress,
  setWater,
  getWater,
} = require('../controllers/progressController');
const { protect } = require('../middleware/auth');

const router = express.Router();

router.use(protect);
router.get('/water', getWater); // must come before "/:id" routes
router.put('/water', setWater);
router.get('/', getProgress);
router.post('/', saveProgress);
router.put('/:id', updateProgress);
router.delete('/:id', deleteProgress);

module.exports = router;