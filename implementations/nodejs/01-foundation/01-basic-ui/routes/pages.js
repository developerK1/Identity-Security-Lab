
const express = require('express');
const router = express.Router();

// Public homepage
router.get('/', (req, res) => {
    res.render('index');
});

// Login page
router.get('/login', (req, res) => {
    res.render('login');
});

// Dashboard
router.get('/dashboard', (req, res) => {
    res.render('dashboard');
});

// Admin panel
router.get('/admin', (req, res) => {
    res.render('admin');
});

// Manager panel
router.get('/manager', (req, res) => {
    res.render('manager');
});

module.exports = router;
