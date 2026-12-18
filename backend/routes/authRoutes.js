const express = require('express');
const { register, login, getMe, updateMe, changePassword, deleteAccount } = require('../controllers/authController');
const { protect } = require('../middleware/auth');

const router = express.Router();

router.post('/register', register);
router.post('/login', login);
router.get('/me', protect, getMe);
router.put('/me', protect, updateMe);
router.delete('/me', protect, deleteAccount);
router.put('/password', protect, changePassword);

module.exports = router;