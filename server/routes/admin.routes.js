const express = require('express');
const router = express.Router();
const { protect, isAdmin } = require('../middleware/auth');
const { authLimiter } = require('../middleware/rateLimiter');
const upload = require('../middleware/upload');
const admin = require('../controllers/admin.controller');

// ─── Admin login (public) ──────────────────────────────────────────────────
router.post('/login', authLimiter, admin.login);

// ─── All routes below require valid admin JWT ──────────────────────────────
router.use(protect, isAdmin);

// Site settings
router.get('/site', admin.getSiteSettings);
router.put('/site', admin.updateSiteSettings);

// Muses
router.get('/muses',        admin.getMuses);
router.post('/muses',       upload.array('images', 8), admin.createMuse);
router.put('/muses/:id',    upload.array('images', 8), admin.updateMuse);
router.delete('/muses/:id', admin.deleteMuse);

// Disciplines
router.get('/disciplines',        admin.getDisciplines);
router.post('/disciplines',       admin.createDiscipline);
router.put('/disciplines/:id',    admin.updateDiscipline);
router.delete('/disciplines/:id', admin.deleteDiscipline);

// Manifesto
router.get('/manifesto',  admin.getManifesto);
router.put('/manifesto',  admin.updateManifesto);
router.post('/manifesto',              admin.createManifestoItem);
router.put('/manifesto/:index',         admin.updateManifestoItem);
router.delete('/manifesto/:index',      admin.deleteManifestoItem);

// Contact channels
router.get('/contact', admin.getContactChannels);
router.put('/contact', admin.updateContactChannels);

// Fees (price table)
router.get('/fees', admin.getFees);
router.put('/fees', admin.updateFees);

// Subscribers (read-only)
router.get('/subscribers', admin.getSubscribers);

// Contact messages
router.get('/messages',         admin.getMessages);
router.patch('/messages/:id',   admin.markMessageRead);

// Bookings
router.get('/bookings',         admin.getBookings);
router.patch('/bookings/:id',   admin.markBookingRead);

// Users (read-only)
router.get('/users', admin.getUsers);

// Uploads (delete orphaned image files)
router.delete('/uploads/:filename', admin.deleteUpload);

module.exports = router;
