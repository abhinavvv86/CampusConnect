
const express = require('express');
const path = require('path');
const app = express();
const PORT = 3000;

app.set('view engine', 'pug');
app.set('views', path.join(__dirname, 'views'));
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

app.use('/vendor/bootstrap', express.static(
    path.join(__dirname, 'node_modules', 'bootstrap', 'dist')
));

const homeRoutes = require('./routes/homeRoutes');
const universityRoutes = require('./routes/universityRoutes');
const eventRoutes = require('./routes/eventRoutes');
const studentRoutes = require('./routes/studentRoutes');

app.use('/', homeRoutes);
app.use('/', universityRoutes);
app.use('/', eventRoutes);
app.use('/', studentRoutes);

app.get('/activities', (req, res) => res.redirect('/events'));
app.get('/activities/ACT101', (req, res) => res.redirect('/events/ACT101'));
app.get('/register/ACT101', (req, res) => res.redirect('/register'));

app.use((req, res) => {
    res.status(404).render('not-found', {
        title: 'Page Not Found'
    });
});

app.use((err, req, res, next) => {
    console.error(err.stack);

    res.status(500).render('not-found', {
        title: 'Server Error'
    });
});

if (require.main === module) {
    const server = app.listen(PORT, '127.0.0.1', () => {
        console.log('CampusConnect server started successfully.');
        console.log('Server running at http://127.0.0.1:' + PORT);
    });

    server.on('error', (error) => {
        console.error('Unable to start server:', error.message);
        process.exitCode = 1;
    });
}

module.exports = app;
