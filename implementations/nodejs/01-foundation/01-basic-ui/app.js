
const express = require('express');
const path = require('path');

const app = express();
const PORT = 8000;

// View engine 
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Static assets
app.use(express.static(path.join(__dirname, 'public')));

// Routes
const pageRoutes = require('./routes/pages');
app.use('/', pageRoutes);

// Start server
app.listen(PORT, () => {
    console.log(`Application running at http://localhost:${PORT}`);
});
