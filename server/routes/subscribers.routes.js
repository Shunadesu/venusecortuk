const express = require('express');
const router = express.Router();
const { subscribeLimiter } = require('../middleware/rateLimiter');
const { subscribe } = require('../controllers/subscribers.controller');

router.post('/', subscribeLimiter, subscribe);

module.exports = router;
