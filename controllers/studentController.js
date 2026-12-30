
const eventModel = require('../models/eventModel');

exports.registration = (req, res) => {
    const events = eventModel.getAllEvents();

    res.render('registration', {
        title: 'Student Registration',
        events: events
    });
};

exports.services = (req, res) => {
    res.render('student-services', {
        title: 'Student Services'
    });
};
