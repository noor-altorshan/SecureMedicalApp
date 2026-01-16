const express = require('express');
const router = express.Router();
const User = require('../models/User');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

const { check, validationResult } = require('express-validator');


router.get('/register', (req, res) => {
    res.render('register', { error: null }); 
});


router.post('/register', [
    check('username').notEmpty().withMessage('Username is required'),
    check('password')
    .isLength({ min: 6 }).withMessage('Password must be at least 6 chars')
    .matches(/\d/).withMessage('Password must contain a number')
], async (req, res) => {
    
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.render('register', { error: errors.array()[0].msg });
    }

    try {
        const { username, password, role } = req.body;
        
        let user = await User.findOne({ username });
        if (user) {
            return res.render('register', { error: 'User already exists' });
        }

        const newUser = new User({ username, password, role });
        await newUser.save();
        res.redirect('/auth/login');
    } catch (err) {
        console.error(err);
        res.render('register', { error: 'Error registering user' });
    }
});

router.get('/login', (req, res) => { 
    res.render('login', { error: null });
});

router.post('/login', async (req, res) => {
    try {
        const { username, password } = req.body;
        
        const user = await User.findOne({ username });
        if (!user) return res.render('login', { error: 'Invalid Credentials' });

        const isMatch = await user.comparePassword(password);
        if (!isMatch) return res.render('login', { error: 'Invalid Credentials' });

        const token = jwt.sign({ id: user._id, role: user.role }, process.env.JWT_SECRET, { expiresIn: '1h' });
        res.cookie('token', token, { httpOnly: true });

        if (user.role === 'admin') res.redirect('/admin/dashboard');
        else res.redirect('/user/dashboard');

    } catch (err) {
        console.error(err);
        res.render('login', { error: 'Server Error' });
    }
});

router.get('/logout', (req, res) => {
    res.clearCookie('token');
    res.redirect('/auth/login');
});

module.exports = router;