const express = require('express');
const router = express.Router();
const visitsCtrl = require('../controllers/visits.controller');
const { protect, isAdmin } = require('../middleware/auth');

// Public: track a page visit
router.get('/track', visitsCtrl.trackVisit);

// Admin: get daily statistics
router.get('/stats', protect, isAdmin, visitsCtrl.getDailyStats);

// Admin: get today's count
router.get('/today', protect, isAdmin, visitsCtrl.getTodayCount);

module.exports = router;
