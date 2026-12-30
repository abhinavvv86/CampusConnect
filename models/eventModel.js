
const events = [
    {
        eventId: 'ACT101',
        eventName: 'Web Development Workshop',
        category: 'Technical Workshop',
        organizingDepartment: 'CSE',
        description: 'A practical workshop on HTML, CSS, JavaScript and modern web development.',
        date: '2027-01-15',
        time: '10:00 AM',
        venue: 'University Auditorium',
        coordinator: 'Dr. Ramesh',
        maxCapacity: 100,
        registrationDeadline: '2027-01-10',
        registrationStatus: 'Open'
    },
    {
        eventId: 'ACT102',
        eventName: 'Artificial Intelligence Seminar',
        category: 'Seminar',
        organizingDepartment: 'CSE',
        description: 'A seminar discussing artificial intelligence and its applications.',
        date: '2027-01-20',
        time: '11:00 AM',
        venue: 'Seminar Hall',
        coordinator: 'Dr. Suresh',
        maxCapacity: 150,
        registrationDeadline: '2027-01-16',
        registrationStatus: 'Open'
    },
    {
        eventId: 'ACT103',
        eventName: 'National Level Hackathon',
        category: 'Hackathon',
        organizingDepartment: 'IT',
        description: 'A coding competition for students to develop innovative solutions.',
        date: '2027-01-25',
        time: '09:00 AM',
        venue: 'Computer Lab',
        coordinator: 'Prof. Kumar',
        maxCapacity: 80,
        registrationDeadline: '2027-01-20',
        registrationStatus: 'Closed'
    },
    {
        eventId: 'ACT104',
        eventName: 'Industry Expert Guest Lecture',
        category: 'Guest Lecture',
        organizingDepartment: 'ECE',
        description: 'An expert lecture about recent developments in technology.',
        date: '2027-02-05',
        time: '02:00 PM',
        venue: 'Main Auditorium',
        coordinator: 'Dr. Priya',
        maxCapacity: 200,
        registrationDeadline: '2027-01-30',
        registrationStatus: 'Open'
    },
    {
        eventId: 'ACT105',
        eventName: 'Cloud Computing Certification',
        category: 'Certification Programme',
        organizingDepartment: 'CSE',
        description: 'A certification programme covering cloud computing fundamentals.',
        date: '2027-02-10',
        time: '10:00 AM',
        venue: 'Lab 3',
        coordinator: 'Prof. Anil',
        maxCapacity: 60,
        registrationDeadline: '2027-02-05',
        registrationStatus: 'Open'
    }
];

exports.getAllEvents = () => events;

exports.getEventById = (id) => {
    return events.find(event => event.eventId === id);
};

exports.addEvent = (event) => {
    events.push(event);
    return event;
};

exports.updateEvent = (id, updatedData) => {
    const event = events.find(event => event.eventId === id);

    if (event) {
        Object.assign(event, updatedData);
    }

    return event;
};

exports.updateRegistrationStatus = (id, status) => {
    const event = events.find(event => event.eventId === id);

    if (event) {
        event.registrationStatus = status;
    }

    return event;
};
