const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/auth');
const { authLimiter } = require('../middleware/rateLimiter');
const {
  register,
  login,
  getMe,
  updateProfile,
  changePassword,
  forgotPassword,
  resetPassword,
  logout,
} = require('../controllers/auth.controller');

// Public
router.post('/register',        authLimiter, register);
router.post('/login',           authLimiter, login);
router.post('/forgot-password', authLimiter, forgotPassword);
router.post('/reset-password',               resetPassword);

// Protected (require valid JWT)
router.get('/me',              protect, getMe);
router.patch('/profile',       protect, updateProfile);
router.patch('/password',      protect, changePassword);
router.post('/logout',         protect, logout);

module.exports = router;
