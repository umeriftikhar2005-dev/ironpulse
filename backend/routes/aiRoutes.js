const express = require('express');
const ai = require('../controllers/aiController');
const { protect } = require('../middleware/auth');

const router = express.Router();

router.use(protect);

// Chatbot
router.get('/chat', ai.getChat);
router.post('/chat', ai.sendMessage);
router.delete('/chat', ai.clearChat);

// Plan generation (returns a plan, does not save it)
router.post('/workout-plan', ai.generateWorkoutPlan);
router.post('/diet-plan', ai.generateDietPlan);

// Saved plans
router.get('/plans', ai.getPlans);
router.post('/plans', ai.savePlan);
router.put('/plans/:id/activate', ai.activatePlan);
router.delete('/plans/:id', ai.deletePlan);

module.exports = router;