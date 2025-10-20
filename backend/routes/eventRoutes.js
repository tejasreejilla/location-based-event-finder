const express = require('express');
const {
  getEvents,
  getEvent,
  createEvent,
  updateEvent,
  deleteEvent,
  joinEvent,
  leaveEvent,
  getPopularEvents,
  getCategoryStats
} = require('../controllers/eventController');
const { protect, authorize } = require('../middleware/auth');
const { validateLocation, validateLocationQuery } = require('../middleware/locationValidator');

const router = express.Router();

// Public routes
router.get('/', validateLocationQuery, getEvents);
router.get('/popular', getPopularEvents);
router.get('/stats/category', getCategoryStats);
router.get('/:id', getEvent);

// Protected routes
router.post('/', protect, authorize('organizer', 'admin'), validateLocation, createEvent);
router.put('/:id', protect, authorize('organizer', 'admin'), updateEvent);
router.delete('/:id', protect, authorize('organizer', 'admin'), deleteEvent);
router.post('/:id/join', protect, joinEvent);
router.post('/:id/leave', protect, leaveEvent);

module.exports = router;
