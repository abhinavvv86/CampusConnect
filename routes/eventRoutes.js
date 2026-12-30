
const express = require('express');
const router = express.Router();
const eventController = require('../controllers/eventController');

router.get('/events', eventController.events);
router.get('/events/:eventId', eventController.eventDetails);

router.get('/admin/events', eventController.manageEvents);
router.post('/admin/events', eventController.addEvent);
router.post('/admin/events/:eventId/update', eventController.updateEvent);
router.post('/admin/events/:eventId/status', eventController.updateRegistrationStatus);

module.exports = router;
