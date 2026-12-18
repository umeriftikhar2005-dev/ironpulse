const express = require('express');
const {
  getWorkouts,
  createWorkout,
  updateWorkout,
  deleteWorkout,
  getTemplates,
  getNext,
} = require('../controllers/workoutController');
const { protect } = require('../middleware/auth');

const router = express.Router();

router.use(protect);
router.get('/templates', getTemplates); // must come before "/:id" routes
router.get('/next', getNext);
router.get('/', getWorkouts);
router.post('/', createWorkout);
router.put('/:id', updateWorkout);
router.delete('/:id', deleteWorkout);

module.exports = router;