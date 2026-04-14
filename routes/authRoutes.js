const express = require('express');
const router = express.Router();
const { googleLogin, getMe } = require('../controllers/authController');
const { protect } = require('../middleware/auth');

router.post('/google', googleLogin);
router.get('/me', protect, getMe);

module.exports = router;