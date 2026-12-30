
const eventModel = require('../models/eventModel');
const announcementModel = require('../models/announcementModel');

exports.home = (req, res) => {
    const events = eventModel.getAllEvents();
    const announcements = announcementModel.getAllAnnouncements();

    res.render('home', {
        title: 'Home',
        events: events,
        announcements: announcements
    });
};
