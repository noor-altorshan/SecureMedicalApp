const express = require('express');
const router = express.Router();
const User = require('../models/User');
const MedicalResult = require('../models/MedicalResult');
const { isAuthenticated, isAdmin } = require('../middleware/auth');

router.get('/admin/dashboard', isAuthenticated, isAdmin, async (req, res) => {
    res.render('admin_dashboard'); 
});

router.post('/admin/add-result', isAuthenticated, isAdmin, async (req, res) => {
    try {
        const { username, patientName, resultText } = req.body;

        const patient = await User.findOne({ username });
        if (!patient) return res.send('Error: Patient not found!');

        const newResult = new MedicalResult({
            patientName: patientName,
            user: patient._id 
        });

        newResult.setResult(resultText);

        await newResult.save();
        res.redirect('/admin/dashboard');
        
    } catch (err) {
        res.status(500).send('Server Error: ' + err.message);
    }
});

router.get('/user/dashboard', isAuthenticated, async (req, res) => {
    try {
        const myResults = await MedicalResult.find({ user: req.user.id });

        const decryptedResults = myResults.map(doc => {
            return {
                patientName: doc.patientName,
                testDate: doc.testDate.toDateString(),
                realResult: doc.getResult() 
            };
        });

        res.render('user_dashboard', { results: decryptedResults });

    } catch (err) {
        res.status(500).send('Server Error');
    }
});

module.exports = router;