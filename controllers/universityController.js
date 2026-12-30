exports.about = (req, res) => {
    res.render('about', { title: 'About Us' });
};

exports.academics = (req, res) => {
    res.render('academics', { title: 'Academics' });
};

exports.research = (req, res) => {
    res.render('research', { title: 'Research' });
};

exports.campusLife = (req, res) => {
    res.render('campus-life', { title: 'Campus Life' });
};

exports.news = (req, res) => {
    res.render('news', { title: 'News and Announcements' });
};

exports.calendar = (req, res) => {
    res.render('calendar', { title: 'Academic Calendar' });
};

exports.contact = (req, res) => {
    res.render('contact', { title: 'Contact Us' });
};