
const announcements = [
    {
        id: 1,
        title: 'Academic Workshop Registration',
        message: 'Registration is open for the Web Development Workshop.',
        date: '2026-12-30'
    },
    {
        id: 2,
        title: 'Hackathon Announcement',
        message: 'Students are invited to participate in the National Level Hackathon.',
        date: '2026-12-30'
    },
    {
        id: 3,
        title: 'Guest Lecture',
        message: 'An industry expert guest lecture will be conducted at the university.',
        date: '2026-12-30'
    }
];

exports.getAllAnnouncements = () => announcements;
