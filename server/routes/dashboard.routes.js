const express = require('express');
const router = express.Router();
const Attendance = require('../models/Attendance');
const User = require('../models/User');
const jwt = require('jsonwebtoken');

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

// @route   GET /api/dashboard/employee
// @desc    Get employee dashboard stats
// @access  Private
router.get('/employee', protect, async (req, res) => {
    const today = new Date().toISOString().split('T')[0];
    const currentMonth = new Date().toISOString().slice(0, 7); // YYYY-MM

    try {
        const todayAttendance = await Attendance.findOne({ userId: req.user._id, date: today });

        // Get month stats
        const monthAttendance = await Attendance.find({
            userId: req.user._id,
            date: { $regex: `^${currentMonth}` }
        });

        const present = monthAttendance.filter(a => a.status === 'present').length;
        const late = monthAttendance.filter(a => a.status === 'late').length;
        const absent = monthAttendance.filter(a => a.status === 'absent').length;
        const totalHours = monthAttendance.reduce((acc, curr) => acc + (curr.totalHours || 0), 0);

        res.json({
            today: todayAttendance,
            stats: {
                present,
                late,
                absent,
                totalHours: totalHours.toFixed(2),
            }
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// @route   GET /api/dashboard/manager
// @desc    Get manager dashboard stats
// @access  Private/Manager
router.get('/manager', protect, admin, async (req, res) => {
    const today = new Date().toISOString().split('T')[0];

    try {
        const totalEmployees = await User.countDocuments({ role: 'employee' });

        const todayAttendance = await Attendance.find({ date: today }).populate('userId', 'name');
        const presentCount = todayAttendance.filter(a => a.status === 'present' || a.status === 'late').length;
        const lateCount = todayAttendance.filter(a => a.status === 'late').length;

        // Find absent employees (Total - Present)
        // Note: This is a simple calculation, might need more robust logic for leaves etc.
        const absentCount = totalEmployees - presentCount;

        res.json({
            totalEmployees,
            today: {
                present: presentCount,
                absent: absentCount,
                late: lateCount,
            },
            attendance: todayAttendance,
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

module.exports = router;
