const mongoose = require('mongoose');
const dotenv = require('dotenv');
const User = require('./models/User');
const Attendance = require('./models/Attendance');
const bcrypt = require('bcryptjs');

dotenv.config();

mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/employee-attendance')
    .then(() => console.log('MongoDB Connected for Seeding'))
    .catch(err => {
        console.error(err);
        process.exit(1);
    });

const seedData = async () => {
    try {
        await User.deleteMany({});
        await Attendance.deleteMany({});

        // Create Users
        const manager = await User.create({
            name: 'Manager User',
            email: 'manager@example.com',
            password: 'password123',
            role: 'manager',
            department: 'Management',
        });

        const employee1 = await User.create({
            name: 'John Doe',
            email: 'john@example.com',
            password: 'password123',
            role: 'employee',
            employeeId: 'EMP001',
            department: 'Engineering',
        });

        const employee2 = await User.create({
            name: 'Jane Smith',
            email: 'jane@example.com',
            password: 'password123',
            role: 'employee',
            employeeId: 'EMP002',
            department: 'HR',
        });

        console.log('Users Created');

        // Create Attendance for Employee 1 (Last 5 days)
        const today = new Date();
        const attendanceData = [];

        for (let i = 0; i < 5; i++) {
            const date = new Date(today);
            date.setDate(date.getDate() - i);
            const dateString = date.toISOString().split('T')[0];

            // Skip weekends if needed, but for simplicity just add all
            attendanceData.push({
                userId: employee1._id,
                date: dateString,
                checkInTime: new Date(date.setHours(9, 0, 0)),
                checkOutTime: new Date(date.setHours(17, 0, 0)),
                status: 'present',
                totalHours: 8,
            });
        }

        // Add a late day
        const lateDate = new Date(today);
        lateDate.setDate(lateDate.getDate() - 6);
        attendanceData.push({
            userId: employee1._id,
            date: lateDate.toISOString().split('T')[0],
            checkInTime: new Date(lateDate.setHours(10, 30, 0)),
            checkOutTime: new Date(lateDate.setHours(17, 0, 0)),
            status: 'late',
            totalHours: 6.5,
        });

        await Attendance.insertMany(attendanceData);
        console.log('Attendance Data Created');

        process.exit();
    } catch (error) {
        console.error(error);
        process.exit(1);
    }
};

seedData();
