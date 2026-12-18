const express = require('express');
const { getProfile, saveProfile, getTargets } = require('../controllers/profileController');
const { protect } = require('../middleware/auth');

const router = express.Router();

router.use(protect); // every profile route needs a logged-in user
router.get('/', getProfile);
router.put('/', saveProfile);
router.get('/targets', getTargets);

module.exports = router;