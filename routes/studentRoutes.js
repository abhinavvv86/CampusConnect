const express = require('express');
const router = express.Router();
const studentController = require('../controllers/studentController');

router.get('/register', studentController.registration);
router.get('/registration', studentController.registration);
router.get('/student-services', studentController.services);

module.exports = router;