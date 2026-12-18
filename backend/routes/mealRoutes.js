const express = require('express');
const { getMeals, createMeal, updateMeal, deleteMeal } = require('../controllers/mealController');
const { protect } = require('../middleware/auth');

const router = express.Router();

router.use(protect);
router.get('/', getMeals);
router.post('/', createMeal);
router.put('/:id', updateMeal);
router.delete('/:id', deleteMeal);

module.exports = router;