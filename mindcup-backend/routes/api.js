const express = require('express');
const controller = require('../controllers/appController');
const { authenticate, authorize } = require('../middleware/auth');

const router = express.Router();

// Public GET endpoints
router.get('/psychologists', controller.getPsychologists);
router.get('/cafes', controller.getCafes);

// Protected endpoints (require authentication)
router.get('/bookings', authenticate, controller.getBookings);
router.post('/bookings', authenticate, authorize('user'), controller.createBooking);

module.exports = router;
