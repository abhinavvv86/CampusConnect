
const eventModel = require('../models/eventModel');

exports.events = (req, res, next) => {
    try {
        res.render('events', {
            title: 'Academic Events',
            events: eventModel.getAllEvents()
        });
    } catch (error) {
        next(error);
    }
};

exports.eventDetails = (req, res, next) => {
    try {
        const event = eventModel.getEventById(req.params.eventId);

        if (!event) {
            return res.status(404).render('not-found', {
                title: 'Page Not Found'
            });
        }

        res.render('event-details', {
            title: 'Event Details',
            event: event
        });
    } catch (error) {
        next(error);
    }
};

exports.manageEvents = (req, res) => {
    res.render('manage-events', {
        title: 'Manage Events',
        events: eventModel.getAllEvents()
    });
};

exports.addEvent = (req, res) => {
    const event = {
        eventId: req.body.eventId,
        eventName: req.body.eventName,
        category: req.body.category,
        organizingDepartment: req.body.organizingDepartment,
        description: req.body.description,
        date: req.body.date,
        time: req.body.time,
        venue: req.body.venue,
        coordinator: req.body.coordinator,
        maxCapacity: Number(req.body.maxCapacity),
        registrationDeadline: req.body.registrationDeadline,
        registrationStatus: req.body.registrationStatus
    };

    if (!event.eventId || !event.eventName || eventModel.getEventById(event.eventId)) {
        return res.status(400).send('Invalid or duplicate event ID.');
    }

    eventModel.addEvent(event);
    res.redirect('/admin/events');
};

exports.updateEvent = (req, res) => {
    const event = eventModel.updateEvent(req.params.eventId, req.body);

    if (!event) {
        return res.status(404).render('not-found', {
            title: 'Page Not Found'
        });
    }

    res.redirect('/admin/events');
};

exports.updateRegistrationStatus = (req, res) => {
    const event = eventModel.updateRegistrationStatus(
        req.params.eventId,
        req.body.registrationStatus
    );

    if (!event) {
        return res.status(404).render('not-found', {
            title: 'Page Not Found'
        });
    }

    res.redirect('/admin/events');
};
