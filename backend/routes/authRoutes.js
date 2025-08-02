const express = require('express');
const router = express.Router();
const { register, login, verifyEmail } = require('../controllers/authController');

// Handle POST request to register a new user
router.post('/register', register);

// Other routes like login, email verification, etc.
router.post('/login', login);
router.get('/verify-email', verifyEmail);

module.exports = router;
