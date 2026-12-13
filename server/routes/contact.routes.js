const express = require('express');
const router = express.Router();
const { contactLimiter } = require('../middleware/rateLimiter');
const { getChannels, submitMessage } = require('../controllers/contact.controller');

router.get('/',  getChannels);
router.post('/', contactLimiter, submitMessage);

module.exports = router;
