const express = require('express');
const router = express.Router();
const { bookingLimiter } = require('../middleware/rateLimiter');
const { submitBooking } = require('../controllers/bookings.controller');

router.post('/', bookingLimiter, submitBooking);

module.exports = router;
