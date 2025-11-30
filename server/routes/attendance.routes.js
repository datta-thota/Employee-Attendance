const express = require('express');
const router = express.Router();
const Attendance = require('../models/Attendance');
const User = require('../models/User');
const jwt = require('jsonwebtoken');

// Middleware to protect routes
const protect = async (req, res, next) => {
    let token;
    if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
        try {
            token = req.headers.authorization.split(' ')[1];
            const decoded = jwt.verify(token, process.env.JWT_SECRET || 'secret');
            req.user = await User.findById(decoded.id).select('-password');
            next();
        } catch (error) {
            res.status(401).json({ message: 'Not authorized, token failed' });
        }
    }
    if (!token) {
        res.status(401).json({ message: 'Not authorized, no token' });
    }
};

const admin = (req, res, next) => {
    if (req.user && req.user.role === 'manager') {
        next();
    } else {
        res.status(401).json({ message: 'Not authorized as manager' });
    }
};

// @route   POST /api/attendance/checkin
// @desc    Check in for the day
// @access  Private
router.post('/checkin', protect, async (req, res) => {
    const today = new Date().toISOString().split('T')[0]; // YYYY-MM-DD

    try {
        const existingAttendance = await Attendance.findOne({ userId: req.user._id, date: today });
        if (existingAttendance) {
            return res.status(400).json({ message: 'Already checked in today' });
        }

        // Determine status (e.g., late if after 10:00 AM)
        const now = new Date();
        let status = 'present';
        if (now.getHours() >= 10) { // Simple late logic
            status = 'late';
        }

        const attendance = await Attendance.create({
            userId: req.user._id,
            date: today,
            checkInTime: now,
            status,
        });

        res.status(201).json(attendance);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// @route   POST /api/attendance/checkout
// @desc    Check out for the day
// @access  Private
router.post('/checkout', protect, async (req, res) => {
    const today = new Date().toISOString().split('T')[0];

    try {
        const attendance = await Attendance.findOne({ userId: req.user._id, date: today });
        if (!attendance) {
            return res.status(400).json({ message: 'No check-in record found for today' });
        }
        if (attendance.checkOutTime) {
            return res.status(400).json({ message: 'Already checked out today' });
        }

        const now = new Date();
        attendance.checkOutTime = now;

        // Calculate total hours
        const diff = now - attendance.checkInTime;
        const hours = diff / 1000 / 60 / 60;
        attendance.totalHours = hours.toFixed(2);

        await attendance.save();
        res.json(attendance);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// @route   GET /api/attendance/my-history
// @desc    Get my attendance history
// @access  Private
router.get('/my-history', protect, async (req, res) => {
    try {
        const history = await Attendance.find({ userId: req.user._id }).sort({ date: -1 });
        res.json(history);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// @route   GET /api/attendance/today
// @desc    Get today's status
// @access  Private
router.get('/today', protect, async (req, res) => {
    const today = new Date().toISOString().split('T')[0];
    try {
        const attendance = await Attendance.findOne({ userId: req.user._id, date: today });
        res.json(attendance || null);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// @route   GET /api/attendance/all
// @desc    Get all employees attendance (Manager only)
// @access  Private/Manager
router.get('/all', protect, admin, async (req, res) => {
    try {
        const attendance = await Attendance.find({}).populate('userId', 'name email employeeId department').sort({ date: -1 });
        res.json(attendance);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

module.exports = router;
